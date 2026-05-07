import { getSupabaseAdmin } from "@/lib/supabase";
import { contentPack, dailySeoDrafts, detectSeedTrends, growthRecommendations, toolSharePack, type AutomationPipeline } from "@/lib/automation/generator";
import { recordGrowthEvent } from "@/lib/growth-events";

export type AutomationResult = {
  ok: boolean;
  pipeline: AutomationPipeline;
  summary: string;
  counts: Record<string, number>;
  error?: string;
};

type AutomationRunOptions = {
  jobId?: string;
  createJob?: boolean;
};

type SupabaseErrorLike = { message?: string; code?: string };

function isMissingTable(error: SupabaseErrorLike | null | undefined) {
  const message = error?.message || "";
  return message.includes("Could not find the table") || message.includes("does not exist");
}

function assertNoSupabaseError(error: SupabaseErrorLike | null | undefined, context: string) {
  if (error?.message) throw new Error(`${context}: ${error.message}`);
}

async function createJob(pipeline: AutomationPipeline, payload: Record<string, unknown>) {
  const supabase = getSupabaseAdmin();
  if (!supabase) return undefined;
  const { data, error } = await supabase
    .from("automation_jobs")
    .insert({ job_type: pipeline, status: "running", payload })
    .select("id")
    .single();
  if (isMissingTable(error)) return undefined;
  assertNoSupabaseError(error, "Unable to create automation job");
  return data?.id || undefined;
}

async function finishJob(id: string | undefined, status: "completed" | "failed", result: Record<string, unknown>, error?: string) {
  if (!id) return;
  const supabase = getSupabaseAdmin();
  if (!supabase) return;
  await supabase
    .from("automation_jobs")
    .update({ status, result, error: error || null, updated_at: new Date().toISOString() })
    .eq("id", id);
}

export async function runAutomationPipeline(
  pipeline: AutomationPipeline,
  payload: Record<string, unknown> = {},
  options: AutomationRunOptions = {}
): Promise<AutomationResult> {
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return { ok: false, pipeline, summary: "Supabase is not configured.", counts: {}, error: "missing_supabase" };
  }

  let jobId = options.jobId;

  try {
    if (options.createJob === false && jobId) {
      const { error } = await supabase
        .from("automation_jobs")
        .update({ status: "running", updated_at: new Date().toISOString() })
        .eq("id", jobId);
      if (!isMissingTable(error)) assertNoSupabaseError(error, "Unable to mark automation job running");
    } else {
      jobId = await createJob(pipeline, payload);
    }

    const counts: Record<string, number> = {};

    if (pipeline === "trend-scan" || pipeline === "full-cycle") {
      const trends = detectSeedTrends(Number(payload.limit || 8));
      for (const trend of trends) {
        const { error } = await supabase.from("trend_topics").upsert(
          {
            source: trend.source,
            topic: trend.topic,
            cluster: trend.cluster,
            signal_score: trend.signalScore,
            status: "new",
            metadata: trend.metadata
          },
          { onConflict: "source,topic" }
        );
        if (isMissingTable(error)) {
          await recordGrowthEvent({
            event: "automation_trend_topic_detected",
            source: "automation",
            subjectType: "trend_topic",
            subjectId: trend.topic,
            metadata: trend
          });
        } else {
          assertNoSupabaseError(error, "Unable to save trend topic");
        }
      }
      counts.trends = trends.length;
      await recordGrowthEvent({ event: "automation_trends_detected", source: "automation", subjectType: "pipeline", subjectId: pipeline, metadata: { count: trends.length } });
    }

    if (pipeline === "content-cycle" || pipeline === "full-cycle") {
      const topic = String(payload.topic || "ATS score checker India");
      const cluster = String(payload.cluster || "ai-careers");
      const assets = contentPack(topic, cluster);
      for (const asset of assets) {
        const { error } = await supabase.from("content_assets").insert({
          status: "draft",
          asset_type: asset.asset_type,
          cluster,
          title: asset.title,
          body: asset.body,
          target_channel: asset.target_channel,
          payload: asset.payload
        });
        if (isMissingTable(error)) {
          const { error: fallbackError } = await supabase.from("content_queue").insert({
            status: "draft",
            content_type: asset.asset_type,
            topic: asset.title,
            target_channel: asset.target_channel,
            payload: { body: asset.body, cluster, ...asset.payload }
          });
          assertNoSupabaseError(fallbackError, "Unable to save fallback content queue item");
        } else {
          assertNoSupabaseError(error, "Unable to save content asset");
        }
      }
      counts.content_assets = assets.length;
      await recordGrowthEvent({ event: "automation_content_assets_created", source: "automation", subjectType: "pipeline", subjectId: pipeline, metadata: { topic, count: assets.length } });
    }

    if (pipeline === "seo-daily" || pipeline === "full-cycle") {
      const drafts = dailySeoDrafts(Number(payload.limit || 8));
      for (const draft of drafts) {
        const { error } = await supabase.from("seo_page_drafts").upsert(draft, { onConflict: "slug" });
        if (isMissingTable(error)) {
          const { error: fallbackError } = await supabase.from("seo_pages").upsert(
            {
              slug: draft.slug,
              cluster: draft.cluster,
              keyword: draft.keyword,
              title: draft.title,
              description: draft.description,
              status: "draft",
              payload: {
                outline: draft.outline,
                faqs: draft.faqs,
                internal_links: draft.internal_links,
                quality_score: draft.quality_score
              }
            },
            { onConflict: "slug" }
          );
          assertNoSupabaseError(fallbackError, "Unable to save fallback SEO page");
        } else {
          assertNoSupabaseError(error, "Unable to save SEO draft");
        }
      }
      counts.seo_drafts = drafts.length;
      await recordGrowthEvent({ event: "automation_seo_drafts_created", source: "automation", subjectType: "pipeline", subjectId: pipeline, metadata: { count: drafts.length } });
    }

    if (pipeline === "tool-distribution" || pipeline === "full-cycle") {
      const { data: results, error } = await supabase.from("tool_results").select("id,tool_name,output").order("created_at", { ascending: false }).limit(Number(payload.limit || 5));
      assertNoSupabaseError(error, "Unable to load tool results");
      let created = 0;
      for (const result of results || []) {
        const pack = toolSharePack(result.tool_name, result.output);
        const { error: insertError } = await supabase.from("tool_share_assets").insert({
          tool_result_id: result.id,
          status: "draft",
          linkedin_copy: pack.linkedin_copy,
          whatsapp_copy: pack.whatsapp_copy,
          tweet_thread: pack.tweet_thread,
          image_prompt: pack.image_prompt,
          payload: pack
        });
        if (isMissingTable(insertError)) {
          const { error: fallbackError } = await supabase.from("content_queue").insert({
            status: "draft",
            content_type: "tool_share_asset",
            topic: `${result.tool_name} share pack`,
            target_channel: "multi-channel",
            payload: { tool_result_id: result.id, ...pack }
          });
          assertNoSupabaseError(fallbackError, "Unable to save fallback tool share asset");
        } else {
          assertNoSupabaseError(insertError, "Unable to save tool share asset");
        }
        created += 1;
      }
      counts.tool_share_assets = created;
      await recordGrowthEvent({ event: "automation_tool_share_assets_created", source: "automation", subjectType: "pipeline", subjectId: pipeline, metadata: { count: created } });
    }

    if (pipeline === "analytics-nightly" || pipeline === "full-cycle") {
      const [leads, events, toolResults, contentAssets, seoDrafts] = await Promise.all([
        supabase.from("leads").select("*", { count: "exact", head: true }),
        supabase.from("growth_events").select("*", { count: "exact", head: true }),
        supabase.from("tool_results").select("*", { count: "exact", head: true }),
        supabase.from("content_assets").select("*", { count: "exact", head: true }),
        supabase.from("seo_page_drafts").select("*", { count: "exact", head: true })
      ]);
      assertNoSupabaseError(leads.error, "Unable to count leads");
      assertNoSupabaseError(events.error, "Unable to count growth events");
      assertNoSupabaseError(toolResults.error, "Unable to count tool results");
      let contentAssetCount = contentAssets.count || 0;
      let seoDraftCount = seoDrafts.count || 0;
      if (isMissingTable(contentAssets.error)) {
        const fallback = await supabase.from("content_queue").select("*", { count: "exact", head: true });
        assertNoSupabaseError(fallback.error, "Unable to count fallback content queue");
        contentAssetCount = fallback.count || 0;
      } else {
        assertNoSupabaseError(contentAssets.error, "Unable to count content assets");
      }
      if (isMissingTable(seoDrafts.error)) {
        const fallback = await supabase.from("seo_pages").select("*", { count: "exact", head: true });
        assertNoSupabaseError(fallback.error, "Unable to count fallback SEO pages");
        seoDraftCount = fallback.count || 0;
      } else {
        assertNoSupabaseError(seoDrafts.error, "Unable to count SEO drafts");
      }
      const metrics = {
        leads: leads.count || 0,
        events: events.count || 0,
        tool_results: toolResults.count || 0,
        content_assets: contentAssetCount,
        seo_drafts: seoDraftCount
      };
      const recommendations = growthRecommendations(metrics);
      const reportSummary = `Growth snapshot: ${metrics.leads} leads, ${metrics.tool_results} tool results, ${metrics.content_assets} content assets, ${metrics.seo_drafts} SEO drafts.`;
      const { error } = await supabase.from("growth_reports").insert({
        summary: reportSummary,
        recommendations,
        metrics
      });
      if (!isMissingTable(error)) assertNoSupabaseError(error, "Unable to save growth report");
      counts.growth_reports = 1;
      await recordGrowthEvent({
        event: "automation_growth_report_created",
        source: "automation",
        subjectType: "pipeline",
        subjectId: pipeline,
        metadata: { metrics, recommendations, summary: reportSummary }
      });
    }

    const summary = `Automation pipeline ${pipeline} completed.`;
    await finishJob(jobId, "completed", { counts, summary });
    return { ok: true, pipeline, summary, counts };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Automation failed.";
    await finishJob(jobId, "failed", {}, message);
    return { ok: false, pipeline, summary: message, counts: {}, error: message };
  }
}
