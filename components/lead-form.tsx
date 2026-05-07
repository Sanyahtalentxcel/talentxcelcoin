"use client";

import { useState } from "react";
import { Send } from "lucide-react";

export function LeadForm({
  source,
  intent = "demo",
  segment = "general",
  compact = false
}: {
  source: string;
  intent?: string;
  segment?: string;
  compact?: boolean;
}) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function submit(formData: FormData) {
    setStatus("loading");
    const payload = Object.fromEntries(formData.entries());

    const res = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, source, intent, segment })
    });

    setStatus(res.ok ? "success" : "error");
  }

  return (
    <form action={submit} className="glass grid gap-3 rounded-xl p-4">
      <div className={compact ? "grid gap-3" : "grid gap-3 sm:grid-cols-2"}>
        <input name="name" required placeholder="Name" className="rounded-lg border border-white/10 bg-white/8 px-4 py-3 outline-none focus:border-electric" />
        <input name="email" type="email" placeholder="Email" className="rounded-lg border border-white/10 bg-white/8 px-4 py-3 outline-none focus:border-electric" />
        <input name="phone" required placeholder="Phone / WhatsApp" className="rounded-lg border border-white/10 bg-white/8 px-4 py-3 outline-none focus:border-electric" />
        <input name="organization" placeholder="Organization" className="rounded-lg border border-white/10 bg-white/8 px-4 py-3 outline-none focus:border-electric" />
      </div>
      <textarea name="message" placeholder="What do you want to build or explore?" rows={compact ? 3 : 4} className="rounded-lg border border-white/10 bg-white/8 px-4 py-3 outline-none focus:border-electric" />
      <button disabled={status === "loading"} className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 font-semibold text-ink transition hover:bg-electric disabled:opacity-60">
        <Send size={18} /> {status === "loading" ? "Sending..." : "Capture Lead"}
      </button>
      {status === "success" ? <p className="text-sm text-signal">Lead captured. We will route this to the right TalentXcel funnel.</p> : null}
      {status === "error" ? <p className="text-sm text-ember">Something failed. Please try WhatsApp as a backup.</p> : null}
    </form>
  );
}
