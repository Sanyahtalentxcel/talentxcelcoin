"use client";

import { motion } from "framer-motion";
import { platforms } from "@/lib/ecosystem";

export function EcosystemMap() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[540px] rounded-2xl border border-white/10 bg-grid grid-bg p-4 shadow-glow">
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/10 to-transparent" />
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
        className="absolute left-1/2 top-1/2 h-[58%] w-[58%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-electric/35"
      />
      <div className="absolute left-1/2 top-1/2 grid h-32 w-32 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl border border-white/14 bg-white text-center text-sm font-black text-ink shadow-glow">
        TalentXcel
        <span className="block text-xs font-semibold text-ink/60">Growth OS</span>
      </div>
      {platforms.map((platform, index) => {
        const positions = [
          "left-[8%] top-[16%]",
          "right-[7%] top-[18%]",
          "bottom-[13%] left-[10%]",
          "bottom-[10%] right-[8%]"
        ];
        const Icon = platform.icon;
        return (
          <motion.a
            key={platform.slug}
            href={`/${platform.slug}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`glass absolute ${positions[index]} w-36 rounded-xl p-3 transition hover:-translate-y-1 hover:bg-white/12`}
          >
            <span className={`mb-3 grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br ${platform.gradient} text-ink`}>
              <Icon size={18} />
            </span>
            <span className="block text-sm font-semibold">{platform.name}</span>
            <span className="mt-1 block text-xs leading-5 text-white/58">{platform.eyebrow}</span>
          </motion.a>
        );
      })}
    </div>
  );
}
