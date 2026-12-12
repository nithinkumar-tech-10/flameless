"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { EVENT_DATA } from "@/data/event";
import { EVENT_IMAGES } from "@/data/images";
import { SectionHeader } from "@/components/SectionHeader";
import { TiltFrame } from "@/components/TiltFrame";
import { EASE_OUT_EXPO, staggerContainer, staggerItem } from "@/lib/motion";

export function JudgingSection() {
  return (
    <section id="judging" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: Circular crop of top-down orange slices (11.jpg) */}
          <div className="flex flex-col items-center gap-6 lg:col-span-5">
            <SectionHeader
              label="SCORING"
              line1="JUDGING"
              line2="CRITERIA."
              description="Every dish is evaluated across five culinary pillars."
            />

            <TiltFrame maxTilt={8}>
              <div className="relative h-64 w-64 rounded-full border-2 border-champagne/35 bg-cream/5 p-2 shadow-jade-glow sm:h-72 sm:w-72">
                <div className="relative h-full w-full overflow-hidden rounded-full">
                  <Image
                    src={EVENT_IMAGES["11"].webp960}
                    alt="Top-down citrus and mint garnish presentation"
                    fill
                    sizes="288px"
                    placeholder="blur"
                    blurDataURL={EVENT_IMAGES["11"].blurDataURL}
                    className="object-cover"
                  />
                </div>
              </div>
            </TiltFrame>
          </div>

          {/* Right: Animated Criteria Bars */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="space-y-4 lg:col-span-7"
          >
            {EVENT_DATA.judging.map((criterion, idx) => (
              <motion.div
                key={criterion.name}
                variants={staggerItem}
                className="rounded-2xl border border-champagne/25 bg-cream/5 p-5 shadow-glass-glow backdrop-blur-md transition-all duration-300 hover:border-jade/60 hover:shadow-jade-glow sm:p-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="font-heading text-xl font-bold tracking-wide text-cream">
                      {criterion.name}
                    </h3>
                    <p className="mt-0.5 text-sm text-cream/65">
                      {criterion.description}
                    </p>
                  </div>
                  <span className="font-heading text-2xl font-bold text-champagne">
                    {criterion.weight}%
                  </span>
                </div>

                <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-emerald">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${criterion.weight}%` }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{
                      duration: 0.9,
                      delay: idx * 0.08,
                      ease: EASE_OUT_EXPO,
                    }}
                    className="h-full rounded-full bg-gradient-to-r from-jade to-champagne shadow-jade-glow"
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
