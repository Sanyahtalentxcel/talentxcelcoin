import { Queue } from "bullmq";
import { getSupabaseAdmin } from "@/lib/supabase";

export const socialQueueNames = [
  "content-generation",
  "social-repurposing",
  "image-generation",
  "publishing",
  "analytics-ingestion",
  "trend-detection",
  "optimization"
] as const;

export type SocialQueueName = typeof socialQueueNames[number];

const queues = new Map<SocialQueueName, Queue>();

function queueFor(name: SocialQueueName) {
  if (!process.env.REDIS_URL) return null;
  const existing = queues.get(name);
  if (existing) return existing;
  const queue = new Queue(`talentxcel-${name}`, { connection: { url: process.env.REDIS_URL } });
  queues.set(name, queue);
  return queue;
}

export async function enqueueSocialJob(name: SocialQueueName, payload: Record<string, unknown>, delayMs = 0) {
  const redisQueue = queueFor(name);
  if (redisQueue) {
    const job = await redisQueue.add(name, payload, {
      delay: delayMs,
      attempts: 3,
      backoff: { type: "exponential", delay: 30_000 },
      removeOnComplete: 250,
      removeOnFail: 250
    });
    return { backend: "bullmq", id: String(job.id), queue: name };
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) return { backend: "none", id: null, queue: name };
  const { data } = await supabase
    .from("automation_jobs")
    .insert({
      job_type: `social:${name}`,
      status: "queued",
      run_after: new Date(Date.now() + delayMs).toISOString(),
      payload
    })
    .select("id")
    .single();

  return { backend: "supabase", id: data?.id || null, queue: name };
}
