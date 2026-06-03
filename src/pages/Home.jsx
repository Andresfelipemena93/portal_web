import MainLayout from "../layouts/MainLayout";

import HeroCarousel from "../components/home/HeroCarousel";
import StatsSection from "../components/home/StatsSection";
import ProgramsSection from "../components/home/ProgramsSection";
import SportsSection from "../components/home/SportsSection";
import EventsSection from "../components/home/EventsSection";
import TournamentsSection from "../components/home/TournamentsSection";

export default function Home() {
  return (
    <MainLayout>

      <HeroCarousel />

      <StatsSection />

      <ProgramsSection />

      <SportsSection />

      <EventsSection />

      <TournamentsSection />

    </MainLayout>
  );
}