import { MarqueeStrip } from "@/components/MarqueeStrip";
import { ScrollIntroSection } from "@/sections/ScrollIntroSection";
import { HeroSection } from "@/sections/HeroSection";
import { AboutSection } from "@/sections/AboutSection";
import { EventDetailsSection } from "@/sections/EventDetailsSection";
import { ScheduleSection } from "@/sections/ScheduleSection";
import { RulesSection } from "@/sections/RulesSection";
import { JudgingSection } from "@/sections/JudgingSection";
import { PrizesSection } from "@/sections/PrizesSection";
import { RegistrationSection } from "@/sections/RegistrationSection";
import { FaqSection } from "@/sections/FaqSection";
import { ContactFooterSection } from "@/sections/ContactFooterSection";

export default function HomePage() {
  return (
    <div className="relative bg-emerald">
      <ScrollIntroSection />
      <HeroSection />
      <MarqueeStrip />
      <AboutSection />
      <EventDetailsSection />
      <ScheduleSection />
      <RulesSection />
      <JudgingSection />
      <PrizesSection />
      <RegistrationSection />
      <FaqSection />
      <ContactFooterSection />
    </div>
  );
}
