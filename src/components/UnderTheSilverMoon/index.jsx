"use client";

import HeroSection from "./HeroSection";
import IntroAndLocationSection from "./IntroAndLocationSection";
import ArchitectureVillasAndInteriors from "./ArchitectureVillasAndInteriors";
import AmenitiesSpecsAndGallery from "./AmenitiesSpecsAndGallery";
import DeveloperEnquiryFaqAndFooter from "./DeveloperEnquiryFaqAndFooter";

export default function UnderTheSilverMoon() {
  return (
    <main className="min-h-screen w-full overflow-x-clip bg-[#FAF9FB] text-[#1E2746] selection:bg-[#F6DDE8] selection:text-[#1E2746]">
      <HeroSection />
      <IntroAndLocationSection />
      <ArchitectureVillasAndInteriors />
      <AmenitiesSpecsAndGallery />
      <DeveloperEnquiryFaqAndFooter />
    </main>
  );
}
