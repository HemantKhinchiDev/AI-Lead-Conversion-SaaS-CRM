"use client";

import { useState } from "react";

type ImportSummary = {
  total: number;
  eligible: number;
  review_required: number;
  excluded: number;
  duplicates: number;
  invalid: number;
};

type ImportResponse = {
  ok?: boolean;
  error?: string;
  source?: string;
  sheet_id?: string | null;
  inserted?: number;
  duplicateGroups?: Array<{ Phone_number: string; names: string[]; rows?: Array<{ name: string; row_index: number }> }>;
  updated?: number;
  summary?: ImportSummary;
};

type ExportResponse = {
  ok?: boolean;
  error?: string;
  rows_written?: number;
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

function authHeaders(): Record<string, string> {
  const token = readAuthToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export default function SheetSyncCard() {
  const [sheetUrl, setSheetUrl] = useState("");
  const [busy, setBusy] = useState<"import" | "csv" | "sheet" | "">("");
  const [message, setMessage] = useState("");
  const [messageState, setMessageState] = useState<"success" | "error">("success");
  const [summary, setSummary] = useState<ImportResponse | null>(null);
  const [keepChoice, setKeepChoice] = useState<Record<string, string>>({});
  const [keeping, setKeeping] = useState<string>("");

  function report(text: string, state: "success" | "error" = "success") {
    setMessage(text);
    setMessageState(state);
  }

  async function handleImport() {
    setBusy("import");
    setSummary(null);
    try {
      const response = await fetch("/api/sheets/import", {
        method: "POST",
        headers: { ...authHeaders(), "Content-Type": "application/json" },
        body: JSON.stringify({ sheet_url: sheetUrl }),
      });
      const data = (await response.json().catch(() => ({}))) as ImportResponse;
      if (!response.ok || !data.ok) {
        report(data.error || `Could not import the sheet (HTTP ${response.status}).`, "error");
        return;
      }
      setSummary(data);
      if (data.duplicateGroups) { const m: Record<string, string> = {}; data.duplicateGroups.forEach((g) => { m[g.Phone_number] = g.names[0]; }); setKeepChoice(m); }
      const counts = data.summary;
      report(
        `Imported ${data.inserted ?? 0} new leads, updated ${data.updated ?? 0} sheet rows · ${counts?.total ?? 0} rows read, ${counts?.duplicates ?? 0} duplicates, ${counts?.invalid ?? 0} invalid.`
      );
    } catch {
      report("Could not reach the Google Sheets importer.", "error");
    } finally {
      setBusy("");
    }
  }

  async function handleCsvExport() {
    setBusy("csv");
    try {
      const response = await fetch("/api/sheets/export?format=csv", { headers: authHeaders() });
      if (!response.ok) {
        const data = (await response.json().catch(() => ({}))) as ExportResponse;
        report(data.error || `Could not export leads (HTTP ${response.status}).`, "error");
        return;
      }
      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = objectUrl;
      link.download = "leads_sheet_sync.csv";
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(objectUrl);
      report("CSV exported. Open it in Google Sheets whenever you are ready.");
    } catch {
      report("Could not download the CSV export.", "error");
    } finally {
      setBusy("");
    }
  }

  async function handleSheetExport() {
    setBusy("sheet");
    const suffix = sheetUrl.trim()
      ? `&sheet_url=${encodeURIComponent(sheetUrl.trim())}`
      : "";
    try {
      const response = await fetch(`/api/sheets/export?format=sheet${suffix}`, {
        headers: authHeaders(),
      });
      const data = (await response.json().catch(() => ({}))) as ExportResponse;
      if (!response.ok || !data.ok) {
        report(
          data.error || `Could not export to Google Sheets (HTTP ${response.status}).`,
          "error"
        );
        return;
      }
      report(`Exported ${data.rows_written ?? 0} leads to the Google Sheet.`);
    } catch {
      report("Could not reach the Google Sheets exporter.", "error");
    } finally {
      setBusy("");
    }
  }

  const counts = summary?.summary;

  return (
    <section className="dashboard-card" id="sheets-sync" data-testid="sheets-sync" aria-labelledby="sheets-sync-title">
      <div className="card-head">
        <div>
          <h2 className="card-title" id="sheets-sync-title">
            Google Sheets Sync
          </h2>
          <p className="card-subtitle">
            Two-way lead sync · +91 numbers normalized · call outcomes written back to the imported row
          </p>
        </div>
      </div>

      <form
        className="dash-form"
        onSubmit={(event) => {
          event.preventDefault();
          void handleImport();
        }}
      >
        <label className="dash-field">
          <span>Google Sheet URL</span>
          <input
            type="url"
            value={sheetUrl}
            onChange={(event) => setSheetUrl(event.target.value)}
            placeholder="https://docs.google.com/spreadsheets/d/.../edit#gid=0"
            maxLength={2048}
          />
        </label>
        <div className="dash-grid">
          <button className="btn btn-primary" type="submit" disabled={busy !== ""}>
            {busy === "import" ? "Importing…" : "Import from Google Sheet"}
          </button>
          <button className="btn btn-secondary" type="button" disabled={busy !== ""} onClick={() => void handleCsvExport()}>
            {busy === "csv" ? "Exporting…" : "Export to CSV"}
          </button>
          <button className="btn btn-secondary" type="button" disabled={busy !== ""} onClick={() => void handleSheetExport()}>
            {busy === "sheet" ? "Exporting…" : "Export to Google Sheet"}
          </button>
        </div>
      </form>

      {message && (
        <p className="dash-message" data-state={messageState} role={messageState === "error" ? "alert" : "status"}>
          {message}
        </p>
      )}

      {summary?.duplicateGroups && summary.duplicateGroups.length > 0 && (
        <div style={{background: "#fef3c7", border: "1px solid #f59e0b", padding: 12, borderRadius: 8, marginTop: 12}}>
          <b>⚠ Duplicate Number — Tum Chunoge Kon Sa Rakhna Hai, System Nahi:</b>
          {summary.duplicateGroups.map((g) => (
            <div key={g.Phone_number} style={{marginTop: 8}}>
              <b>{g.Phone_number}</b>
              <div style={{display: "flex", flexWrap: "wrap", gap: 12, marginTop: 6}}>
              {g.names.map((nm) => (
                <label key={nm} style={{display: "inline-flex", alignItems: "center", gap: 4, background: "#fff", border: "1px solid #f59e0b", padding: "4px 8px", borderRadius: 6, cursor: "pointer"}}>
                  <input type="radio" name={g.Phone_number} checked={keepChoice[g.Phone_number] === nm} onChange={() => setKeepChoice((prev) => ({ ...prev, [g.Phone_number]: nm }))} /> {nm} (Row {(g.rows || []).find((r) => r.name === nm)?.row_index || '?'}) {keepChoice[g.Phone_number] === nm ? "← Keep ye wala" : ""}
                </label>
              ))}
              </div>
              <button type="button" disabled={keeping === g.Phone_number || busy !== ""} style={{background: keeping === g.Phone_number ? "#94a3b8" : "#16a34a", color: "white", border: "none", padding: "6px 12px", borderRadius: 6, cursor: keeping === g.Phone_number ? "wait" : "pointer", marginTop: 6, opacity: keeping === g.Phone_number ? 0.7 : 1}} onClick={async () => { const keep = keepChoice[g.Phone_number] || g.names[0]; setKeeping(g.Phone_number); try { const res = await fetch("/api/sheets/keep-duplicate", { method: "POST", headers: { ...authHeaders(), "Content-Type": "application/json" }, body: JSON.stringify({ sheet_url: sheetUrl, Phone_number: g.Phone_number, keep_name: keep, keep_row_index: (g.rows || []).find((r) => r.name === keep)?.row_index || 0 }) }); const d = await res.json().catch(() => ({})); if (!res.ok || !d.ok) { report(d.error || "Keep failed", "error"); return; } const _kept = d.kept || d.kept_name || keep; const _ds = d.deleted_sheet_rows ?? d.deletedRows ?? d.deleted_sheet ?? ''; const _dl = d.deleted_leads ?? d.deletedLeads ?? ''; report(`✅ Keep ho gaya: ${_kept} — Sheet se ${_ds} row auto-delete, Dashboard se ${_dl} lead delete.`); setSummary((prev) => prev ? { ...prev, duplicateGroups: (prev.duplicateGroups || []).filter((x) => x.Phone_number !== g.Phone_number) } : prev); setTimeout(() => setMessage(""), 3000); } catch { report("Keep nahi ho paya", "error"); } finally { setKeeping(""); } }}> {keeping === g.Phone_number ? "⏳ Updating... — dobara click mat karo" : "Keep Selected"} — {keepChoice[g.Phone_number] || g.names[0]}</button>
            </div>
          ))}
          <p style={{marginTop: 8, fontSize: 13}}>Tum chunoge kon sa rakhna hai — Delete apne aap hoga, Sheet + Dashboard dono se.</p>
        </div>
      )}
      {counts && (
        <div className="dash-result">
          <p>
            Rows: {counts.total} · Eligible: {counts.eligible} · Review: {counts.review_required} ·
            Excluded: {counts.excluded} · Duplicates: {counts.duplicates} · Invalid: {counts.invalid}
          </p>
        </div>
      )}
    </section>
  );
}
