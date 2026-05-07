import type { Metadata } from "next";
import Script from "next/script";
import { notFound } from "next/navigation";
import { LeadForm } from "@/components/lead-form";
import { ToolRunner } from "@/components/tool-runner";
import { viralTools } from "@/lib/growth-machine";
import { getToolPageConfig } from "@/lib/tool-pages";
import { absoluteUrl } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return viralTools.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tool = viralTools.find((item) => item.slug === slug);
  if (!tool) return {};
  const config = getToolPageConfig(tool.slug);
  return {
    title: config?.seoTitle || tool.name,
    description: config?.seoDescription || tool.promise,
    alternates: { canonical: absoluteUrl(`/tools/${tool.slug}`) },
    openGraph: { title: config?.seoTitle || tool.name, description: config?.seoDescription || tool.promise, url: absoluteUrl(`/tools/${tool.slug}`) }
  };
}

export default async function ToolPage({ params }: Props) {
  const { slug } = await params;
  const tool = viralTools.find((item) => item.slug === slug);
  if (!tool) notFound();
  const config = getToolPageConfig(tool.slug);
  const schema = config
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: config.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer }
        }))
      }
    : null;

  return (
    <main className="px-4 py-16 sm:px-6 sm:py-24">
      {schema ? <Script id={`${tool.slug}-faq`} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} /> : null}
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_.75fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-electric">Free AI growth tool</p>
          <h1 className="mt-4 text-5xl font-black tracking-tight sm:text-7xl">{tool.name}</h1>
          <p className="mt-6 text-lg leading-8 text-white/70">{config?.seoDescription || tool.promise}</p>
          <div className="mt-8">
            <ToolRunner tool={tool} />
          </div>
          {config ? (
            <section className="mt-10 grid gap-3">
              <h2 className="text-2xl font-semibold">FAQs</h2>
              {config.faqs.map((faq) => (
                <div key={faq.question} className="rounded-xl border border-white/10 bg-white/7 p-4">
                  <h3 className="font-semibold">{faq.question}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/62">{faq.answer}</p>
                </div>
              ))}
            </section>
          ) : null}
        </div>
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <LeadForm source={`tool-${tool.slug}`} intent={tool.name} segment={tool.audience} compact />
        </aside>
      </div>
    </main>
  );
}
