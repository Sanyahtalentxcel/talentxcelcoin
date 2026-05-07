import { NextResponse } from "next/server";
import { adminUnauthorized } from "@/lib/admin-auth";
import { cleanText, rateLimit } from "@/lib/api-guard";
import { recordGrowthEvent } from "@/lib/growth-events";
import { isAutomationRequest } from "@/lib/request-auth";
import { founderUpdatePack, nextScheduleAt, repurposeForSocial } from "@/lib/social/engine";
import { getSupabaseAdmin } from "@/lib/supabase";

export const dynamic = "force-dynamic";

function isMissingTable(message = "") {
  return message.includes("Could not find the table") || message.includes("does not exist");
}

export async function POST(request: Request) {
  if (!isAutomationRequest(request)) return adminUnauthorized();
  const limited = rateLimit(request, "social-repurpose", 30);
  if (limited) return limited;

  const supabase = getSupabaseAdmin();
  if (!supabase) return NextResponse.json({ ok: false, error: "Supabase is not configured." }, { status: 503 });

  try {
    const body = await request.json();
    const mode = cleanText(body.mode || "source", 50);
    const shouldSchedule = Boolean(body.schedule);
    const sourceType = cleanText(body.sourceType || mode, 80);
    const sourceId = cleanText(body.sourceId, 120);
    const title = cleanText(body.title || "TalentXcel autonomous growth update", 220);
    const sourceBody = cleanText(body.body || body.content || title, 4000);
    const sourceUrl = cleanText(body.url, 500);
    const topic = cleanText(body.topic || title, 220);

    const drafts = mode === "founder-update"
      ? founderUpdatePack()
      : repurposeForSocial({ sourceType, sourceId, title, body: sourceBody, url: sourceUrl, topic });

    const rows = drafts.map((draft, index) => ({
      source_type: sourceType,
      source_id: sourceId || null,
      platform: draft.platform,
      channel_url: null,
      content_type: draft.content_type,
      title: draft.title,
      body: draft.body,
      media_prompt: draft.media_prompt || null,
      link_url: draft.link_url || sourceUrl || null,
      status: shouldSchedule ? "scheduled" : "draft",
      scheduled_at: shouldSchedule ? nextScheduleAt(index) : null,
      quality_score: draft.quality_score,
      hook_score: draft.hook_score,
      payload: draft.payload
    }));

    const { data, error } = await supabase.from("social_posts").insert(rows).select("*");
    if (error) {
      if (!isMissingTable(error.message)) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });

      const fallbackRows = rows.map((row) => ({
        status: "draft",
        content_type: `social_${row.platform}_${row.content_type}`,
        topic: row.title,
        target_channel: row.platform,
        payload: {
          body: row.body,
          media_prompt: row.media_prompt,
          link_url: row.link_url,
          scheduled_at: row.scheduled_at,
          quality_score: row.quality_score,
          hook_score: row.hook_score,
          social_engine_fallback: true,
          ...row.payload
        }
      }));

      const { data: fallbackData, error: fallbackError } = await supabase.from("content_queue").insert(fallbackRows).select("*");
      if (fallbackError) return NextResponse.json({ ok: false, error: fallbackError.message }, { status: 500 });

      await recordGrowthEvent({
        event: "social_repurpose_pack_created_fallback",
        source: "social-engine",
        subjectType: sourceType,
        subjectId: sourceId || title,
        metadata: { count: fallbackRows.length, scheduled: shouldSchedule }
      });

      return NextResponse.json({ ok: true, fallback: true, count: fallbackData?.length || 0, items: fallbackData || [] });
    }

    await recordGrowthEvent({
      event: "social_repurpose_pack_created",
      source: "social-engine",
      subjectType: sourceType,
      subjectId: sourceId || title,
      metadata: { count: rows.length, scheduled: shouldSchedule }
    });

    return NextResponse.json({ ok: true, count: data?.length || 0, items: data || [] });
  } catch (error) {
    return NextResponse.json({ ok: false, error: error instanceof Error ? error.message : "Social repurpose failed." }, { status: 500 });
  }
}
