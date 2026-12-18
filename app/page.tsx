import { Hero } from "@/components/home/Hero";
import { ServicesIntro } from "@/components/home/ServicesIntro";
import { ServicesShowcase } from "@/components/home/ServicesShowcase";
import { LightSoundExperience } from "@/components/home/LightSoundExperience";
import { EventTypes } from "@/components/home/EventTypes";
import { PortfolioPreview } from "@/components/home/PortfolioPreview";
import { ReelsShowcase } from "@/components/home/ReelsShowcase";
import { Process } from "@/components/home/Process";
import { FinalCTA } from "@/components/home/FinalCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesIntro />
      <ServicesShowcase />
      <LightSoundExperience />
      <EventTypes />
      <PortfolioPreview />
      <ReelsShowcase />
      <Process />
      <FinalCTA />
    </>
  );
}
