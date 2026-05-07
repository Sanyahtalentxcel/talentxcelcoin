import { absoluteUrl, site } from "@/lib/site";

export type SocialPlatform = "facebook" | "x" | "youtube" | "linkedin" | "whatsapp" | "telegram";

export type SocialDraft = {
  platform: SocialPlatform;
  content_type: string;
  title: string;
  body: string;
  media_prompt?: string;
  link_url?: string;
  quality_score: number;
  hook_score: number;
  payload: Record<string, unknown>;
};

type RepurposeInput = {
  sourceType: string;
  sourceId?: string;
  title: string;
  body: string;
  url?: string;
  topic?: string;
};

export const officialSocialChannels = [
  { platform: "facebook" as const, label: "Facebook Page", url: "https://www.facebook.com/talentxcel/" },
  { platform: "youtube" as const, label: "YouTube", url: "https://www.youtube.com/@TalentXcel" },
  { platform: "x" as const, label: "X", url: "https://x.com/TalentxcelS" },
  { platform: "linkedin" as const, label: "LinkedIn", url: "https://www.linkedin.com/company/talentxcel" },
  { platform: "whatsapp" as const, label: "WhatsApp Channel", url: "https://whatsapp.com/channel/talentxcel" },
  { platform: "telegram" as const, label: "Telegram", url: "https://t.me/talentxcel" }
];

const channelLimits: Record<SocialPlatform, number> = {
  facebook: 1200,
  x: 260,
  youtube: 900,
  linkedin: 1300,
  whatsapp: 900,
  telegram: 1000
};

function compact(value: string, max: number) {
  const normalized = value.replace(/\s+/g, " ").trim();
  if (normalized.length <= max) return normalized;
  return `${normalized.slice(0, max - 1).trim()}...`;
}

function topicFrom(input: RepurposeInput) {
  return input.topic || input.title || "TalentXcel AI ecosystem";
}

function hook(topic: string, angle: string) {
  return `${angle}: ${topic}`;
}

function cta(platform: SocialPlatform) {
  const toolUrl = absoluteUrl("/tools/ats-score-checker");
  const base = {
    facebook: `Explore the TalentXcel ecosystem: ${site.url}`,
    x: `Try the free tool: ${toolUrl}`,
    youtube: `CTA: Try the free TalentXcel tools and join the ecosystem.`,
    linkedin: `The next step is simple: turn attention into tools, leads, and ecosystem loops. ${site.url}`,
    whatsapp: `Reply DEMO to explore TalentXcel. ${site.url}`,
    telegram: `Open the growth hub: ${site.url}`
  };
  return base[platform];
}

export function repurposeForSocial(input: RepurposeInput): SocialDraft[] {
  const topic = topicFrom(input);
  const source = compact(input.body || input.title, 500);
  const link = input.url || site.url;
  const coreHook = hook(topic, "A real growth signal is hiding in plain sight");

  const drafts: SocialDraft[] = [
    {
      platform: "linkedin",
      content_type: "founder_post",
      title: `Founder POV: ${topic}`,
      body: [
        coreHook,
        "",
        source,
        "",
        "Most teams build isolated apps. TalentXcel is building connected distribution: careers, colleges, communication, logistics, and AI tools feeding each other.",
        "",
        cta("linkedin")
      ].join("\n"),
      media_prompt: `Premium dark startup carousel cover about ${topic} for TalentXcel`,
      link_url: link,
      quality_score: 84,
      hook_score: 78,
      payload: { sourceType: input.sourceType, sourceId: input.sourceId, format: "linkedin" }
    },
    {
      platform: "x",
      content_type: "thread",
      title: `${topic} thread`,
      body: [
        `1/ ${compact(coreHook, 220)}`,
        "2/ The moat is distribution: tools, SEO, founder content, and channel loops working every day.",
        `3/ ${compact(cta("x"), 220)}`
      ].join("\n"),
      link_url: link,
      quality_score: 78,
      hook_score: 82,
      payload: { sourceType: input.sourceType, sourceId: input.sourceId, tweets: 3 }
    },
    {
      platform: "facebook",
      content_type: "page_post",
      title: `${topic} Facebook post`,
      body: [
        `${topic}`,
        "",
        source,
        "",
        "TalentXcel is connecting AI careers, CHATR communities, CollegeOS, and Trucxel logistics into one ecosystem.",
        "",
        cta("facebook")
      ].join("\n"),
      media_prompt: `Social post visual for ${topic}, AI ecosystem, India-first startup`,
      link_url: link,
      quality_score: 80,
      hook_score: 70,
      payload: { sourceType: input.sourceType, sourceId: input.sourceId, pageOnly: true }
    },
    {
      platform: "whatsapp",
      content_type: "broadcast",
      title: `${topic} WhatsApp broadcast`,
      body: `${topic}\n\n${compact(source, 420)}\n\n${cta("whatsapp")}`,
      link_url: link,
      quality_score: 74,
      hook_score: 66,
      payload: { sourceType: input.sourceType, sourceId: input.sourceId, consentRequired: true }
    },
    {
      platform: "telegram",
      content_type: "channel_post",
      title: `${topic} Telegram post`,
      body: `${coreHook}\n\n${compact(source, 520)}\n\n${cta("telegram")}`,
      link_url: link,
      quality_score: 74,
      hook_score: 68,
      payload: { sourceType: input.sourceType, sourceId: input.sourceId }
    },
    {
      platform: "youtube",
      content_type: "shorts_script",
      title: `${topic} YouTube Shorts script`,
      body: [
        `Hook: ${topic} is not just content. It is a growth signal.`,
        "Scene 1: Show the user problem.",
        "Scene 2: Show the TalentXcel tool or ecosystem route.",
        "Scene 3: Show the result.",
        cta("youtube")
      ].join("\n"),
      media_prompt: `30 second YouTube Shorts storyboard for ${topic}`,
      link_url: link,
      quality_score: 76,
      hook_score: 80,
      payload: { sourceType: input.sourceType, sourceId: input.sourceId, requiresVideoAsset: true }
    }
  ];

  return drafts.map((draft) => ({
    ...draft,
    body: compact(draft.body, channelLimits[draft.platform])
  }));
}

export function founderUpdatePack() {
  return repurposeForSocial({
    sourceType: "founder_update",
    title: "Building TalentXcel as an autonomous AI growth ecosystem",
    body:
      "This week we are moving from websites into a controlled autonomous growth engine: SEO drafts, viral tools, social queues, analytics loops, and human-guided publishing.",
    url: absoluteUrl("/launch"),
    topic: "Human-guided autonomous growth"
  });
}

export function nextScheduleAt(index: number) {
  const base = new Date();
  base.setMinutes(0, 0, 0);
  const slots = [9, 12, 15, 18, 21];
  const dayOffset = Math.floor(index / slots.length);
  const hour = slots[index % slots.length];
  base.setDate(base.getDate() + dayOffset);
  base.setHours(hour);
  if (base.getTime() <= Date.now()) base.setDate(base.getDate() + 1);
  return base.toISOString();
}

export function socialRecommendations(metrics: Record<string, number>) {
  const recs = [
    "Keep every automation draft-first until platform-specific CTR and conversion data is visible.",
    "Use tool-result posts as the highest-intent social content because they create a clear action path.",
    "Post founder POV on LinkedIn and X before scaling Facebook or WhatsApp frequency.",
    "Do not auto-publish YouTube until a video asset pipeline exists; scripts should stay queued."
  ];

  if ((metrics.published || 0) === 0) recs.unshift("Approve and publish one low-risk founder update to validate API credentials.");
  if ((metrics.failed || 0) > 0) recs.unshift("Fix failed platform credentials before increasing schedule frequency.");
  if ((metrics.scheduled || 0) > 20) recs.unshift("Queue is growing. Review quality before adding more generation volume.");
  return recs;
}
