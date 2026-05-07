import { Queue } from "bullmq";
import { getSupabaseAdmin } from "@/lib/supabase";
import type { AutomationPipeline } from "@/lib/automation/generator";

let queue: Queue | null = null;

function getQueue() {
  if (!process.env.REDIS_URL) return null;
  if (!queue) {
    queue = new Queue("talentxcel-growth", {
      connection: { url: process.env.REDIS_URL }
    });
  }
  return queue;
}

export async function enqueueAutomation(pipeline: AutomationPipeline, payload: Record<string, unknown> = {}, delayMs = 0) {
  const redisQueue = getQueue();
  if (redisQueue) {
    const job = await redisQueue.add(pipeline, payload, {
      delay: delayMs,
      attempts: 3,
      backoff: { type: "exponential", delay: 30_000 },
      removeOnComplete: 100,
      removeOnFail: 100
    });
    return { backend: "bullmq", id: String(job.id) };
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) return { backend: "none", id: null };
  const { data } = await supabase
    .from("automation_jobs")
    .insert({
      job_type: pipeline,
      status: "queued",
      run_after: new Date(Date.now() + delayMs).toISOString(),
      payload
    })
    .select("id")
    .single();

  return { backend: "supabase", id: data?.id || null };
}
