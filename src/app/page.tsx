import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import About from "@/components/About";
import Sectors from "@/components/Sectors";
import Locations from "@/components/Locations";
import FAQ from "@/components/FAQ";

export default function Home() {
  return (
    <div className="flex w-full flex-1 flex-col">
      <Hero />
      <Stats />
      <About />
      <Sectors />
      <Locations />
      <FAQ />
    </div>
  );
}
