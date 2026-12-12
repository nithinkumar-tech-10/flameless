import { EVENT_DATA } from "@/data/event";

export function CollegeHeaderBand() {
  return (
    <div className="border-b border-champagne/25 bg-emerald px-4 py-4 text-center sm:py-5">
      <div className="mx-auto max-w-5xl space-y-1">
        <p className="font-heading text-base font-bold tracking-[0.12em] text-champagne sm:text-2xl lg:text-3xl">
          {EVENT_DATA.college.upperName}
        </p>
        <p className="text-[11px] leading-snug text-cream sm:text-xs">
          {EVENT_DATA.college.affiliation}
        </p>
        <p className="text-[11px] leading-snug text-cream/65 sm:text-xs">
          {EVENT_DATA.college.address}
        </p>
        <p className="font-heading pt-1 text-[11px] font-bold tracking-[0.16em] text-champagne sm:text-xs">
          {EVENT_DATA.college.organisedBy}
        </p>
      </div>
    </div>
  );
}
