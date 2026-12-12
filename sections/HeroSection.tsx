"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Calendar } from "lucide-react";
import { EVENT_DATA } from "@/data/event";
import { EVENT_CUTOUTS, EVENT_IMAGES } from "@/data/images";
import { MagneticButton } from "@/components/MagneticButton";
import { TiltFrame } from "@/components/TiltFrame";
import { useIntro } from "@/components/IntroContext";
import { EASE_OUT_EXPO } from "@/lib/motion";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(): TimeLeft {
  const target = new Date(EVENT_DATA.isoDateTime).getTime();
  const diff = Math.max(0, target - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function HeroSection() {
  const { introDone } = useIntro();
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const update = () => setTimeLeft(getTimeLeft());
    const t0 = setTimeout(update, 0);
    const id = setInterval(update, 1000);
    return () => {
      clearTimeout(t0);
      clearInterval(id);
    };
  }, []);

  const tiles = [
    { label: "DAYS", value: timeLeft ? String(timeLeft.days).padStart(2, "0") : "--" },
    { label: "HRS", value: timeLeft ? String(timeLeft.hours).padStart(2, "0") : "--" },
    { label: "MIN", value: timeLeft ? String(timeLeft.minutes).padStart(2, "0") : "--" },
    { label: "SEC", value: timeLeft ? String(timeLeft.seconds).padStart(2, "0") : "--" },
  ];

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden bg-emerald pt-24 pb-16"
    >
      {/* Subtle Jade ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[520px] w-[520px] rounded-full bg-radial from-jade/25 via-emerald/0 to-transparent blur-3xl"
      />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
          className="relative z-10 space-y-6 lg:col-span-6"
        >
          <span className="font-heading inline-block rounded-full border border-champagne/30 bg-cream/5 px-3.5 py-1 text-[11px] font-bold tracking-[0.22em] text-champagne backdrop-blur-sm">
            {EVENT_DATA.heroLabel}
          </span>

          <div className="space-y-2">
            <h1 className="font-heading text-6xl font-bold leading-[0.88] tracking-wide sm:text-7xl xl:text-8xl">
              <span className="block text-champagne">{EVENT_DATA.titleLine1}</span>
              <span className="block text-cream">{EVENT_DATA.titleLine2}</span>
            </h1>
            <p className="pt-1 text-lg tracking-wide text-cream/65 sm:text-xl">
              <span className="font-editorial text-2xl text-champagne sm:text-3xl">
                {EVENT_DATA.tagline}
              </span>
            </p>
          </div>

          <p className="max-w-lg text-sm leading-relaxed text-cream sm:text-base">
            {EVENT_DATA.description}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <MagneticButton
              href={EVENT_DATA.registrationUrl}
              external
              variant="primary"
            >
              REGISTER NOW
            </MagneticButton>
            <MagneticButton href="#details" variant="secondary" showArrow>
              VIEW DETAILS
            </MagneticButton>
          </div>

          {/* Glass Info Card */}
          <div className="max-w-md pt-2">
            <div className="flex items-start gap-4 rounded-2xl border border-champagne/25 bg-cream/5 p-4 shadow-glass-glow backdrop-blur-md transition-all duration-300 hover:border-jade/60 hover:shadow-jade-glow">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-champagne/25 bg-emerald">
                <Calendar className="h-5 w-5 text-champagne" />
              </div>
              <div className="space-y-0.5">
                <p className="font-heading text-sm font-bold tracking-wider text-champagne">
                  {EVENT_DATA.dateDisplay}
                </p>
                <p className="text-base font-bold text-cream">
                  {EVENT_DATA.venue.name}
                </p>
                <p className="text-xs text-cream/65">{EVENT_DATA.timeDisplay}</p>
              </div>
            </div>

            {/* Live Countdown Tiles */}
            <div
              aria-label="Event Countdown"
              className="mt-3 grid grid-cols-4 gap-2.5"
            >
              {tiles.map((tile) => (
                <div
                  key={tile.label}
                  className="flex flex-col items-center justify-center rounded-2xl border border-champagne/25 bg-cream/5 py-2.5 backdrop-blur-sm"
                >
                  <span className="font-heading text-xl font-bold tracking-wider text-champagne sm:text-2xl">
                    {tile.value}
                  </span>
                  <span className="text-[10px] font-medium tracking-[0.18em] text-cream/65">
                    {tile.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right Column: Dark-Green Gold-Rim Bowl (16.png) + Floating salad.png */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={introDone ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.85, delay: 0.12, ease: EASE_OUT_EXPO }}
          className="relative lg:col-span-6"
        >
          {/* Jade radial glow behind hero dish */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-6 rounded-full bg-radial from-jade/30 via-champagne/10 to-transparent blur-3xl"
          />

          <TiltFrame maxTilt={8}>
            <div className="relative overflow-hidden rounded-3xl border border-champagne/30 bg-cream/5 p-2 shadow-jade-glow backdrop-blur-sm">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl">
                <Image
                  src={EVENT_IMAGES["16"].webp1920}
                  alt="Flameless Magic dark green bowl with gold rim and fresh flying vegetables"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  placeholder="blur"
                  blurDataURL={EVENT_IMAGES["16"].blurDataURL}
                  className="object-cover"
                />
                {/* Soft emerald edge scrim */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-emerald/75 via-transparent to-emerald/20"
                />
              </div>
            </div>
          </TiltFrame>

          {/* Floating salad cutout beside the hero visual */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -bottom-8 -left-4 hidden w-36 drop-shadow-2xl sm:block md:-left-8 md:w-44"
          >
            <Image
              src={EVENT_CUTOUTS.salad.src}
              alt="Floating fresh salad bowl"
              width={EVENT_CUTOUTS.salad.width}
              height={EVENT_CUTOUTS.salad.height}
              className="h-auto w-full object-contain"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
