"use client";

import { useMemo, useState } from "react";
import { Activity, Bot, Clock, Play, RefreshCw, Share2, Sparkles } from "lucide-react";

type Pipeline = "trend-scan" | "content-cycle" | "seo-daily" | "analytics-nightly" | "tool-distribution" | "full-cycle";

type AutomationCounts = {
  automationJobs: number;
  trends: number;
  contentAssets: number;
  seoDrafts: number;
  toolShareAssets: number;
  growthReports: number;
};

type GrowthReport = {
  summary: string;
  recommendations: string[];
};

type Props = {
  enabled: boolean;
  schemaReady: boolean;
  counts: AutomationCounts;
  latestReport?: GrowthReport | null;
};

const actions: Array<{
  pipeline: Pipeline;
  title: string;
  schedule: string;
  icon: typeof Bot;
  payload: Record<string, unknown>;
}> = [
  {
    pipeline: "trend-scan",
    title: "Trend scan",
    schedule: "Every 30 min",
    icon: Activity,
    payload: { limit: 8 }
  },
  {
    pipeline: "content-cycle",
    title: "Content cycle",
    schedule: "Every 2 hours",
    icon: Sparkles,
    payload: { topic: "ATS score checker India", cluster: "ai-careers" }
  },
  {
    pipeline: "seo-daily",
    title: "SEO daily",
    schedule: "Daily",
    icon: Bot,
    payload: { limit: 8 }
  },
  {
    pipeline: "tool-distribution",
    title: "Tool share assets",
    schedule: "Hourly",
    icon: Share2,
    payload: { limit: 5 }
  },
  {
    pipeline: "analytics-nightly",
    title: "Nightly report",
    schedule: "Nightly",
    icon: Clock,
    payload: {}
  },
  {
    pipeline: "full-cycle",
    title: "Full controlled cycle",
    schedule: "Manual",
    icon: RefreshCw,
    payload: { limit: 6, topic: "AI resume builder for students", cluster: "ai-careers" }
  }
];

export function AdminAutomationPanel({ enabled, schemaReady, counts, latestReport }: Props) {
  const [running, setRunning] = useState<Pipeline | null>(null);
  const [message, setMessage] = useState<string>("");
  const [lastCounts, setLastCounts] = useState<Record<string, number> | null>(null);

  const inventory = useMemo(
    () => [
      ["Jobs", counts.automationJobs],
      ["Trends", counts.trends],
      ["Content assets", counts.contentAssets],
      ["SEO drafts", counts.seoDrafts],
      ["Share packs", counts.toolShareAssets],
      ["Reports", counts.growthReports]
    ],
    [counts]
  );

  async function runPipeline(pipeline: Pipeline, payload: Record<string, unknown>) {
    setRunning(pipeline);
    setMessage("");
    setLastCounts(null);

    try {
      const response = await fetch("/api/automation/trigger", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ pipeline, payload, mode: "run" })
      });
      const data = await response.json();
      if (!response.ok || !data.ok) throw new Error(data.error || data.summary || "Pipeline failed.");
      setMessage(data.summary || `${pipeline} completed.`);
      setLastCounts(data.counts || {});
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Automation failed.");
    } finally {
      setRunning(null);
    }
  }

  return (
    <section className="glass rounded-xl p-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <Bot className="text-electric" />
            <h2 className="text-2xl font-semibold">Autonomous growth engine</h2>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-white/60">
            Controlled automation for trend capture, draft generation, SEO expansion, tool-share assets, and nightly growth decisions.
          </p>
        </div>
        <span className={`rounded-md px-3 py-2 text-xs font-black ${enabled ? "bg-signal/15 text-signal" : "bg-ember/15 text-ember"}`}>
          {enabled && schemaReady ? "Live draft-first mode" : enabled ? "Compatibility mode" : "Supabase pending"}
        </span>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
        {inventory.map(([label, value]) => (
          <div key={label as string} className="rounded-lg border border-white/10 bg-white/7 p-3">
            <p className="text-2xl font-black">{value as number}</p>
            <p className="mt-1 text-xs text-white/52">{label as string}</p>
          </div>
        ))}
      </div>

      <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {actions.map((action) => {
          const Icon = action.icon;
          const disabled = !enabled || running !== null;
          return (
            <button
              key={action.pipeline}
              type="button"
              disabled={disabled}
              onClick={() => runPipeline(action.pipeline, action.payload)}
              className="group rounded-lg border border-white/10 bg-white/7 p-4 text-left transition hover:border-electric/40 hover:bg-white/12 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <div className="flex items-start justify-between gap-3">
                <Icon className="mt-1 text-electric" size={20} />
                <Play className="text-white/40 transition group-hover:text-signal" size={18} />
              </div>
              <p className="mt-3 font-semibold">{action.title}</p>
              <p className="mt-1 text-xs text-white/52">{action.schedule}</p>
              <p className="mt-2 text-xs text-white/40">{action.pipeline}</p>
            </button>
          );
        })}
      </div>

      {message ? (
        <div className="mt-5 rounded-lg border border-white/10 bg-white/7 p-4 text-sm leading-6 text-white/70">
          <p className="font-semibold text-white">{message}</p>
          {lastCounts ? (
            <p className="mt-2 text-white/52">
              {Object.entries(lastCounts).map(([key, value]) => `${key}: ${value}`).join(" | ")}
            </p>
          ) : null}
        </div>
      ) : null}

      {latestReport ? (
        <div className="mt-5 rounded-lg border border-white/10 bg-white/7 p-4">
          <p className="font-semibold">{latestReport.summary}</p>
          <div className="mt-3 grid gap-2 md:grid-cols-2">
            {latestReport.recommendations.slice(0, 4).map((item) => (
              <p key={item} className="rounded-md bg-black/20 p-3 text-xs leading-5 text-white/58">
                {item}
              </p>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}
