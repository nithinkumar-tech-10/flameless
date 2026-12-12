"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { EVENT_DATA } from "@/data/event";
import { EVENT_IMAGES } from "@/data/images";
import { SectionHeader } from "@/components/SectionHeader";
import { MagneticButton } from "@/components/MagneticButton";
import { TiltFrame } from "@/components/TiltFrame";
import { fadeUpVariant } from "@/lib/motion";

export function PrizesSection() {
  return (
    <section id="prizes" className="relative overflow-hidden py-24 sm:py-32">
      {/* Image 14 cropped to center 80% + radial edge mask */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-15"
      >
        <div className="mask-radial-soft relative h-[80%] w-[80%] overflow-hidden">
          <Image
            src={EVENT_IMAGES["14"].webp1920}
            alt=""
            fill
            sizes="80vw"
            className="scale-110 object-cover"
          />
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="REWARDS"
          line1="COOK SMART."
          line2="WIN BIG."
          description={EVENT_DATA.prizesSection.intro}
          align="center"
        />

        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-12"
        >
          <TiltFrame maxTilt={5}>
            <div className="relative flex flex-col items-center gap-6 rounded-3xl border border-champagne/40 bg-cream/5 px-6 py-12 text-center shadow-champagne-glow backdrop-blur-md transition-all duration-300 hover:border-jade/60 hover:shadow-jade-glow sm:px-12">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-champagne/40 bg-emerald shadow-champagne-glow">
                <Sparkles className="h-8 w-8 text-champagne" />
              </div>

              <div className="space-y-3">
                <h3 className="font-heading text-3xl font-bold tracking-wide text-champagne sm:text-5xl">
                  {EVENT_DATA.prizesSection.cardHeading}
                </h3>
                <p className="mx-auto max-w-lg text-base text-cream/80 sm:text-lg">
                  {EVENT_DATA.prizesSection.cardSubtext}
                </p>
              </div>

              <MagneticButton
                href={EVENT_DATA.registrationUrl}
                external
                variant="primary"
                showArrow
              >
                REGISTER NOW
              </MagneticButton>
            </div>
          </TiltFrame>
        </motion.div>
      </div>
    </section>
  );
}
