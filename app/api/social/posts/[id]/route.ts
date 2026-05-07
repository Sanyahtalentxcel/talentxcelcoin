import { NextResponse } from "next/server";
import { adminUnauthorized } from "@/lib/admin-auth";
import { cleanText } from "@/lib/api-guard";
import { recordGrowthEvent } from "@/lib/growth-events";
import { isAutomationRequest } from "@/lib/request-auth";
import { getSupabaseAdmin } from "@/lib/supabase";

type Props = { params: Promise<{ id: string }> };

const allowed = ["draft", "needs_approval", "approved", "scheduled", "publishing", "published", "failed", "skipped"];

export async function PATCH(request: Request, { params }: Props) {
  if (!isAutomationRequest(request)) return adminUnauthorized();

  const supabase = getSupabaseAdmin();
  if (!supabase) return NextResponse.json({ ok: false, error: "Supabase is not configured." }, { status: 503 });

  const { id } = await params;
  const body = await request.json();
  const status = cleanText(body.status, 40);
  if (!allowed.includes(status)) return NextResponse.json({ ok: false, error: "Invalid status." }, { status: 400 });

  const updates: Record<string, unknown> = { status, updated_at: new Date().toISOString() };
  if (status === "scheduled") updates.scheduled_at = cleanText(body.scheduledAt, 80) || new Date(Date.now() + 60 * 60 * 1000).toISOString();
  if (status === "published") updates.published_at = new Date().toISOString();
  if (body.body) updates.body = cleanText(body.body, 4000);
  if (body.title) updates.title = cleanText(body.title, 220);

  const { data, error } = await supabase.from("social_posts").update(updates).eq("id", id).select("*").single();
  if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });

  await recordGrowthEvent({ event: `social_post_${status}`, source: "social-admin", subjectType: "social_post", subjectId: id });
  return NextResponse.json({ ok: true, item: data });
}
