"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { EVENT_DATA } from "@/data/event";
import { EVENT_CUTOUTS, EVENT_IMAGES } from "@/data/images";
import { SectionHeader } from "@/components/SectionHeader";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative overflow-hidden py-24 sm:py-32">
      {/* Faint 15% backdrop (12.jpg) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-15 mix-blend-screen"
      >
        <Image
          src={EVENT_IMAGES["12"].webp960}
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-emerald via-emerald/80 to-emerald"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-4">
            <SectionHeader
              label="QUESTIONS"
              line1="FREQUENTLY"
              line2="ASKED."
            />
            <div className="hidden w-52 drop-shadow-2xl lg:block">
              <Image
                src={EVENT_CUTOUTS.spices.src}
                alt="Spice jars and fresh herbs"
                width={EVENT_CUTOUTS.spices.width}
                height={EVENT_CUTOUTS.spices.height}
                className="h-auto w-full object-contain"
              />
            </div>
          </div>

          <div className="space-y-3.5 lg:col-span-8">
            {EVENT_DATA.faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-champagne/25 bg-cream/5 shadow-glass-glow backdrop-blur-md transition-all duration-300 hover:border-jade/60 hover:shadow-jade-glow"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 rounded-2xl p-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jade sm:p-6"
                  >
                    <span className="font-heading text-lg font-bold tracking-wide text-cream sm:text-xl">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-champagne transition-transform duration-300 ${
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
                        <p className="border-t border-champagne/20 px-5 pt-4 pb-5 text-sm leading-relaxed text-cream/65 sm:px-6">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
