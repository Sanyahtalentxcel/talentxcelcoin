import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { CtaButtons } from "@/components/cta-buttons";
import { LeadForm } from "@/components/lead-form";
import { Section } from "@/components/section";
import { platforms } from "@/lib/ecosystem";
import { absoluteUrl } from "@/lib/site";

export function platformMetadata(slug: string): Metadata {
  const platform = platforms.find((item) => item.slug === slug)!;
  return {
    title: `${platform.name} | ${platform.eyebrow}`,
    description: platform.description,
    keywords: platform.keywords,
    alternates: { canonical: absoluteUrl(`/${slug}`) },
    openGraph: {
      title: `${platform.name} by TalentXcel`,
      description: platform.description,
      url: absoluteUrl(`/${slug}`)
    }
  };
}

export function PlatformPage({ slug }: { slug: string }) {
  const platform = platforms.find((item) => item.slug === slug)!;
  const Icon = platform.icon;

  return (
    <main>
      <section className="px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_.8fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-electric">{platform.eyebrow}</p>
            <h1 className="mt-4 text-5xl font-black tracking-tight sm:text-7xl">{platform.name}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">{platform.description}</p>
            <p className="mt-4 text-white/58">Built for {platform.audience}.</p>
            <div className="mt-8">
              <CtaButtons />
            </div>
          </div>
          <div className="glass rounded-2xl p-6">
            <span className={`grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br ${platform.gradient} text-ink`}>
              <Icon size={30} />
            </span>
            <h2 className="mt-6 text-2xl font-semibold">Use cases</h2>
            <div className="mt-5 grid gap-3">
              {platform.useCases.map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/7 p-3">
                  <CheckCircle2 className="text-signal" size={18} />
                  <span className="capitalize">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Section eyebrow="Conversion path" title={`${platform.name} growth funnel`} text="Each platform page acts as a focused landing page while still reinforcing the larger TalentXcel ecosystem.">
        <div className="grid gap-6 lg:grid-cols-[.8fr_1fr]">
          <div className="glass rounded-xl p-6">
            <h3 className="text-2xl font-semibold">Primary CTA</h3>
            <p className="mt-3 text-white/64">{platform.cta}</p>
            <Link href="/demo" className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 font-semibold text-ink hover:bg-electric">
              Start funnel <ArrowRight size={18} />
            </Link>
          </div>
          <LeadForm source={`${platform.slug}-page`} intent={platform.cta} segment={platform.audience} />
        </div>
      </Section>
    </main>
  );
}
