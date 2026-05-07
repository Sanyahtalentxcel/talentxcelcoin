import type { Metadata } from "next";
import { LeadForm } from "@/components/lead-form";
import { absoluteUrl } from "@/lib/site";

const copy = {
  partners: {
    title: "Partner with TalentXcel",
    description: "Build distribution, college relationships, hiring networks, product integrations, and AI-first ecosystem partnerships.",
    intent: "partner"
  },
  demo: {
    title: "Book a TalentXcel Ecosystem Demo",
    description: "See how CHATR, TalentXcel Careers, CollegeOS, Trucxel, and the campaign hub work together as a growth engine.",
    intent: "demo"
  },
  waitlist: {
    title: "Join the TalentXcel Waitlist",
    description: "Get early access to AI-powered career, communication, college, community, and logistics platforms.",
    intent: "waitlist"
  },
  careers: {
    title: "Build With TalentXcel",
    description: "Join a fast-moving AI-native ecosystem building for India and global digital markets.",
    intent: "careers"
  },
  about: {
    title: "About TalentXcel",
    description: "TalentXcel is an AI-first ecosystem company connecting careers, colleges, communication, communities, and operations.",
    intent: "about"
  },
  contact: {
    title: "Contact TalentXcel",
    description: "Reach the team for demos, partnerships, product access, college inquiries, hiring, and ecosystem collaborations.",
    intent: "contact"
  },
  community: {
    title: "Join the TalentXcel Community",
    description: "A founder-led AI community for students, builders, colleges, recruiters, creators, and operators.",
    intent: "community"
  }
};

export function simpleMetadata(slug: keyof typeof copy): Metadata {
  return {
    title: copy[slug].title,
    description: copy[slug].description,
    alternates: { canonical: absoluteUrl(`/${slug}`) }
  };
}

export function SimpleLeadPage({ slug }: { slug: keyof typeof copy }) {
  const page = copy[slug];

  return (
    <main className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[.9fr_1fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-electric">TalentXcel growth engine</p>
          <h1 className="mt-4 text-5xl font-black tracking-tight sm:text-7xl">{page.title}</h1>
          <p className="mt-6 text-lg leading-8 text-white/70">{page.description}</p>
        </div>
        <LeadForm source={`${slug}-page`} intent={page.intent} segment={slug} />
      </div>
    </main>
  );
}
