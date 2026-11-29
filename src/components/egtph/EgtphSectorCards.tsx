"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft02Icon,
  Road01Icon,
  ConstructionIcon,
  ContainerTruck01Icon,
} from "@hugeicons/core-free-icons";
import Button from "@/components/ui/Button";

interface EgtphCardData {
  title: string;
  description: string;
  buttonText: string;
  buttonHref: string;
  icon: typeof Road01Icon;
}

const EGTPH_CARDS: readonly EgtphCardData[] = [
  {
    title: "الأشغال العمومية\nوالمنشآت الكبرى",
    description:
      "تنفيذ مشاريع الطرق الوطنية والولائية، منصات السكك الحديدية المنجمية، وأشغال التهيئة الهيدروليكية وحماية الأودية بأعلى معايير الجودة والسلامة عبر مختلف ولايات الوطن.",
    buttonText: "استكشف مشاريعنا",
    buttonHref: "#egtph-projects",
    icon: Road01Icon,
  },
  {
    title: "البناء الصناعي\nوالعمراني المتكامل",
    description:
      "إنجاز المنشآت الصناعية، المجمعات السكنية، والمرافق العمومية وفق حلول هندسية متطورة تضمن المتانة وسرعة الإنجاز والالتزام بالآجال التعاقدية.",
    buttonText: "تواصل مع المصلحة",
    buttonHref: "/contact",
    icon: ConstructionIcon,
  },
  {
    title: "كراء العتاد\nوالآليات الثقيلة",
    description:
      "أسطول حديث ومتنوع من الآليات الثقيلة (حفارات، شاحنات، جرافات، وآليات تسوية الطرق) متاح للكراء للشركات والمقاولات مع صيانة دورية ودعم فني ميداني.",
    buttonText: "اطلب كراء العتاد",
    buttonHref: "/contact",
    icon: ContainerTruck01Icon,
  },
];

interface EgtphCardItemProps {
  card: EgtphCardData;
  index: number;
  total: number;
  range: [number, number];
  targetScale: number;
  progress: MotionValue<number>;
}

function EgtphCardItem({
  card,
  index,
  total,
  range,
  targetScale,
  progress,
}: EgtphCardItemProps) {
  const scale = useTransform(progress, range, [1, targetScale]);
  const isLast = index === total - 1;
  const overlayOpacity = useTransform(progress, range, [0, isLast ? 0 : 0.45]);

  return (
    <div
      className="sticky top-24 md:top-28 flex w-full items-center justify-center"
      style={{
        zIndex: index + 1,
        top: `calc(6rem + ${index * 1.5}rem)`,
      }}
    >
      <motion.div
        style={{
          scale,
          transformOrigin: "top center",
        }}
        className="relative overflow-hidden flex w-full min-h-[440px] md:min-h-[480px] flex-col items-stretch justify-between gap-8 rounded-3xl bg-neutral-900 p-6 sm:p-10 md:flex-row md:items-center md:gap-12 md:p-14 shadow-xl will-change-transform"
      >
        {/* Darkening overlay for GPU-accelerated brightness dimming */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: overlayOpacity }}
          className="pointer-events-none absolute inset-0 z-20 bg-black"
        />

        {/* Content Block */}
        <div className="relative z-10 flex flex-1 flex-col items-start gap-5 md:gap-7">
          <div className="text-amber-500">
            <HugeiconsIcon icon={card.icon} size={36} strokeWidth={1.5} />
          </div>

          <h2 className="font-display styled-font whitespace-pre-line text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl">
            {card.title}
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-white/75">
            {card.description}
          </p>

          <Button
            href={card.buttonHref}
            size="lg"
            variant="primary"
            className="gap-2 !bg-amber-600 !text-white hover:!bg-amber-500"
          >
            <span>{card.buttonText}</span>
            <HugeiconsIcon icon={ArrowLeft02Icon} size={16} strokeWidth={2} />
          </Button>
        </div>

        {/* Media Placeholder */}
        <div className="order-last h-64 w-full flex-1 rounded-2xl bg-neutral-800 sm:h-72 md:order-none md:h-96 md:w-auto" />
      </motion.div>
    </div>
  );
}

export default function EgtphSectorCards() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section id="egtph-sectors" className="relative w-full px-5 pt-8 pb-12 md:pt-12 md:pb-16">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-12 md:gap-16">
        <div ref={containerRef} className="relative flex w-full flex-col gap-16 md:gap-20 pb-4">
          {EGTPH_CARDS.map((card, idx) => {
            const targetScale = 1 - (EGTPH_CARDS.length - 1 - idx) * 0.04;
            const startRange = idx * 0.33;
            const endRange = 1;

            return (
              <EgtphCardItem
                key={card.title}
                card={card}
                index={idx}
                total={EGTPH_CARDS.length}
                progress={scrollYProgress}
                range={[startRange, endRange]}
                targetScale={targetScale}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
