import { NextResponse } from "next/server";
import { adminUnauthorized } from "@/lib/admin-auth";
import { cleanText, rateLimit } from "@/lib/api-guard";
import { recordGrowthEvent } from "@/lib/growth-events";
import { isAutomationRequest } from "@/lib/request-auth";
import { publishWithOfficialApi, type PublishablePost } from "@/lib/social/publisher";
import { getSupabaseAdmin } from "@/lib/supabase";

export const dynamic = "force-dynamic";

type SocialPostRow = PublishablePost & {
  status: string;
};

async function publishOne(post: SocialPostRow) {
  const supabase = getSupabaseAdmin();
  if (!supabase) throw new Error("Supabase is not configured.");

  await supabase.from("social_posts").update({ status: "publishing", updated_at: new Date().toISOString() }).eq("id", post.id);
  const result = await publishWithOfficialApi(post);

  await supabase.from("social_publish_attempts").insert({
    social_post_id: post.id,
    platform: post.platform,
    status: result.status,
    external_post_id: result.externalPostId || null,
    response: result.response || {},
    error: result.error || null
  });

  const nextStatus = result.status === "success" ? "published" : result.status === "skipped" ? "skipped" : "failed";
  await supabase
    .from("social_posts")
    .update({
      status: nextStatus,
      published_at: result.status === "success" ? new Date().toISOString() : null,
      external_post_id: result.externalPostId || null,
      error: result.error || null,
      updated_at: new Date().toISOString()
    })
    .eq("id", post.id);

  await recordGrowthEvent({
    event: `social_publish_${result.status}`,
    source: "social-publisher",
    subjectType: "social_post",
    subjectId: post.id,
    metadata: { platform: post.platform, error: result.error }
  });

  return { id: post.id, platform: post.platform, ...result };
}

export async function POST(request: Request) {
  if (!isAutomationRequest(request)) return adminUnauthorized();
  const limited = rateLimit(request, "social-publish", 30);
  if (limited) return limited;

  const supabase = getSupabaseAdmin();
  if (!supabase) return NextResponse.json({ ok: false, error: "Supabase is not configured." }, { status: 503 });

  try {
    const body = await request.json().catch(() => ({}));
    const id = cleanText(body.id, 120);
    const publishDue = Boolean(body.due);
    const limit = Math.min(Number(body.limit || 5), 20);

    let query = supabase
      .from("social_posts")
      .select("id,platform,title,body,link_url,payload,status")
      .in("status", ["approved", "scheduled"])
      .limit(Number.isFinite(limit) ? limit : 5);

    if (id) query = query.eq("id", id);
    if (publishDue && !id) query = query.lte("scheduled_at", new Date().toISOString()).order("scheduled_at", { ascending: true });

    const { data, error } = await query;
    if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });

    const results = [];
    for (const post of (data || []) as SocialPostRow[]) {
      results.push(await publishOne(post));
    }

    return NextResponse.json({ ok: true, published: results.filter((item) => item.status === "success").length, processed: results.length, results });
  } catch (error) {
    return NextResponse.json({ ok: false, error: error instanceof Error ? error.message : "Social publishing failed." }, { status: 500 });
  }
}
