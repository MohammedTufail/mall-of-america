import { useState } from "react";
import { BusinessTypeFilter } from "./components/BusinessTypeFilter";
import { FloatingNav } from "./components/FloatingNav";
import { SoundToggle } from "./components/SoundToggle";
import { BusinessTypeProvider } from "./contexts/BusinessTypeContext";
import { useScrollSpy } from "./hooks/useScrollSpy";
import DiningSection from "./sections/DiningSection";
import EntertainmentSection from "./sections/EntertainmentSection";
import EventsSection from "./sections/EventsSection";
import HeroSection from "./sections/HeroSection";
import LuxurySection from "./sections/LuxurySection";
import PartnerSection from "./sections/PartnerSection";
import { RetailSection } from "./sections/RetailSection";
import StatsSection from "./sections/StatsSection";
import { NAV_SECTIONS } from "./types";
import type { SectionId } from "./types";

const SECTION_IDS = NAV_SECTIONS.map((s) => s.id);

function AppContent() {
  const [muted, setMuted] = useState(true);
  const activeSection = useScrollSpy(SECTION_IDS as SectionId[]);

  return (
    <div className="relative bg-background text-foreground min-h-screen">
      <FloatingNav activeSection={activeSection} />
      <SoundToggle muted={muted} onToggle={() => setMuted((v) => !v)} />
      <BusinessTypeFilter />

      <main>
        <HeroSection muted={muted} />

        <StatsSection />

        {/* Section 2: Retail */}
        <RetailSection />

        {/* Section 3: Luxury */}
        <LuxurySection />

        {/* Section 4: Dining */}
        <DiningSection />

        {/* Section 5: Entertainment */}
        <EntertainmentSection />

        {/* Section 6: Events */}
        <EventsSection />

        {/* Section 7: Partner */}
        <PartnerSection />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <BusinessTypeProvider>
      <AppContent />
    </BusinessTypeProvider>
  );
}
