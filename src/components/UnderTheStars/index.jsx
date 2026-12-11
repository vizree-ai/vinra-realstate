import HeroSection from "./HeroSection";
import CommunityAndMasterPlan from "./CommunityAndMasterPlan";
import VillasAndPlans from "./VillasAndPlans";
import AmenitiesAndSpecs from "./AmenitiesAndSpecs";
import DeveloperLocationAndContact from "./DeveloperLocationAndContact";

export default function UnderTheStars() {
  return (
    <main className="w-full overflow-x-clip">
      <HeroSection />
      <CommunityAndMasterPlan />
      <VillasAndPlans />
      <AmenitiesAndSpecs />
      <DeveloperLocationAndContact />
    </main>
  );
}
