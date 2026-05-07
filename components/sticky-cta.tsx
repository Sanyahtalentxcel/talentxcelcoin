"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageCircle, Rocket, Users } from "lucide-react";
import { site } from "@/lib/site";

export function StickyCta() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  return (
    <div className="fixed bottom-3 left-1/2 z-50 w-[calc(100%-1rem)] max-w-xl -translate-x-1/2 rounded-xl border border-white/12 bg-ink/88 p-2 shadow-glow backdrop-blur-xl sm:bottom-5">
      <div className="grid grid-cols-3 gap-2 text-xs font-semibold sm:text-sm">
        <a className="flex items-center justify-center gap-1 rounded-lg bg-signal px-2 py-2 text-ink" href={`https://wa.me/${site.whatsapp}`}>
          <MessageCircle size={16} /> WhatsApp
        </a>
        <Link className="flex items-center justify-center gap-1 rounded-lg bg-white px-2 py-2 text-ink" href="/demo">
          <Rocket size={16} /> Demo
        </Link>
        <Link className="flex items-center justify-center gap-1 rounded-lg border border-white/14 px-2 py-2 text-white" href="/community">
          <Users size={16} /> Community
        </Link>
      </div>
    </div>
  );
}
