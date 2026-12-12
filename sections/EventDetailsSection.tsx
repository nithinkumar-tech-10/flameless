"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Calendar, ExternalLink, MapPin, Users, Wallet } from "lucide-react";
import { EVENT_DATA } from "@/data/event";
import { EVENT_IMAGES } from "@/data/images";
import { SectionHeader } from "@/components/SectionHeader";
import { staggerContainer, staggerItem } from "@/lib/motion";

const ICON_MAP = {
  calendar: Calendar,
  wallet: Wallet,
  mapPin: MapPin,
  users: Users,
} as const;

export function EventDetailsSection() {
  return (
    <section id="details" className="relative overflow-hidden py-24 sm:py-32">
      {/* Faint 15% opacity parallax backdrop (12.jpg) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-15 mix-blend-screen"
      >
        <Image
          src={EVENT_IMAGES["12"].webp1920}
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-emerald via-emerald/75 to-emerald"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="EVENT DETAILS"
          line1="WHEN, WHERE"
          line2="& WHO."
          description="Everything you need to know for Flameless Magic 2K26 at GMIT Campus, Mandya."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {EVENT_DATA.details.map((item) => {
            const Icon = ICON_MAP[item.icon as keyof typeof ICON_MAP];
            const cardInner = (
              <div className="flex h-full flex-col justify-between gap-5 rounded-2xl border border-champagne/25 bg-cream/5 p-6 shadow-glass-glow backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-jade/60 hover:shadow-jade-glow">
                <div className="flex items-center justify-between">
                  <span className="font-heading text-xs font-bold tracking-[0.2em] text-champagne">
                    {item.label}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-champagne/25 bg-emerald">
                    <Icon className="h-5 w-5 text-champagne" />
                  </div>
                </div>

                <div className="space-y-1">
                  <p className="font-heading text-2xl font-bold tracking-wide text-cream">
                    {item.value}
                  </p>
                  <p className="flex items-center gap-1.5 text-xs text-cream/65">
                    <span>{item.subtext}</span>
                    {"href" in item && item.href && (
                      <ExternalLink className="h-3.5 w-3.5 text-jade" />
                    )}
                  </p>
                </div>
              </div>
            );

            return (
              <motion.div key={item.label} variants={staggerItem}>
                {"href" in item && item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${item.value} — Open in Google Maps`}
                    className="block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jade"
                  >
                    {cardInner}
                  </a>
                ) : (
                  cardInner
                )}
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
