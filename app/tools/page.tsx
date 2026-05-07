import type { Metadata } from "next";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import { viralTools } from "@/lib/growth-machine";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Viral AI Growth Tools",
  description: "Free AI tools for resumes, ATS, careers, college readiness, logistics profit, bios, headlines, and networking.",
  alternates: { canonical: absoluteUrl("/tools") }
};

export default function ToolsPage() {
  return (
    <main className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-electric">Viral growth tools</p>
        <h1 className="mt-4 text-5xl font-black tracking-tight sm:text-7xl">Free AI tools that capture demand</h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-white/70">
          Each mini-tool is an SEO asset, lead magnet, sharing loop, and routing layer into the TalentXcel ecosystem.
        </p>
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {viralTools.map((tool) => (
            <Link key={tool.slug} href={`/tools/${tool.slug}`} className="glass rounded-xl p-5 transition hover:-translate-y-1 hover:bg-white/12">
              <Sparkles className="text-electric" />
              <h2 className="mt-4 text-xl font-semibold">{tool.name}</h2>
              <p className="mt-3 text-sm leading-6 text-white/60">{tool.promise}</p>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-signal">{tool.audience}</p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
