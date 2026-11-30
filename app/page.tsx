import { HeroSection } from "@/components/home/HeroSection";
import { FeaturedOverlapGallery } from "@/components/home/FeaturedOverlapGallery";
import { ShowreelSection } from "@/components/home/ShowreelSection";
import { IntroAndSkills } from "@/components/home/IntroAndSkills";
import { StillsMarquee } from "@/components/home/StillsMarquee";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedOverlapGallery />
      <ShowreelSection />
      <IntroAndSkills />
      <StillsMarquee />
    </>
  );
}
