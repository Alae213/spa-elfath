"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { useLocale } from "@/i18n/LocaleContext";

const SLIDE_INTERVAL_MS = 3200;
const USER_CLICK_INTERVAL_MS = 10000;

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
    x: 20,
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
    x: -20,
    filter: "blur(6px)",
    transition: {
      duration: 0.2,
      ease: "easeIn",
    },
  },
};

export default function EgtphHeroHeadline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideDuration, setSlideDuration] = useState(SLIDE_INTERVAL_MS);
  const { dict } = useLocale();
  const e = dict.pages.egtph;
  const slides = e.slides;

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
      setSlideDuration(SLIDE_INTERVAL_MS);
    }, slideDuration);

    return () => clearInterval(timer);
  }, [activeIndex, slideDuration, slides.length]);

  const handleDotClick = (index: number) => {
    setActiveIndex(index);
    setSlideDuration(USER_CLICK_INTERVAL_MS);
  };

  const currentSlide = slides[activeIndex] ?? slides[0];

  return (
    <section className="relative z-10 mx-auto -mt-[250px] flex w-full max-w-6xl flex-col gap-6 overflow-visible px-5 py-8 md:px-8 md:py-12">
      <div className="flex flex-col items-start gap-4 text-start">
        <h1 className="font-display flex flex-col items-start text-[1.75rem] font-bold leading-[1.3] text-white sm:text-[2.25rem] md:text-[3rem] lg:text-[3.75rem]">
          {/* Line 1 */}
          <motion.span
            layout="position"
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex flex-wrap items-center justify-start gap-x-2.5"
          >
            <motion.span
              layout="position"
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="shrink-0 text-white"
            >
              {e.leadingWord}
            </motion.span>

            <span className="relative inline-flex items-center justify-start">
              <AnimatePresence mode="wait">
                <motion.span
                  key={currentSlide.prefix}
                  layout="position"
                  variants={containerVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className="inline-flex flex-wrap items-center justify-start gap-x-2 text-white"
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

          {/* Line 2: Word-by-word Sector Suffix + "في الجزائر" */}
          <motion.span
            layout="position"
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex flex-wrap items-center justify-start gap-x-2.5 py-1"
          >
            <span className="relative inline-flex items-center justify-start">
              <AnimatePresence mode="wait">
                <motion.span
                  key={currentSlide.suffix}
                  layout="position"
                  variants={containerVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className="inline-flex flex-wrap items-center justify-start gap-x-2 text-amber-500"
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
              {e.trailingWord}
            </motion.span>
          </motion.span>
        </h1>

        <p className="max-w-2xl text-base font-medium text-white/80 md:text-xl">
          {e.subtitle}
        </p>

        {/* Sector Slide Pagination Indicators */}
        <div
          role="tablist"
          aria-label={e.dotsAria}
          className="flex flex-row items-center justify-start gap-1.5 pt-2"
        >
          {slides.map((slide, index) => {
            const isSelected = index === activeIndex;
            return (
              <button
                key={slide.suffix}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={slide.suffix}
                onClick={() => handleDotClick(index)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? "w-7 bg-white/70"
                    : "w-2 bg-white/20 hover:bg-white/40"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
