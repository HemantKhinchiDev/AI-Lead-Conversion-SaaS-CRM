import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { pushLeadToSheetSafe } from "../../../../lib/sheetSync";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({} as any));
    const lead_id = String(body.lead_id || "");
    if (!lead_id) return NextResponse.json({ error: "lead_id missing" }, { status: 400 });
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
    if (!supabaseUrl || !supabaseKey) return NextResponse.json({ error: "Supabase not configured" }, { status: 500 });
    const supabase = createClient(supabaseUrl, supabaseKey);
    const { data: lead, error } = await supabase.from("leads").select("id, Lead_name, Phone_number, business_name, status, Outcome, Callback_Time, AI_Summary, sheet_id, sheet_row_index").eq("id", lead_id).single();
    if (error || !lead) return NextResponse.json({ error: "lead not found" }, { status: 404 });
    const merged = { ...lead, status: body.status ?? lead.status, Outcome: body.Outcome ?? (lead as any).Outcome, Callback_Time: body.Callback_Time ?? (lead as any).Callback_Time, AI_Summary: body.AI_Summary ?? (lead as any).AI_Summary };
    const result = await pushLeadToSheetSafe(merged as any);
    return NextResponse.json({ ok: true, sheet: result });
  } catch (e: any) {
    return NextResponse.json({ error: e?.message || "sheet update failed" }, { status: 500 });
  }
}
