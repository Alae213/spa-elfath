import FadedHero from "@/components/ui/FadedHero";
import EgtphHeroHeadline from "@/components/egtph/EgtphHeroHeadline";
import EgtphSectorCards from "@/components/egtph/EgtphSectorCards";
import EgtphProjectsSection from "@/components/egtph/EgtphProjectsSection";
import EgtphFAQ from "@/components/egtph/EgtphFAQ";

export default function EgtphPage() {
  return (
    <div className="flex w-full flex-1 flex-col">
      <FadedHero videoSources={["/hero/public-works.mp4", "/hero/civil-works.mp4"]} />
      <EgtphHeroHeadline />
      <EgtphSectorCards />
      <EgtphProjectsSection />
      <EgtphFAQ />
    </div>
  );
}
