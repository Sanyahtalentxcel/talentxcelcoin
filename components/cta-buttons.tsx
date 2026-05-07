import Link from "next/link";
import { CalendarCheck, MessageCircle, Users } from "lucide-react";
import { site } from "@/lib/site";

export function CtaButtons({ compact = false }: { compact?: boolean }) {
  const base = "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition";
  const size = compact ? "px-3 py-2 text-sm" : "px-5 py-3";

  return (
    <div className="flex flex-wrap gap-3">
      <Link className={`${base} ${size} bg-white text-ink hover:bg-electric`} href="/demo">
        <CalendarCheck size={18} /> Book Demo
      </Link>
      <Link className={`${base} ${size} glass hover:bg-white/15`} href="/waitlist">
        <Users size={18} /> Join Waitlist
      </Link>
      <a
        className={`${base} ${size} border border-signal/40 bg-signal/12 text-signal hover:bg-signal hover:text-ink`}
        href={`https://wa.me/${site.whatsapp}?text=I%20want%20to%20explore%20the%20TalentXcel%20ecosystem`}
      >
        <MessageCircle size={18} /> WhatsApp
      </a>
    </div>
  );
}
