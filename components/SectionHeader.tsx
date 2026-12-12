"use client";

import { motion } from "framer-motion";
import { fadeUpVariant } from "@/lib/motion";

interface SectionHeaderProps {
  label: string;
  line1: string;
  line2: string;
  accentWord?: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
}

export function SectionHeader({
  label,
  line1,
  line2,
  accentWord,
  description,
  align = "left",
  light = false,
}: SectionHeaderProps) {
  const alignment =
    align === "center"
      ? "text-center mx-auto items-center"
      : "text-left items-start";

  return (
    <motion.div
      variants={fadeUpVariant}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      className={`flex max-w-2xl flex-col gap-3 ${alignment}`}
    >
      <span
        className={`font-heading text-xs font-bold tracking-[0.24em] ${
          light ? "text-jade" : "text-champagne"
        }`}
      >
        {label}
      </span>

      <h2 className="font-heading text-4xl font-bold leading-[0.94] tracking-wide sm:text-5xl md:text-6xl">
        <span className={`block ${light ? "text-jade" : "text-champagne"}`}>
          {line1}
        </span>
        <span className={`block ${light ? "text-emerald" : "text-cream"}`}>
          {line2}{" "}
          {accentWord && (
            <span className="font-editorial text-3xl font-medium lowercase sm:text-4xl md:text-5xl">
              {accentWord}
            </span>
          )}
        </span>
      </h2>

      <div className="h-[2px] w-16 rounded-full bg-gradient-to-r from-jade to-champagne" />

      {description && (
        <p
          className={`mt-1 text-base leading-relaxed sm:text-lg ${
            light ? "text-emerald/80" : "text-cream/65"
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
