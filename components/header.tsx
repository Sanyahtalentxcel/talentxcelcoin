import Link from "next/link";
import { Sparkles } from "lucide-react";

const nav = [
  ["Ecosystem", "/#ecosystem"],
  ["Campaigns", "/#campaigns"],
  ["SEO", "/seo"],
  ["Tools", "/tools"],
  ["Launch", "/launch"],
  ["Outreach", "/outreach"],
  ["Blog", "/blog"],
  ["Admin", "/admin"]
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/78 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-white text-ink">
            <Sparkles size={18} />
          </span>
          <span>TalentXcel</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-white/70 md:flex">
          {nav.map(([label, href]) => (
            <Link key={href} href={href} className="transition hover:text-white">
              {label}
            </Link>
          ))}
        </nav>
        <Link
          href="/waitlist"
          className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-ink transition hover:bg-electric"
        >
          Join Waitlist
        </Link>
      </div>
    </header>
  );
}
