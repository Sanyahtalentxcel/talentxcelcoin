import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { platforms } from "@/lib/ecosystem";

export function PlatformCard({ platform }: { platform: (typeof platforms)[number] }) {
  const Icon = platform.icon;

  return (
    <Link href={`/${platform.slug}`} className="group glass rounded-xl p-5 transition duration-300 hover:-translate-y-1 hover:bg-white/12">
      <div className="flex items-start justify-between gap-4">
        <span className={`grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br ${platform.gradient} text-ink`}>
          <Icon size={22} />
        </span>
        <ArrowUpRight className="text-white/36 transition group-hover:text-white" />
      </div>
      <p className="mt-5 text-sm font-semibold uppercase tracking-[0.16em] text-electric">{platform.eyebrow}</p>
      <h3 className="mt-2 text-2xl font-semibold">{platform.name}</h3>
      <p className="mt-3 min-h-24 text-sm leading-6 text-white/66">{platform.description}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {platform.useCases.map((useCase) => (
          <span key={useCase} className="rounded-md border border-white/10 bg-white/7 px-2.5 py-1 text-xs text-white/68">
            {useCase}
          </span>
        ))}
      </div>
      <p className="mt-5 text-sm font-semibold text-signal">{platform.cta}</p>
    </Link>
  );
}
