"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MapPin, Menu, X } from "lucide-react";
import { EVENT_DATA } from "@/data/event";
import { EVENT_CUTOUTS } from "@/data/images";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Schedule", href: "#schedule" },
  { label: "Rules", href: "#rules" },
  { label: "Prizes", href: "#prizes" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`sticky top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "border-b border-champagne/25 bg-emerald/90 backdrop-blur-md"
            : "border-b border-champagne/15 bg-emerald/70 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a
            href="#hero"
            className="group flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jade"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-champagne/30 bg-cream/5 p-1 shadow-glass-glow transition-colors group-hover:border-jade">
              <Image
                src={EVENT_CUTOUTS.hat.src}
                alt={EVENT_DATA.logo.alt}
                width={EVENT_CUTOUTS.hat.width}
                height={EVENT_CUTOUTS.hat.height}
                className="h-8 w-auto object-contain"
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-heading text-base font-bold tracking-wider text-cream sm:text-lg">
                {EVENT_DATA.shortName}
              </span>
              <span className="mt-0.5 text-[10px] font-medium tracking-[0.18em] text-champagne uppercase">
                {EVENT_DATA.tagline}
              </span>
            </div>
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-heading text-xs font-bold tracking-[0.16em] text-cream/85 transition-colors hover:text-jade focus-visible:text-champagne focus-visible:outline-none"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={EVENT_DATA.venue.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-full border border-champagne/30 bg-cream/5 px-3 py-1.5 text-xs font-medium text-cream transition-colors hover:border-jade hover:text-champagne sm:inline-flex"
            >
              <MapPin className="h-3.5 w-3.5 text-champagne" />
              <span>{EVENT_DATA.venue.shortCity}</span>
            </a>

            <a
              href={EVENT_DATA.registrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-heading hidden rounded-xl bg-jade px-4 py-2 text-xs font-bold tracking-wider text-cream shadow-jade-glow transition-all hover:bg-jade/90 sm:inline-flex"
            >
              Register
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-champagne/30 bg-cream/5 text-cream transition-colors hover:border-jade lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-emerald/98 px-6 pt-24 pb-10 backdrop-blur-xl lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-5">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * idx }}
                  className="font-heading border-b border-champagne/20 pb-3 text-3xl font-bold tracking-wider text-cream transition-colors hover:text-champagne"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2 text-sm text-cream/65">
                <MapPin className="h-4 w-4 text-champagne" />
                <span>{EVENT_DATA.venue.name}</span>
              </div>
              <a
                href={EVENT_DATA.registrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="font-heading flex w-full items-center justify-center rounded-xl bg-jade py-4 text-base font-bold tracking-wider text-cream shadow-jade-glow"
              >
                REGISTER NOW
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
