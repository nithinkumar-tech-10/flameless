"use client";

import Image from "next/image";
import { Calendar, Users, Wallet } from "lucide-react";
import { EVENT_DATA } from "@/data/event";
import { EVENT_IMAGES } from "@/data/images";
import { SectionHeader } from "@/components/SectionHeader";
import { MagneticButton } from "@/components/MagneticButton";
import { TiltFrame } from "@/components/TiltFrame";

const FACTS = [
  { label: "TEAM", value: EVENT_DATA.teamSizeShort, icon: Users },
  { label: "FEE", value: EVENT_DATA.feeText, icon: Wallet },
  { label: "DATE", value: EVENT_DATA.shortDateDisplay, icon: Calendar },
] as const;

export function RegistrationSection() {
  return (
    <section id="register" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left: Tall-cropped photo (17.png) inside glass frame */}
          <div className="lg:col-span-5">
            <TiltFrame maxTilt={6}>
              <div className="overflow-hidden rounded-3xl border border-champagne/25 bg-cream/5 p-2 shadow-jade-glow backdrop-blur-md">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl">
                  <Image
                    src={EVENT_IMAGES["17"].webp960}
                    alt="Fresh salad ingredients flying out of a glass bowl"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    placeholder="blur"
                    blurDataURL={EVENT_IMAGES["17"].blurDataURL}
                    className="object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-emerald/85 via-transparent to-emerald/20"
                  />
                  <div className="absolute right-4 bottom-4 left-4 flex items-center gap-2 rounded-xl border border-champagne/25 bg-emerald/80 px-3 py-2 text-xs text-cream backdrop-blur-md">
                    <Users className="h-4 w-4 shrink-0 text-champagne" />
                    <span>{EVENT_DATA.teamSizeText}</span>
                  </div>
                </div>
              </div>
            </TiltFrame>
          </div>

          {/* Right: Clean CTA + 3 Glass Fact Cards + Google Form Link */}
          <div className="space-y-8 lg:col-span-7">
            <SectionHeader
              label="REGISTRATION"
              line1="CLAIM YOUR"
              line2="STATION."
              description="Lock in your team spot for Flameless Magic 2K26 at GMIT Campus, Mandya."
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {FACTS.map((fact) => {
                const Icon = fact.icon;
                return (
                  <div
                    key={fact.label}
                    className="flex flex-col justify-between gap-3 rounded-2xl border border-champagne/25 bg-cream/5 p-5 shadow-glass-glow backdrop-blur-md transition-all duration-300 hover:border-jade/60 hover:shadow-jade-glow"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-heading text-xs font-bold tracking-[0.2em] text-champagne">
                        {fact.label}
                      </span>
                      <Icon className="h-4 w-4 text-champagne" />
                    </div>
                    <p className="font-heading text-xl font-bold tracking-wide text-cream">
                      {fact.value}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="space-y-3 rounded-2xl border border-champagne/25 bg-cream/5 p-6 backdrop-blur-md sm:p-8">
              <MagneticButton
                href={EVENT_DATA.registrationUrl}
                external
                variant="primary"
                showArrow
              >
                REGISTER NOW
              </MagneticButton>
              <p className="text-xs text-cream/65">
                You will be taken to the official Google Form
              </p>
              <p className="font-editorial pt-1 text-xl text-champagne">
                {EVENT_DATA.closingLine}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
