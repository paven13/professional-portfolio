import { HeroSection } from "@/components/home/HeroSection";
import { FeaturedOverlapGallery } from "@/components/home/FeaturedOverlapGallery";
import { IntroAndSkills } from "@/components/home/IntroAndSkills";
import { BrandsSection } from "@/components/home/BrandsSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedOverlapGallery />
      <IntroAndSkills />
      <BrandsSection />
    </>
  );
}
