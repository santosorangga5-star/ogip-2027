import { Header } from "@/components/ogip/Header";
import { Hero } from "@/components/ogip/Hero";
import { AboutSection } from "@/components/ogip/AboutSection";
import { CompetitionsSection } from "@/components/ogip/CompetitionsSection";
import { EventsSection } from "@/components/ogip/EventsSection";
import { PrizesSection } from "@/components/ogip/PrizesSection";
import { TimelineSection } from "@/components/ogip/TimelineSection";
import { FaqSection } from "@/components/ogip/FaqSection";
import { PartnersSection } from "@/components/ogip/PartnersSection";
import { Footer } from "@/components/ogip/Footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main id="main-content" className="flex-1">
        <Hero />
        <AboutSection />
        <CompetitionsSection />
        <EventsSection />
        <PrizesSection />
        <TimelineSection />
        <FaqSection />
        <PartnersSection />
      </main>
      <Footer />
    </div>
  );
}
