import type { Metadata } from "next";
import Script from "next/script";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { LeadForm } from "@/components/lead-form";
import { platforms } from "@/lib/ecosystem";
import { breadcrumbSchema, faqSchema, findSeoPage, getSeoPages, relatedSeoPages } from "@/lib/programmatic-seo";

type Props = { params: Promise<{ cluster: string; slug: string }> };

export const revalidate = 86400;

export function generateStaticParams() {
  return getSeoPages(220).map((page) => ({ cluster: page.cluster, slug: page.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { cluster, slug } = await params;
  const page = findSeoPage(cluster, slug);
  if (!page) return {};
  return {
    title: page.title,
    description: page.description,
    keywords: [page.keyword, page.cluster, page.audience],
    alternates: { canonical: page.canonical },
    openGraph: { title: page.title, description: page.description, url: page.canonical },
    twitter: { card: "summary_large_image", title: page.title, description: page.description }
  };
}

export default async function SeoPage({ params }: Props) {
  const { cluster, slug } = await params;
  const page = findSeoPage(cluster, slug);
  if (!page) notFound();
  const platform = platforms.find((item) => item.slug === page.productSlug)!;
  const Icon = platform.icon;
  const related = relatedSeoPages(page);

  return (
    <main className="px-4 py-16 sm:px-6 sm:py-24">
      <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(page)) }} />
      <Script id="breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(page)) }} />
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_.78fr]">
        <article>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-electric">TalentXcel SEO engine</p>
          <h1 className="mt-4 text-4xl font-black tracking-tight sm:text-6xl">{page.keyword}</h1>
          <p className="mt-6 text-lg leading-8 text-white/70">{page.description}</p>
          <div className="mt-8 glass rounded-xl p-6">
            <span className={`grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br ${platform.gradient} text-ink`}>
              <Icon size={22} />
            </span>
            <h2 className="mt-5 text-2xl font-semibold">Why TalentXcel fits this search</h2>
            <p className="mt-3 leading-7 text-white/66">
              The answer is not another isolated tool. TalentXcel connects {platform.name} with careers, colleges, communication, logistics, and community workflows so every user journey can route toward the right outcome.
            </p>
            <Link href={`/${platform.slug}`} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-signal">
              Explore {platform.name} <ArrowRight size={16} />
            </Link>
          </div>
          <div className="mt-8 grid gap-3">
            {page.faqs.map((faq) => (
              <div key={faq.question} className="rounded-xl border border-white/10 bg-white/7 p-4">
                <h3 className="flex items-start gap-2 font-semibold"><CheckCircle2 className="mt-0.5 text-signal" size={18} /> {faq.question}</h3>
                <p className="mt-2 text-sm leading-6 text-white/62">{faq.answer}</p>
              </div>
            ))}
          </div>
        </article>
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <LeadForm source={`seo-${page.cluster}`} intent={page.keyword} segment={page.audience} compact />
        </aside>
      </div>
      <div className="mx-auto mt-16 max-w-7xl">
        <h2 className="text-2xl font-semibold">Related long-tail pages</h2>
        <div className="mt-5 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          {related.map((item) => (
            <Link key={item.slug} href={`/seo/${item.cluster}/${item.slug}`} className="rounded-lg border border-white/10 bg-white/7 p-3 text-sm text-white/66 hover:text-white">
              {item.keyword}
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
