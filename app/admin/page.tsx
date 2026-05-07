import type { Metadata } from "next";
import {
  BarChart3,
  Bot,
  DatabaseZap,
  FileText,
  Mail,
  Megaphone,
  MessageSquare,
  Network,
  RadioTower,
  Search,
  Users
} from "lucide-react";
import { LeadForm } from "@/components/lead-form";
import { AdminAutomationPanel } from "@/components/admin-automation-panel";
import { AdminContentQueue, type QueueItem } from "@/components/admin-content-queue";
import { AdminSocialPublisher, type SocialCounts, type SocialPostItem, type SocialReport } from "@/components/admin-social-publisher";
import { campaigns } from "@/lib/ecosystem";
import { getPosts } from "@/lib/blog";
import { absoluteUrl } from "@/lib/site";
import { distributionChannels, outreachSequences, viralTools } from "@/lib/growth-machine";
import { chunkedSeoSitemaps, getSeoPages, seoClusters } from "@/lib/programmatic-seo";
import { getSupabaseAdmin } from "@/lib/supabase";

export const metadata: Metadata = {
  title: "AI Growth Command Center",
  description: "Internal command center for SEO scale, AI content queues, social distribution, outreach, analytics, leads, and campaign operations.",
  alternates: { canonical: absoluteUrl("/admin") },
  robots: { index: false, follow: false }
};

export const dynamic = "force-dynamic";

const modules = [
  { title: "Leads CRM", icon: Users, value: "Scored", text: "Demo, waitlist, tool, SEO, college, partner, and exit-intent leads flow into Supabase with lead score metadata." },
  { title: "Programmatic SEO", icon: Search, value: `${getSeoPages(1000).length}+`, text: "Clustered long-tail URLs with canonicalization, FAQs, breadcrumbs, related links, and ISR." },
  { title: "AI Content Queue", icon: Bot, value: "Queue-ready", text: "API-ready system for blog, hooks, captions, threads, reels scripts, emails, and WhatsApp broadcasts." },
  { title: "Social Distribution", icon: RadioTower, value: `${distributionChannels.length}`, text: "Multi-platform formatting map for founder-led and product-led distribution." },
  { title: "Outreach Ops", icon: Mail, value: `${outreachSequences.length}`, text: "Consent-first templates for colleges, recruiters, creators, and logistics operators." },
  { title: "Viral Tools", icon: DatabaseZap, value: `${viralTools.length}`, text: "Lead magnets for careers, colleges, logistics, LinkedIn, networking, and social bios." }
];

const queues = [
  ["AI blog generation", "Draft", "Keyword cluster -> outline -> article -> approval -> publish"],
  ["Social repurposing", "Ready", "One input -> LinkedIn, X thread, Instagram caption, short script, email"],
  ["SEO landing pages", "Live", "JSON/Supabase keyword records -> dynamic ISR page"],
  ["Outreach sequences", "Ready", "Segment -> template -> CRM tag -> follow-up stage"],
  ["Founder content", "Ready", "Build-in-public updates, launch notes, roadmap posts"]
];

type RecentLead = {
  id: string;
  created_at: string;
  name: string;
  phone: string;
  source: string;
  intent: string;
  lead_score?: number;
  pipeline_stage?: string;
  metadata?: { leadScore?: number; pipelineStage?: string };
};

type RecentEvent = {
  id: string;
  created_at: string;
  event: string;
  source: string;
  subject_type?: string;
};

type ToolResultRow = {
  id: string;
  created_at: string;
  tool_name: string;
  tool_slug: string;
};

type AutomationReportRow = {
  summary: string;
  recommendations: string[];
};

type AutomationReportEventRow = {
  metadata?: {
    summary?: string;
    recommendations?: string[];
  };
};

type SocialReportRow = {
  summary: string;
  recommendations: string[];
};

const emptyAutomation = {
  schemaReady: false,
  counts: {
    automationJobs: 0,
    trends: 0,
    contentAssets: 0,
    seoDrafts: 0,
    toolShareAssets: 0,
    growthReports: 0
  },
  latestReport: null as AutomationReportRow | null
};

const emptySocial = {
  schemaReady: false,
  posts: [] as SocialPostItem[],
  counts: {
    posts: 0,
    drafts: 0,
    scheduled: 0,
    published: 0,
    failed: 0,
    reports: 0
  } as SocialCounts,
  latestReport: null as SocialReport | null
};

async function loadAdminData() {
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return {
      supabaseConfigured: false,
      leads: [],
      events: [],
      queue: [],
      toolResults: [],
      counts: { leads: 0, events: 0, queue: 0, toolResults: 0 },
      automation: emptyAutomation,
      social: emptySocial
    };
  }

  const [
    leads,
    events,
    queue,
    toolResults,
    leadCount,
    eventCount,
    queueCount,
    toolCount,
    automationJobCount,
    trendCount,
    contentAssetCount,
    seoDraftCount,
    shareAssetCount,
    growthReportCount,
    latestReport,
    fallbackSeoPageCount,
    fallbackTrendCount,
    fallbackReportCount,
    fallbackLatestReport,
    socialPosts,
    socialPostCount,
    socialDraftCount,
    socialScheduledCount,
    socialPublishedCount,
    socialFailedCount,
    socialReportCount,
    socialLatestReport
  ] = await Promise.all([
    supabase.from("leads").select("id,created_at,name,phone,source,intent,lead_score,pipeline_stage,metadata").order("created_at", { ascending: false }).limit(8),
    supabase.from("growth_events").select("id,created_at,event,source,subject_type").order("created_at", { ascending: false }).limit(8),
    supabase.from("content_queue").select("id,created_at,status,content_type,topic,target_channel").order("created_at", { ascending: false }).limit(8),
    supabase.from("tool_results").select("id,created_at,tool_name,tool_slug").order("created_at", { ascending: false }).limit(8),
    supabase.from("leads").select("*", { count: "exact", head: true }),
    supabase.from("growth_events").select("*", { count: "exact", head: true }),
    supabase.from("content_queue").select("*", { count: "exact", head: true }),
    supabase.from("tool_results").select("*", { count: "exact", head: true }),
    supabase.from("automation_jobs").select("*", { count: "exact", head: true }),
    supabase.from("trend_topics").select("*", { count: "exact", head: true }),
    supabase.from("content_assets").select("*", { count: "exact", head: true }),
    supabase.from("seo_page_drafts").select("*", { count: "exact", head: true }),
    supabase.from("tool_share_assets").select("*", { count: "exact", head: true }),
    supabase.from("growth_reports").select("*", { count: "exact", head: true }),
    supabase.from("growth_reports").select("summary,recommendations").order("created_at", { ascending: false }).limit(1),
    supabase.from("seo_pages").select("*", { count: "exact", head: true }),
    supabase.from("growth_events").select("*", { count: "exact", head: true }).eq("event", "automation_trend_topic_detected"),
    supabase.from("growth_events").select("*", { count: "exact", head: true }).eq("event", "automation_growth_report_created"),
    supabase.from("growth_events").select("metadata").eq("event", "automation_growth_report_created").order("created_at", { ascending: false }).limit(1),
    supabase.from("social_posts").select("id,created_at,platform,content_type,title,status,scheduled_at,error").order("created_at", { ascending: false }).limit(10),
    supabase.from("social_posts").select("*", { count: "exact", head: true }),
    supabase.from("social_posts").select("*", { count: "exact", head: true }).eq("status", "draft"),
    supabase.from("social_posts").select("*", { count: "exact", head: true }).eq("status", "scheduled"),
    supabase.from("social_posts").select("*", { count: "exact", head: true }).eq("status", "published"),
    supabase.from("social_posts").select("*", { count: "exact", head: true }).eq("status", "failed"),
    supabase.from("social_optimization_reports").select("*", { count: "exact", head: true }),
    supabase.from("social_optimization_reports").select("summary,recommendations").order("created_at", { ascending: false }).limit(1)
  ]);

  const automationSchemaReady = ![
    automationJobCount.error,
    trendCount.error,
    contentAssetCount.error,
    seoDraftCount.error,
    shareAssetCount.error,
    growthReportCount.error,
    latestReport.error
  ].some(Boolean);

  const socialSchemaReady = ![
    socialPosts.error,
    socialPostCount.error,
    socialDraftCount.error,
    socialScheduledCount.error,
    socialPublishedCount.error,
    socialFailedCount.error,
    socialReportCount.error,
    socialLatestReport.error
  ].some(Boolean);

  return {
    supabaseConfigured: true,
    leads: (leads.data || []) as RecentLead[],
    events: (events.data || []) as RecentEvent[],
    queue: (queue.data || []) as QueueItem[],
    toolResults: (toolResults.data || []) as ToolResultRow[],
    counts: {
      leads: leadCount.count || 0,
      events: eventCount.count || 0,
      queue: queueCount.count || 0,
      toolResults: toolCount.count || 0
    },
    automation: {
      schemaReady: automationSchemaReady,
      counts: {
        automationJobs: automationSchemaReady ? automationJobCount.count || 0 : 0,
        trends: automationSchemaReady ? trendCount.count || 0 : fallbackTrendCount.count || 0,
        contentAssets: automationSchemaReady ? contentAssetCount.count || 0 : queueCount.count || 0,
        seoDrafts: automationSchemaReady ? seoDraftCount.count || 0 : fallbackSeoPageCount.count || 0,
        toolShareAssets: automationSchemaReady ? shareAssetCount.count || 0 : 0,
        growthReports: automationSchemaReady ? growthReportCount.count || 0 : fallbackReportCount.count || 0
      },
      latestReport: automationSchemaReady
        ? ((latestReport.data || [])[0] as AutomationReportRow | undefined) || null
        : (() => {
            const report = ((fallbackLatestReport.data || [])[0] as AutomationReportEventRow | undefined)?.metadata;
            return report?.summary ? { summary: report.summary, recommendations: report.recommendations || [] } : null;
          })()
    },
    social: socialSchemaReady
      ? {
          schemaReady: true,
          posts: (socialPosts.data || []) as SocialPostItem[],
          counts: {
            posts: socialPostCount.count || 0,
            drafts: socialDraftCount.count || 0,
            scheduled: socialScheduledCount.count || 0,
            published: socialPublishedCount.count || 0,
            failed: socialFailedCount.count || 0,
            reports: socialReportCount.count || 0
          },
          latestReport: ((socialLatestReport.data || [])[0] as SocialReportRow | undefined) || null
        }
      : emptySocial
  };
}

export default async function AdminPage() {
  const posts = getPosts();
  const seoPages = getSeoPages(1000);
  const sitemapChunks = chunkedSeoSitemaps();
  const adminData = await loadAdminData();

  return (
    <main className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-electric">Internal command center</p>
        <h1 className="mt-4 text-5xl font-black tracking-tight sm:text-7xl">AI Growth & Distribution OS</h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-white/70">
          The admin layer for SEO scale, content factories, social amplification, lead capture, outreach, analytics, and campaign generation.
        </p>
        {!adminData.supabaseConfigured ? (
          <div className="mt-8 rounded-xl border border-ember/30 bg-ember/10 p-4 text-sm leading-6 text-white/72">
            Supabase is not configured yet. The system is built, but leads, events, tool results, and queue actions will go live only after adding Supabase environment keys and running the schema.
          </div>
        ) : null}

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {modules.map((module) => {
            const Icon = module.icon;
            return (
              <div key={module.title} className="glass rounded-xl p-5">
                <div className="flex items-start justify-between gap-4">
                  <Icon className="text-electric" />
                  <span className="rounded-md bg-white px-2 py-1 text-xs font-black text-ink">{module.value}</span>
                </div>
                <h2 className="mt-4 text-xl font-semibold">{module.title}</h2>
                <p className="mt-2 text-sm leading-6 text-white/58">{module.text}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.05fr_.95fr]">
          <div className="glass rounded-xl p-5">
            <div className="flex items-center gap-3">
              <BarChart3 className="text-electric" />
              <h2 className="text-2xl font-semibold">Scale inventory</h2>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {[
                ["Campaign pages", campaigns.length],
                ["Blog posts", posts.length],
                ["SEO seed pages", seoPages.length],
                ["SEO clusters", seoClusters.length],
                ["Sitemap chunks", sitemapChunks.length],
                ["Viral tools", viralTools.length],
                ["Captured leads", adminData.counts.leads],
                ["Growth events", adminData.counts.events],
                ["Tool results", adminData.counts.toolResults],
                ["Content drafts", adminData.counts.queue]
              ].map(([label, value]) => (
                <div key={label as string} className="rounded-lg border border-white/10 bg-white/7 p-4">
                  <p className="text-3xl font-black">{value as number}</p>
                  <p className="mt-1 text-sm text-white/58">{label as string}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass rounded-xl p-5">
            <div className="flex items-center gap-3">
              <FileText className="text-electric" />
              <h2 className="text-2xl font-semibold">Queue architecture</h2>
            </div>
            <div className="mt-5 grid gap-3">
              {queues.map(([name, status, flow]) => (
                <div key={name} className="rounded-lg border border-white/10 bg-white/7 p-3">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-semibold">{name}</p>
                    <span className="rounded-md bg-signal/15 px-2 py-1 text-xs font-semibold text-signal">{status}</span>
                  </div>
                  <p className="mt-2 text-xs leading-5 text-white/58">{flow}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10">
          <AdminAutomationPanel
            enabled={adminData.supabaseConfigured}
            schemaReady={adminData.automation.schemaReady}
            counts={adminData.automation.counts}
            latestReport={adminData.automation.latestReport}
          />
        </div>

        <div className="mt-10">
          <AdminSocialPublisher
            enabled={adminData.supabaseConfigured}
            schemaReady={adminData.social.schemaReady}
            posts={adminData.social.posts}
            counts={adminData.social.counts}
            latestReport={adminData.social.latestReport}
          />
        </div>

        <div className="mt-10">
          <AdminContentQueue items={adminData.queue} enabled={adminData.supabaseConfigured} />
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="glass rounded-xl p-5">
            <h2 className="text-2xl font-semibold">Recent leads</h2>
            <div className="mt-5 grid gap-3">
              {adminData.leads.length ? adminData.leads.map((lead) => (
                <div key={lead.id} className="rounded-lg border border-white/10 bg-white/7 p-3">
                  <p className="font-semibold">{lead.name}</p>
                  <p className="mt-1 text-xs text-white/52">{lead.phone} - {lead.source} - {lead.intent}</p>
                  <p className="mt-2 text-xs text-signal">Score {lead.lead_score || lead.metadata?.leadScore || 0} - {lead.pipeline_stage || lead.metadata?.pipelineStage || "new"}</p>
                </div>
              )) : <p className="text-sm text-white/58">No leads captured yet.</p>}
            </div>
          </div>

          <div className="glass rounded-xl p-5">
            <h2 className="text-2xl font-semibold">Recent events</h2>
            <div className="mt-5 grid gap-3">
              {adminData.events.length ? adminData.events.map((event) => (
                <div key={event.id} className="rounded-lg border border-white/10 bg-white/7 p-3">
                  <p className="font-semibold">{event.event}</p>
                  <p className="mt-1 text-xs text-white/52">{event.source} - {event.subject_type || "general"}</p>
                </div>
              )) : <p className="text-sm text-white/58">No growth events yet.</p>}
            </div>
          </div>

          <div className="glass rounded-xl p-5">
            <h2 className="text-2xl font-semibold">Recent tool results</h2>
            <div className="mt-5 grid gap-3">
              {adminData.toolResults.length ? adminData.toolResults.map((result) => (
                <a key={result.id} href={`/tools/results/${result.id}`} className="rounded-lg border border-white/10 bg-white/7 p-3 hover:bg-white/12">
                  <p className="font-semibold">{result.tool_name}</p>
                  <p className="mt-1 text-xs text-white/52">{result.tool_slug}</p>
                </a>
              )) : <p className="text-sm text-white/58">No saved tool results yet.</p>}
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[.9fr_1.1fr]">
          <div className="glass rounded-xl p-5">
            <div className="flex items-center gap-3">
              <Network className="text-electric" />
              <h2 className="text-2xl font-semibold">Distribution matrix</h2>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {distributionChannels.map((channel) => (
                <span key={channel} className="rounded-md border border-white/10 bg-white/7 px-3 py-2 text-sm text-white/70">
                  {channel}
                </span>
              ))}
            </div>
          </div>

          <div className="glass rounded-xl p-5">
            <div className="flex items-center gap-3">
              <MessageSquare className="text-electric" />
              <h2 className="text-2xl font-semibold">Outreach sequences</h2>
            </div>
            <div className="mt-5 grid gap-3">
              {outreachSequences.map((sequence) => (
                <div key={sequence.segment} className="rounded-lg border border-white/10 bg-white/7 p-3">
                  <p className="font-semibold">{sequence.segment} - {sequence.stage}</p>
                  <p className="mt-1 text-xs text-signal">{sequence.channel}</p>
                  <p className="mt-2 text-xs leading-5 text-white/58">{sequence.template}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_.8fr]">
          <div className="glass rounded-xl p-5">
            <div className="flex items-center gap-3">
              <Megaphone className="text-electric" />
              <h2 className="text-2xl font-semibold">Founder branding engine</h2>
            </div>
            <div className="mt-5 grid gap-3 md:grid-cols-2">
              {[
                "Build-in-public updates",
                "Launch posts",
                "Roadmap updates",
                "Founder lessons",
                "College transformation stories",
                "AI ecosystem point-of-view posts"
              ].map((item) => (
                <div key={item} className="rounded-lg border border-white/10 bg-white/7 p-3 text-sm text-white/66">
                  {item}
                </div>
              ))}
            </div>
          </div>
          <LeadForm source="admin-test" intent="cms-test" segment="internal" compact />
        </div>
      </div>
    </main>
  );
}
