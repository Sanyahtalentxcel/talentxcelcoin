import { platforms } from "@/lib/ecosystem";
import { absoluteUrl } from "@/lib/site";

export type SeoCluster = {
  slug: string;
  name: string;
  audience: string;
  intent: "commercial" | "informational" | "comparison" | "local";
  productSlug: string;
  modifiers: string[];
  questions: string[];
};

export type SeoPage = {
  slug: string;
  cluster: string;
  title: string;
  description: string;
  keyword: string;
  audience: string;
  productSlug: string;
  intent: SeoCluster["intent"];
  canonical: string;
  faqs: { question: string; answer: string }[];
};

export const seoClusters: SeoCluster[] = [
  {
    slug: "ai-careers",
    name: "AI Careers India",
    audience: "students, freshers, recruiters, trainers",
    intent: "commercial",
    productSlug: "talentxcel",
    modifiers: [
      "best ai resume builder for students",
      "ATS score checker India",
      "free resume score checker for freshers",
      "AI resume roast for students",
      "AI interview coach for freshers",
      "LinkedIn headline optimizer for students",
      "ai hiring platform for freshers",
      "ai jobs India",
      "resume optimization tools",
      "campus hiring platform India",
      "student career network India"
    ],
    questions: [
      "How can AI help students get hired faster?",
      "What should freshers use to improve resumes?",
      "How can recruiters discover verified student talent?"
    ]
  },
  {
    slug: "ai-communication",
    name: "AI Communication Platforms",
    audience: "students, creators, communities, founders",
    intent: "comparison",
    productSlug: "chatr",
    modifiers: [
      "top ai networking platforms india",
      "ai communication platform for students",
      "whatsapp alternative for colleges",
      "ai social platform India",
      "student networking platform",
      "community chat platform India",
      "creator community platform India",
      "AI group chat for students",
      "student community app India"
    ],
    questions: [
      "What makes an AI communication platform useful?",
      "Can student communities use AI for networking?",
      "How is CHATR connected with TalentXcel?"
    ]
  },
  {
    slug: "college-os",
    name: "College Operating System",
    audience: "principals, institutions, admissions teams, placement cells",
    intent: "commercial",
    productSlug: "colleges",
    modifiers: [
      "best college operating system",
      "ai campus hiring tools",
      "college admissions CRM India",
      "college ERP alternative India",
      "AI readiness score for colleges",
      "placement cell automation software",
      "admissions follow up automation",
      "student engagement platform India",
      "placement management software India",
      "college digital transformation tools"
    ],
    questions: [
      "What is a college operating system?",
      "How can colleges improve admissions follow-up?",
      "Can CollegeOS connect students with TalentXcel Careers?"
    ]
  },
  {
    slug: "logistics-intelligence",
    name: "Logistics Intelligence",
    audience: "fleet owners, transport companies, logistics operators",
    intent: "commercial",
    productSlug: "trucxel",
    modifiers: [
      "truck route optimization india",
      "fleet operations software India",
      "transport lead management",
      "logistics intelligence platform",
      "dispatch management tools India",
      "truck profit calculator India",
      "transport CRM India",
      "fleet profit calculator India",
      "truck load management software India"
    ],
    questions: [
      "How can logistics operators improve profit?",
      "What is logistics intelligence?",
      "How can transport companies capture more leads?"
    ]
  }
];

export const growthLocations = [
  "india",
  "delhi",
  "mumbai",
  "bangalore",
  "hyderabad",
  "pune",
  "chennai",
  "kolkata",
  "lucknow",
  "jaipur",
  "ahmedabad",
  "srinagar"
];

export function toSlug(input: string) {
  return input
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function getSeoPages(limit = 500): SeoPage[] {
  const pages: SeoPage[] = [];

  for (const cluster of seoClusters) {
    for (const modifier of cluster.modifiers) {
      pages.push(makeSeoPage(cluster, modifier));
      for (const location of growthLocations) pages.push(makeSeoPage(cluster, `${modifier} in ${location}`));
    }
  }

  return pages.slice(0, limit);
}

export function makeSeoPage(cluster: SeoCluster, keyword: string): SeoPage {
  const platform = platforms.find((item) => item.slug === cluster.productSlug)!;
  const slug = toSlug(keyword);

  return {
    slug,
    cluster: cluster.slug,
    title: `${keyword.replace(/\b\w/g, (letter) => letter.toUpperCase())} | TalentXcel`,
    description: `${platform.name} and the TalentXcel ecosystem help ${cluster.audience} use AI for ${cluster.name.toLowerCase()}, growth, communication, and measurable outcomes.`,
    keyword,
    audience: cluster.audience,
    productSlug: cluster.productSlug,
    intent: cluster.intent,
    canonical: absoluteUrl(`/seo/${cluster.slug}/${slug}`),
    faqs: cluster.questions.map((question) => ({
      question,
      answer: `TalentXcel connects ${platform.name} with the wider ecosystem so ${cluster.audience} can move from discovery to action without switching between disconnected tools.`
    }))
  };
}

export function findSeoPage(clusterSlug: string, pageSlug: string) {
  return getSeoPages(1000).find((page) => page.cluster === clusterSlug && page.slug === pageSlug);
}

export function relatedSeoPages(page: SeoPage) {
  return getSeoPages(1000)
    .filter((item) => item.cluster === page.cluster && item.slug !== page.slug)
    .slice(0, 8);
}

export function breadcrumbSchema(page: SeoPage) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "SEO", item: absoluteUrl("/seo") },
      { "@type": "ListItem", position: 3, name: page.keyword, item: page.canonical }
    ]
  };
}

export function faqSchema(page: SeoPage) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer }
    }))
  };
}

export function chunkedSeoSitemaps(size = 100) {
  const pages = getSeoPages(1000);
  const count = Math.ceil(pages.length / size);
  return Array.from({ length: count }, (_, index) => ({
    id: `${index + 1}`,
    start: index * size,
    end: index * size + size
  }));
}
