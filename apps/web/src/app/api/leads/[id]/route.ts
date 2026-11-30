import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
export const dynamic = "force-dynamic";
function readBearerToken(request: Request): string {
  const header = request.headers.get("authorization") ?? "";
  const match = header.match(/^Bearer\s+(.+)$/i);
  return match ? match[1].trim() : "";
}
async function getTenant(request: Request) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  if (!supabaseUrl || !supabaseAnonKey) return { error: "Supabase is not configured" };
  const token = readBearerToken(request);
  if (!token) return { error: "Unauthorized session" };
  const supabase = createClient(supabaseUrl, supabaseAnonKey, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false }, global: { headers: { Authorization: `Bearer ${token}` } } });
  const { data: userData, error: userError } = await supabase.auth.getUser(token);
  if (userError || !userData?.user) return { error: "Invalid user session" };
  const { data: membership } = await supabase.from("users").select("tenant_id").eq("id", userData.user.id).maybeSingle();
  if (!membership?.tenant_id) return { error: "No tenant found" };
  return { supabase, tenant_id: membership.tenant_id };
}
export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const auth: any = await getTenant(request);
  if (auth.error) return NextResponse.json({ error: auth.error }, { status: 401 });
  const { id } = await params;
  const { error } = await auth.supabase.from("leads").delete().eq("id", id).eq("tenant_id", auth.tenant_id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const auth: any = await getTenant(request);
  if (auth.error) return NextResponse.json({ error: auth.error }, { status: 401 });
  const body = await request.json();
  const patch: any = {};
  if (body.status) patch.status = body.status;
  if (body.call_outcome) patch.call_outcome = body.call_outcome;
  if (body.ai_summary) patch.ai_summary = body.ai_summary;
  if (body.callback_datetime) patch.callback_datetime = body.callback_datetime;
  const { id } = await params;
  const { error } = await auth.supabase.from("leads").update(patch).eq("id", id).eq("tenant_id", auth.tenant_id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
