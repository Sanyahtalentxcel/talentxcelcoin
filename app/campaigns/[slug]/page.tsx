import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LeadForm } from "@/components/lead-form";
import { campaigns, platforms } from "@/lib/ecosystem";
import { absoluteUrl } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return campaigns.map((campaign) => ({ slug: campaign.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const campaign = campaigns.find((item) => item.slug === slug);
  if (!campaign) return {};

  return {
    title: campaign.title,
    description: campaign.promise,
    alternates: { canonical: absoluteUrl(`/campaigns/${slug}`) }
  };
}

export default async function CampaignPage({ params }: Props) {
  const { slug } = await params;
  const campaign = campaigns.find((item) => item.slug === slug);
  if (!campaign) notFound();

  const platform = platforms.find((item) => item.slug === campaign.platformSlug)!;
  const Icon = platform.icon;

  return (
    <main className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_.9fr]">
        <div>
          <span className={`grid h-14 w-14 place-items-center rounded-xl bg-gradient-to-br ${platform.gradient} text-ink`}>
            <Icon size={26} />
          </span>
          <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-electric">Campaign landing page</p>
          <h1 className="mt-4 text-5xl font-black tracking-tight sm:text-7xl">{campaign.title}</h1>
          <p className="mt-6 text-lg leading-8 text-white/70">{campaign.promise}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="glass rounded-xl p-5">
              <p className="text-sm font-semibold text-ember">Problem</p>
              <p className="mt-3 text-white/66">{campaign.problem}</p>
            </div>
            <div className="glass rounded-xl p-5">
              <p className="text-sm font-semibold text-signal">Audience</p>
              <p className="mt-3 text-white/66">{campaign.segment}</p>
            </div>
          </div>
        </div>
        <LeadForm source={`campaign-${campaign.slug}`} intent={campaign.cta} segment={campaign.segment} />
      </div>
    </main>
  );
}
