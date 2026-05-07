"use client";

import { useState } from "react";
import { BarChart3, Check, Clock, Megaphone, Play, RefreshCw, Sparkles, X } from "lucide-react";

export type SocialPostItem = {
  id: string;
  created_at: string;
  platform: string;
  content_type: string;
  title: string;
  status: string;
  scheduled_at?: string | null;
  error?: string | null;
};

export type SocialCounts = {
  posts: number;
  drafts: number;
  scheduled: number;
  published: number;
  failed: number;
  reports: number;
};

export type SocialReport = {
  summary: string;
  recommendations: string[];
};

type Props = {
  enabled: boolean;
  schemaReady: boolean;
  posts: SocialPostItem[];
  counts: SocialCounts;
  latestReport?: SocialReport | null;
};

export function AdminSocialPublisher({ enabled, schemaReady, posts, counts, latestReport }: Props) {
  const [status, setStatus] = useState("");
  const [topic, setTopic] = useState("AI resume tools for students in India");

  async function request(path: string, body: Record<string, unknown>) {
    setStatus("Working...");
    const res = await fetch(path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "same-origin",
      body: JSON.stringify(body)
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.ok === false) {
      setStatus(data.error || "Request failed.");
      return;
    }
    setStatus(data.summary || data.report?.summary || `Done. Processed ${data.count || data.processed || 0}.`);
    setTimeout(() => window.location.reload(), 900);
  }

  async function updatePost(id: string, nextStatus: string) {
    setStatus(`Marking ${nextStatus}...`);
    const res = await fetch(`/api/social/posts/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "same-origin",
      body: JSON.stringify({ status: nextStatus })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.ok === false) {
      setStatus(data.error || "Failed to update social post.");
      return;
    }
    window.location.reload();
  }

  const canGenerate = enabled;
  const canPublish = enabled && schemaReady;

  return (
    <section className="glass rounded-xl p-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <Megaphone className="text-electric" />
            <h2 className="text-2xl font-semibold">Autonomous social publisher</h2>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-white/60">
            Official-API publishing infrastructure for Facebook Page, X, YouTube scripts, LinkedIn, WhatsApp Cloud, and Telegram.
          </p>
        </div>
        <span className={`rounded-md px-3 py-2 text-xs font-black ${canPublish ? "bg-signal/15 text-signal" : enabled ? "bg-electric/15 text-electric" : "bg-ember/15 text-ember"}`}>
          {canPublish ? "Ready" : enabled ? "Draft fallback mode" : "Needs Supabase"}
        </span>
      </div>

      {enabled && !schemaReady ? (
        <div className="mt-5 rounded-lg border border-electric/20 bg-electric/10 p-4 text-sm leading-6 text-white/72">
          <p className="font-semibold text-white">Social scheduler is waiting for migration `003`.</p>
          <p className="mt-2">
            You can still click Generate now; drafts will be saved into the Human-guided content queue below. To unlock scheduled/published social posts, run
            <code className="mx-1 rounded bg-black/30 px-1.5 py-0.5 text-electric">supabase/migrations/003_social_distribution_engine.sql</code>
            in Supabase SQL Editor, then refresh this admin page.
          </p>
        </div>
      ) : null}

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
        {[
          ["Posts", counts.posts],
          ["Drafts", counts.drafts],
          ["Scheduled", counts.scheduled],
          ["Published", counts.published],
          ["Failed", counts.failed],
          ["Reports", counts.reports]
        ].map(([label, value]) => (
          <div key={label as string} className="rounded-lg border border-white/10 bg-white/7 p-3">
            <p className="text-2xl font-black">{value as number}</p>
            <p className="mt-1 text-xs text-white/52">{label as string}</p>
          </div>
        ))}
      </div>

      <div className="mt-5 grid gap-3 lg:grid-cols-[1fr_auto_auto_auto]">
        <input
          value={topic}
          onChange={(event) => setTopic(event.target.value)}
          disabled={!enabled}
          className="rounded-lg border border-white/10 bg-white/8 px-4 py-3 outline-none focus:border-electric disabled:opacity-50"
          placeholder="Topic for multi-channel social pack"
        />
        <button
          disabled={!canGenerate}
          onClick={() => request("/api/social/repurpose", { topic, title: topic, body: topic, sourceType: "admin_topic", schedule: true })}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-3 font-semibold text-ink hover:bg-electric disabled:opacity-50"
        >
          <Sparkles size={18} /> Generate
        </button>
        <button
          disabled={!canPublish}
          onClick={() => request("/api/social/publish", { due: true, limit: 5 })}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/10 px-4 py-3 font-semibold text-white hover:bg-white/10 disabled:opacity-50"
        >
          <Play size={18} /> Publish due
        </button>
        <button
          disabled={!canPublish}
          onClick={() => request("/api/social/optimize", {})}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/10 px-4 py-3 font-semibold text-white hover:bg-white/10 disabled:opacity-50"
        >
          <BarChart3 size={18} /> Optimize
        </button>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        <button
          disabled={!canGenerate}
          onClick={() => request("/api/social/repurpose", { mode: "founder-update", sourceType: "founder_update", schedule: true })}
          className="inline-flex items-center gap-2 rounded-md bg-signal/15 px-3 py-2 text-sm font-semibold text-signal hover:bg-signal hover:text-ink disabled:opacity-50"
        >
          <RefreshCw size={16} /> Founder update pack
        </button>
      </div>

      {status ? <p className="mt-3 text-sm text-white/58">{status}</p> : null}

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

      <div className="mt-6 grid gap-3">
        {posts.length ? (
          posts.map((post) => (
            <div key={post.id} className="rounded-lg border border-white/10 bg-white/7 p-3">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-semibold">{post.title || post.content_type}</p>
                  <p className="mt-1 text-xs text-white/52">
                    {post.platform} - {post.content_type} - {post.status}
                    {post.scheduled_at ? ` - ${new Date(post.scheduled_at).toLocaleString()}` : ""}
                  </p>
                  {post.error ? <p className="mt-2 text-xs text-ember">{post.error}</p> : null}
                </div>
                <div className="flex gap-2">
                  <button onClick={() => updatePost(post.id, "approved")} className="grid h-9 w-9 place-items-center rounded-lg bg-signal/15 text-signal hover:bg-signal hover:text-ink" aria-label="Approve">
                    <Check size={16} />
                  </button>
                  <button onClick={() => updatePost(post.id, "scheduled")} className="grid h-9 w-9 place-items-center rounded-lg bg-electric/15 text-electric hover:bg-electric hover:text-ink" aria-label="Schedule">
                    <Clock size={16} />
                  </button>
                  <button onClick={() => updatePost(post.id, "skipped")} className="grid h-9 w-9 place-items-center rounded-lg bg-ember/15 text-ember hover:bg-ember hover:text-ink" aria-label="Skip">
                    <X size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="rounded-lg border border-white/10 bg-white/7 p-4 text-sm text-white/58">
            No posts in the dedicated social table yet. Generate now to save drafts into the content queue fallback, or run migration `003` to unlock the full scheduler.
          </p>
        )}
      </div>
    </section>
  );
}
