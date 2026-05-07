import { getSupabaseAdmin } from "@/lib/supabase";

export type GrowthEventInput = {
  event: string;
  source?: string;
  subjectType?: string;
  subjectId?: string;
  leadId?: string;
  sessionId?: string;
  metadata?: Record<string, unknown>;
};

export async function recordGrowthEvent(input: GrowthEventInput) {
  const supabase = getSupabaseAdmin();
  if (!supabase) return { stored: false };

  const { error } = await supabase.from("growth_events").insert({
    event: input.event,
    source: input.source || "website",
    subject_type: input.subjectType || null,
    subject_id: input.subjectId || null,
    lead_id: input.leadId || null,
    session_id: input.sessionId || null,
    metadata: input.metadata || {}
  });

  if (error) return { stored: false, error: error.message };
  return { stored: true };
}

export function eventSessionId() {
  return globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}
