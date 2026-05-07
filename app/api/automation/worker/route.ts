import { NextResponse } from "next/server";
import { adminUnauthorized } from "@/lib/admin-auth";
import { cleanText, rateLimit } from "@/lib/api-guard";
import { runAutomationPipeline } from "@/lib/automation/runner";
import type { AutomationPipeline } from "@/lib/automation/generator";
import { isAutomationRequest } from "@/lib/request-auth";
import { getSupabaseAdmin } from "@/lib/supabase";

export const dynamic = "force-dynamic";

const pipelines: AutomationPipeline[] = [
  "trend-scan",
  "content-cycle",
  "seo-daily",
  "analytics-nightly",
  "tool-distribution",
  "full-cycle"
];

type QueuedJob = {
  id: string;
  job_type: string;
  payload: Record<string, unknown> | null;
};

function isPipeline(value: string): value is AutomationPipeline {
  return pipelines.includes(value as AutomationPipeline);
}

async function processQueuedJobs(request: Request) {
  if (!isAutomationRequest(request)) return adminUnauthorized();
  const limited = rateLimit(request, "automation-worker", 20);
  if (limited) return limited;

  const supabase = getSupabaseAdmin();
  if (!supabase) return NextResponse.json({ ok: false, error: "Supabase is not configured." }, { status: 503 });

  const limit = Math.min(Number(new URL(request.url).searchParams.get("limit") || 5), 20);
  const { data, error } = await supabase
    .from("automation_jobs")
    .select("id,job_type,payload")
    .eq("status", "queued")
    .lte("run_after", new Date().toISOString())
    .order("run_after", { ascending: true })
    .limit(Number.isFinite(limit) ? limit : 5);

  if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });

  const results = [];
  for (const job of (data || []) as QueuedJob[]) {
    const jobType = cleanText(job.job_type, 80);
    if (!isPipeline(jobType)) {
      await supabase
        .from("automation_jobs")
        .update({ status: "failed", error: "Invalid pipeline", updated_at: new Date().toISOString() })
        .eq("id", job.id);
      results.push({ id: job.id, ok: false, error: "Invalid pipeline" });
      continue;
    }

    const result = await runAutomationPipeline(jobType, job.payload || {}, { jobId: job.id, createJob: false });
    results.push({ id: job.id, ...result });
  }

  return NextResponse.json({ ok: true, processed: results.length, results });
}

export async function GET(request: Request) {
  return processQueuedJobs(request);
}

export async function POST(request: Request) {
  return processQueuedJobs(request);
}
