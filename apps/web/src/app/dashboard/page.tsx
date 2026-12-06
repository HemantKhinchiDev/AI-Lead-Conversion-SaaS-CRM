"use client";
import CsvImportCard from "../../components/CsvImportCard";
import TrainAgentCard from "../../components/TrainAgentCard";
import VoiceDemoModal from "../../components/VoiceDemoModal";
import VoiceSettingsPanel, { useVoiceSettings } from "../../components/VoiceSettingsPanel";
import SheetSyncCard from "../../components/SheetSyncCard";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { getSupabaseClient } from "../../lib/supabase";
import { sanitizeCallOutcome, type CallOutcome } from "../../lib/callAnalysis";
import { getVoiceSettings, leadVoiceSettingsKey } from "../../lib/voiceSettings";

type Lead = {
  id: string;
  Lead_name: string;
  Phone_number: string;
  email: string | null;
  business_name_Note: string | null;
  consent_given: boolean;
  status: "new" | "contacted" | "qualified" | "site_visit" | "closed" | "lost" | "No Answer" | "no_answer" | "Do Not Call" | "do_not_call";
  created_at: string;
  Outcome: CallOutcome | null;
  Callback_Time: string | null;
  AI_Summary: string | null;
  full_transcript: string | null;
};

type CallLog = {
  id: string;
  call_status: string;
  duration_seconds: number | null;
  transcript: string | null;
  full_transcript: string | null;
  AI_Summary: string | null;
  Outcome: CallOutcome | null;
  Callback_Time: string | null;
  next_action: string | null;
  created_at: string;
};

type CallSummary = {
  call_status: string;
  AI_Summary: string | null;
  Outcome: CallOutcome | null;
  Callback_Time: string | null;
};

const OUTCOME_LABELS: Record<CallOutcome, string> = {
  INTERESTED: "business_nameed",
  NOT_INTERESTED: "Not interested",
  CALLBACK_REQUESTED: "Callback requested",
  NO_ANSWER: "No answer",
};

function formatCallbackTime(value: string | null): string {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleString();
}

const STATUS_OPTIONS: Lead["status"][] = [
  "new",
  "contacted",
  "qualified",
  "site_visit",
  "closed",
  "lost",
  "No Answer",
  "Do Not Call",
];

export default function DashboardPage() {
  const router = useRouter();
  const supabase = getSupabaseClient();

  if (!supabase) {
    if (typeof window !== "undefined") {
      router.replace("/login");
    }
    return null;
  }

  const [userEmail, setUserEmail] = useState<string>("");
  const [leads, setLeads] = useState<Lead[]>([]);
  const [historyLead, setHistoryLead] = useState<Lead | null>(null);
  const [callLogs, setCallLogs] = useState<CallLog[]>([]);
  const [historyLoading, setHistoryLoading] = useState<boolean>(false);
  const [historyError, setHistoryError] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [callingLeadId, setCallingLeadId] = useState<string>("");
  const [updatingSheetId, setUpdatingSheetId] = useState<string>("");
  const [isAutocalling, setIsAutocalling] = useState(false);
  const [autocallIdx, setAutocallIdx] = useState(0);
  const [autocallTotal, setAutocallTotal] = useState(0);
  const [autocallMsg, setAutocallMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [successMsg, setSuccessMsg] = useState<string>("");
  const historyRequestRef = useRef(0);
  const [callMap, setCallMap] = useState<Record<string, CallSummary>>({});

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [propertybusiness_name, setPropertybusiness_name] = useState("");
  const [consentGiven, setConsentGiven] = useState(true);
  const [voiceSettingsLeadId, setVoiceSettingsLeadId] = useState("");
  const { settings: voiceSettings, updateSettings: updateVoiceSettings } = useVoiceSettings(
    voiceSettingsLeadId ? leadVoiceSettingsKey(voiceSettingsLeadId) : ""
  );

  async function loadUserAndLeads() {
    setLoading(true);
    setErrorMsg("");
    const { data: authData, error: authErr } = await supabase!.auth.getUser();
    if (authErr || !authData?.user) {
      router.replace("/login");
      return;
    }
    setUserEmail(authData.user.email || "");

    const [{ data, error }, { data: logsData }] = await Promise.all([
      supabase!.from("leads").select("*").order("created_at", { ascending: false }),
      supabase!
        .from("call_logs")
        .select("lead_id, call_status, AI_Summary, Outcome, Callback_Time")
        .order("created_at", { ascending: false }),
    ]);

    if (error) {
      setErrorMsg(error.message);
    } else {
      setLeads((data as Lead[]) || []);
    }

    if (logsData) {
      const latest: Record<string, CallSummary> = {};
      for (const row of logsData as Array<{
        lead_id: string;
        call_status: string;
        AI_Summary: string | null;
        Outcome: CallOutcome | null;
        Callback_Time: string | null;
      }>) {
        if (!latest[row.lead_id]) {
          latest[row.lead_id] = {
            call_status: row.call_status,
            AI_Summary: row.AI_Summary,
            Outcome: row.Outcome,
            Callback_Time: row.Callback_Time,
          };
        }
      }
      setCallMap(latest);
    }
    setLoading(false);
  }

  // FIX-UPDATE-REFRESH: 10 sec wala auto-refresh band — call complete hone pe hi refresh hoga
  useEffect(() => {
    loadUserAndLeads();
    // Call complete pe refresh: webhook / call-complete event aane pe table refresh hoga
    const onCallComplete = () => { loadUserAndLeads(); };
    window.addEventListener("lead-call-complete", onCallComplete);
    const onFocus = () => { loadUserAndLeads(); };
    window.addEventListener("focus", onFocus);
    return () => { window.removeEventListener("lead-call-complete", onCallComplete); window.removeEventListener("focus", onFocus); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filteredLeads = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return leads;
    return leads.filter(
      (l) =>
        l.Lead_name.toLowerCase().includes(q) ||
        l.Phone_number.toLowerCase().includes(q) ||
        (l.business_name_Note || "").toLowerCase().includes(q)
    );
  }, [leads, searchQuery]);

  const stats = useMemo(() => {
    return {
      total: leads.length,
      newCount: leads.filter((l) => l.status === "new").length,
      qualifiedCount: leads.filter((l) => l.status === "qualified" || l.status === "site_visit").length,
    };
  }, [leads]);

  async function handleCreateLead(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");
    if (!consentGiven) {
      setErrorMsg("Consent is required before adding a lead.");
      return;
    }
    setSubmitting(true);
    const { data: authData } = await supabase!.auth.getUser();
    if (!authData?.user) {
      router.replace("/login");
      return;
    }

    if (!supabase) return;
    const { data, error } = await supabase
      .from("leads")
      .insert([
        {
          user_id: authData.user.id,
          Lead_name: fullName.trim(),
          Phone_number: phone.trim(),
          email: email.trim() || null,
          business_name_Note: propertybusiness_name.trim() || null,
          consent_given: consentGiven,
          status: "new",
        },
      ])
      .select()
      .single();

    setSubmitting(false);
    if (error) {
      setErrorMsg(error.message);
      return;
    }

    if (data) {
      setLeads((prev) => [data as Lead, ...prev]);
    }
    setFullName("");
    setPhone("");
    setEmail("");
    setPropertybusiness_name("");
    setSuccessMsg("Lead added to workspace.");
  }

  async function handleTriggerVoiceCall(lead: Lead) {
    setErrorMsg("");
    setSuccessMsg("");
    setCallingLeadId(lead.id);
    try {
      const { data: sessionData } = await supabase!.auth.getSession();
      const token = sessionData?.session?.access_token;
      if (!token) {
        router.replace("/login");
        return;
      }

      const voiceSettingsForLead = getVoiceSettings(leadVoiceSettingsKey(lead.id));
      const response = await fetch("/api/voice/trigger", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          lead_id: lead.id,
          opening_script: voiceSettingsForLead.opening_script,
          voice_gender: voiceSettingsForLead.voice_gender,
          starting_language: voiceSettingsForLead.starting_language,
          auto_language_switch: voiceSettingsForLead.auto_language_switch,
        }),
      });
      const json = await response.json().catch(() => ({}));
      if (!response.ok || json.error) {
        setErrorMsg(json.error || "Failed to trigger AI call.");
        // Call laga hi nahi to status update karo - warna purana hi rahega
        try { await fetch(`/api/leads/${lead.id}`, { method: "PATCH", headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` }, body: JSON.stringify({ status: "No Answer", Outcome: "NO_ANSWER", AI_Summary: "Call did not connect / user did not pick." }) }); setLeads((prev: Lead[]) => prev.map((x: Lead) => x.id === lead.id ? { ...x, status: "No Answer", Outcome: "NO_ANSWER", AI_Summary: "Call did not connect / user did not pick." } : x)); } catch {}
        return;
      }

      const outcome = sanitizeCallOutcome(json.Outcome);
      const callbackDatetime = typeof json.Callback_Time === "string" ? json.Callback_Time : null;
      const aiSummary = typeof json.AI_Summary === "string" ? json.AI_Summary : null;

      setCallMap((prev) => ({
        ...prev,
        [lead.id]: {
          call_status: json.status,
          AI_Summary: aiSummary,
          Outcome: outcome,
          Callback_Time: callbackDatetime,
        },
      }));
      setLeads((prev) =>
        prev.map((item) =>
          item.id === lead.id
            ? {
                ...item,
                status: json.mode === "sandbox" ? "contacted" : item.status,
                Outcome: outcome ?? item.Outcome,
                Callback_Time: callbackDatetime ?? item.Callback_Time,
                AI_Summary: aiSummary ?? item.AI_Summary,
              }
            : item
        )
      );
      setSuccessMsg(`AI Voice Call (${json.status}) completed for ${lead.Lead_name}.`);
    } catch (caught) {
      setErrorMsg(caught instanceof Error ? caught.message : "Could not trigger the AI call.");
    } finally {
      setCallingLeadId("");
    }
  }

  async function handleAutocallAll() {
    // GATE 1: Duplicate check - upload pe hi filter, bich me nahi atkega
    const phones = leads.map((l: Lead) => (l.Phone_number || "").replace(/\D/g, "").slice(-10));
    const seen = new Set<string>(); const dupes: string[] = [];
    for (const ph of phones) { if (seen.has(ph)) dupes.push(ph); else seen.add(ph); }
    // Lost / Closed wale ko pehle se nikaal do - AI_Summary me DO NOT CALL nahi likhenge
    // RAW list me duplicate check - Lost wala bhi count hoga, taaki banner dikhe
    const rawPhones = leads.map((l: Lead) => (l.Phone_number || "").replace(/\D/g, "").slice(-10));
    const rawSeen = new Set<string>(); let rawHasDup = false;
    for (const ph of rawPhones) { if (rawSeen.has(ph)) rawHasDup = true; else rawSeen.add(ph); }
    if (rawHasDup) { setAutocallMsg("⚠️ List me Duplicate number hai - upar banner me choose karo kaunsa rakhna hai, tabhi Autocall chalega."); return; }
    const cleanLeads = leads.filter((l: Lead) => l.status !== "lost" && l.status !== "closed" && l.status !== "Do Not Call" && l.status !== "do_not_call");
    const cleanPhones = cleanLeads.map((l: Lead) => (l.Phone_number || "").replace(/\D/g, "").slice(-10));
    const seen2 = new Set<string>(); let hasDup = false;
    for (const ph of cleanPhones) { if (seen2.has(ph)) hasDup = true; else seen2.add(ph); }
    if (hasDup) { setAutocallMsg("⚠️ Duplicate mila - pehle Duplicate saaf karo, tabhi Autocall chalega."); return; }
    // GATE 2: Queue - sirf callable status
    const queue = cleanLeads.filter((l: Lead) => ["new","qualified","contacted"].includes((l.status || "").toLowerCase()));
    if (queue.length === 0) { setAutocallMsg("Koi callable lead nahi hai."); return; }
    setIsAutocalling(true); setAutocallTotal(queue.length); setAutocallMsg(`Autocall shuru - ${queue.length} leads`);
    for (let i = 0; i < queue.length; i++) {
      if ((window as any).__stopAutocall) break;
      setAutocallIdx(i + 1);
      setAutocallMsg(`Call ${i+1}/${queue.length} - ${queue[i].Lead_name} (${queue[i].Phone_number})`);
      await handleTriggerVoiceCall(queue[i]);
      if (i < queue.length - 1) await new Promise(r => setTimeout(r, 30000)); // 30 sec gap
    }
    setIsAutocalling(false); setAutocallMsg("✅ Autocall khatam.");
    (window as any).__stopAutocall = false;
  }
  // FIX-DUP-KEEP: Ek number ke 3 naam me se 1 ko Keep karo, baaki 2 ek saath delete — system ko nahi pata kon sa pura naam hai, tum chunoge
  async function handleKeepOne(keepId: string, groupIds: string[]) {
    const toDelete = groupIds.filter((id) => id !== keepId);
    if (toDelete.length === 0) return;
    if (!confirm(`Keep 1, delete ${toDelete.length} duplicate?`)) return;
    try {
      const { data: sd } = await supabase!.auth.getSession(); const tok = sd?.session?.access_token;
      for (const dropId of toDelete) {
        await fetch(`/api/leads/${dropId}`, { method: "DELETE", headers: { Authorization: `Bearer ${tok}` } });
      }
      setLeads((prev: Lead[]) => prev.filter((x: Lead) => !toDelete.includes(x.id)));
      setAutocallMsg("Duplicate saaf ho gaya — jo Keep kiya wahi bacha. Ab Autocall chalega.");
    } catch { setAutocallMsg("Delete failed."); }
  }
  async function handleDeleteDuplicate(dropId: string) {
    if (!confirm("Delete this duplicate lead?")) return;
    try {
      const { data: sd } = await supabase!.auth.getSession(); const tok = sd?.session?.access_token; const res = await fetch(`/api/leads/${dropId}`, { method: "DELETE", headers: { Authorization: `Bearer ${tok}` } });
      if (!res.ok) { setAutocallMsg("Delete failed - try again."); return; }
      setLeads((prev: Lead[]) => prev.filter((x: Lead) => x.id !== dropId));
      setAutocallMsg("Duplicate deleted - table updated. Now click Autocall All.");
    } catch { setAutocallMsg("Delete failed."); }
  }
  function handleStopAutocall() { (window as any).__stopAutocall = true; setIsAutocalling(false); setAutocallMsg("⏹️ Autocall roka gaya."); }

  async function handleOpenCallHistory(lead: Lead) {
    const requestId = ++historyRequestRef.current;
    setHistoryLead(lead);
    setCallLogs([]);
    setHistoryError("");
    setHistoryLoading(true);
    if (!supabase) return;

    const { data, error } = await supabase
      .from("call_logs")
      .select("id, call_status, duration_seconds, transcript, full_transcript, AI_Summary, Outcome, Callback_Time, next_action, created_at")
      .eq("lead_id", lead.id)
      .order("created_at", { ascending: false });

    if (requestId !== historyRequestRef.current) return;

    setHistoryLoading(false);
    if (error) {
      setHistoryError(error.message);
      return;
    }

    const rows = (data as CallLog[]) || [];
    setCallLogs(rows);
    if (rows.length > 0) {
      const latest = rows[0];
      setCallMap((prev) => ({
        ...prev,
        [lead.id]: {
          call_status: latest.call_status,
          AI_Summary: latest.AI_Summary,
          Outcome: latest.Outcome,
          Callback_Time: latest.Callback_Time,
        },
      }));
    }
  }

  function handleCloseCallHistory() {
    historyRequestRef.current += 1;
    setHistoryLead(null);
    setCallLogs([]);
    setHistoryError("");
    setHistoryLoading(false);
  }

  useEffect(() => {
    if (!historyLead) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") handleCloseCallHistory();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [historyLead]);

  if (!supabase) return;
  async function handleStatusChange(id: string, newStatus: Lead["status"]) {
    setErrorMsg("");
    const { error } = await supabase!
      .from("leads")
      .update({ status: newStatus, updated_at: new Date().toISOString() })
      .eq("id", id);

    if (error) {
      setErrorMsg(error.message);
      return;
    }
    setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status: newStatus } : l)));
  }

  async function handleDeleteLead(id: string) {
    setErrorMsg("");
    const { error } = await supabase!.from("leads").delete().eq("id", id);
    if (error) {
      setErrorMsg(error.message);
      return;
    }
    setLeads((prev) => prev.filter((l) => l.id !== id));
  }

  async function handleSignOut() {
    await supabase!.auth.signOut();
    router.replace("/login");
  }

  return (
    <div className="dashboard-shell">
      <header className="dashboard-header">
        <div className="dashboard-brand">
          <h1>AI Lead Conversion</h1>
          <p>
            Consent-first workspace{userEmail ? ` · ${userEmail}` : ""}
          </p>
        </div>
        <div className="dashboard-header-actions">
          <span className="cost-chip" data-testid="cost-ledger">
            ₹0.00 · simulated / free-tier
          </span>
          <button onClick={handleSignOut} className="btn btn-secondary">
            Sign out
          </button>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="dashboard-content">
          {errorMsg && (
            <div className="dashboard-alert" data-state="error" role="alert">
              {errorMsg}
            </div>
          )}
          {successMsg && (
            <div className="dashboard-alert" data-state="success" role="status">
              {successMsg}
            </div>
          )}

          <section className="stat-grid" aria-label="Workspace summary">
            <div className="stat-card">
              <p className="stat-label">Total Leads</p>
              <p className="stat-value">{stats.total}</p>
            </div>
            <div className="stat-card">
              <p className="stat-label">New Leads</p>
              <p className="stat-value stat-value--blue">{stats.newCount}</p>
            </div>
            <div className="stat-card">
              <p className="stat-label">Qualified / Site Visit</p>
              <p className="stat-value stat-value--green">{stats.qualifiedCount}</p>
            </div>
          </section>

          <div className="dashboard-grid">
            <section className="dashboard-card" aria-labelledby="add-lead-title">
              <div className="card-head">
                <div>
                  <h2 className="card-title" id="add-lead-title">
                    Add New Lead
                  </h2>
                  <p className="card-subtitle">
                    Record a consented enquiry before any AI call is attempted.
                  </p>
                </div>
              </div>
              <form onSubmit={handleCreateLead} className="dash-form">
                <div className="dash-grid">
                  <label className="dash-field">
                    <span>Full Name *</span>
                    <input
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Rajesh Sharma"
                      className="dash-input"
                    />
                  </label>
                  <label className="dash-field">
                    <span>Phone Number *</span>
                    <input
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +91 98765 43210"
                      className="dash-input"
                    />
                  </label>
                  <label className="dash-field">
                    <span>Email (Optional)</span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="rajesh@example.com"
                      className="dash-input"
                    />
                  </label>
                  <label className="dash-field">
                    <span>business_name / Requirement</span>
                    <input
                      value={propertybusiness_name}
                      onChange={(e) => setPropertybusiness_name(e.target.value)}
                      placeholder="e.g. 3BHK SG Highway"
                      className="dash-input"
                    />
                  </label>
                </div>
                <div className="form-actions">
                  <label className="consent-label">
                    <input
                      type="checkbox"
                      checked={consentGiven}
                      onChange={(e) => setConsentGiven(e.target.checked)}
                    />
                    <span>Explicit contact &amp; AI follow-up consent verified</span>
                  </label>
                  <button type="submit" disabled={submitting} className="btn btn-primary">
                    {submitting ? "Saving..." : "Add Lead"}
                  </button>
                </div>
              </form>
            </section>

            <TrainAgentCard />

            <VoiceDemoModal />

            <section
              className="dashboard-card"
              aria-labelledby="voice-settings-title"
              data-testid="voice-call-settings"
            >
              <div className="card-head">
                <div>
                  <h2 className="card-title" id="voice-settings-title">
                    Voice Call Settings
                  </h2>
                  <p className="card-subtitle">
                    Opening pitch script, voice gender, starting language and auto language
                    switch. Saved in this browser and applied to Trigger AI Call.
                  </p>
                </div>
              </div>
              <VoiceSettingsPanel
                idPrefix="dashboard-voice"
                settings={voiceSettings}
                onChange={updateVoiceSettings}
                targetKey={voiceSettingsLeadId ? leadVoiceSettingsKey(voiceSettingsLeadId) : ""}
                targetOptions={[
                  { value: "", label: "Default · all calls" },
                  ...leads.map((lead) => ({
                    value: lead.id,
                    label: `Lead · ${lead.Lead_name}`,
                  })),
                ]}
                onTargetChange={setVoiceSettingsLeadId}
              />
            </section>

            <CsvImportCard />

            <div className="dashboard-grid-full">
              <SheetSyncCard />
            </div>

            <div className="dashboard-grid-full">
              <section className="dashboard-card" aria-labelledby="leads-title">
                <div className="card-head">
                  <div>
                    <h2 className="card-title" id="leads-title">
                      Workspace Leads ({filteredLeads.length})
                    </h2>
                    <p className="card-subtitle">
                      Update status, review call outcomes and trigger consented AI calls.                       <div style={{marginTop: 8, display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap"}}>                         {(() => { const mp = new Map<string, Lead[]>(); leads.forEach((l: Lead) => { const ph = (l.Phone_number || "").replace(/\D/g, "").slice(-10); if (!mp.has(ph)) mp.set(ph, []); mp.get(ph)!.push(l); }); const dups = [...mp.entries()].filter(([_, v]) => v.length > 1); if (dups.length === 0) return null; return (<div style={{background: "#fef3c7", border: "1px solid #f59e0b", padding: 12, borderRadius: 8, marginBottom: 8}}><b>⚠️ Duplicate Number Found - Choose Which One To Keep:</b>{dups.map(([ph, arr]) => (<div key={ph} style={{marginTop: 6}}><b>{ph}</b> — {arr.map((x: Lead) => (<span key={x.id} style={{marginRight: 8}}>{x.Lead_name} ({x.status}) <button onClick={() => handleKeepOne(x.id, arr.map((y: Lead) => y.id))} style={{background: "#16a34a", color: "white", border: "none", padding: "2px 8px", borderRadius: 4, cursor: "pointer", marginRight: 4}}>Keep</button><button onClick={() => handleDeleteDuplicate(x.id)} style={{background: "#ef4444", color: "white", border: "none", padding: "2px 8px", borderRadius: 4, cursor: "pointer"}}>Delete</button></span>))}<span style={{marginLeft: 8}}>→ Keep dabao to baaki apne aap delete honge:</span></div>))}</div>); })()}
                        <button onClick={handleAutocallAll} disabled={isAutocalling} style={{padding: "8px 16px", borderRadius: 8, background: isAutocalling ? "#999" : "#16a34a", color: "#fff", fontWeight: 700, cursor: isAutocalling ? "not-allowed" : "pointer", border: "none"}}>{isAutocalling ? `📞 Autocalling ${autocallIdx}/${autocallTotal}...` : "▶️ Autocall All"}</button>                         {isAutocalling && <button onClick={handleStopAutocall} style={{padding: "8px 16px", borderRadius: 8, background: "#dc2626", color: "#fff", fontWeight: 700, cursor: "pointer", border: "none"}}>⏹️ Stop</button>}                         {autocallMsg && <span style={{fontSize: 13}}>{autocallMsg}</span>}                       </div>
                    </p>
                  </div>
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search name, phone, or interest..."
                    aria-label="Search leads"
                    className="dash-input lead-search"
                  />
                </div>

                {loading ? (
                  <p className="muted">Loading leads...</p>
                ) : filteredLeads.length === 0 ? (
                  <p className="muted">No leads match your view.</p>
                ) : (
                  <div className="lead-table-wrap">
                    <table className="lead-table">
                      <thead>
                        <tr>
                          <th scope="col">Lead</th>
                          <th scope="col">Phone</th>
                          <th scope="col">Status</th>
                          <th scope="col">Outcome</th>
                          <th scope="col">Callback Time</th>
                          <th scope="col">AI Summary</th>
                          <th scope="col">AI Voice Agent</th>
                          <th scope="col">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredLeads.map((lead) => {
                          const summary = callMap[lead.id];
                          const outcome = lead.Outcome ?? summary?.Outcome ?? null;
                          const callbackDatetime =
                            lead.Callback_Time ?? summary?.Callback_Time ?? null;
                          const aiSummary = lead.AI_Summary ?? summary?.AI_Summary ?? null;
                          return (
                            <tr key={lead.id}>
                              <td>
                                <span className="lead-name">{lead.Lead_name}</span>{updatingSheetId === lead.id && <span style={{marginLeft: 6, fontSize: 12, color: "#d97706"}}>⏳ Sheet updating...</span>}
                                {lead.email && <span className="lead-email">{lead.email}</span>}
                              </td>
                              <td className="lead-mono">{lead.Phone_number}</td>
                              <td>
                                <select
                                  aria-label={`Status for ${lead.Lead_name}`}
                                  value={lead.status}
                                  onChange={(e) => handleStatusChange(lead.id, e.target.value as Lead["status"])}
                                  className="status-select"
                                >
                                  {STATUS_OPTIONS.map((st) => (
                                    <option key={st} value={st}>
                                      {st.replace("_", " ").toUpperCase()}
                                    </option>
                                  ))}
                                </select>
                              </td>
                              <td>
                                {outcome ? (
                                  <span
                                    className="outcome-badge"
                                    data-testid="lead-outcome"
                                    data-outcome={outcome}
                                  >
                                    {OUTCOME_LABELS[outcome]}
                                  </span>
                                ) : (
                                  <span className="muted" data-testid="lead-outcome">
                                    —
                                  </span>
                                )}
                              </td>
                              <td className="muted" data-testid="lead-callback">
                                {formatCallbackTime(callbackDatetime)}
                              </td>
                              <td>
                                <span
                                  className="truncate-summary"
                                  title={aiSummary || undefined}
                                  data-testid="lead-ai-summary"
                                >
                                  {aiSummary || "—"}
                                </span>
                              </td>
                              <td>
                                <div className="table-actions">
                                  <button
                                    onClick={() => handleTriggerVoiceCall(lead)}
                                    disabled={callingLeadId === lead.id}
                                    className="btn btn-primary btn-sm"
                                  >
                                    {callingLeadId === lead.id ? "Calling..." : "Trigger AI Call"}
                                  </button>
                                  <button
                                    onClick={() => handleOpenCallHistory(lead)}
                                    className="btn btn-secondary btn-sm"
                                  >
                                    Call History
                                  </button>
                                </div>
                              </td>
                              <td>
                                <button
                                  onClick={() => handleDeleteLead(lead.id)}
                                  className="link-danger"
                                >
                                  Delete
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            </div>
          </div>

          <p className="dashboard-note">
            Consent-first workspace · calls and integrations run in simulated mode until explicitly approved.
          </p>
        </div>
      </main>

      {historyLead && (
        <div>
          <div className="drawer-backdrop" onClick={handleCloseCallHistory} aria-hidden="true" />
          <aside
            className="drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="call-history-title"
          >
            <div className="drawer-header">
              <div>
                <h2 id="call-history-title" className="drawer-title">
                  Call History
                </h2>
                <p className="drawer-subtitle">
                  {historyLead.Lead_name} · {historyLead.Phone_number}
                </p>
              </div>
              <button
                onClick={handleCloseCallHistory}
                aria-label="Close call history"
                className="icon-button"
              >
                <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <div className="drawer-body">
              {historyLoading ? (
                <p className="muted">Loading call history...</p>
              ) : historyError ? (
                <p className="dash-message" data-state="error" role="alert">
                  {historyError}
                </p>
              ) : callLogs.length === 0 ? (
                <p className="muted">No calls have been logged for this lead yet.</p>
              ) : (
                <ul className="history-list">
                  {callLogs.map((log) => (
                    <li key={log.id} className="history-item">
                      <div className="history-meta">
                        <span className="history-status">{log.call_status}</span>
                        <span className="muted">{new Date(log.created_at).toLocaleString()}</span>
                      </div>

                      <dl className="history-fields">
                        <div>
                          <dt>Duration</dt>
                          <dd>{log.duration_seconds != null ? `${log.duration_seconds}s` : "—"}</dd>
                        </div>
                        <div>
                          <dt>Outcome</dt>
                          <dd>{log.Outcome ? OUTCOME_LABELS[log.Outcome] : "—"}</dd>
                        </div>
                        <div>
                          <dt>Callback Time</dt>
                          <dd>{formatCallbackTime(log.Callback_Time)}</dd>
                        </div>
                        <div>
                          <dt>AI Summary</dt>
                          <dd>{log.AI_Summary || "—"}</dd>
                        </div>
                        <div>
                          <dt>Next Action</dt>
                          <dd>{log.next_action || "—"}</dd>
                        </div>
                        <div>
                          <dt>Transcript</dt>
                          <dd className="history-transcript">{log.transcript || "—"}</dd>
                        </div>
                      </dl>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
