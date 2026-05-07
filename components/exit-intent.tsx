"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { LeadForm } from "@/components/lead-form";

export function ExitIntent() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (pathname?.startsWith("/admin")) return;

    function onMouseLeave(event: MouseEvent) {
      if (event.clientY <= 0 && !dismissed) setOpen(true);
    }

    document.addEventListener("mouseleave", onMouseLeave);
    return () => document.removeEventListener("mouseleave", onMouseLeave);
  }, [dismissed, pathname]);

  if (!open || pathname?.startsWith("/admin")) return null;

  return (
    <div className="fixed inset-0 z-[60] grid place-items-center bg-black/70 px-4 backdrop-blur-sm">
      <div className="relative w-full max-w-lg">
        <button
          aria-label="Close"
          onClick={() => {
            setOpen(false);
            setDismissed(true);
          }}
          className="absolute -right-2 -top-2 grid h-9 w-9 place-items-center rounded-lg bg-white text-ink"
        >
          <X size={18} />
        </button>
        <div className="glass rounded-2xl p-5">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-electric">Before you go</p>
          <h2 className="mt-3 text-3xl font-black">Get the TalentXcel ecosystem growth plan</h2>
          <p className="mt-3 text-sm leading-6 text-white/64">
            Share your details and we will route you to the right demo, waitlist, or partner funnel.
          </p>
          <div className="mt-5">
            <LeadForm source="exit-intent" intent="growth-plan" segment="website-visitor" compact />
          </div>
        </div>
      </div>
    </div>
  );
}
