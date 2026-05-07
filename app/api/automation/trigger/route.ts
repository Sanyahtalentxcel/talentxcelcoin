import { NextResponse } from "next/server";
import { adminUnauthorized } from "@/lib/admin-auth";
import { cleanText, rateLimit } from "@/lib/api-guard";
import { enqueueAutomation } from "@/lib/automation/queue";
import { runAutomationPipeline } from "@/lib/automation/runner";
import type { AutomationPipeline } from "@/lib/automation/generator";
import { isAutomationRequest } from "@/lib/request-auth";

export const dynamic = "force-dynamic";

const pipelines: AutomationPipeline[] = [
  "trend-scan",
  "content-cycle",
  "seo-daily",
  "analytics-nightly",
  "tool-distribution",
  "full-cycle"
];

function parsePipeline(value: unknown): AutomationPipeline | null {
  const pipeline = cleanText(value, 80) as AutomationPipeline;
  return pipelines.includes(pipeline) ? pipeline : null;
}

export async function GET(request: Request) {
  if (!isAutomationRequest(request)) return adminUnauthorized();
  return NextResponse.json({
    ok: true,
    pipelines,
    schedules: {
      "trend-scan": "Every 30 minutes",
      "content-cycle": "Every 2 hours",
      "seo-daily": "Daily",
      "tool-distribution": "Every hour",
      "analytics-nightly": "Nightly"
    }
  });
}

export async function POST(request: Request) {
  if (!isAutomationRequest(request)) return adminUnauthorized();
  const limited = rateLimit(request, "automation-trigger", 30);
  if (limited) return limited;

  try {
    const body = await request.json();
    const pipeline = parsePipeline(body.pipeline);
    if (!pipeline) return NextResponse.json({ ok: false, error: "Invalid automation pipeline." }, { status: 400 });

    const payload = typeof body.payload === "object" && body.payload ? body.payload as Record<string, unknown> : {};
    const mode = cleanText(body.mode || "run", 40);
    const delayMs = Number(body.delayMs || 0);

    if (mode === "enqueue") {
      const queued = await enqueueAutomation(pipeline, payload, Number.isFinite(delayMs) ? delayMs : 0);
      return NextResponse.json({ ok: true, pipeline, queued });
    }

    const result = await runAutomationPipeline(pipeline, payload);
    return NextResponse.json(result, { status: result.ok ? 200 : 500 });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : "Automation trigger failed." },
      { status: 500 }
    );
  }
}
