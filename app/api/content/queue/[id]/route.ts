import { NextResponse } from "next/server";
import { adminUnauthorized, isAdminRequest } from "@/lib/admin-auth";
import { cleanText } from "@/lib/api-guard";
import { recordGrowthEvent } from "@/lib/growth-events";
import { getSupabaseAdmin } from "@/lib/supabase";

type Props = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: Props) {
  if (!isAdminRequest(request)) return adminUnauthorized();

  const supabase = getSupabaseAdmin();
  if (!supabase) return NextResponse.json({ ok: false, error: "Supabase is not configured." }, { status: 503 });

  const { id } = await params;
  const body = await request.json();
  const status = cleanText(body.status, 40);
  const allowed = ["draft", "approved", "rejected", "scheduled", "published"];
  if (!allowed.includes(status)) return NextResponse.json({ ok: false, error: "Invalid status." }, { status: 400 });

  const updates: Record<string, string> = { status, updated_at: new Date().toISOString() };
  if (status === "approved") updates.approved_at = new Date().toISOString();
  if (status === "published") updates.published_at = new Date().toISOString();

  const { data, error } = await supabase
    .from("content_queue")
    .update(updates)
    .eq("id", id)
    .select("*")
    .single();

  if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  await recordGrowthEvent({ event: `content_${status}`, source: "admin", subjectType: "content_queue", subjectId: id });

  return NextResponse.json({ ok: true, item: data });
}
