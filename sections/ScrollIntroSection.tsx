"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown, FastForward } from "lucide-react";
import { EVENT_DATA } from "@/data/event";
import { EVENT_CUTOUTS, EVENT_IMAGES } from "@/data/images";
import { useIntro } from "@/components/IntroContext";

gsap.registerPlugin(ScrollTrigger);

const LINE_1_CHARS = Array.from(EVENT_DATA.titleLine1);
const LINE_2_CHARS = Array.from(EVENT_DATA.titleLine2);

export function ScrollIntroSection() {
  const { introDone } = useIntro();
  const sectionRef = useRef<HTMLElement>(null);
  const mainBgRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const veggiesRef = useRef<HTMLDivElement>(null);
  const spoonsRef = useRef<HTMLDivElement>(null);
  const titleWrapRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const cueRef = useRef<HTMLDivElement>(null);
  const irisRef = useRef<HTMLDivElement>(null);

  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion || !introDone || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=170%",
          pin: true,
          scrub: 0.75,
        },
      });

      // Main photo pushes in from zoomed-out dark to crisp close-up
      if (mainBgRef.current) {
        tl.fromTo(
          mainBgRef.current,
          { scale: 0.88, filter: "brightness(0.55)" },
          { scale: 1.15, filter: "brightness(0.95)", duration: 0.8, ease: "none" },
          0
        );
      }

      // Black-bg floating ingredients overlay (screen blend) moves faster for parallax
      if (overlayRef.current) {
        tl.fromTo(
          overlayRef.current,
          { yPercent: 18, scale: 1.05 },
          { yPercent: -24, scale: 1.32, duration: 0.85, ease: "none" },
          0
        );
      }

      // Cutouts drift in at different speeds
      if (veggiesRef.current) {
        tl.fromTo(
          veggiesRef.current,
          { x: -120, y: 90, opacity: 0.2, rotate: -10 },
          { x: 30, y: -50, opacity: 0.95, rotate: 6, duration: 0.75, ease: "none" },
          0.05
        );
      }

      if (spoonsRef.current) {
        tl.fromTo(
          spoonsRef.current,
          { x: 120, y: -70, opacity: 0.2, rotate: 14 },
          { x: -24, y: 45, opacity: 0.95, rotate: -8, duration: 0.75, ease: "none" },
          0.08
        );
      }

      // Assemble title letter-by-letter
      if (titleWrapRef.current) {
        const chars = titleWrapRef.current.querySelectorAll("[data-char]");
        tl.fromTo(
          chars,
          { y: 36, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.025, duration: 0.35, ease: "power2.out" },
          0.12
        );
      }

      if (subtitleRef.current) {
        tl.fromTo(
          subtitleRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.22 },
          0.42
        );
      }

      if (cueRef.current) {
        tl.to(cueRef.current, { opacity: 0, y: 10, duration: 0.16 }, 0.05);
      }

      // Circular iris reveal into Hero
      if (irisRef.current) {
        tl.fromTo(
          irisRef.current,
          { clipPath: "circle(0% at 50% 50%)" },
          { clipPath: "circle(150% at 50% 50%)", duration: 0.32, ease: "power2.inOut" },
          0.68
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion, introDone]);

  const handleSkipIntro = () => {
    const heroEl = document.getElementById("hero");
    if (heroEl) {
      heroEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  if (reducedMotion) {
    return (
      <section
        aria-label="Event Introduction"
        className="relative flex min-h-[60vh] flex-col items-center justify-center bg-emerald px-4 pt-24 pb-12 text-center"
      >
        <p className="font-heading text-xs font-bold tracking-[0.24em] text-champagne">
          {EVENT_DATA.heroLabel}
        </p>
        <h2 className="font-heading mt-3 text-5xl font-bold tracking-wide sm:text-7xl">
          <span className="block text-champagne">{EVENT_DATA.titleLine1}</span>
          <span className="block text-cream">{EVENT_DATA.titleLine2}</span>
        </h2>
        <p className="font-editorial mt-3 text-2xl text-champagne">
          {EVENT_DATA.tagline}
        </p>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      aria-label="Interactive Scroll Intro"
      className="relative h-screen w-full overflow-hidden bg-emerald"
    >
      {/* Layer 1: Wide flying-food glass salad bowl (17.png) pushing in */}
      <div
        ref={mainBgRef}
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        <Image
          src={EVENT_IMAGES["17"].webp1920}
          alt="Fresh salad ingredients flying out of a glass bowl"
          fill
          sizes="100vw"
          placeholder="blur"
          blurDataURL={EVENT_IMAGES["17"].blurDataURL}
          className="object-cover"
        />
      </div>

      {/* Layer 2: Floating ingredients on black (12.jpg) with screen blend (desktop/tablet) */}
      <div
        ref={overlayRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden opacity-70 mix-blend-screen will-change-transform md:block"
      >
        <Image
          src={EVENT_IMAGES["12"].webp1920}
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {/* Deep Emerald scrim so title always has WCAG AA contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-emerald/80 via-emerald/45 to-emerald/90"
      />

      {/* Layer 3: Drifting cutouts (veggies & spoons) */}
      <div
        ref={veggiesRef}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 left-4 hidden w-44 drop-shadow-2xl md:left-12 md:block lg:w-56"
      >
        <Image
          src={EVENT_CUTOUTS.veggies.src}
          alt=""
          width={EVENT_CUTOUTS.veggies.width}
          height={EVENT_CUTOUTS.veggies.height}
          className="h-auto w-full object-contain"
        />
      </div>

      <div
        ref={spoonsRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-4 hidden w-36 drop-shadow-2xl md:right-14 md:block lg:w-44"
      >
        <Image
          src={EVENT_CUTOUTS.spoons.src}
          alt=""
          width={EVENT_CUTOUTS.spoons.width}
          height={EVENT_CUTOUTS.spoons.height}
          className="h-auto w-full object-contain"
        />
      </div>

      {/* Foreground Title & Controls */}
      <div className="pointer-events-none relative z-10 flex h-full flex-col items-center justify-between px-4 pt-24 pb-10 text-center">
        <div className="flex w-full max-w-7xl justify-end">
          <button
            type="button"
            onClick={handleSkipIntro}
            className="font-heading pointer-events-auto inline-flex items-center gap-2 rounded-full border border-champagne/40 bg-emerald/85 px-4 py-2 text-xs font-bold tracking-wider text-champagne backdrop-blur-md transition-colors hover:border-jade hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jade"
          >
            <span>SKIP INTRO</span>
            <FastForward className="h-3.5 w-3.5" />
          </button>
        </div>

        <div ref={titleWrapRef} className="space-y-3">
          <h2 className="font-heading text-5xl font-bold leading-[0.9] tracking-wide drop-shadow-lg sm:text-7xl md:text-8xl">
            <span className="block text-champagne">
              {LINE_1_CHARS.map((ch, i) => (
                <span key={i} data-char className="inline-block opacity-0">
                  {ch === " " ? "\u00A0" : ch}
                </span>
              ))}
            </span>
            <span className="block text-cream">
              {LINE_2_CHARS.map((ch, i) => (
                <span key={i} data-char className="inline-block opacity-0">
                  {ch === " " ? "\u00A0" : ch}
                </span>
              ))}
            </span>
          </h2>
          <p
            ref={subtitleRef}
            className="font-editorial text-2xl text-champagne opacity-0 sm:text-3xl"
          >
            {EVENT_DATA.tagline}
          </p>
        </div>

        <div
          ref={cueRef}
          className="flex flex-col items-center gap-1.5 text-cream/70"
        >
          <span className="font-heading text-xs font-bold tracking-[0.22em] text-champagne">
            SCROLL TO BEGIN
          </span>
          <ChevronDown className="h-5 w-5 animate-bounce text-champagne" />
        </div>
      </div>

      {/* Circular Iris / Curtain Reveal into Hero */}
      <div
        ref={irisRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 bg-emerald"
        style={{ clipPath: "circle(0% at 50% 50%)" }}
      />
    </section>
  );
}
