import Image from "next/image";
import { ExternalLink, MapPin, Phone, ShieldCheck, Users } from "lucide-react";
import { EVENT_DATA } from "@/data/event";
import { EVENT_CUTOUTS, EVENT_IMAGES } from "@/data/images";
import { SectionHeader } from "@/components/SectionHeader";
import { MarqueeStrip } from "@/components/MarqueeStrip";

export function ContactFooterSection() {
  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-champagne/25 bg-emerald"
    >
      {/* Dim 20% opacity banner of 16.png with Deep Emerald gradient scrim */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-20">
        <Image
          src={EVENT_IMAGES["16"].webp1920}
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-emerald via-emerald/85 to-emerald/70"
      />

      <div className="relative z-10">
        <MarqueeStrip />

        <div className="mx-auto max-w-7xl px-4 pt-20 pb-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-4">
              <SectionHeader
                label="GET IN TOUCH"
                line1="EVENT"
                line2="CONTACTS."
                description="Reach out to our faculty or student co-ordinators for event queries."
              />

              <a
                href={EVENT_DATA.venue.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-champagne transition-colors hover:text-jade"
              >
                <MapPin className="h-4 w-4 shrink-0" />
                <span>{EVENT_DATA.venue.address}</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" />
              </a>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:col-span-8">
              {/* Convenor & Patron */}
              <div className="flex flex-col justify-between gap-4 rounded-2xl border border-champagne/25 bg-cream/5 p-6 shadow-glass-glow backdrop-blur-md transition-all duration-300 hover:border-jade/60 hover:shadow-jade-glow">
                <div className="flex items-center justify-between">
                  <span className="font-heading text-xs font-bold tracking-[0.2em] text-champagne">
                    CONVENOR &amp; PATRON
                  </span>
                  <ShieldCheck className="h-4 w-4 text-champagne" />
                </div>
                <div className="space-y-4">
                  <div>
                    <p className="text-[11px] tracking-wider text-champagne uppercase">
                      {EVENT_DATA.leadership.convenor.title}
                    </p>
                    <p className="font-heading text-xl font-bold text-cream">
                      {EVENT_DATA.leadership.convenor.name}
                    </p>
                    <p className="text-xs text-cream/65">
                      {EVENT_DATA.leadership.convenor.role}
                    </p>
                  </div>
                  <div className="border-t border-champagne/15 pt-3">
                    <p className="text-[11px] tracking-wider text-champagne uppercase">
                      {EVENT_DATA.leadership.patron.title}
                    </p>
                    <p className="font-heading text-xl font-bold text-cream">
                      {EVENT_DATA.leadership.patron.name}
                    </p>
                    <p className="text-xs text-cream/65">
                      {EVENT_DATA.leadership.patron.role}
                    </p>
                  </div>
                </div>
              </div>

              {/* Faculty Co-ordinators */}
              <div className="flex flex-col justify-between gap-4 rounded-2xl border border-champagne/25 bg-cream/5 p-6 shadow-glass-glow backdrop-blur-md transition-all duration-300 hover:border-jade/60 hover:shadow-jade-glow">
                <div className="flex items-center justify-between">
                  <span className="font-heading text-xs font-bold tracking-[0.2em] text-champagne">
                    FACULTY CO-ORDINATORS
                  </span>
                  <Users className="h-4 w-4 text-champagne" />
                </div>
                <div className="space-y-4">
                  {EVENT_DATA.facultyCoordinators.map((fc) => (
                    <div key={fc.name}>
                      <p className="font-heading text-xl font-bold text-cream">
                        {fc.name}
                      </p>
                      <p className="text-xs text-cream/65">{fc.dept}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Student Co-ordinators */}
              <div className="flex flex-col justify-between gap-4 rounded-2xl border border-champagne/25 bg-cream/5 p-6 shadow-glass-glow backdrop-blur-md transition-all duration-300 hover:border-jade/60 hover:shadow-jade-glow">
                <div className="flex items-center justify-between">
                  <span className="font-heading text-xs font-bold tracking-[0.2em] text-champagne">
                    STUDENT CO-ORDINATORS
                  </span>
                  <Phone className="h-4 w-4 text-champagne" />
                </div>
                <div className="space-y-4">
                  {EVENT_DATA.studentCoordinators.map((sc) => (
                    <div key={sc.name}>
                      <p className="font-heading text-xl font-bold text-cream">
                        {sc.name}
                      </p>
                      <a
                        href={`tel:${sc.phone}`}
                        className="mt-0.5 inline-flex items-center gap-1.5 text-sm text-champagne transition-colors hover:text-jade"
                      >
                        <Phone className="h-3.5 w-3.5" />
                        <span>{sc.phone}</span>
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-champagne/20 pt-8 text-center text-xs text-cream/65 sm:flex-row sm:text-left">
            <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-3">
              <Image
                src={EVENT_CUTOUTS.hat.src}
                alt="Flameless Magic Chef Hat"
                width={32}
                height={32}
                className="h-7 w-auto object-contain"
              />
              <div>
                <p className="text-cream">
                  {EVENT_DATA.college.name} · {EVENT_DATA.college.organisedBy}
                </p>
                <p className="mt-0.5">
                  © 2026 {EVENT_DATA.name} · {EVENT_DATA.college.name.replace(" (GMIT)", "")}
                </p>
              </div>
            </div>

            <p className="font-editorial text-lg text-champagne">
              {EVENT_DATA.closingLine}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
