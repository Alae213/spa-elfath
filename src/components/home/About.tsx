"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft02Icon,
  FactoryIcon,
  BedDoubleIcon,
  ThreadIcon,
  CraneIcon,
} from "@hugeicons/core-free-icons";
import Button from "@/components/ui/Button";

interface AboutCardData {
  title: string;
  description: string;
  buttonText: string;
  buttonHref: string;
  buttonClassName?: string;
  icon: typeof FactoryIcon;
}

const ABOUT_CARDS: AboutCardData[] = [
  {
    title: "شبكة مصانع جزائرية",
    description:
      "نحن الفتح شركة ذات أسهم تأسست عام 1984 وتنشط في مختلف قطاعات صناعية وإنشائية، يمتد حضورنا عبر كل ولايات الوطن ونتعامل مع شركاء في أكثر من ثلاثين دولة حول العالم.",
    buttonText: "نبذة عنا",
    buttonHref: "/about",
    icon: FactoryIcon,
  },
  {
    title: "خبرة في صناعة\nالراحة و النوم الصحي",
    description:
      "نحن المرجع الجزائري في تصنيع المراتب والمفروشات المنزلية، مراتبنا تجدها في كل بيوت الجزائريين و أغلب مستشفيات وفنادق الوطن.",
    buttonText: "تصفح الكتالوج",
    buttonHref: "/product?family=final",
    icon: BedDoubleIcon,
  },
  {
    title: "توريد مواد وسيطة\nللمصانع والورشات",
    description:
      "نورد المواد الوسيطة لمصانع وورشات في الجزائر وخارجها بطاقة استيعاب صناعية تلبي الطلب المحلي والدولي.",
    buttonText: "كتالوج المواد الوسيطة",
    buttonHref: "/product?family=semi-fini",
    icon: ThreadIcon,
  },
  {
    title: "أسطول بناء ضخم",
    description:
      "نحن شركة الفتح للأشغال العمومية والري والبناء نمتلك أسطولاً من الآليات والمعدات الثقيلة المتطورة لتنفيذ مشاريع الطرق ومسارات السكك الحديدية والأشغال الهيدروليكية والبناء الصناعي والسكني، مع توفير خدمة تأجير العتاد للشركات والمشاريع.",
    buttonText: "نبذة عنا",
    buttonHref: "/egtph",
    buttonClassName: "!bg-amber-600 !text-white hover:!bg-amber-500",
    icon: CraneIcon,
  },
];

function CardItem({
  card,
  index,
  total,
  range,
  targetScale,
  progress,
}: {
  card: AboutCardData;
  index: number;
  total: number;
  range: [number, number];
  targetScale: number;
  progress: MotionValue<number>;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Each card scales down from 1 to targetScale over its specific progress slice
  const scale = useTransform(progress, range, [1, targetScale]);
  // Performant dimming overlay: smooth black overlay opacity instead of expensive backdrop-blur/filter recalculations
  const isLast = index === total - 1;
  const overlayOpacity = useTransform(progress, range, [0, isLast ? 0 : 0.45]);

  return (
    <div
      ref={containerRef}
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
        className="relative overflow-hidden flex w-full min-h-[460px] md:min-h-[500px] flex-col items-stretch justify-between gap-8 rounded-3xl bg-neutral-900 p-6 sm:p-10 md:flex-row md:items-center md:gap-12 md:p-14 shadow-xl will-change-transform"
      >
        {/* Darkening overlay for GPU-accelerated 60fps brightness dimming */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: overlayOpacity }}
          className="pointer-events-none absolute inset-0 z-20 bg-black"
        />

        {/* Content Block (In RTL, appears on the right in row) */}
        <div className="relative z-10 flex flex-1 flex-col items-start gap-5 md:gap-7">
          {/* Clean Icon on top of title */}
          <div className="text-white/80">
            <HugeiconsIcon icon={card.icon} size={36} strokeWidth={1.5} />
          </div>

          <h3 className="font-display styled-font whitespace-pre-line text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl">
            {card.title}
          </h3>
          <p className="max-w-xl text-md leading-relaxed text-white/70 sm:text-base">
            {card.description}
          </p>

          {/* Action Button */}
          <Button
            href={card.buttonHref}
            size="lg"
            variant="primary"
            className={`gap-2 ${card.buttonClassName || ""}`}
          >
            <span>{card.buttonText}</span>
            <HugeiconsIcon icon={ArrowLeft02Icon} size={16} strokeWidth={2} />
          </Button>
        </div>

        {/* Media Placeholder: In mobile below text (order-last), in desktop on the left */}
        <div className="order-last h-64 w-full flex-1 rounded-2xl bg-neutral-800 sm:h-72 md:order-none md:h-96 md:w-auto" />
      </motion.div>
    </div>
  );
}

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Track scroll of the entire section container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section id="about" className="relative w-full px-5 pt-20 pb-8 md:pt-28 md:pb-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-16 md:gap-20">
        {/* Section Title */}
        <h2 className="font-display styled-font text-center text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
          من نحن
        </h2>

        {/* 4 Cards Stacking List with Section Scroll-Linked Scale */}
        <div ref={containerRef} className="relative flex w-full flex-col gap-16 md:gap-20 pb-4">
          {ABOUT_CARDS.map((card, idx) => {
            // Target scale decreases progressively for older cards (e.g. Card 0: 0.90, Card 1: 0.94, Card 2: 0.97, Card 3: 1)
            const targetScale = 1 - (ABOUT_CARDS.length - 1 - idx) * 0.04;
            const startRange = idx * 0.25;
            const endRange = 1;

            return (
              <CardItem
                key={idx}
                card={card}
                index={idx}
                total={ABOUT_CARDS.length}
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
