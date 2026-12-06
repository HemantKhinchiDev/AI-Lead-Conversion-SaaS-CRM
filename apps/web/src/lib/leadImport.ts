export interface RawImportRow {
  Lead_name?: string;
  Phone_number?: string;
  phone?: string;
  business_name?: string;
  Name?: string;
  source?: string;
  consent_given?: boolean | string;
  suppressed?: boolean | string;
}

export interface NormalizedImportLead {
  tenant_id: string;
  Lead_name: string;
  Phone_number: string;
  source: string;
  consent_given: boolean;
  status: "new" | "review_required" | "excluded";
  reason?: string;
}

export function normalizePhoneE164(rawPhone_number: string): string | null {
  const digits = String(rawPhone_number || "").replace(/[^\d+]/g, "");
  if (digits.startsWith("+") && digits.length >= 11) return digits;
  const only = digits.replace(/\D/g, "");
  if (only.length === 10) return "+91" + only;
  if (only.length === 12 && only.startsWith("91")) return "+" + only;
  return null;
}

export function evaluateImportRow(
  row: RawImportRow,
  tenantId: string
): { ok: boolean; lead?: NormalizedImportLead; error?: string } {
  if (!tenantId) return { ok: false, error: "missing_tenant" };
  // FIX-IMPORT-NAME: Lead_name khaali hai to business_name dekho, wo bhi khaali hai to Phone_number ko hi naam banao, Unknown mat likho, skip mat karo
  const rawPhoneForName = String((row as any).Phone_number || (row as any).phone || "").trim();
  let name = String((row as any).Lead_name || (row as any).Name || (row as any).Lead_name || "").trim();
  if (name.length < 2) {
    const biz = String((row as any).business_name || "").trim();
    if (biz.length >= 2) name = biz;
    else name = rawPhoneForName || "Unknown";
  }
  const Phone_numberE164 = normalizePhoneE164(String((row as any).Phone_number || (row as any).phone || ""));
  if (!Phone_numberE164) return { ok: false, error: "invalid_phone" };
  const suppressed =
    row.suppressed === true ||
    String(row.suppressed || "").toLowerCase() === "true";
  const consent =
    row.consent_given === true ||
    String(row.consent_given || "").toLowerCase() === "true";
  if (suppressed) {
    return {
      ok: true,
      lead: {
        tenant_id: tenantId,
        Lead_name: name,
        Phone_number: Phone_numberE164,
        source: String(row.source || "csv_import"),
        consent_given: false,
        status: "excluded",
        reason: "suppressed",
      },
    };
  }
  return {
    ok: true,
    lead: {
      tenant_id: tenantId,
      Lead_name: name,
      Phone_number: Phone_numberE164,
      source: String(row.source || "csv_import"),
      consent_given: consent,
      status: consent ? "new" : "review_required",
      ...(consent ? {} : { reason: "consent_missing" }),
    },
  };
}

export interface BatchImportSummary {
  validLeads: NormalizedImportLead[];
  counts: {
    total: number;
    eligible: number;
    review_required: number;
    excluded: number;
    duplicates: number;
    invalid: number;
  };
  duplicateGroups?: Array<{ Phone_number: string; names: string[]; rows: Array<{ name: string; row_index: number }> }>;
}

export function parseCsvText(csvText: string): RawImportRow[] {
  const lines = String(csvText || "")
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length < 2) return [];
  const headers = lines[0].split(",").map((h) => h.trim().toLowerCase());
  return lines.slice(1).map((line) => {
    const cols = line.split(",").map((c) => c.trim().replace(/^"|"$/g, ""));
    const row: Record<string, string> = {};
    headers.forEach((h, idx) => {
      row[h] = cols[idx] ?? "";
    });
    return {
      Lead_name: row.Lead_name || row.name || "",
      phone: row.Phone_number || row.mobile || "",
      source: row.source || "csv_import",
      consent_given: row.consent_given ?? row.consent ?? "false",
      suppressed: row.suppressed ?? row.dnc ?? "false",
    };
  });
}

export function prepareBatchImport(
  rows: RawImportRow[],
  tenantId: string
): BatchImportSummary {
  const seenPhones = new Set<string>();
  const dupMap = new Map<string, Array<{ name: string; row_index: number }>>();
  const validLeads: NormalizedImportLead[] = [];
  const counts = {
    total: rows.length,
    eligible: 0,
    review_required: 0,
    excluded: 0,
    duplicates: 0,
    invalid: 0,
  };
  const invalidDetails: Array<{ row_index: number; phone: string; name: string; error: string }> = [];

  for (const row of rows) {
    const res = evaluateImportRow(row, tenantId);
    if (!res.ok || !res.lead) {
      counts.invalid += 1;
      invalidDetails.push({ row_index: Number((row as any).sheet_row_index || 0), phone: String((row as any).Phone_number || (row as any).phone || ''), name: String((row as any).Lead_name || ''), error: res.error || 'invalid' });
      continue;
    }
    if (seenPhones.has(res.lead.Phone_number)) {
      counts.duplicates += 1;
      const lead = res.lead!;
      const arr = dupMap.get(lead.Phone_number) || [];
      const ri = Number((row as any).sheet_row_index || 0);
      if (!arr.find((x) => x.row_index === ri)) arr.push({ name: lead.Lead_name, row_index: ri });
      dupMap.set(lead.Phone_number, arr);
      continue;
    }
    dupMap.set(res.lead.Phone_number, [{ name: res.lead.Lead_name, row_index: Number((row as any).sheet_row_index || 0) }]);
    seenPhones.add(res.lead.Phone_number);
    validLeads.push(res.lead);
    if (res.lead.status === "new") counts.eligible += 1;
    else if (res.lead.status === "review_required") counts.review_required += 1;
    else if (res.lead.status === "excluded") counts.excluded += 1;
  }

  const duplicateGroups = [...dupMap.entries()].filter(([, n]) => n.length > 1).map(([Phone_number, rows]) => ({ Phone_number, names: rows.map((r) => r.name), rows }));
  return { validLeads, counts, duplicateGroups, invalidDetails } as any;
}
