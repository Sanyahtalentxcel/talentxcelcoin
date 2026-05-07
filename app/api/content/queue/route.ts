import { NextResponse } from "next/server";
import { adminUnauthorized, isAdminRequest } from "@/lib/admin-auth";
import { cleanText, rateLimit } from "@/lib/api-guard";
import { repurposeContent } from "@/lib/growth-machine";
import { recordGrowthEvent } from "@/lib/growth-events";
import { getSupabaseAdmin } from "@/lib/supabase";

export async function GET(request: Request) {
  if (!isAdminRequest(request)) return adminUnauthorized();
  const supabase = getSupabaseAdmin();
  if (!supabase) return NextResponse.json({ ok: false, error: "Supabase is not configured." }, { status: 503 });

  const { data, error } = await supabase
    .from("content_queue")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(50);

  if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true, items: data || [] });
}

export async function POST(request: Request) {
  if (!isAdminRequest(request)) return adminUnauthorized();
  const limited = rateLimit(request, "content-queue", 20);
  if (limited) return limited;

  const supabase = getSupabaseAdmin();
  if (!supabase) return NextResponse.json({ ok: false, error: "Supabase is not configured." }, { status: 503 });

  const body = await request.json();
  const topic = cleanText(body.topic, 300);
  const contentType = cleanText(body.contentType || "repurposed-pack", 120);
  const targetChannel = cleanText(body.targetChannel || "multi-channel", 120);
  if (!topic) return NextResponse.json({ ok: false, error: "Topic is required." }, { status: 400 });

  const payload = repurposeContent(topic);
  const { data, error } = await supabase
    .from("content_queue")
    .insert({
      status: "draft",
      content_type: contentType,
      topic,
      target_channel: targetChannel,
      payload
    })
    .select("*")
    .single();

  if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  await recordGrowthEvent({ event: "content_draft_created", source: "admin", subjectType: "content_queue", subjectId: data.id, metadata: { topic, targetChannel } });

  return NextResponse.json({ ok: true, item: data });
}
