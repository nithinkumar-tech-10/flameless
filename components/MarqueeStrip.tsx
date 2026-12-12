"use client";

import { motion } from "framer-motion";
import { EVENT_DATA } from "@/data/event";

export function MarqueeStrip() {
  const items = Array.from({ length: 6 }, () => EVENT_DATA.marqueeText);

  return (
    <div
      aria-label="Event Motto"
      className="relative overflow-hidden border-y border-champagne/25 bg-cream/5 py-3.5 backdrop-blur-sm"
    >
      <motion.div
        className="flex w-max items-center gap-10 whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 22, ease: "linear", repeat: Infinity }}
      >
        {items.map((text, idx) => (
          <span
            key={idx}
            className="font-heading text-sm font-bold tracking-[0.26em] text-champagne sm:text-base"
          >
            {text}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
