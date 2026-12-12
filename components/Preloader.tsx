"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EVENT_DATA } from "@/data/event";
import { EVENT_CUTOUTS } from "@/data/images";

export function Preloader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(20);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      const id = setTimeout(() => setVisible(false), 120);
      return () => clearTimeout(id);
    }

    const t1 = setTimeout(() => setProgress(55), 160);
    const t2 = setTimeout(() => setProgress(88), 400);
    const t3 = setTimeout(() => setProgress(100), 650);
    const t4 = setTimeout(() => setVisible(false), 980);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-label="Loading Flameless Magic 2K26"
          initial={{ opacity: 1, y: 0 }}
          exit={{
            opacity: 0,
            y: -24,
            transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-emerald px-6"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-72 w-72 rounded-full bg-radial from-jade/25 via-champagne/10 to-transparent blur-3xl"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="relative z-10 flex w-full max-w-xs flex-col items-center gap-5 text-center"
          >
            <Image
              src={EVENT_CUTOUTS.hat.src}
              alt="Flameless Magic Chef Hat"
              width={EVENT_CUTOUTS.hat.width}
              height={EVENT_CUTOUTS.hat.height}
              className="h-24 w-auto object-contain drop-shadow-2xl"
              priority
            />

            <div className="space-y-1">
              <p className="font-heading text-2xl font-bold tracking-wider text-cream">
                {EVENT_DATA.shortName}
              </p>
              <p className="font-editorial text-lg text-champagne">
                {EVENT_DATA.tagline}
              </p>
            </div>

            <div className="w-full space-y-2">
              <div className="h-[2px] w-full overflow-hidden rounded-full bg-cream/15">
                <div
                  className="h-full rounded-full bg-champagne transition-all duration-300 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="font-heading text-[11px] font-bold tracking-[0.22em] text-champagne">
                PREPARING STATION {progress}%
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
