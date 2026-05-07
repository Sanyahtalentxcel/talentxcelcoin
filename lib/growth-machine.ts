export const viralTools = [
  {
    slug: "ai-resume-roast",
    name: "AI Resume Roast",
    audience: "students and freshers",
    promise: "Get a brutally useful AI-style resume critique and a TalentXcel career CTA.",
    inputLabel: "Paste your resume summary",
    outputLabel: "Resume roast"
  },
  {
    slug: "ats-score-checker",
    name: "ATS Score Checker",
    audience: "job seekers",
    promise: "Estimate ATS readiness and route users into TalentXcel Careers.",
    inputLabel: "Paste resume text",
    outputLabel: "ATS score"
  },
  {
    slug: "ai-career-predictor",
    name: "AI Career Predictor",
    audience: "students",
    promise: "Turn interests into suggested career directions and learning paths.",
    inputLabel: "Skills, interests, and target role",
    outputLabel: "Career prediction"
  },
  {
    slug: "college-ai-readiness-score",
    name: "College AI Readiness Score",
    audience: "institutions",
    promise: "Score an institution's admissions, communication, placements, and AI maturity.",
    inputLabel: "Describe current college systems",
    outputLabel: "AI readiness score"
  },
  {
    slug: "truck-profit-calculator",
    name: "Truck Profit Calculator",
    audience: "fleet owners",
    promise: "Estimate profit leakage and introduce Trucxel logistics workflows.",
    inputLabel: "Trips, monthly revenue, fuel, driver and maintenance costs",
    outputLabel: "Profit insight"
  },
  {
    slug: "linkedin-headline-optimizer",
    name: "LinkedIn Headline Optimizer",
    audience: "students, recruiters, founders",
    promise: "Generate sharper profile positioning and drive TalentXcel signups.",
    inputLabel: "Current headline and target audience",
    outputLabel: "Optimized headline"
  },
  {
    slug: "ai-bio-generator",
    name: "AI Bio Generator",
    audience: "creators and students",
    promise: "Create a concise social bio and route communities to CHATR.",
    inputLabel: "Who are you and what do you want to be known for?",
    outputLabel: "AI bio"
  },
  {
    slug: "networking-icebreaker-generator",
    name: "AI Networking Icebreaker Generator",
    audience: "students and founders",
    promise: "Create warm outreach lines for networking without sounding generic.",
    inputLabel: "Who do you want to reach and why?",
    outputLabel: "Icebreakers"
  }
];

export const distributionChannels = [
  "LinkedIn",
  "Instagram",
  "YouTube Shorts",
  "X/Twitter",
  "Facebook",
  "Reddit",
  "Quora",
  "WhatsApp Channels",
  "Telegram"
];

export function repurposeContent(input: string) {
  const seed = input.trim() || "TalentXcel is building the AI operating layer for careers, colleges, communication, logistics, and communities.";

  return {
    blog: `## Core idea\n\n${seed}\n\n## Why it matters\n\nThis connects TalentXcel Careers, CHATR AI, CollegeOS, and Trucxel into one compounding ecosystem.`,
    linkedin: `${seed}\n\nThe future is not one isolated product. It is an ecosystem where every signal improves careers, colleges, communities, and operations.\n\nBuilding this in public with TalentXcel.`,
    tweetThread: [
      `1/ ${seed}`,
      "2/ The moat is not just software. It is distribution, content, community, and data loops.",
      "3/ TalentXcelCoin becomes the growth hub routing every visitor to the right product and CTA."
    ],
    instagramCaption: `${seed}\n\nOne ecosystem. Multiple AI-powered platforms.\n\n#AIIndia #CareerTech #CollegeTech #StartupIndia`,
    youtubeShort: `Hook: India's next AI ecosystem is not a single app.\nScene 1: Careers.\nScene 2: Colleges.\nScene 3: Communication.\nScene 4: Logistics.\nCTA: Join TalentXcel.`,
    whatsappBroadcast: `${seed}\n\nReply DEMO to explore the TalentXcel ecosystem.`,
    email: `Subject: The TalentXcel AI ecosystem is taking shape\n\n${seed}\n\nWe are connecting careers, colleges, communication, logistics, and digital communities into one growth layer.`
  };
}

export const outreachSequences = [
  {
    segment: "Colleges",
    stage: "Awareness",
    channel: "Email + WhatsApp",
    template:
      "Hello {{name}}, TalentXcel is building CollegeOS to help institutions improve admissions follow-up, student communication, and placement visibility. Would a 15-minute demo this week be useful?"
  },
  {
    segment: "Recruiters",
    stage: "Activation",
    channel: "LinkedIn + Email",
    template:
      "Hi {{name}}, TalentXcel Careers is creating an AI-powered talent network for freshers, trainers, and recruiters. Can we show you the early recruiter flow?"
  },
  {
    segment: "Creators",
    stage: "Community",
    channel: "Instagram + CHATR",
    template:
      "Your audience around {{topic}} could become a high-trust CHATR community. We are inviting early creators into the TalentXcel ecosystem."
  },
  {
    segment: "Logistics Operators",
    stage: "Demo",
    channel: "WhatsApp",
    template:
      "Hello {{name}}, Trucxel helps transport operators organize leads, dispatch updates, and profit signals. Want a quick workflow demo?"
  }
];

export function scoreLead(intent = "", segment = "", message = "") {
  let score = 20;
  const combined = `${intent} ${segment} ${message}`.toLowerCase();
  if (combined.includes("demo")) score += 30;
  if (combined.includes("college") || combined.includes("institution")) score += 20;
  if (combined.includes("whatsapp") || combined.includes("phone")) score += 10;
  if (combined.includes("budget") || combined.includes("urgent")) score += 20;
  return Math.min(score, 100);
}
