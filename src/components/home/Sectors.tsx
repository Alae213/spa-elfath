"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, MotionValue, AnimatePresence, type Variants } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  CubeIcon,
  BedDoubleIcon,
  ThreadIcon,
  Layers01Icon,
  Certificate01Icon,
  Recycle01Icon,
  Road01Icon,
  ConstructionIcon,
  ContainerTruck01Icon,
} from "@hugeicons/core-free-icons";

type LogoGroup = "egtph" | "bedding";

interface SectorItem {
  id: string;
  name: string;
  icon: typeof CubeIcon;
  range: [number, number]; // progress window for scroll-tied entrance
  logoGroup: LogoGroup;
}

const COL1_RIGHT_SECTORS: SectorItem[] = [
  { id: "foam", name: "صناعة الإسفنج", icon: CubeIcon, range: [0.32, 0.58], logoGroup: "bedding" },
  { id: "synthetic-wool", name: "حشوات الصوف الصناعي", icon: ThreadIcon, range: [0.38, 0.64], logoGroup: "bedding" },
  { id: "training", name: "التكوين والتدريب المهني", icon: Certificate01Icon, range: [0.44, 0.70], logoGroup: "bedding" },
];

const COL2_RIGHT_SECTORS: SectorItem[] = [
  { id: "mattress", name: "صناعة المراتب", icon: BedDoubleIcon, range: [0.18, 0.44], logoGroup: "bedding" },
  { id: "linens", name: "المفروشات والأغطية", icon: Layers01Icon, range: [0.24, 0.50], logoGroup: "bedding" },
];

const COL4_LEFT_SECTORS: SectorItem[] = [
  { id: "plastic-recycling", name: "إعادة تدوير بلاستيك", icon: Recycle01Icon, range: [0.20, 0.46], logoGroup: "bedding" },
  { id: "synthetic-fibers", name: "إنتاج الألياف الاصطناعية", icon: ThreadIcon, range: [0.26, 0.52], logoGroup: "bedding" },
];

const COL5_LEFT_SECTORS: SectorItem[] = [
  { id: "public-works", name: "الأشغال العمومية", icon: Road01Icon, range: [0.34, 0.60], logoGroup: "egtph" },
  { id: "construction", name: "البناء", icon: ConstructionIcon, range: [0.40, 0.66], logoGroup: "egtph" },
  { id: "equipment-rental", name: "كراء العتاد", icon: ContainerTruck01Icon, range: [0.46, 0.72], logoGroup: "egtph" },
];

function SectorCard({
  item,
  progress,
  onHoverChange,
}: {
  item: SectorItem;
  progress: MotionValue<number>;
  onHoverChange: (group: LogoGroup | null) => void;
}) {
  const opacity = useTransform(progress, item.range, [0, 1]);
  const y = useTransform(progress, item.range, [30, 0]);
  const scale = useTransform(progress, item.range, [0.92, 1]);
  const blurValue = useTransform(progress, item.range, [8, 0]);
  const filter = useTransform(blurValue, (v) => `blur(${v}px)`);

  return (
    <motion.div
      style={{ opacity, y, scale, filter }}
      className="group relative flex aspect-square w-full flex-col justify-between overflow-hidden rounded-[2.5rem] bg-neutral-900 p-5 transition-colors duration-300 hover:bg-neutral-800/90 sm:p-6 md:p-7 shadow-md will-change-transform"
      onMouseEnter={() => onHoverChange(item.logoGroup)}
      onMouseLeave={() => onHoverChange(null)}
    >
      {/* Icon */}
      <div className="flex text-white/50 transition-colors duration-300 group-hover:text-white">
        <HugeiconsIcon icon={item.icon} size={32} strokeWidth={1.5} />
      </div>

      {/* Title */}
      <span className="font-display styled-font text-sm font-bold leading-snug text-white transition-colors duration-300 group-hover:text-white sm:text-base md:text-lg lg:text-xl">
        {item.name}
      </span>
    </motion.div>
  );
}

export default function Sectors() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredGroup, setHoveredGroup] = useState<LogoGroup | null>(null);

  // Track scroll position of the sectors section directly
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center"],
  });

  // Center logo reveals first directly tied to scroll
  const logoOpacity = useTransform(scrollYProgress, [0.08, 0.32], [0, 1]);
  const logoY = useTransform(scrollYProgress, [0.08, 0.32], [24, 0]);
  const logoScale = useTransform(scrollYProgress, [0.08, 0.32], [0.92, 1]);
  const logoBlurValue = useTransform(scrollYProgress, [0.08, 0.32], [8, 0]);
  const logoFilter = useTransform(logoBlurValue, (v) => `blur(${v}px)`);

  // Determine which logo/bg to show in center card
  const isEgtph = hoveredGroup === "egtph";
  const isBedding = hoveredGroup === "bedding";
  const centerBg = hoveredGroup ? "bg-white" : "bg-neutral-900";

  // Slide+fade variants for center logo swap (inspired by Stats.tsx cardVariants)
  const logoSlideVariants: Variants = {
    initial: { opacity: 0, y: 14, filter: "blur(6px)" },
    animate: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.15, ease: "easeOut" as const },
    },
    exit: {
      opacity: 0,
      y: -10,
      filter: "blur(4px)",
      transition: { duration: 0.1, ease: "easeIn" as const },
    },
  };

  return (
    <section
      id="sectors"
      ref={containerRef}
      className="relative w-full px-2 pt-6 pb-20 sm:px-4 md:px-6 md:pt-8 md:pb-28"
    >
      <div className="relative mx-auto flex w-full flex-col items-center">
        {/* Visual Bento Arrangement:
            - Animation strictly driven by user scroll position
            - Center logo reveals first, then radiates outward card-by-card in real-time as you scroll down
            - Reverses naturally when scrolling up
            - Center logo changes based on hovered card group
        */}
        <div className="relative flex w-full flex-col items-center justify-center gap-4 sm:gap-5 md:flex-row md:items-center md:gap-4 lg:gap-5">
          {/* Column 1 (Right): 3 Cards (Outer) */}
          <div className="flex w-full flex-row items-center justify-center gap-3 sm:gap-4 md:w-1/5 md:flex-col">
            {COL1_RIGHT_SECTORS.map((sector) => (
              <SectorCard key={sector.id} item={sector} progress={scrollYProgress} onHoverChange={setHoveredGroup} />
            ))}
          </div>

          {/* Column 2 (Inner Right): 2 Cards (Inner) */}
          <div className="flex w-full flex-row items-center justify-center gap-3 sm:gap-4 md:w-1/5 md:flex-col">
            {COL2_RIGHT_SECTORS.map((sector) => (
              <SectorCard key={sector.id} item={sector} progress={scrollYProgress} onHoverChange={setHoveredGroup} />
            ))}
          </div>

          {/* Column 3 (Center): Conglomerate Logo Card (Scroll tied, reveals first) */}
          <div className="flex w-full items-center justify-center md:w-1/5">
            <motion.div
              style={{
                opacity: logoOpacity,
                y: logoY,
                scale: logoScale,
                filter: logoFilter,
              }}
              className={`flex aspect-square w-full max-w-[200px] flex-col items-center justify-center rounded-[2.5rem] p-6 shadow-xl will-change-transform transition-colors duration-150 md:max-w-none ${centerBg}`}
            >
              <AnimatePresence mode="wait">
                {/* Default: BW logo on dark */}
                {!hoveredGroup && (
                  <motion.div
                    key="bw"
                    variants={logoSlideVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className="flex items-center justify-center"
                  >
                    <Image
                      src="/Sector-logos/Sector-BW.svg"
                      alt="الفتح - شعار"
                      width={312}
                      height={312}
                      className="h-48 w-auto sm:h-56 md:h-64"
                    />
                  </motion.div>
                )}

                {/* EGTPH hover: colored logo on white */}
                {isEgtph && (
                  <motion.div
                    key="egtph"
                    variants={logoSlideVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className="flex items-center justify-center"
                  >
                    <Image
                      src="/Sector-logos/Sector-EGTPH.svg"
                      alt="الفتح - الأشغال العمومية"
                      width={312}
                      height={312}
                      className="h-48 w-auto sm:h-56 md:h-64"
                    />
                  </motion.div>
                )}

                {/* Bedding hover: colored logo on white */}
                {isBedding && (
                  <motion.div
                    key="bedding"
                    variants={logoSlideVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className="flex items-center justify-center"
                  >
                    <Image
                      src="/Sector-logos/Sector-Bedding.svg"
                      alt="الفتح - المفروشات"
                      width={312}
                      height={312}
                      className="h-48 w-auto sm:h-56 md:h-64"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Column 4 (Inner Left): 2 Cards (Inner) */}
          <div className="flex w-full flex-row items-center justify-center gap-3 sm:gap-4 md:w-1/5 md:flex-col">
            {COL4_LEFT_SECTORS.map((sector) => (
              <SectorCard key={sector.id} item={sector} progress={scrollYProgress} onHoverChange={setHoveredGroup} />
            ))}
          </div>

          {/* Column 5 (Left): 3 Cards (Outer) */}
          <div className="flex w-full flex-row items-center justify-center gap-3 sm:gap-4 md:w-1/5 md:flex-col">
            {COL5_LEFT_SECTORS.map((sector) => (
              <SectorCard key={sector.id} item={sector} progress={scrollYProgress} onHoverChange={setHoveredGroup} />
            ))}
          </div>
        </div>

        {/* Headline positioned directly in the center dead-space below the 2-card columns on desktop */}
        <div className="mt-8 flex flex-col items-center text-center md:pointer-events-none md:absolute md:-bottom-[42px] md:left-1/2 md:z-10 md:mt-0 md:-translate-x-1/2 md:w-3/5">
          <h2 className="font-display styled-font flex flex-col items-center justify-center text-[2.75rem] font-bold leading-[1.3] text-white  sm:text-[2.25rem] md:text-[2.75rem] lg:text-[4.25rem]">
            <span>اكتشف كل</span>
            <span>الــقطاعات شركة الـــفتح</span>
          </h2>
        </div>
      </div>
    </section>
  );
}
