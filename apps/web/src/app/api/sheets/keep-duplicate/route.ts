import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { fetchSheetTable, deleteSheetRows, sheetLeadRowsFromTable } from "../../../../lib/sheetSync";
import { normalizePhoneE164 } from "../../../../lib/leadImport";
import { parseGoogleSheetUrl } from "../../../../lib/sheetSyncCore.mjs";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
// LOGIC: Tum chunoge Keep kaunsa hai, system baaki ko Sheet + Dashboard dono se AUTO delete karega
export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({} as any));
    const sheet_url = String(body.sheet_url || "");
    const phoneRaw = String(body.Phone_number || body.phone || "");
    const keepName = String(body.keep_name || "").trim();
    const keepRowIndex = Number(body.keep_row_index || 0);
    if (!sheet_url || !phoneRaw || (!keepName && !keepRowIndex)) return NextResponse.json({ error: "sheet_url, Phone_number, keep_name/keep_row_index chahiye" }, { status: 400 });
    const token = String(request.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
    if (!supabaseUrl || !supabaseKey) return NextResponse.json({ error: "Supabase not configured" }, { status: 500 });
    const supabase = createClient(supabaseUrl, supabaseKey, { global: { headers: { Authorization: `Bearer ${token}` } } });
    const { data: userData } = await supabase.auth.getUser(token);
    if (!userData?.user) return NextResponse.json({ error: "Invalid session" }, { status: 401 });
    const { data: membership } = await supabase.from("users").select("tenant_id").eq("id", userData.user.id).maybeSingle();
    const tenantId = (membership as any)?.tenant_id || "";
    if (!tenantId) return NextResponse.json({ error: "Tenant not found" }, { status: 403 });
    const phone = normalizePhoneE164(phoneRaw);
    if (!phone) return NextResponse.json({ error: "Invalid phone" }, { status: 400 });
    // Sheet se saari rows lao, isi phone wali chhano
    const table = await fetchSheetTable(sheet_url);
    if (!table.ok) return NextResponse.json({ error: table.error }, { status: 400 });
    const sheetRows = sheetLeadRowsFromTable(table.rows);
    const samePhone = sheetRows.filter((r: any) => normalizePhoneE164(r.Phone_number || r.phone || "") === phone);
    if (samePhone.length <= 1) return NextResponse.json({ ok: true, deleted: 0, message: "Duplicate hi nahi hai" });
    const keepRow = (keepRowIndex ? samePhone.find((r: any) => Number(r.sheet_row_index) === keepRowIndex) : samePhone.find((r: any) => String(r.Lead_name || "").trim() === keepName)) || samePhone[0];
    const finalKeepName = String((keepRow as any).Lead_name || keepName);
    const deleteRows = samePhone.filter((r: any) => r !== keepRow).map((r: any) => Number(r.sheet_row_index)).filter((n) => Number.isInteger(n) && n >= 2);
    // Sheet se delete — neeche se upar, deleteSheetRows me hi hota hai
    let sheetDeleted = 0;
    if (deleteRows.length > 0) {
      const ref = parseGoogleSheetUrl(sheet_url);
      if (!ref) return NextResponse.json({ error: "Invalid sheet URL" }, { status: 400 });
      const del = await deleteSheetRows(ref, deleteRows);
      if (!del.ok) return NextResponse.json({ error: del.error }, { status: 500 });
      sheetDeleted = deleteRows.length;
    }
    // Naya row index — upar wali delete hui to neeche wali upar khisak jayegi
    const deletedAbove = deleteRows.filter((n) => n < Number((keepRow as any).sheet_row_index)).length;
    const newRowIndex = Number((keepRow as any).sheet_row_index) - deletedAbove;
    // Dashboard (Supabase) se — isi phone ke saare leads me se Keep wale ka naam rakho, baaki delete karo
    const { data: leads } = await supabase.from("leads").select("id, Lead_name").eq("tenant_id", tenantId).eq("Phone_number", phone);
    const list = (leads || []) as Array<{ id: string; Lead_name: string }>;
    let keepLead = list[0]; // Sheet Row number se Keep hua hai, DB me naam finalKeepName se update hoga
    if (keepLead) {
      await supabase.from("leads").update({ Lead_name: finalKeepName, sheet_id: table.ref.sheetId, sheet_row_index: newRowIndex }).eq("id", keepLead.id).eq("tenant_id", tenantId);
      const others = list.filter((l) => l.id !== keepLead.id);
      for (const o of others) await supabase.from("leads").delete().eq("id", o.id).eq("tenant_id", tenantId);
    }
    return NextResponse.json({ ok: true, kept: finalKeepName, kept_row: newRowIndex, deleted_sheet_rows: sheetDeleted, deleted_leads: Math.max(0, list.length - 1) });
  } catch (e: any) { return NextResponse.json({ error: e?.message || "keep failed" }, { status: 500 }); }
}
