import type { Metadata } from "next";
import Link from "next/link";
import { CalendarCheck, Megaphone, Search, Wrench } from "lucide-react";
import { LeadForm } from "@/components/lead-form";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "14-Day TalentXcel Growth Launch Plan",
  description: "The focused 14-day growth launch system for TalentXcel tools, SEO clusters, outreach, content distribution and lead capture.",
  alternates: { canonical: absoluteUrl("/launch") }
};

const days = [
  ["Day 1", "Submit Search Console, sitemap, PostHog and GA events."],
  ["Day 2", "Promote ATS Score Checker to students and freshers."],
  ["Day 3", "Publish AI Resume Roast founder post and collect shares."],
  ["Day 4", "Launch College AI Readiness outreach to 25 institutions."],
  ["Day 5", "Launch Truck Profit Calculator to logistics operators."],
  ["Day 6", "Publish first comparison SEO pages and internal links."],
  ["Day 7", "Review Search Console impressions and tool conversion."],
  ["Day 8", "Create 5 content queue drafts from winning topics."],
  ["Day 9", "Repurpose best tool result into LinkedIn and WhatsApp."],
  ["Day 10", "Send recruiter/student outreach with ATS tool link."],
  ["Day 11", "Refresh weak pages and add FAQs based on search terms."],
  ["Day 12", "Create one founder story around ecosystem vision."],
  ["Day 13", "Push best-performing tool to all platforms again."],
  ["Day 14", "Double down: top query, top tool, top lead source."]
];

export default function LaunchPage() {
  return (
    <main className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-electric">Human-guided autonomous growth</p>
        <h1 className="mt-4 text-5xl font-black tracking-tight sm:text-7xl">14-day growth launch system</h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-white/70">
          Prove traffic, engagement, indexing and lead capture before scaling automation. This is the operating cadence for the first version of TalentXcel Growth OS.
        </p>

        <div className="mt-10 grid gap-4 md:grid-cols-4">
          {[
            ["Viral tools", "5 priority tools", Wrench],
            ["SEO clusters", "4 focused clusters", Search],
            ["Distribution", "Daily content loops", Megaphone],
            ["Review", "Weekly optimization", CalendarCheck]
          ].map(([title, text, Icon]) => (
            <div key={title as string} className="glass rounded-xl p-5">
              <Icon className="text-electric" />
              <h2 className="mt-4 font-semibold">{title as string}</h2>
              <p className="mt-2 text-sm text-white/58">{text as string}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_.75fr]">
          <div className="glass rounded-xl p-5">
            <h2 className="text-2xl font-semibold">Daily launch checklist</h2>
            <div className="mt-5 grid gap-3">
              {days.map(([day, task]) => (
                <div key={day} className="grid gap-2 rounded-lg border border-white/10 bg-white/7 p-4 sm:grid-cols-[90px_1fr]">
                  <p className="font-semibold text-signal">{day}</p>
                  <p className="text-sm leading-6 text-white/68">{task}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="glass rounded-xl p-5">
              <h2 className="text-2xl font-semibold">Start with these assets</h2>
              <div className="mt-5 grid gap-2 text-sm text-white/70">
                {[
                  ["/tools/ats-score-checker", "ATS Score Checker"],
                  ["/tools/ai-resume-roast", "AI Resume Roast"],
                  ["/tools/college-ai-readiness-score", "College AI Readiness Score"],
                  ["/tools/truck-profit-calculator", "Truck Profit Calculator"],
                  ["/campaigns/colleges-os-demo", "CollegeOS Demo"]
                ].map(([href, label]) => (
                  <Link key={href} href={href} className="rounded-lg border border-white/10 bg-white/7 px-3 py-2 hover:bg-white/12">
                    {label}
                  </Link>
                ))}
              </div>
            </div>
            <div className="mt-6">
              <LeadForm source="launch-plan" intent="growth-launch" segment="operator" compact />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
