import { NextResponse } from "next/server";
import { adminUnauthorized } from "@/lib/admin-auth";
import { rateLimit } from "@/lib/api-guard";
import { recordGrowthEvent } from "@/lib/growth-events";
import { isAutomationRequest } from "@/lib/request-auth";
import { socialRecommendations } from "@/lib/social/engine";
import { getSupabaseAdmin } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!isAutomationRequest(request)) return adminUnauthorized();
  const limited = rateLimit(request, "social-optimize", 20);
  if (limited) return limited;

  const supabase = getSupabaseAdmin();
  if (!supabase) return NextResponse.json({ ok: false, error: "Supabase is not configured." }, { status: 503 });

  const [drafts, scheduled, published, failed, skipped, metrics] = await Promise.all([
    supabase.from("social_posts").select("*", { count: "exact", head: true }).eq("status", "draft"),
    supabase.from("social_posts").select("*", { count: "exact", head: true }).eq("status", "scheduled"),
    supabase.from("social_posts").select("*", { count: "exact", head: true }).eq("status", "published"),
    supabase.from("social_posts").select("*", { count: "exact", head: true }).eq("status", "failed"),
    supabase.from("social_posts").select("*", { count: "exact", head: true }).eq("status", "skipped"),
    supabase.from("social_metrics").select("platform,impressions,engagements,clicks,shares,conversions").order("created_at", { ascending: false }).limit(200)
  ]);

  const firstError = [drafts, scheduled, published, failed, skipped, metrics].find((item) => item.error)?.error;
  if (firstError) return NextResponse.json({ ok: false, error: firstError.message }, { status: 500 });

  const totals = {
    drafts: drafts.count || 0,
    scheduled: scheduled.count || 0,
    published: published.count || 0,
    failed: failed.count || 0,
    skipped: skipped.count || 0,
    impressions: 0,
    engagements: 0,
    clicks: 0,
    shares: 0,
    conversions: 0
  };

  for (const row of metrics.data || []) {
    totals.impressions += row.impressions || 0;
    totals.engagements += row.engagements || 0;
    totals.clicks += row.clicks || 0;
    totals.shares += row.shares || 0;
    totals.conversions += row.conversions || 0;
  }

  const recommendations = socialRecommendations(totals);
  const summary = `Social snapshot: ${totals.drafts} drafts, ${totals.scheduled} scheduled, ${totals.published} published, ${totals.failed} failed, ${totals.clicks} clicks.`;
  const { data, error } = await supabase
    .from("social_optimization_reports")
    .insert({
      summary,
      best_hooks: [],
      best_topics: [],
      best_times: ["09:00", "12:00", "18:00"],
      recommendations,
      metrics: totals
    })
    .select("*")
    .single();

  if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });

  await recordGrowthEvent({ event: "social_optimization_report_created", source: "social-engine", subjectType: "social_report", subjectId: data.id, metadata: totals });
  return NextResponse.json({ ok: true, report: data });
}
