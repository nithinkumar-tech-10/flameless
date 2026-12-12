"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Flame } from "lucide-react";
import { EVENT_DATA } from "@/data/event";
import { EVENT_CUTOUTS } from "@/data/images";
import { SectionHeader } from "@/components/SectionHeader";
import { staggerContainer, staggerItem } from "@/lib/motion";

export function RulesSection() {
  const [openId, setOpenId] = useState<string | null>(
    EVENT_DATA.rules[0]?.id ?? null
  );

  return (
    <section id="rules" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Ornament Divider + Big NO FLAME Badge */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeader
              label="GUIDELINES"
              line1="COMPETITION"
              line2="RULES."
              description="One golden rule above all: zero open flames or gas burners allowed."
            />
          </div>

          <div className="flex items-center justify-start gap-6 lg:col-span-5 lg:justify-end">
            <div className="flex items-center gap-4 rounded-2xl border border-champagne/35 bg-cream/5 px-6 py-4 shadow-champagne-glow backdrop-blur-md">
              <div className="relative flex h-14 w-14 items-center justify-center rounded-full border border-champagne/40 bg-emerald">
                <Flame className="h-7 w-7 text-champagne" />
                <span
                  aria-hidden="true"
                  className="absolute h-0.5 w-10 rotate-45 rounded-full bg-jade"
                />
              </div>
              <div>
                <p className="font-heading text-2xl font-bold tracking-wider text-champagne">
                  NO FLAME
                </p>
                <p className="text-xs tracking-wider text-cream/65 uppercase">
                  100% Fire-Free Arena
                </p>
              </div>
            </div>

            <div className="hidden w-24 shrink-0 drop-shadow-2xl sm:block">
              <Image
                src={EVENT_CUTOUTS.spoons.src}
                alt="Crossed wooden spoons"
                width={EVENT_CUTOUTS.spoons.width}
                height={EVENT_CUTOUTS.spoons.height}
                className="h-auto w-full object-contain"
              />
            </div>
          </div>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-2"
        >
          {EVENT_DATA.rules.map((rule) => {
            const isOpen = openId === rule.id;
            return (
              <motion.div
                key={rule.id}
                variants={staggerItem}
                className={`rounded-2xl border bg-cream/5 backdrop-blur-md transition-all duration-300 hover:border-jade/60 hover:shadow-jade-glow ${
                  rule.highlight
                    ? "border-champagne/50 shadow-champagne-glow"
                    : "border-champagne/25 shadow-glass-glow"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : rule.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-start justify-between gap-4 rounded-2xl p-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jade"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      {rule.highlight && (
                        <span className="font-heading inline-flex items-center gap-1 rounded-full bg-jade/25 px-2.5 py-0.5 text-[10px] font-bold tracking-widest text-champagne">
                          <Flame className="h-3 w-3" />
                          CORE RULE
                        </span>
                      )}
                      <h3 className="font-heading text-xl font-bold tracking-wide text-cream">
                        {rule.title}
                      </h3>
                    </div>
                    <p className="text-sm text-cream/65">{rule.summary}</p>
                  </div>
                  <ChevronDown
                    className={`mt-1 h-5 w-5 shrink-0 text-champagne transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <ul className="space-y-2 border-t border-champagne/20 px-6 pt-4 pb-6 text-sm text-cream">
                        {rule.details.map((line) => (
                          <li key={line} className="flex items-start gap-2.5">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-champagne" />
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
