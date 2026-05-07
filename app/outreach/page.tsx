import type { Metadata } from "next";
import { Mail, MessageCircle, Users } from "lucide-react";
import { LeadForm } from "@/components/lead-form";
import { outreachSequences } from "@/lib/growth-machine";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "TalentXcel Outreach Campaigns",
  description: "College, student, recruiter, creator and logistics outreach templates for TalentXcel's first growth loops.",
  alternates: { canonical: absoluteUrl("/outreach") }
};

const campaigns = [
  {
    title: "CollegeOS Demo Outreach",
    audience: "Principals, admissions heads, placement officers",
    channel: "Email + WhatsApp",
    goal: "Book demos for CollegeOS and AI readiness reports"
  },
  {
    title: "Student Career Tool Outreach",
    audience: "Students, freshers, campus communities",
    channel: "Instagram + WhatsApp + LinkedIn",
    goal: "Drive ATS checker and resume roast usage"
  },
  {
    title: "Recruiter Network Outreach",
    audience: "HR teams, recruiters, trainers",
    channel: "LinkedIn + Email",
    goal: "Create TalentXcel hiring network interest"
  },
  {
    title: "Trucxel Operator Outreach",
    audience: "Fleet owners, transport operators",
    channel: "WhatsApp + phone follow-up",
    goal: "Drive truck profit calculator and demo requests"
  }
];

export default function OutreachPage() {
  return (
    <main className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-electric">Consent-first distribution</p>
        <h1 className="mt-4 text-5xl font-black tracking-tight sm:text-7xl">Outreach campaigns that feed the ecosystem</h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-white/70">
          Start with focused, permission-based outreach. Use viral tools as the reason to start a conversation, then route serious interest into demos, waitlists and product loops.
        </p>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {campaigns.map((campaign) => (
            <div key={campaign.title} className="glass rounded-xl p-5">
              <Users className="text-electric" />
              <h2 className="mt-4 text-xl font-semibold">{campaign.title}</h2>
              <p className="mt-3 text-sm leading-6 text-white/62">{campaign.audience}</p>
              <p className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-signal">{campaign.channel}</p>
              <p className="mt-3 text-sm leading-6 text-white/62">{campaign.goal}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_.75fr]">
          <div className="glass rounded-xl p-5">
            <div className="flex items-center gap-3">
              <Mail className="text-electric" />
              <h2 className="text-2xl font-semibold">Reusable outreach templates</h2>
            </div>
            <div className="mt-5 grid gap-3">
              {outreachSequences.map((sequence) => (
                <div key={sequence.segment} className="rounded-lg border border-white/10 bg-white/7 p-4">
                  <p className="font-semibold">{sequence.segment} · {sequence.stage}</p>
                  <p className="mt-1 text-xs text-signal">{sequence.channel}</p>
                  <p className="mt-3 text-sm leading-6 text-white/64">{sequence.template}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="glass rounded-xl p-5">
              <MessageCircle className="text-signal" />
              <h2 className="mt-4 text-2xl font-semibold">Outreach rule</h2>
              <p className="mt-3 text-sm leading-6 text-white/64">
                Do not blast generic spam. Lead with a useful tool, ask permission, capture consent, and follow up only with relevant value.
              </p>
            </div>
            <div className="mt-6">
              <LeadForm source="outreach-page" intent="outreach-campaign" segment="partner" compact />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
