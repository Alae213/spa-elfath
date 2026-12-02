"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft02Icon,
  ArrowRight02Icon,
  FactoryIcon,
  BedDoubleIcon,
  ThreadIcon,
  CraneIcon,
} from "@hugeicons/core-free-icons";
import Button from "@/components/ui/Button";
import LazyVideo from "@/components/ui/LazyVideo";
import { useMotionCapability } from "@/components/ui/MotionProvider";
import { useLocale } from "@/i18n/LocaleContext";

interface AboutCardData {
  title: string;
  description: string;
  buttonText: string;
  buttonHref: string;
  buttonClassName?: string;
  icon: typeof FactoryIcon;
  videoBase: string;
}

const ABOUT_VIDEO_BASES = [
  "/about/factories",
  "/about/bedding",
  "/about/semi-finished",
  "/about/construction-fleet",
];

const ABOUT_ICONS = [FactoryIcon, BedDoubleIcon, ThreadIcon, CraneIcon];

function CardBody({
  card,
  index,
  disableVideo,
}: {
  card: AboutCardData;
  index: number;
  disableVideo: boolean;
}) {
  return (
    <>
      <div className="relative z-10 flex flex-1 flex-col items-start gap-5 md:gap-7">
        <div className="text-white/80">
          <HugeiconsIcon icon={card.icon} size={36} strokeWidth={1.5} />
        </div>

        <h3 className="font-display styled-font whitespace-pre-line text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl">
          {card.title}
        </h3>
        <p className="max-w-xl text-md leading-relaxed text-white/70 sm:text-base">
          {card.description}
        </p>

        {index !== 0 && (
          <Button
            href={card.buttonHref}
            size="lg"
            variant="primary"
            className={`gap-2 ${card.buttonClassName || ""}`}
          >
            <span>{card.buttonText}</span>
            <HugeiconsIcon
              icon={ArrowLeft02Icon}
              size={16}
              strokeWidth={2}
              className="ltr:hidden"
            />
            <HugeiconsIcon
              icon={ArrowRight02Icon}
              size={16}
              strokeWidth={2}
              className="rtl:hidden"
            />
          </Button>
        )}
      </div>

      <div className="order-last h-64 w-full flex-1 overflow-hidden rounded-2xl bg-neutral-800 sm:h-72 md:order-none md:h-96 md:w-auto">
        <LazyVideo videoBase={card.videoBase} disablePlayback={disableVideo} />
      </div>
    </>
  );
}

function AnimatedCardItem({
  card,
  index,
  total,
  range,
  targetScale,
  progress,
  disableVideo,
}: {
  card: AboutCardData;
  index: number;
  total: number;
  range: [number, number];
  targetScale: number;
  progress: MotionValue<number>;
  disableVideo: boolean;
}) {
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
        className="relative overflow-hidden flex w-full min-h-[460px] md:min-h-[500px] flex-col items-stretch justify-between gap-8 rounded-3xl bg-neutral-900 p-6 sm:p-10 md:flex-row md:items-center md:gap-12 md:p-14 shadow-xl will-change-transform"
      >
        <motion.div
          aria-hidden="true"
          style={{ opacity: overlayOpacity }}
          className="pointer-events-none absolute inset-0 z-20 bg-black"
        />
        <CardBody card={card} index={index} disableVideo={disableVideo} />
      </motion.div>
    </div>
  );
}

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { dict, lp } = useLocale();
  const { canAnimate, canHeavyAnimate } = useMotionCapability();
  const a = dict.home.about;

  const cards: AboutCardData[] = a.cards.map((c, i) => ({
    title: c.title,
    description: c.description,
    buttonText: c.buttonText,
    buttonHref: lp(c.buttonHref),
    buttonClassName:
      i === 3 ? "!bg-amber-600 !text-white hover:!bg-amber-500" : undefined,
    icon: ABOUT_ICONS[i] ?? FactoryIcon,
    videoBase: ABOUT_VIDEO_BASES[i] ?? "/about/factories",
  }));

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      id="about"
      className="relative w-full px-5 pt-20 pb-8 md:pt-28 md:pb-12"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-16 md:gap-20">
        <h2 className="font-display styled-font text-center text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
          {a.sectionTitle}
        </h2>

        <div
          ref={containerRef}
          className="relative flex w-full flex-col gap-16 md:gap-20 pb-4"
        >
          {cards.map((card, idx) => {
            if (!canHeavyAnimate) {
              return (
                <div
                  key={idx}
                  className="relative overflow-hidden flex w-full min-h-[460px] md:min-h-[500px] flex-col items-stretch justify-between gap-8 rounded-3xl bg-neutral-900 p-6 sm:p-10 md:flex-row md:items-center md:gap-12 md:p-14 shadow-xl"
                >
                  <CardBody
                    card={card}
                    index={idx}
                    disableVideo={!canAnimate}
                  />
                </div>
              );
            }

            const targetScale = 1 - (cards.length - 1 - idx) * 0.04;
            const startRange = idx * 0.25;

            return (
              <AnimatedCardItem
                key={idx}
                card={card}
                index={idx}
                total={cards.length}
                progress={scrollYProgress}
                range={[startRange, 1]}
                targetScale={targetScale}
                disableVideo={!canAnimate}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
