import { toSlug } from "@/lib/programmatic-seo";

export type AutomationPipeline =
  | "trend-scan"
  | "content-cycle"
  | "seo-daily"
  | "analytics-nightly"
  | "tool-distribution"
  | "full-cycle";

export type TrendTopic = {
  source: string;
  topic: string;
  cluster: string;
  signalScore: number;
  metadata: Record<string, unknown>;
};

const clusterKeywords = {
  "ai-careers": ["ATS score checker India", "AI resume roast", "AI jobs for freshers", "LinkedIn headline for freshers", "resume optimization tools"],
  "college-os": ["college operating system India", "admissions CRM for colleges", "AI tools for colleges", "placement management software", "college AI readiness score"],
  "ai-communication": ["AI communication platform India", "student networking platform", "creator community platform", "WhatsApp alternative for communities"],
  "logistics-intelligence": ["truck profit calculator India", "fleet management tools", "truck route optimization India", "logistics intelligence platform"]
};

const sourceMix = ["reddit", "google-trends", "youtube", "linkedin", "search-console"];

export function detectSeedTrends(limit = 8): TrendTopic[] {
  const now = new Date();
  const day = now.getDate();
  const topics = Object.entries(clusterKeywords).flatMap(([cluster, keywords], clusterIndex) =>
    keywords.map((topic, index) => ({
      source: sourceMix[(day + index + clusterIndex) % sourceMix.length],
      topic,
      cluster,
      signalScore: 60 + ((day + index * 7 + clusterIndex * 11) % 36),
      metadata: {
        mode: "seeded-trend-detector",
        reason: "High-intent launch cluster for first 14-day growth sprint"
      }
    }))
  );

  return topics.sort((a, b) => b.signalScore - a.signalScore).slice(0, limit);
}

export function contentPack(topic: string, cluster = "ai-careers") {
  const product =
    cluster === "college-os" ? "CollegeOS" : cluster === "logistics-intelligence" ? "Trucxel" : cluster === "ai-communication" ? "CHATR" : "TalentXcel";
  const hook = `${topic}: why this is becoming a growth signal in India`;
  const cta =
    cluster === "college-os"
      ? "Run the College AI Readiness Score."
      : cluster === "logistics-intelligence"
        ? "Try the Truck Profit Calculator."
        : cluster === "ai-communication"
          ? "Join the CHATR early access loop."
          : "Try the ATS Score Checker or AI Resume Roast.";

  return [
    {
      asset_type: "seo_article",
      target_channel: "blog",
      title: hook,
      body: [
        `## ${hook}`,
        "",
        `${product} is using this topic as part of the TalentXcel ecosystem growth loop.`,
        "",
        "### Why it matters",
        "Users do not need another isolated app. They need fast diagnostics, practical tools, and a clear next step.",
        "",
        "### What to do next",
        cta
      ].join("\n"),
      payload: { cta, format: "markdown" }
    },
    {
      asset_type: "linkedin_post",
      target_channel: "linkedin",
      title: `Founder POV: ${topic}`,
      body: `${topic} is not just a keyword.\n\nIt is a signal that users want a faster path from problem to action.\n\nAt TalentXcel, we are turning these signals into tools, pages, and workflows that feed the full ecosystem.\n\n${cta}`,
      payload: { hook: topic }
    },
    {
      asset_type: "tweet_thread",
      target_channel: "x",
      title: `${topic} thread`,
      body: [`1/ ${topic} is a real demand signal.`, "2/ Tools convert attention faster than generic landing pages.", `3/ ${cta}`].join("\n"),
      payload: { tweets: [`1/ ${topic} is a real demand signal.`, "2/ Tools convert attention faster than generic landing pages.", `3/ ${cta}`] }
    },
    {
      asset_type: "whatsapp_broadcast",
      target_channel: "whatsapp",
      title: `${topic} WhatsApp broadcast`,
      body: `${topic}\n\nWe built a free TalentXcel tool around this. ${cta}\n\nReply DEMO if you want the ecosystem walkthrough.`,
      payload: { consent_required: true }
    },
    {
      asset_type: "reel_script",
      target_channel: "instagram",
      title: `${topic} short-form script`,
      body: `Hook: Most people ignore ${topic} until it costs them.\nScene 1: Show the problem.\nScene 2: Show the free TalentXcel tool.\nScene 3: Show the result.\nCTA: ${cta}`,
      payload: { duration_seconds: 30 }
    }
  ];
}

export function seoDraft(keyword: string, cluster: string) {
  const slug = toSlug(keyword);
  const title = `${keyword.replace(/\b\w/g, (letter) => letter.toUpperCase())} | TalentXcel Growth OS`;
  const description = `A practical TalentXcel guide to ${keyword}, with tools, FAQs, internal links, and a clear next step.`;
  const internalLinks = [
    "/tools/ats-score-checker",
    "/tools/ai-resume-roast",
    "/tools/college-ai-readiness-score",
    "/tools/truck-profit-calculator",
    "/launch"
  ];

  return {
    slug,
    cluster,
    keyword,
    title,
    description,
    quality_score: 72,
    outline: [
      "Search intent",
      "What users need",
      "TalentXcel tool/workflow",
      "FAQs",
      "Next step"
    ],
    faqs: [
      { question: `What is ${keyword}?`, answer: `${keyword} is a high-intent problem area that TalentXcel turns into tools, workflows, and measurable growth loops.` },
      { question: "What should users do next?", answer: "Use the relevant free tool, save the result, and enter the TalentXcel ecosystem through the right CTA." }
    ],
    internal_links: internalLinks
  };
}

export function dailySeoDrafts(limit = 8) {
  return Object.entries(clusterKeywords)
    .flatMap(([cluster, keywords]) => keywords.map((keyword) => seoDraft(keyword, cluster)))
    .slice(0, limit);
}

export function toolSharePack(toolName: string, output: string) {
  const firstLine = output.split("\n").find(Boolean) || `${toolName} result`;
  return {
    linkedin_copy: `I just generated a ${toolName} report with TalentXcel.\n\n${firstLine}\n\nUseful tools are better than generic advice because they create a clear next step.`,
    whatsapp_copy: `Tried ${toolName} on TalentXcel.\n${firstLine}\n\nWant me to share the tool link?`,
    tweet_thread: [`1/ Tried ${toolName}.`, `2/ Result: ${firstLine}`, "3/ Free tools are becoming the fastest way to turn attention into action."],
    image_prompt: `Create a premium dark-mode share card for ${toolName} with the headline: ${firstLine}`
  };
}

export function growthRecommendations(metrics: Record<string, number>) {
  const recommendations = [
    "Double down on the tool with the highest result-share rate.",
    "Rewrite pages with impressions but low clicks using stronger titles and FAQs.",
    "Turn every saved tool result into one LinkedIn post and one WhatsApp broadcast draft.",
    "Use outreach only with a relevant tool link and permission-based follow-up."
  ];

  if ((metrics.leads || 0) < 5) recommendations.unshift("Increase CTA clarity on tools and add WhatsApp follow-up to every result page.");
  if ((metrics.tool_results || 0) > (metrics.leads || 0) * 3) recommendations.unshift("Tool usage is ahead of lead capture. Move lead form higher on result pages.");
  return recommendations;
}
