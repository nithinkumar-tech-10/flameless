"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { EVENT_DATA } from "@/data/event";
import { EVENT_CUTOUTS, EVENT_IMAGES } from "@/data/images";
import { SectionHeader } from "@/components/SectionHeader";
import { TiltFrame } from "@/components/TiltFrame";
import { staggerContainer, staggerItem } from "@/lib/motion";

function AnimatedCounter({
  target,
  prefix = "",
  suffix = "",
}: {
  target: number;
  prefix?: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView || target === 0) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      const id = setTimeout(() => setCount(target), 0);
      return () => clearTimeout(id);
    }

    const duration = 900;
    const start = performance.now();
    let rafId = 0;

    const step = (now: number) => {
      const elapsed = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setCount(Math.round(eased * target));
      if (elapsed < 1) rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, target]);

  return (
    <span
      ref={ref}
      className="font-heading text-4xl font-bold tracking-wide text-champagne sm:text-5xl"
    >
      {prefix}
      {count}
      {suffix}
    </span>
  );
}

export function AboutSection() {
  return (
    <section id="about" className="relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
          {/* Left: Light-Rays Salad (15.png) in TiltFrame + Overlapping veggies.png */}
          <div className="relative lg:col-span-5">
            <TiltFrame maxTilt={7}>
              <div className="relative overflow-hidden rounded-3xl border border-champagne/25 bg-cream/5 p-2 shadow-jade-glow">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
                  <Image
                    src={EVENT_IMAGES["15"].webp1920}
                    alt="Glass salad bowl with feta and olives illuminated by soft rays"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    placeholder="blur"
                    blurDataURL={EVENT_IMAGES["15"].blurDataURL}
                    className="object-cover"
                  />
                </div>
              </div>
            </TiltFrame>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute -right-4 -bottom-8 w-36 drop-shadow-2xl sm:w-44"
            >
              <Image
                src={EVENT_CUTOUTS.veggies.src}
                alt="Fresh vegetables cutout"
                width={EVENT_CUTOUTS.veggies.width}
                height={EVENT_CUTOUTS.veggies.height}
                className="h-auto w-full object-contain"
              />
            </motion.div>
          </div>

          {/* Right: Copy, Highlights, and 3 Animated Stat Counters */}
          <div className="space-y-8 lg:col-span-7">
            <SectionHeader
              label={EVENT_DATA.about.label}
              line1={EVENT_DATA.about.headingLine1}
              line2={EVENT_DATA.about.headingLine2}
              accentWord={EVENT_DATA.about.accentWord}
              description={EVENT_DATA.about.body}
            />

            <motion.ul
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="grid grid-cols-1 gap-3 sm:grid-cols-3"
            >
              {EVENT_DATA.about.highlights.map((item) => (
                <motion.li
                  key={item}
                  variants={staggerItem}
                  className="flex items-center gap-2.5 rounded-2xl border border-champagne/25 bg-cream/5 px-4 py-3 text-sm text-cream backdrop-blur-sm"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-champagne" />
                  <span>{item}</span>
                </motion.li>
              ))}
            </motion.ul>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="grid grid-cols-1 gap-4 sm:grid-cols-3"
            >
              {EVENT_DATA.about.stats.map((stat) => (
                <motion.div
                  key={stat.label}
                  variants={staggerItem}
                  className="flex flex-col justify-between gap-2 rounded-2xl border border-champagne/25 bg-cream/5 p-5 shadow-glass-glow backdrop-blur-md transition-all duration-300 hover:border-jade/60 hover:shadow-jade-glow"
                >
                  <AnimatedCounter
                    target={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                  />
                  <span className="text-xs font-medium tracking-wider text-cream/65 uppercase">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
