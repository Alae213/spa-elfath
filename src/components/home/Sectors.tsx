"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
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
  Settings01Icon,
} from "@hugeicons/core-free-icons";
import LazyVideo from "@/components/ui/LazyVideo";
import { useMotionCapability } from "@/components/ui/MotionProvider";
import { useLocale } from "@/i18n/LocaleContext";

interface SectorItem {
  id: string;
  name: string;
  icon: typeof CubeIcon;
  range: [number, number];
  videoBase?: string;
}

const COL1_RIGHT_SECTORS: SectorItem[] = [
  { id: "foam", name: "صناعة الإسفنج", icon: CubeIcon, range: [0.32, 0.58], videoBase: "/hero/foam" },
  { id: "synthetic-wool", name: "حشوات الصوف الصناعي", icon: ThreadIcon, range: [0.38, 0.64], videoBase: "/hero/SyntheticWool" },
  { id: "training", name: "التكوين والتدريب المهني", icon: Certificate01Icon, range: [0.44, 0.70], videoBase: "/hero/training" },
];

const COL2_RIGHT_SECTORS: SectorItem[] = [
  { id: "mattress", name: "صناعة المراتب", icon: BedDoubleIcon, range: [0.18, 0.44], videoBase: "/hero/mattresses" },
  { id: "linens", name: "المفروشات والأغطية", icon: Layers01Icon, range: [0.24, 0.50], videoBase: "/hero/linens" },
];

const COL4_LEFT_SECTORS: SectorItem[] = [
  { id: "plastic-recycling", name: "إعادة تدوير بلاستيك", icon: Recycle01Icon, range: [0.20, 0.46], videoBase: "/hero/recycling" },
  { id: "synthetic-fibers", name: "إنتاج الألياف الاصطناعية", icon: ThreadIcon, range: [0.26, 0.52], videoBase: "/hero/Fibers" },
];

const COL5_LEFT_SECTORS: SectorItem[] = [
  { id: "public-works", name: "الأشغال العمومية", icon: Road01Icon, range: [0.34, 0.60], videoBase: "/hero/public-works" },
  { id: "construction", name: "البناء", icon: ConstructionIcon, range: [0.40, 0.66], videoBase: "/hero/civil-works" },
  { id: "turning", name: "الخراطة", icon: Settings01Icon, range: [0.46, 0.72], videoBase: "/hero/Tournage" },
];

function SectorCardContent({
  item,
  disableVideo,
}: {
  item: SectorItem;
  disableVideo: boolean;
}) {
  return (
    <>
      {item.videoBase && (
        <div className="pointer-events-none absolute inset-0 h-full w-full opacity-55 transition-opacity duration-300 group-hover:opacity-75">
          <LazyVideo videoBase={item.videoBase} disablePlayback={disableVideo} />
        </div>
      )}

      <div className="relative z-10 flex text-white/50 transition-colors duration-300 group-hover:text-white">
        <HugeiconsIcon icon={item.icon} size={32} strokeWidth={1.5} />
      </div>

      <span className="font-display styled-font relative z-10 text-sm font-bold leading-snug text-white transition-colors duration-300 group-hover:text-white sm:text-base md:text-lg lg:text-xl">
        {item.name}
      </span>
    </>
  );
}

function AnimatedSectorCard({
  item,
  progress,
}: {
  item: SectorItem;
  progress: MotionValue<number>;
}) {
  const opacity = useTransform(progress, item.range, [0, 1]);
  const y = useTransform(progress, item.range, [30, 0]);
  const scale = useTransform(progress, item.range, [0.92, 1]);

  return (
    <motion.div
      style={{ opacity, y, scale }}
      className="group relative flex aspect-square w-full flex-col justify-between overflow-hidden rounded-[2.5rem] bg-neutral-900 p-5 transition-colors duration-300 hover:bg-neutral-800/90 sm:p-6 md:p-7 shadow-md will-change-transform"
    >
      <SectorCardContent item={item} disableVideo={false} />
    </motion.div>
  );
}

function StaticSectorCard({ item }: { item: SectorItem }) {
  return (
    <div className="group relative flex aspect-square w-full flex-col justify-between overflow-hidden rounded-[2.5rem] bg-neutral-900 p-5 transition-colors duration-300 hover:bg-neutral-800/90 sm:p-6 md:p-7 shadow-md">
      <SectorCardContent item={item} disableVideo />
    </div>
  );
}

export default function Sectors() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { dict } = useLocale();
  const { canHeavyAnimate } = useMotionCapability();
  const s = dict.home.sectors;

  const localizeColumn = (
    items: SectorItem[],
    trItems: { id: string; name: string }[]
  ) =>
    items.map((item) => ({
      ...item,
      name: trItems.find((x) => x.id === item.id)?.name ?? item.name,
    }));

  const col1 = localizeColumn(COL1_RIGHT_SECTORS, s.col1Right);
  const col2 = localizeColumn(COL2_RIGHT_SECTORS, s.col2Right);
  const col4 = localizeColumn(COL4_LEFT_SECTORS, s.col4Left);
  const col5 = localizeColumn(COL5_LEFT_SECTORS, s.col5Left);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center"],
  });

  const logoOpacity = useTransform(scrollYProgress, [0.08, 0.32], [0, 1]);
  const logoY = useTransform(scrollYProgress, [0.08, 0.32], [24, 0]);
  const logoScale = useTransform(scrollYProgress, [0.08, 0.32], [0.92, 1]);

  const renderCard = (sector: SectorItem) =>
    canHeavyAnimate ? (
      <AnimatedSectorCard key={sector.id} item={sector} progress={scrollYProgress} />
    ) : (
      <StaticSectorCard key={sector.id} item={sector} />
    );

  return (
    <section
      id="sectors"
      ref={containerRef}
      className="relative w-full px-2 pt-6 pb-20 sm:px-4 md:px-6 md:pt-8 md:pb-28"
    >
      <div className="relative mx-auto flex w-full flex-col items-center">
        <div className="relative flex w-full flex-col items-center justify-center gap-4 sm:gap-5 md:flex-row md:items-center md:gap-4 lg:gap-5">
          {/* Column 1 (Right): 3 Cards */}
          <div className="flex w-full flex-row items-center justify-center gap-3 sm:gap-4 md:w-1/5 md:flex-col">
            {col1.map(renderCard)}
          </div>

          {/* Column 2 (Inner Right): 2 Cards */}
          <div className="flex w-full flex-row items-center justify-center gap-3 sm:gap-4 md:w-1/5 md:flex-col">
            {col2.map(renderCard)}
          </div>

          {/* Column 3 (Center): Conglomerate Logo Card */}
          <div className="flex w-full items-center justify-center md:w-1/5">
            {canHeavyAnimate ? (
              <motion.div
                style={{ opacity: logoOpacity, y: logoY, scale: logoScale }}
                className="flex aspect-square w-full max-w-[200px] flex-col items-center justify-center rounded-[2.5rem] bg-neutral-900 p-6 shadow-xl will-change-transform md:max-w-none"
              >
                <div className="flex items-center justify-center">
                  <Image
                    src="/Sector-logos/Sector-BW.svg"
                    alt="الفتح - شعار"
                    width={312}
                    height={312}
                    className="h-48 w-auto sm:h-56 md:h-64"
                  />
                </div>
              </motion.div>
            ) : (
              <div className="flex aspect-square w-full max-w-[200px] flex-col items-center justify-center rounded-[2.5rem] bg-neutral-900 p-6 shadow-xl md:max-w-none">
                <div className="flex items-center justify-center">
                  <Image
                    src="/Sector-logos/Sector-BW.svg"
                    alt="الفتح - شعار"
                    width={312}
                    height={312}
                    className="h-48 w-auto sm:h-56 md:h-64"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Column 4 (Inner Left): 2 Cards */}
          <div className="flex w-full flex-row items-center justify-center gap-3 sm:gap-4 md:w-1/5 md:flex-col">
            {col4.map(renderCard)}
          </div>

          {/* Column 5 (Left): 3 Cards */}
          <div className="flex w-full flex-row items-center justify-center gap-3 sm:gap-4 md:w-1/5 md:flex-col">
            {col5.map(renderCard)}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center text-center md:pointer-events-none md:absolute md:-bottom-[42px] md:left-1/2 md:z-10 md:mt-0 md:-translate-x-1/2 md:w-3/5">
          <h2 className="font-display styled-font flex flex-col items-center justify-center text-[2.75rem] font-bold leading-[1.3] text-white sm:text-[2.25rem] md:text-[2.75rem] lg:text-[4.25rem]">
            <span>{s.headingLine1}</span>
            <span>{s.headingLine2}</span>
          </h2>
        </div>
      </div>
    </section>
  );
}
