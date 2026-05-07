"use client";

import { useState } from "react";
import { Check, Plus, Send, X } from "lucide-react";

export type QueueItem = {
  id: string;
  created_at: string;
  status: string;
  content_type: string;
  topic: string;
  target_channel: string;
};

export function AdminContentQueue({ items, enabled }: { items: QueueItem[]; enabled: boolean }) {
  const [topic, setTopic] = useState("");
  const [status, setStatus] = useState("");

  async function createDraft() {
    setStatus("Creating draft...");
    const res = await fetch("/api/content/queue", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "same-origin",
      body: JSON.stringify({ topic, contentType: "viral-growth-pack", targetChannel: "multi-channel" })
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setStatus(data.error || "Failed to create draft.");
      return;
    }
    window.location.reload();
  }

  async function updateItem(id: string, nextStatus: string) {
    setStatus(`Marking ${nextStatus}...`);
    const res = await fetch(`/api/content/queue/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "same-origin",
      body: JSON.stringify({ status: nextStatus })
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setStatus(data.error || "Failed to update item.");
      return;
    }
    window.location.reload();
  }

  return (
    <div className="glass rounded-xl p-5">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-electric">Human-guided content queue</p>
          <h2 className="mt-2 text-2xl font-semibold">Create, approve, reject, publish</h2>
        </div>
        <span className={`rounded-md px-2 py-1 text-xs font-semibold ${enabled ? "bg-signal/15 text-signal" : "bg-ember/15 text-ember"}`}>
          {enabled ? "Live" : "Needs Supabase"}
        </span>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_auto]">
        <input
          value={topic}
          onChange={(event) => setTopic(event.target.value)}
          disabled={!enabled}
          placeholder="Example: Why every college needs AI admissions follow-up"
          className="rounded-lg border border-white/10 bg-white/8 px-4 py-3 outline-none focus:border-electric disabled:opacity-50"
        />
        <button
          onClick={createDraft}
          disabled={!enabled || !topic.trim()}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-3 font-semibold text-ink hover:bg-electric disabled:opacity-50"
        >
          <Plus size={18} /> Draft
        </button>
      </div>
      {status ? <p className="mt-3 text-sm text-white/58">{status}</p> : null}

      <div className="mt-6 grid gap-3">
        {items.length ? (
          items.map((item) => (
            <div key={item.id} className="rounded-lg border border-white/10 bg-white/7 p-3">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-semibold">{item.topic}</p>
                  <p className="mt-1 text-xs text-white/52">
                    {item.content_type} · {item.target_channel} · {item.status}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => updateItem(item.id, "approved")} className="grid h-9 w-9 place-items-center rounded-lg bg-signal/15 text-signal hover:bg-signal hover:text-ink" aria-label="Approve">
                    <Check size={16} />
                  </button>
                  <button onClick={() => updateItem(item.id, "published")} className="grid h-9 w-9 place-items-center rounded-lg bg-electric/15 text-electric hover:bg-electric hover:text-ink" aria-label="Publish">
                    <Send size={16} />
                  </button>
                  <button onClick={() => updateItem(item.id, "rejected")} className="grid h-9 w-9 place-items-center rounded-lg bg-ember/15 text-ember hover:bg-ember hover:text-ink" aria-label="Reject">
                    <X size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="rounded-lg border border-white/10 bg-white/7 p-4 text-sm text-white/58">
            No content drafts yet. Create the first viral growth pack after Supabase is connected.
          </p>
        )}
      </div>
    </div>
  );
}
