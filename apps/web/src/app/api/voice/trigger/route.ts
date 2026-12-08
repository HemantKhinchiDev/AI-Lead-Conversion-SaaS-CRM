import { NextResponse } from "next/server";
import { rateLimit } from "../../../../lib/rateLimit";
import { createClient } from "@supabase/supabase-js";
import { getPlivoConfig, normalizePlivoNumber, placePlivoCall } from "../../../../lib/plivo";
import { getVobizConfig, normalizeVobizNumber, placeVobizCall } from "../../../../lib/vobiz";
import { evaluateVoiceEligibility } from "../../../../lib/voiceGuard";
import { analyzeCall, callOutcomeFields } from "../../../../lib/callAnalysis";
import { isPublicHttpUrl } from "../../../../lib/knowledgeBase";
import {
  normalizeAutoLanguageSwitch,
  normalizeOpeningScript,
  normalizeStartingLanguage,
  normalizeVoiceGender,
  type VoiceSettings,
} from "../../../../lib/voiceSettings";

export const runtime = "nodejs";

function withVoiceSettings(answerUrl: string, settings: VoiceSettings): string {
  if (!isPublicHttpUrl(answerUrl)) {
    return answerUrl;
  }
  const url = new URL(answerUrl);
  url.searchParams.set("starting_language", settings.starting_language);
  url.searchParams.set("voice_gender", settings.voice_gender);
  url.searchParams.set("auto_language_switch", settings.auto_language_switch ? "true" : "false");
  if (settings.opening_script) {
    url.searchParams.set("opening_script", settings.opening_script);
  }
  return url.toString();
}

function resolveVobizAnswerUrl(req: Request, settings: VoiceSettings): string {
  const configured = process.env.VOBIZ_ANSWER_URL?.trim() ?? "";
  if (isPublicHttpUrl(configured)) {
    return withVoiceSettings(configured, settings);
  }

  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL?.trim() ?? "";
  if (isPublicHttpUrl(baseUrl)) {
    return withVoiceSettings(`${baseUrl.replace(/\/+$/, "")}/api/voice/vobiz-xml`, settings);
  }

  try {
    const origin = new URL(req.url).origin;
    if (isPublicHttpUrl(origin)) {
      return withVoiceSettings(`${origin.replace(/\/+$/, "")}/api/voice/vobiz-xml`, settings);
    }
  } catch {
    return "";
  }

  return "";
}

export async function POST(req: Request) {
  try {
    const authHeader = req.headers.get("authorization") || "";
    const token = authHeader.replace(/^Bearer\s+/i, "").trim();
    if (!token) {
      return NextResponse.json({ error: "Unauthorized session" }, { status: 401 });
    }

    // Rate limit: 30 calls per minute per user token
    const allowed = rateLimit(`voice-trigger:${token}`, 30, 60 * 1000);
    if (!allowed) {
      return NextResponse.json({ error: "Too many requests" }, { status: 429 });
    }

    const body = await req.json();
    const leadId = String(body?.lead_id || "").trim();
    if (!leadId) {
      return NextResponse.json({ error: "lead_id is required" }, { status: 400 });
    }

    const voiceSettings = {
      opening_script: normalizeOpeningScript(body?.opening_script),
      voice_gender: normalizeVoiceGender(body?.voice_gender),
      starting_language: normalizeStartingLanguage(body?.starting_language),
      auto_language_switch: normalizeAutoLanguageSwitch(body?.auto_language_switch),
    };

    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      { global: { headers: { Authorization: `Bearer ${token}` } } }
    );

    const { data: userData, error: userErr } = await supabase.auth.getUser();
    if (userErr || !userData?.user) {
      return NextResponse.json({ error: "Invalid user session" }, { status: 401 });
    }

    const { data: membership, error: memErr } = await supabase
      .from("users")
      .select("tenant_id")
      .eq("id", userData.user.id)
      .maybeSingle();

    let tenantId = typeof membership?.tenant_id === "string" ? membership.tenant_id : "";
    if (!tenantId) {
      const { data: leadTenant } = await supabase
        .from("leads")
        .select("tenant_id")
        .eq("id", leadId)
        .maybeSingle();
      if (typeof leadTenant?.tenant_id === "string" && leadTenant.tenant_id) {
        tenantId = leadTenant.tenant_id;
      } else {
        const { data: createdTenant } = await supabase
          .from("tenants")
          .insert([{ name: userData.user.email || "Workspace" }])
          .select("id")
          .single();
        tenantId = typeof createdTenant?.id === "string" ? createdTenant.id : "";
      }
      if (tenantId) {
        await supabase.from("users").upsert(
          [{ id: userData.user.id, tenant_id: tenantId, email: userData.user.email }],
          { onConflict: "id" }
        );
      }
    }
    if (!tenantId) {
      return NextResponse.json({ error: "Tenant membership not found" }, { status: 403 });
    }

    const { data: lead, error: leadErr } = await supabase
      .from("leads")
      .select("id, tenant_id, Lead_name, Phone_number, business_name, consent_given, status")
      .eq("id", leadId)
      .eq("tenant_id", tenantId)
      .single();

    if (leadErr || !lead) {
      return NextResponse.json({ error: "Lead not found" }, { status: 404 });
    }

    const guard = evaluateVoiceEligibility(lead, tenantId);
    if (!guard.allowed) {
      return NextResponse.json({ error: guard.error }, { status: guard.status });
    }

    const vobizConfig = getVobizConfig();
    const vobizDestination = normalizeVobizNumber(lead.Phone_number);
    const vobizAnswerUrl = resolveVobizAnswerUrl(req, voiceSettings);
    const vobizHangupUrl = (() => {
      try {
        const u = new URL(vobizAnswerUrl);
        return `${u.origin}/api/voice/webhook`;
      } catch { return ""; }
    })();

    if (vobizConfig && vobizDestination && vobizAnswerUrl) {
      // 1. Pehle call_logs banao taaki hangup_url me call_id de sake
      const { data: callRowPre, error: preErr } = await supabase
        .from("call_logs")
        .insert([
          {
            tenant_id: tenantId,
            user_id: userData.user.id,
            lead_id: lead.id,
            provider: "vobiz",
            mode: "live",
            call_status: "queued",
            duration_seconds: 0,
            transcript: null,
            AI_Summary: "Outbound AI call queued via Vobiz.",
            next_action: "await_webhook",
          },
        ])
        .select()
        .single();
      if (preErr || !callRowPre) {
        return NextResponse.json({ error: preErr?.message ?? "Could not create call log" }, { status: 500 });
      }
      const vobizHangupUrlWithId = (() => {
        try {
          const u = new URL(vobizAnswerUrl);
          return `${u.origin}/api/voice/webhook?call_id=${encodeURIComponent(String(callRowPre.id))}`;
        } catch { return vobizHangupUrl; }
      })();
      const vobizAnswerUrlWithLead = vobizAnswerUrl + (vobizAnswerUrl.includes('?') ? '&' : '?') + `lead_id=${encodeURIComponent(String(lead.id))}&lead_name=${encodeURIComponent(String(lead.Lead_name || ''))}`;
      const dispatch = await placeVobizCall(
        { to: vobizDestination, answerUrl: vobizAnswerUrlWithLead, hangupUrl: vobizHangupUrlWithId },
        { config: { ...vobizConfig, answerUrl: vobizAnswerUrl } }
      );
      if (!dispatch.ok) {
        await supabase.from("call_logs").update({ call_status: "failed", AI_Summary: `Vobiz outbound call failed: ${dispatch.error ?? "unknown error"}` }).eq("id", callRowPre.id);
        return NextResponse.json({ error: dispatch.error ?? "Vobiz call failed", call_id: callRowPre.id, mode: "live", provider: "vobiz" }, { status: 502 });
      }
      const providerCallSuffix = dispatch.providerCallId ? ` Provider call ID: ${dispatch.providerCallId}` : "";
      await supabase.from("call_logs").update({ AI_Summary: `Outbound AI call queued via Vobiz.${providerCallSuffix}` }).eq("id", callRowPre.id);
      // NOTE: leads status yahan change nahi karenge - webhook hangup pe hi update hoga
      return NextResponse.json({ call_id: callRowPre.id, status: "queued", AI_Summary: `Outbound AI call queued via Vobiz.${providerCallSuffix}`, mode: "live", provider: "vobiz", provider_call_id: dispatch.providerCallId ?? null, voice_settings: voiceSettings });
    }

    const plivoConfig = getPlivoConfig();
    const destination = normalizePlivoNumber(lead.Phone_number);

    if (plivoConfig && destination) {
      const dispatch = await placePlivoCall(
        { to: destination, answerUrl: plivoConfig.answerUrl },
        { config: plivoConfig }
      );

      if (!dispatch.ok) {
        const { data: failedRow } = await supabase
          .from("call_logs")
          .insert([
            {
              tenant_id: tenantId,
              user_id: userData.user.id,
              lead_id: lead.id,
              provider: "plivo",
              mode: "live",
              call_status: "failed",
              duration_seconds: 0,
              transcript: null,
              AI_Summary: `Plivo outbound call failed: ${dispatch.error ?? "unknown error"}`,
              next_action: "retry",
            },
          ])
          .select()
          .single();

        return NextResponse.json(
          {
            error: dispatch.error ?? "Plivo call failed",
            call_id: failedRow?.id ?? null,
            mode: "live",
            provider: "plivo",
          },
          { status: 502 }
        );
      }

      const { data: callRow, error: insertErr } = await supabase
        .from("call_logs")
        .insert([
          {
            tenant_id: tenantId,
            user_id: userData.user.id,
            lead_id: lead.id,
            provider: "plivo",
            mode: "live",
            call_status: "queued",
            duration_seconds: 0,
            transcript: null,
            AI_Summary: "Outbound AI call queued via Plivo.",
            next_action: "await_webhook",
          },
        ])
        .select()
        .single();

      if (insertErr) {
        return NextResponse.json({ error: insertErr.message }, { status: 500 });
      }

      await supabase
        .from("leads")
        .update({ status: "contacted", updated_at: new Date().toISOString() })
        .eq("id", lead.id)
        .eq("tenant_id", tenantId);

      return NextResponse.json({
        call_id: callRow.id,
        status: callRow.call_status,
        AI_Summary: callRow.AI_Summary,
        mode: "live",
        provider: "plivo",
        provider_call_id: dispatch.providerCallId ?? null,
        voice_settings: voiceSettings,
      });
    }

    const sandboxWarning = vobizConfig
      ? "Vobiz is configured but the answer URL or destination is unavailable; used simulated mode."
      : plivoConfig
        ? "Plivo is not configured; used simulated mode."
        : "Vobiz and Plivo are not configured; used simulated mode.";

    const transcript = `AI Agent: Namaste ${lead.Lead_name}, following up on your recent enquiry. Lead: Yes, I am interested and would like a callback.`;
    const analysis = await analyzeCall(
      { transcript, call_status: "completed", language: "en-IN", lead_name: lead.Lead_name },
      { groqKey: "" }
    );
    const outcomeFields = callOutcomeFields(analysis);

    const { data: callRow, error: insertErr } = await supabase
      .from("call_logs")
      .insert([
        {
          tenant_id: tenantId,
          user_id: userData.user.id,
          lead_id: lead.id,
          provider: "sandbox_voice_sim",
          mode: "simulated",
          call_status: "completed",
          duration_seconds: 42,
          transcript,
          ...outcomeFields,
          AI_Summary: `${(outcomeFields as any).AI_Summary || (outcomeFields as any).AI_Summary} Consent verified.`,
          next_action: "callback",
        },
      ])
      .select()
      .single();

    if (insertErr) {
      return NextResponse.json({ error: insertErr.message }, { status: 500 });
    }

    await supabase
      .from("leads")
      .update({
        status: "contacted",
        updated_at: new Date().toISOString(),
        ...outcomeFields,
      })
      .eq("id", lead.id)
      .eq("tenant_id", tenantId);

    return NextResponse.json({
      call_id: callRow.id,
      status: callRow.call_status,
      Outcome: (outcomeFields as any).Outcome,
      Callback_Time: (outcomeFields as any).Callback_Time,
      AI_Summary: callRow.AI_Summary,
      full_transcript: outcomeFields.full_transcript,
      mode: "sandbox",
      provider: "sandbox_voice_sim",
      warnings: [sandboxWarning],
      voice_settings: voiceSettings,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Voice trigger failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
