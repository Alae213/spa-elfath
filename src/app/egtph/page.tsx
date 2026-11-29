import FadedHero from "@/components/ui/FadedHero";
import EgtphHeroHeadline from "@/components/egtph/EgtphHeroHeadline";
import EgtphSectorCards from "@/components/egtph/EgtphSectorCards";
import EgtphProjectsSection from "@/components/egtph/EgtphProjectsSection";
import EgtphFAQ from "@/components/egtph/EgtphFAQ";

export default function EgtphPage() {
  return (
    <div className="flex w-full flex-1 flex-col">
      {/* Edge-to-edge Faded Hero */}
      <FadedHero videoSrc="" />

      {/* Animated 3-Sector Hero Headline */}
      <EgtphHeroHeadline />

      {/* 3 Stacking Sector Reveal Cards */}
      <EgtphSectorCards />

      {/* EGTPH Public Works Projects */}
      <EgtphProjectsSection />

      {/* EGTPH FAQ Accordion */}
      <EgtphFAQ />
    </div>
  );
}
