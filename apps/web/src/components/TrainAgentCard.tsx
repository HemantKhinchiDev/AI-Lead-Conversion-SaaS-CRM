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

      const { error } = await supabase.from("faqs").insert({
        client_id: tenantId,
        question,
        answer,
        source: "",
      });

      if (error) {
        console.error("FAQ insert failed:", error);
        setFaqMessage({ state: "error", text: error.message });
        return;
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

  const knowledgeBase = result?.knowledge_base;
  const profile = knowledgeBase?.business_profile;
  const faqs = knowledgeBase?.faqs ?? [];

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
              </tr>
            </thead>
            <tbody>
              {faqRows.map((faq) => (
                <tr key={faq.id} className="border-b border-slate-800 align-top">
                  <td className="px-3 py-2 font-mono text-xs text-slate-400">{faq.id}</td>
                  <td className="px-3 py-2">{faq.question}</td>
                  <td className="px-3 py-2">{faq.answer}</td>
                  <td className="px-3 py-2 text-xs text-slate-400">{faq.created_at}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}
