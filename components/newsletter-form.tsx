"use client";

import { useState } from "react";

export function NewsletterForm() {
  const [sent, setSent] = useState(false);

  async function submit(formData: FormData) {
    await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(formData.entries()))
    });
    setSent(true);
  }

  return (
    <form action={submit} className="flex flex-col gap-2 sm:flex-row">
      <input name="email" type="email" required placeholder="Email for AI growth notes" className="min-w-0 flex-1 rounded-lg border border-white/10 bg-white/8 px-4 py-3 outline-none focus:border-electric" />
      <button className="rounded-lg bg-white px-5 py-3 font-semibold text-ink hover:bg-electric">{sent ? "Joined" : "Subscribe"}</button>
    </form>
  );
}
