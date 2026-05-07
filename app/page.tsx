import type { Metadata } from "next";
import Script from "next/script";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Eye, Flame, Rocket } from "lucide-react";
import { CtaButtons } from "@/components/cta-buttons";
import { EcosystemMap } from "@/components/ecosystem-map";
import { GrowthDashboard } from "@/components/growth-dashboard";
import { LeadForm } from "@/components/lead-form";
import { NewsletterForm } from "@/components/newsletter-form";
import { PlatformCard } from "@/components/platform-card";
import { Section } from "@/components/section";
import { aiFeatures, growthStats, platforms } from "@/lib/ecosystem";
import { absoluteUrl, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "AI Growth Engine for Careers, Colleges, Communication and Logistics",
  description:
    "One TalentXcel ecosystem connecting CHATR AI, TalentXcel Careers, CollegeOS, Trucxel, partners, communities, and AI-first growth funnels.",
  alternates: { canonical: absoluteUrl("/") }
};

export default function HomePage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "TalentXcel",
    url: site.url,
    description: site.description,
    sameAs: ["https://talentxcel.in", "https://chatr.chat", "https://talentxcel.co.in", ...site.social.channels.map((channel) => channel.url)]
  };

  return (
    <main>
      <Script id="org-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="relative overflow-hidden px-4 pb-16 pt-14 sm:px-6 sm:pb-24 sm:pt-20">
        <div className="absolute inset-0 -z-10 bg-grid grid-bg opacity-40" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_.9fr]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/7 px-3 py-2 text-sm text-white/72">
              <Flame size={16} className="text-ember" /> India-first AI ecosystem, built for bootstrap speed
            </div>
            <h1 className="mt-6 max-w-5xl text-5xl font-black tracking-tight text-white sm:text-7xl">
              One ecosystem. Multiple AI-powered platforms.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">
              TalentXcel is building AI-powered platforms for careers, communication, colleges, communities, logistics, and the future of digital ecosystems.
            </p>
            <div className="mt-8">
              <CtaButtons />
            </div>
            <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {growthStats.map((stat) => (
                <div key={stat.label} className="rounded-xl border border-white/10 bg-white/7 p-4">
                  <p className="text-2xl font-black text-white">{stat.value}</p>
                  <p className="mt-1 text-xs leading-5 text-white/58">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
          <EcosystemMap />
        </div>
      </section>

      <Section
        id="ecosystem"
        eyebrow="Ecosystem showcase"
        title="Every platform compounds the others"
        text="The hub routes each visitor to the right product, lead magnet, campaign, and follow-up path while building one search authority footprint."
      >
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {platforms.map((platform) => (
            <PlatformCard key={platform.slug} platform={platform} />
          ))}
        </div>
      </Section>

      <Section eyebrow="AI infrastructure" title="Built like a marketing operating system" text="Reusable components make it easy to launch pages, publish content, collect leads, and test campaigns without agency-level spend.">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {aiFeatures.map((feature) => {
            const Icon = feature.icon;
            return (
              <div key={feature.title} className="glass rounded-xl p-5">
                <span className="grid h-11 w-11 place-items-center rounded-lg bg-white text-ink">
                  <Icon size={20} />
                </span>
                <h3 className="mt-5 text-xl font-semibold">{feature.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/64">{feature.text}</p>
              </div>
            );
          })}
        </div>
      </Section>

      <Section eyebrow="Founder vision" title="A bold India-first ecosystem, not a bundle of disconnected products">
        <div className="grid gap-6 lg:grid-cols-[.9fr_1.1fr]">
          <div className="glass rounded-xl p-6">
            <Eye className="text-electric" />
            <p className="mt-5 text-2xl font-semibold leading-9">
              “The next digital brands from India will not be single websites. They will be connected ecosystems where AI, community, education, hiring, and operations move together.”
            </p>
            <p className="mt-5 text-sm text-white/58">Founder-led positioning for TalentXcel</p>
          </div>
          <div className="grid gap-3">
            {["One umbrella brand", "Shared SEO authority", "Centralized lead capture", "Low-cost high-frequency content", "WhatsApp-first conversion", "Programmatic pages ready for scale"].map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/7 p-4">
                <CheckCircle2 className="text-signal" size={20} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section id="campaigns" eyebrow="Growth dashboard" title="A ₹5,000/month command center" text="Spend lightly on paid distribution, then let founder content, outreach, SEO, WhatsApp, and retargeting do the heavy lifting.">
        <GrowthDashboard />
      </Section>

      <Section eyebrow="Lead generation" title="Capture every serious signal" text="Demo requests, waitlists, college inquiries, partner interest, newsletters, and referrals all flow into Supabase-ready lead tables.">
        <div className="grid gap-6 lg:grid-cols-[1fr_.8fr]">
          <LeadForm source="homepage" intent="ecosystem-demo" />
          <div className="glass rounded-xl p-6">
            <Rocket className="text-electric" />
            <h3 className="mt-5 text-2xl font-semibold">SEO content engine</h3>
            <p className="mt-3 text-sm leading-6 text-white/64">
              Publish AI, careers, students, colleges, hiring, communication, and logistics articles from markdown today, then scale into programmatic SEO pages later.
            </p>
            <div className="mt-6">
              <NewsletterForm />
            </div>
            <Link href="/blog" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-signal">
              Explore blog system <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </Section>
    </main>
  );
}
