import Hero from "@/components/home/Hero";
import Stats from "@/components/home/Stats";
import About from "@/components/home/About";
import Sectors from "@/components/home/Sectors";
import Locations from "@/components/home/Locations";
import FAQ from "@/components/home/FAQ";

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
