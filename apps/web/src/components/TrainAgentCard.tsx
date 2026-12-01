"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { getSupabaseClient } from "../lib/supabase";

type KnowledgeFaq = {
  question?: string;
  answer?: string;
};

type FaqRow = {
  id: string;
  question: string;
  answer: string;
  created_at: string;
};

type KnowledgeBase = {
  business_name?: string | null;
  opening_script?: string | null;
  closing_script?: string | null;
  faqs?: KnowledgeFaq[];
  business_profile?: {
    industry?: string;
    summary?: string;
    services?: string[];
    locations?: string[];
  } | null;
};

type TrainResponse = {
  ok?: boolean;
  provider?: "groq" | "fallback";
  warnings?: string[];
  knowledge_base?: KnowledgeBase | null;
  error?: string;
};

function readAuthToken(): string {
  try {
    const key = Object.keys(window.localStorage).find((item) => item.indexOf("auth-token") !== -1);
    if (!key) return "";
    const raw = window.localStorage.getItem(key);
    if (!raw) return "";
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.access_token === "string") return parsed.access_token;
    if (parsed && parsed.currentSession && typeof parsed.currentSession.access_token === "string") {
      return parsed.currentSession.access_token;
    }
    return "";
  } catch {
    return "";
  }
}

export default function TrainAgentCard() {
  const [businessName, setBusinessName] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [googleMapsUrl, setGoogleMapsUrl] = useState("");
  const [callGoal, setCallGoal] = useState("");
  const [customScript, setCustomScript] = useState("");
  const [language, setLanguage] = useState("en-IN");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [result, setResult] = useState<TrainResponse | null>(null);
  const [faqQuestion, setFaqQuestion] = useState("");
  const [faqAnswer, setFaqAnswer] = useState("");
  const [faqSaving, setFaqSaving] = useState(false);
  const [faqMessage, setFaqMessage] = useState<{
    state: "success" | "error";
    text: string;
  } | null>(null);
  const [faqRows, setFaqRows] = useState<FaqRow[]>([]);
  const [editingFaqId, setEditingFaqId] = useState<string | null>(null);
  const [editingQuestion, setEditingQuestion] = useState("");
  const [editingAnswer, setEditingAnswer] = useState("");
  const [faqUpdating, setFaqUpdating] = useState(false);
  const [faqDeletingId, setFaqDeletingId] = useState<string | null>(null);
  const [cfgBusiness, setCfgBusiness] = useState("");
  const [cfgOwner, setCfgOwner] = useState("");
  const [cfgAgent, setCfgAgent] = useState("");
  const [cfgGreeting, setCfgGreeting] = useState("");
  const [cfgPitch, setCfgPitch] = useState("");
  const [cfgSaving, setCfgSaving] = useState(false);
  const [cfgMessage, setCfgMessage] = useState("");

  useEffect(() => {
    const supabase = getSupabaseClient();
    if (!supabase) return;

    void (async () => {
      const { data: authData, error: authError } = await supabase.auth.getUser();
      if (authError || !authData?.user) {
        console.error("FAQ list auth failed:", authError ?? "No authenticated user");
        return;
      }

      const { data: membership, error: membershipError } = await supabase
        .from("users")
        .select("tenant_id")
        .eq("id", authData.user.id)
        .maybeSingle();

      const tenantId = typeof membership?.tenant_id === "string" ? membership.tenant_id : "";
      if (membershipError || !tenantId) {
        console.error("FAQ list tenant lookup failed:", membershipError ?? "No tenant membership found");
        return;
      }

      const { data, error } = await supabase
        .from("faqs")
        .select("id, question, answer, created_at")
        .eq("client_id", tenantId);

      if (error) {
        console.error("FAQ list failed:", error);
        return;
      }
      setFaqRows((data ?? []) as FaqRow[]);
    })();
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    setStatus("");
    setResult(null);

    try {
      const token = readAuthToken();
      const headers: Record<string, string> = { "Content-Type": "application/json" };
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }

      const response = await fetch("/api/kb/train", {
        method: "POST",
        headers,
        body: JSON.stringify({
          business_name: businessName,
          website_url: websiteUrl,
          google_maps_url: googleMapsUrl,
          call_goal: callGoal,
          custom_script: customScript,
          language,
        }),
      });
      const data = (await response.json().catch(() => ({}))) as TrainResponse;

      if (!response.ok || data.error) {
        setError(data.error || `Could not train the AI agent (HTTP ${response.status}).`);
        return;
      }

      setResult(data);
      setStatus(
        data.provider === "groq"
          ? "Knowledge base trained with Groq. Your AI agent is ready."
          : "Knowledge base saved with the built-in extractor. Add a Groq key for richer training."
      );
    } catch {
      setError("Could not reach the knowledge base trainer.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleFaqSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const question = faqQuestion.trim();
    const answer = faqAnswer.trim();

    if (!question || !answer) {
      setFaqMessage({ state: "error", text: "Question and answer are required." });
      return;
    }

    const supabase = getSupabaseClient();
    if (!supabase) {
      setFaqMessage({ state: "error", text: "Supabase is not configured." });
      return;
    }

    setFaqSaving(true);
    setFaqMessage(null);
    try {
      const { data: authData, error: authError } = await supabase.auth.getUser();
      if (authError || !authData?.user) {
        console.error("FAQ auth failed:", authError ?? "No authenticated user");
        setFaqMessage({ state: "error", text: "Please sign in before saving an FAQ." });
        return;
      }

      const { data: membership, error: membershipError } = await supabase
        .from("users")
        .select("tenant_id")
        .eq("id", authData.user.id)
        .maybeSingle();

      const tenantId = typeof membership?.tenant_id === "string" ? membership.tenant_id : "";
      if (membershipError || !tenantId) {
        console.error("FAQ tenant lookup failed:", membershipError ?? "No tenant membership found");
        setFaqMessage({ state: "error", text: "Tenant membership not found." });
        return;
      }

      const { data, error } = await supabase.from("faqs").insert({
        client_id: tenantId,
        question,
        answer,
        source: "manual",
      }).select("id, question, answer, created_at").single();

      if (error) {
        console.error("FAQ insert failed:", error);
        setFaqMessage({ state: "error", text: error.message });
        return;
      }

      if (data) {
        setFaqRows((prev) => [data as FaqRow, ...prev]);
      }
      setFaqQuestion("");
      setFaqAnswer("");
      setFaqMessage({ state: "success", text: "FAQ saved." });
    } catch (error) {
      console.error("FAQ save failed:", error);
      setFaqMessage({ state: "error", text: "Could not save the FAQ." });
    } finally {
      setFaqSaving(false);
    }
  }

  function handleFaqEditStart(faq: FaqRow) {
    setEditingFaqId(faq.id);
    setEditingQuestion(faq.question);
    setEditingAnswer(faq.answer);
    setFaqMessage(null);
  }

  function handleFaqCancelEdit() {
    setEditingFaqId(null);
    setEditingQuestion("");
    setEditingAnswer("");
  }

  async function handleFaqUpdate() {
    if (!editingFaqId) return;
    const question = editingQuestion.trim();
    const answer = editingAnswer.trim();
    if (!question || !answer) {
      setFaqMessage({ state: "error", text: "Question and answer are required." });
      return;
    }
    const supabase = getSupabaseClient();
    if (!supabase) {
      setFaqMessage({ state: "error", text: "Supabase is not configured." });
      return;
    }
    setFaqUpdating(true);
    try {
      const { data, error } = await supabase.from("faqs").update({ question, answer }).eq("id", editingFaqId).select("id, question, answer, created_at").single();
      if (error) {
        setFaqMessage({ state: "error", text: error.message });
        return;
      }
      if (data) {
        setFaqRows((prev) => prev.map((row) => (row.id === editingFaqId ? (data as FaqRow) : row)));
      }
      setEditingFaqId(null);
      setEditingQuestion("");
      setEditingAnswer("");
      setFaqMessage({ state: "success", text: "FAQ updated." });
    } catch {
      setFaqMessage({ state: "error", text: "Could not update the FAQ." });
    } finally {
      setFaqUpdating(false);
    }
  }

  async function handleFaqDelete(id: string) {
    const ok = window.confirm("Is FAQ ko delete karein? Ye wapas nahi aayega.");
    if (!ok) return;
    const supabase = getSupabaseClient();
    if (!supabase) {
      setFaqMessage({ state: "error", text: "Supabase is not configured." });
      return;
    }
    setFaqDeletingId(id);
    try {
      const { error } = await supabase.from("faqs").delete().eq("id", id);
      if (error) {
        setFaqMessage({ state: "error", text: error.message });
        return;
      }
      setFaqRows((prev) => prev.filter((row) => row.id !== id));
      if (editingFaqId === id) handleFaqCancelEdit();
      setFaqMessage({ state: "success", text: "FAQ deleted." });
    } catch {
      setFaqMessage({ state: "error", text: "Could not delete the FAQ." });
    } finally {
      setFaqDeletingId(null);
    }
  }

  const knowledgeBase = result?.knowledge_base;
  const profile = knowledgeBase?.business_profile;
  const faqs = knowledgeBase?.faqs ?? [];

  async function loadAgentConfig() {
    const supabase = getSupabaseClient();
    if (!supabase) return;
    const { data: authData } = await supabase.auth.getUser();
    if (!authData?.user) return;
    let tenantId = "";
    const { data: userRow } = await supabase.from("users").select("tenant_id").eq("id", authData.user.id).maybeSingle();
    if (typeof userRow?.tenant_id === "string") tenantId = userRow.tenant_id;
    if (!tenantId) {
      const { data: membership } = await supabase.from("tenant_memberships").select("tenant_id").eq("user_id", authData.user.id).maybeSingle();
      if (typeof membership?.tenant_id === "string") tenantId = membership.tenant_id;
    }
    if (!tenantId) return;
    const { data } = await supabase.from("agent_configs").select("business_name,owner_name,agent_name,greeting_template,pitch_template").eq("client_id", tenantId).maybeSingle();
    if (data) {
      setCfgBusiness(data.business_name ?? "");
      setCfgOwner(data.owner_name ?? "");
      setCfgAgent(data.agent_name ?? "");
      setCfgGreeting(data.greeting_template ?? "");
      setCfgPitch(data.pitch_template ?? "");
    }
  }
  useEffect(() => { loadAgentConfig(); }, []);
  async function handleCfgSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setCfgSaving(true); setCfgMessage("");
    const supabase = getSupabaseClient();
    if (!supabase) { setCfgMessage("Supabase not configured."); setCfgSaving(false); return; }
    const { data: authData } = await supabase.auth.getUser();
    if (!authData?.user) { setCfgMessage("Please sign in."); setCfgSaving(false); return; }
    let tenantId = "";
    const { data: userRow } = await supabase.from("users").select("tenant_id").eq("id", authData.user.id).maybeSingle();
    if (typeof userRow?.tenant_id === "string") tenantId = userRow.tenant_id;
    if (!tenantId) {
      const { data: membership } = await supabase.from("tenant_memberships").select("tenant_id").eq("user_id", authData.user.id).maybeSingle();
      if (typeof membership?.tenant_id === "string") tenantId = membership.tenant_id;
    }
    if (!tenantId) { setCfgMessage("No tenant found."); setCfgSaving(false); return; }
    const { error } = await supabase.from("agent_configs").upsert({ client_id: tenantId, business_name: cfgBusiness.trim() || null, owner_name: cfgOwner.trim() || null, agent_name: cfgAgent.trim() || null, greeting_template: cfgGreeting.trim() || null, pitch_template: cfgPitch.trim() || null }, { onConflict: "client_id" });
    if (error) setCfgMessage("Save failed: " + error.message);
    else setCfgMessage("Agent config saved.");
    setCfgSaving(false);
  }
  return (
    <section className="dashboard-card" id="train-agent" aria-labelledby="train-agent-title" data-testid="train-agent">
      <div className="card-head">
        <div>
          <h2 className="card-title" id="train-agent-title">
            Train AI Agent
          </h2>
          <p className="card-subtitle">
            Works for any business · website + map context · grounded FAQs and call script
          </p>
        </div>
      </div>

      <form className="dash-form" onSubmit={handleSubmit}>
        <div className="dash-grid">
          <label className="dash-field">
            <span>Business name</span>
            <input
              value={businessName}
              onChange={(event) => setBusinessName(event.target.value)}
              placeholder="e.g. Sunrise Clinic"
              maxLength={200}
            />
          </label>
          <label className="dash-field">
            <span>Website URL</span>
            <input
              type="url"
              value={websiteUrl}
              onChange={(event) => setWebsiteUrl(event.target.value)}
              placeholder="https://example.com"
              maxLength={2048}
            />
          </label>
          <label className="dash-field">
            <span>Google Map link</span>
            <input
              type="url"
              value={googleMapsUrl}
              onChange={(event) => setGoogleMapsUrl(event.target.value)}
              placeholder="https://maps.app.goo.gl/..."
              maxLength={2048}
            />
          </label>
          <label className="dash-field">
            <span>Call goal</span>
            <input
              value={callGoal}
              onChange={(event) => setCallGoal(event.target.value)}
              placeholder="e.g. Book a consultation this week"
              maxLength={500}
            />
          </label>
          <label className="dash-field">
            <span>Agent language</span>
            <select value={language} onChange={(event) => setLanguage(event.target.value)}>
              <option value="en-IN">English (India)</option>
              <option value="hi-IN">Hindi</option>
              <option value="gu-IN">Gujarati</option>
            </select>
          </label>
        </div>

        <label className="dash-field">
          <span>Script editor</span>
          <textarea
            className="dash-input"
            value={customScript}
            onChange={(event) => setCustomScript(event.target.value)}
            placeholder="Optional: paste the opening lines your AI agent should use."
            maxLength={4000}
            rows={4}
          />
        </label>

        <button className="btn btn-primary" type="submit" disabled={submitting}>
          {submitting ? "Training…" : "Train AI Agent"}
        </button>
      </form>

      {error && (
        <p className="dash-message" data-state="error" role="alert">
          {error}
        </p>
      )}
      {status && (
        <p className="dash-message" data-state="success" role="status">
          {status}
        </p>
      )}
      {result?.warnings && result.warnings.length > 0 && (
        <p className="dash-message" role="status">
          {result.warnings.join(" ")}
        </p>
      )}

      {knowledgeBase && (
        <div className="dash-result">
          <h3>{knowledgeBase.business_name || "Knowledge base"}</h3>
          {profile?.industry && <p>Industry: {profile.industry}</p>}
          {profile?.summary && <p>{profile.summary}</p>}
          {profile?.services && profile.services.length > 0 && (
            <p>Services: {profile.services.join(", ")}</p>
          )}
          {profile?.locations && profile.locations.length > 0 && (
            <p>Locations: {profile.locations.join(", ")}</p>
          )}
          {knowledgeBase.opening_script && (
            <p>
              <strong>Opening:</strong> {knowledgeBase.opening_script}
            </p>
          )}
          {knowledgeBase.closing_script && (
            <p>
              <strong>Closing:</strong> {knowledgeBase.closing_script}
            </p>
          )}
          {faqs.length > 0 && (
            <div>
              <p>
                <strong>FAQs ({faqs.length})</strong>
              </p>
              <ul>
                {faqs.slice(0, 4).map((faq, index) => (
                  <li key={`${faq.question ?? "faq"}-${index}`}>
                    {faq.question}: {faq.answer}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      <form className="dash-form" onSubmit={handleCfgSave}>
        <h3>Agent Config — call me kya bolega</h3>
        <p className="card-subtitle">Khaali chhodo to default greeting chalega. {"{business} {owner} {agent} {name}"} use kar sakte ho.</p>
        <div className="dash-grid">
          <label className="dash-field"><span>Business Name</span><input value={cfgBusiness} onChange={(e) => setCfgBusiness(e.target.value)} placeholder="e.g. Sharma Properties" maxLength={200} /></label>
          <label className="dash-field"><span>Owner / Manager Name</span><input value={cfgOwner} onChange={(e) => setCfgOwner(e.target.value)} placeholder="e.g. Ramesh Sharma" maxLength={200} /></label>
          <label className="dash-field"><span>Agent Name</span><input value={cfgAgent} onChange={(e) => setCfgAgent(e.target.value)} placeholder="e.g. Priya" maxLength={100} /></label>
        </div>
        <label className="dash-field"><span>Greeting Template</span><textarea value={cfgGreeting} onChange={(e) => setCfgGreeting(e.target.value)} placeholder="Namaste, main {business} se {agent} bol rahi hoon, {owner} ji ki taraf se. Kaise hain aap?" maxLength={1000} rows={3} /></label>
        <label className="dash-field"><span>Pitch Template</span><textarea value={cfgPitch} onChange={(e) => setCfgPitch(e.target.value)} placeholder="Hum {business} me Gota me 3 BHK dete hain." maxLength={2000} rows={3} /></label>
        <button className="btn btn-primary" type="submit" disabled={cfgSaving}>{cfgSaving ? "Saving…" : "Save Agent Config"}</button>
        {cfgMessage && <p className="dash-message" role="status">{cfgMessage}</p>}
      </form>

      <form className="dash-form" onSubmit={handleFaqSave}>
        <h3>Add FAQ</h3>
        <div className="dash-grid">
          <label className="dash-field">
            <span>Question</span>
            <input
              name="faq-question"
              value={faqQuestion}
              onChange={(event) => setFaqQuestion(event.target.value)}
              placeholder="e.g. Do you offer home visits?"
              maxLength={500}
            />
          </label>
          <label className="dash-field">
            <span>Answer</span>
            <textarea
              name="faq-answer"
              value={faqAnswer}
              onChange={(event) => setFaqAnswer(event.target.value)}
              placeholder="e.g. Yes, on weekdays."
              maxLength={2000}
              rows={4}
            />
          </label>
        </div>
        <button className="btn btn-primary" type="submit" disabled={faqSaving}>
          {faqSaving ? "Saving…" : "Save"}
        </button>
        {faqMessage && (
          <p
            className="dash-message"
            data-state={faqMessage.state}
            role={faqMessage.state === "error" ? "alert" : "status"}
          >
            {faqMessage.text}
          </p>
        )}
      </form>

      <div className="mt-6">
        <h3 className="mb-2 text-sm font-semibold text-slate-200">FAQ List</h3>
        {faqRows.length === 0 ? (
          <p className="text-sm text-slate-400">No FAQs saved yet.</p>
        ) : (
          <table className="w-full border-collapse text-left text-sm text-slate-200">
            <thead>
              <tr className="border-b border-slate-700 text-xs uppercase tracking-wide text-slate-400">
                <th className="px-3 py-2 font-medium">ID</th>
                <th className="px-3 py-2 font-medium">Question</th>
                <th className="px-3 py-2 font-medium">Answer</th>
                <th className="px-3 py-2 font-medium">Created at</th>
                <th className="px-3 py-2 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {faqRows.map((faq) => (
                <tr key={faq.id} className="border-b border-slate-800 align-top">
                  <td className="px-3 py-2 font-mono text-xs text-slate-400">{faq.id}</td>
                  <td className="px-3 py-2">
                    {editingFaqId === faq.id ? (
                      <input value={editingQuestion} onChange={(e) => setEditingQuestion(e.target.value)} className="w-full rounded border border-slate-600 bg-slate-800 px-2 py-1 text-sm text-slate-100" />
                    ) : (
                      faq.question
                    )}
                  </td>
                  <td className="px-3 py-2">
                    {editingFaqId === faq.id ? (
                      <textarea value={editingAnswer} onChange={(e) => setEditingAnswer(e.target.value)} rows={3} className="w-full rounded border border-slate-600 bg-slate-800 px-2 py-1 text-sm text-slate-100" />
                    ) : (
                      faq.answer
                    )}
                  </td>
                  <td className="px-3 py-2 text-xs text-slate-400">{faq.created_at}</td>
                  <td className="px-3 py-2">
                    {editingFaqId === faq.id ? (
                      <div className="flex gap-2">
                        <button type="button" disabled={faqUpdating} onClick={() => void handleFaqUpdate()} className="rounded bg-emerald-600 px-2 py-1 text-xs font-medium text-white disabled:opacity-50">{faqUpdating ? "Saving..." : "Save"}</button>
                        <button type="button" onClick={handleFaqCancelEdit} className="rounded bg-slate-700 px-2 py-1 text-xs font-medium text-slate-200">Cancel</button>
                      </div>
                    ) : (
                      <div className="flex gap-2">
                        <button type="button" onClick={() => handleFaqEditStart(faq)} className="rounded bg-slate-700 px-2 py-1 text-xs font-medium text-slate-200">Edit</button>
                        <button type="button" disabled={faqDeletingId === faq.id} onClick={() => void handleFaqDelete(faq.id)} className="rounded bg-red-600 px-2 py-1 text-xs font-medium text-white disabled:opacity-50">{faqDeletingId === faq.id ? "Deleting..." : "Delete"}</button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}
