import type { Metadata } from "next";
import Link from "next/link";
import { DatabaseZap, Network, Search } from "lucide-react";
import { getSeoPages, seoClusters } from "@/lib/programmatic-seo";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Programmatic SEO Engine",
  description: "Mass-scale AI SEO architecture for TalentXcel careers, colleges, communication, logistics, and digital communities.",
  alternates: { canonical: absoluteUrl("/seo") }
};

export default function SeoIndexPage() {
  const pages = getSeoPages(120);

  return (
    <main className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-electric">Programmatic SEO</p>
        <h1 className="mt-4 text-5xl font-black tracking-tight sm:text-7xl">Mass-scale search infrastructure</h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-white/70">
          Keyword clusters, location modifiers, canonical pages, FAQ schema, internal links, and sitemap chunks designed to scale toward 50k to 100k pages.
        </p>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {[
            ["SEO pages", `${pages.length}+ seed URLs`, Search],
            ["Clusters", `${seoClusters.length} live engines`, Network],
            ["Sitemap chunks", "Ready for 50k URL limits", DatabaseZap]
          ].map(([label, value, Icon]) => (
            <div key={label as string} className="glass rounded-xl p-5">
              <Icon className="text-electric" />
              <p className="mt-4 text-3xl font-black">{value as string}</p>
              <p className="mt-1 text-white/58">{label as string}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {pages.map((page) => (
            <Link key={`${page.cluster}-${page.slug}`} href={`/seo/${page.cluster}/${page.slug}`} className="glass rounded-xl p-4 transition hover:-translate-y-1 hover:bg-white/12">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-electric">{page.intent}</p>
              <h2 className="mt-3 text-xl font-semibold">{page.keyword}</h2>
              <p className="mt-3 text-sm leading-6 text-white/58">{page.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
