import {
  BriefcaseBusiness,
  Building2,
  GraduationCap,
  MessageCircle,
  Network,
  Truck,
  Users,
  Zap
} from "lucide-react";

export const platforms = [
  {
    slug: "chatr",
    name: "CHATR AI",
    url: "https://chatr.chat",
    icon: MessageCircle,
    eyebrow: "AI communication and communities",
    description:
      "An AI-first communication platform for students, creators, communities, and high-velocity digital networks.",
    audience: "Students, creators, communities, founders",
    cta: "Join Chatr",
    gradient: "from-cyan-300 via-sky-400 to-blue-500",
    useCases: ["AI chats", "community rooms", "creator networks", "student groups"],
    keywords: ["AI communication platform", "AI social platform", "student networking platform"]
  },
  {
    slug: "talentxcel",
    name: "TalentXcel Careers",
    url: "https://talentxcel.in",
    icon: BriefcaseBusiness,
    eyebrow: "AI careers and hiring",
    description:
      "A career and talent network for AI resumes, skill discovery, campus hiring, trainers, recruiters, and opportunity matching.",
    audience: "Students, job seekers, recruiters, trainers",
    cta: "Join TalentXcel",
    gradient: "from-lime-300 via-emerald-400 to-teal-500",
    useCases: ["AI resumes", "job discovery", "campus hiring", "trainer networks"],
    keywords: ["AI careers India", "AI resume platform", "AI jobs India", "campus hiring platform"]
  },
  {
    slug: "colleges",
    name: "CollegeOS",
    url: "/colleges",
    icon: GraduationCap,
    eyebrow: "AI operating system for institutions",
    description:
      "A modern college growth and operations stack for admissions, student engagement, communication, placements, and analytics.",
    audience: "Colleges, principals, admissions teams",
    cta: "Book Free Demo",
    gradient: "from-fuchsia-300 via-rose-400 to-orange-400",
    useCases: ["admissions CRM", "student systems", "placement workflows", "institution analytics"],
    keywords: ["college operating system", "campus hiring platform", "student engagement platform"]
  },
  {
    slug: "trucxel",
    name: "TruckXcel / Trucxel",
    url: "/trucxel",
    icon: Truck,
    eyebrow: "Logistics intelligence",
    description:
      "A logistics intelligence layer for fleet owners, transport operators, dispatch visibility, and smarter field operations.",
    audience: "Fleet owners, transport companies, logistics operators",
    cta: "Optimize Operations",
    gradient: "from-amber-300 via-orange-500 to-red-500",
    useCases: ["fleet workflows", "dispatch intelligence", "operator leads", "transport analytics"],
    keywords: ["logistics intelligence platform", "fleet operations India", "transport technology"]
  }
];

export const growthStats = [
  { label: "AI platforms", value: "6+" },
  { label: "Monthly budget target", value: "Rs 5K" },
  { label: "SEO pages ready", value: "1K+" },
  { label: "Funnels", value: "12" }
];

export const aiFeatures = [
  {
    icon: Zap,
    title: "AI Growth Workflows",
    text: "Generate campaign briefs, landing pages, content calendars, outreach scripts, and lead follow-ups from one operating layer."
  },
  {
    icon: MessageCircle,
    title: "AI Communication",
    text: "Turn conversations, communities, and WhatsApp responses into measurable acquisition and retention loops."
  },
  {
    icon: Users,
    title: "AI Hiring Network",
    text: "Connect students, trainers, recruiters, and institutions through intelligent career and campus hiring flows."
  },
  {
    icon: Building2,
    title: "AI College Systems",
    text: "Help institutions modernize admissions, communication, placement workflows, and student engagement."
  },
  {
    icon: Truck,
    title: "AI Logistics Signals",
    text: "Build lead magnets and workflows for operators who need better dispatch, fleet, and customer visibility."
  },
  {
    icon: Network,
    title: "Ecosystem Routing",
    text: "Every visitor is routed to the right product, CTA, and follow-up path based on segment and intent."
  }
];

export const campaigns = [
  {
    slug: "colleges-os-demo",
    title: "CollegeOS Demo",
    segment: "principals, institutions, admissions teams",
    cta: "Book Free Demo",
    problem: "Admissions, student engagement, placement communication, and lead follow-up are scattered across too many tools.",
    promise: "Run college growth and student operations from one AI-ready operating layer.",
    platformSlug: "colleges"
  },
  {
    slug: "chatr-early-access",
    title: "CHATR Early Access",
    segment: "students, creators, communities",
    cta: "Join Chatr",
    problem: "Young communities need faster, smarter spaces for communication, discovery, and identity.",
    promise: "Join an AI-native social communication platform built for India's next digital communities.",
    platformSlug: "chatr"
  },
  {
    slug: "talentxcel-network",
    title: "TalentXcel Network",
    segment: "students, recruiters, trainers",
    cta: "Join TalentXcel",
    problem: "Students need visibility, recruiters need trust, and trainers need distribution.",
    promise: "Create an AI-powered bridge between skills, opportunities, training, and hiring.",
    platformSlug: "talentxcel"
  },
  {
    slug: "trucxel-operators",
    title: "TruckXcel / Trucxel Operators",
    segment: "fleet owners, transport companies, logistics operators",
    cta: "Optimize Operations",
    problem: "Transport operations lose money when leads, dispatch, customer updates, and fleet visibility are disconnected.",
    promise: "Use logistics intelligence to turn daily operations into a measurable growth system.",
    platformSlug: "trucxel"
  }
];
