"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import Button from "@/components/ui/Button";

interface HeroSlide {
  prefix: string; // The category part after "أقوى " (e.g. "سـلسلة مصانع في")
  suffix: string; // The specialization (e.g. "إنتاج الإسفنـــج")
}

const HERO_SLIDES: HeroSlide[] = [
  {
    prefix: "سـلسلة مصانع في",
    suffix: "إنتاج الإسفنـــج",
  }, 
  {
    prefix: "سـلسلة مصانع في",
    suffix: "صناعة المراتب",
  },
  {
    prefix: "سـلسلة مصانع في",
    suffix: "إنتاج الصوف الصناعي",
  },
  {
    prefix: "سـلسلة مصانع في",
    suffix: "إنتاج الألياف الاصطناعية",
  },
  {
    prefix: "مركــز إعادة",
    suffix: "تدوير البلاستيك",
  },
  {
    prefix: "شـركة مقاولات في",
    suffix: "الأشغال العمومية والبناء",
  },
];

const SLIDE_INTERVAL_MS = 3000;
const USER_CLICK_INTERVAL_MS = 10000;

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideDuration, setSlideDuration] = useState(SLIDE_INTERVAL_MS + 2000);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
      setSlideDuration(SLIDE_INTERVAL_MS);
    }, slideDuration);

    return () => clearInterval(timer);
  }, [activeIndex, slideDuration]);

  const handleDotClick = (index: number) => {
    setActiveIndex(index);
    setSlideDuration(USER_CLICK_INTERVAL_MS);
  };

  const currentSlide = HERO_SLIDES[activeIndex];

  // Helper variants for RTL right-to-left word-by-word stagger
  const containerVariants: Variants = {
    initial: {},
    animate: {
      transition: {
        staggerChildren: 0.06,
        delayChildren: 0.02,
      },
    },
    exit: {
      transition: {
        staggerChildren: 0.04,
        staggerDirection: -1,
      },
    },
  };

  const wordVariants: Variants = {
    initial: {
      opacity: 0,
      x: 20, // Slide in from right (RTL natural flow)
      filter: "blur(6px)",
    },
    animate: {
      opacity: 1,
      x: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.28,
        ease: "easeOut",
      },
    },
    exit: {
      opacity: 0,
      x: -20, // Slide out toward left
      filter: "blur(6px)",
      transition: {
        duration: 0.2,
        ease: "easeIn",
      },
    },
  };

  return (
    <section
      id="hero"
      className="flex w-full flex-col px-4 pb-4 md:px-[24px] md:pb-[24px] pt-[22px]"
    >
      {/* Full-width responsive floating card aligned with navbar gutters */}
      <motion.div
        initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.45, ease: "easeOut", delay: 0 }}
        className="relative flex h-[calc(100svh-98px)] md:h-[calc(100svh-118px)] w-full flex-col items-center justify-center overflow-hidden rounded-[24px] md:rounded-[52px] bg-black shadow-[0_24px_70px_rgba(0,0,0,0.38)]"
      >
        {/* Background Layer: Placeholder Video / Colors */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-white/[0.12]"
        />

        {/* Ambient Darkening Gradient Overlays */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(rgba(0, 0, 0, 0) 50%, rgba(0, 0, 0, 0.6) 100%), linear-gradient(0deg, rgba(0, 0, 0, 0.2) 0%, rgba(0, 0, 0, 0.2) 100%)",
          }}
        />

        {/* Clean Centered Content Container */}
        <div
          dir="rtl"
          className="relative z-10 flex h-full w-full max-w-5xl flex-col items-center justify-center gap-6 px-4 py-8 text-center sm:gap-8 sm:px-6"
        >
          {/* Strict 2-Line Headline with Staggered Word-by-Word Animation */}
          <motion.div
            initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 1.65 }}
            className="flex flex-col items-center justify-center"
          >
            <h1 className="font-display flex flex-col items-center justify-center text-[1.75rem] font-bold leading-[1.3] text-white drop-shadow-[0_2.4px_4.8px_rgba(0,0,0,0.25)] sm:text-[2.25rem] md:text-[3.25rem] lg:text-[4rem]">
              {/* Line 1: Static "أقوى" + Category Prefix */}
              <motion.span
                layout="position"
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex flex-wrap items-center justify-center gap-x-2.5"
              >
                <motion.span
                  layout="position"
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="shrink-0 text-white"
                >
                  أقوى
                </motion.span>

                <span className="relative inline-flex items-center justify-center">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={currentSlide.prefix}
                      layout="position"
                      variants={containerVariants}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                      className="inline-flex flex-wrap items-center justify-center gap-x-2 text-center text-white"
                    >
                      {currentSlide.prefix.split(" ").map((word, i) => (
                        <motion.span
                          key={`${word}-${i}`}
                          variants={wordVariants}
                          className="inline-block"
                        >
                          {word}
                        </motion.span>
                      ))}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </motion.span>

              {/* Line 2: Word-by-word Suffix + Smoothly repositioning "في الجزائر" */}
              <motion.span
                layout="position"
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex flex-wrap items-center justify-center gap-x-2.5 py-1"
              >
                <span className="relative inline-flex items-center justify-center">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={currentSlide.suffix}
                      layout="position"
                      variants={containerVariants}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                      className="inline-flex flex-wrap items-center justify-center gap-x-2 text-center text-white"
                    >
                      {currentSlide.suffix.split(" ").map((word, i) => (
                        <motion.span
                          key={`${word}-${i}`}
                          variants={wordVariants}
                          className="inline-block"
                        >
                          {word}
                        </motion.span>
                      ))}
                    </motion.span>
                  </AnimatePresence>
                </span>

                <motion.span
                  layout="position"
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="shrink-0 text-white"
                >
                  في الجزائر
                </motion.span>
              </motion.span>
            </h1>
          </motion.div>

          {/* CTAs using reusable Button.tsx */}
          <motion.div
            initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 1.9 }}
            className="flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row"
          >
            <Button
              href="/contact"
              variant="primary"
              size="lg"
              className="w-full sm:w-auto min-w-40"
            >
              اتصل بنا
            </Button>
            <Button
              href="#about"
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto min-w-40"
            >
              نبذة عنا
            </Button>
          </motion.div>
        </div>

        {/* Interactive Pagination Indicators - Absolute at bottom of hero section */}
        <motion.div
          role="tablist"
          aria-label="مؤشرات العرض"
          initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.45, ease: "easeOut", delay: 2.1 }}
          className="absolute bottom-6 z-20 flex flex-row items-center justify-center gap-1.5"
        >
          {HERO_SLIDES.map((slide, index) => {
            const isSelected = index === activeIndex;
            return (
              <button
                key={`${slide.prefix}-${slide.suffix}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={`الشريحة ${index + 1}: أقوى ${slide.prefix} ${slide.suffix}`}
                onClick={() => handleDotClick(index)}
                className={`h-[6px] rounded-full transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? "w-7 bg-white/[0.56]"
                    : "w-2 bg-white/[0.12] hover:bg-white/30"
                }`}
              />
            );
          })}
        </motion.div>
      </motion.div>
    </section>
  );
}
