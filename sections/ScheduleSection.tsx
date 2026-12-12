"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { EVENT_DATA } from "@/data/event";
import { EVENT_CUTOUTS, EVENT_IMAGES } from "@/data/images";
import { SectionHeader } from "@/components/SectionHeader";
import { staggerContainer, staggerItem } from "@/lib/motion";

export function ScheduleSection() {
  return (
    <section id="schedule" className="relative overflow-hidden py-24 sm:py-32">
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
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-4">
            <SectionHeader
              label="TIMELINE"
              line1="EVENT"
              line2="SCHEDULE."
              description={`Starts at ${EVENT_DATA.timeDisplay} on ${EVENT_DATA.dateDisplay}.`}
            />

            <p className="rounded-xl border border-champagne/25 bg-cream/5 px-4 py-3 text-xs text-cream/80 backdrop-blur-sm">
              {EVENT_DATA.scheduleNote}
            </p>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="hidden w-56 drop-shadow-2xl lg:block"
            >
              <Image
                src={EVENT_CUTOUTS.spices.src}
                alt="Culinary spice jars and herbs"
                width={EVENT_CUTOUTS.spices.width}
                height={EVENT_CUTOUTS.spices.height}
                className="h-auto w-full object-contain"
              />
            </motion.div>
          </div>

          <motion.ol
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="relative space-y-5 border-l border-champagne/25 pl-6 sm:pl-10 lg:col-span-8"
          >
            {EVENT_DATA.schedule.map((slot) => (
              <motion.li
                key={slot.time + slot.title}
                variants={staggerItem}
                className="relative rounded-2xl border border-champagne/25 bg-cream/5 p-5 shadow-glass-glow backdrop-blur-md transition-all duration-300 hover:border-jade/60 hover:shadow-jade-glow sm:p-6"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] top-7 h-3.5 w-3.5 rounded-full border-2 border-champagne bg-emerald shadow-champagne-glow sm:-left-[47px]"
                />
                <span className="font-heading inline-block w-fit rounded-full border border-champagne/30 bg-emerald px-3 py-1 text-xs font-bold tracking-[0.18em] text-champagne">
                  {slot.time}
                </span>
                <h3 className="font-heading mt-3 text-xl font-bold tracking-wide text-cream sm:text-2xl">
                  {slot.title}
                </h3>
                <p className="mt-1 text-sm text-cream/65">{slot.description}</p>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </div>
    </section>
  );
}
