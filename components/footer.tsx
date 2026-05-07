import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { platforms } from "@/lib/ecosystem";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 px-4 py-12 sm:px-6">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="text-lg font-semibold">TalentXcel Ecosystem</p>
          <p className="mt-3 max-w-xl text-sm leading-6 text-white/62">
            AI-powered platforms for careers, communication, colleges, communities, logistics, and digital transformation.
          </p>
        </div>
        <div>
          <p className="font-semibold">Platforms</p>
          <div className="mt-3 grid gap-2 text-sm text-white/62">
            {platforms.map((platform) => (
              <Link key={platform.slug} href={`/${platform.slug}`} className="hover:text-white">
                {platform.name}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="font-semibold">Growth</p>
          <div className="mt-3 grid gap-2 text-sm text-white/62">
            {["/seo", "/tools", "/launch", "/outreach", "/demo", "/waitlist", "/partners", "/community", "/contact", "/admin"].map((href) => (
              <Link key={href} href={href} className="capitalize hover:text-white">
                {href.replace("/", "")}
              </Link>
            ))}
          </div>
        </div>
        <div className="md:col-span-3">
          <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-6 text-sm text-white/62">
            <span>Official channels</span>
            {site.social.channels.map((channel) => (
              <a
                key={channel.url}
                href={channel.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/7 px-3 py-2 hover:text-white"
              >
                {channel.label} <ExternalLink size={14} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
