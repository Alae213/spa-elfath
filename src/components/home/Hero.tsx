"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import Button from "@/components/ui/Button";
import { useMotionCapability } from "@/components/ui/MotionProvider";
import { useLocale } from "@/i18n/LocaleContext";

const SLIDE_INTERVAL_MS = 3500;
const USER_CLICK_INTERVAL_MS = 10000;

const containerVariants: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.02,
    },
  },
  exit: {
    transition: {
      staggerChildren: 0.03,
      staggerDirection: -1,
    },
  },
};

const wordVariants: Variants = {
  initial: {
    opacity: 0,
    x: 16,
  },
  animate: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.24,
      ease: "easeOut",
    },
  },
  exit: {
    opacity: 0,
    x: -16,
    transition: {
      duration: 0.16,
      ease: "easeIn",
    },
  },
};

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideDuration, setSlideDuration] = useState(SLIDE_INTERVAL_MS + 1500);
  const [isVisible, setIsVisible] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const { canAnimate } = useMotionCapability();
  const { dir, dict, lp } = useLocale();
  const h = dict.home.hero;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);
  const slides = h.slides;
  const currentSlide = slides[activeIndex] ?? slides[0];
  const posterSrc = currentSlide.videoSrc.replace(/\.mp4$/, ".webp");

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setIsVisible(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.05 }
    );
    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const timer = setInterval(() => {
      if (document.hidden) return;
      setActiveIndex((prev) => (prev + 1) % slides.length);
      setSlideDuration(SLIDE_INTERVAL_MS);
    }, slideDuration);

    return () => clearInterval(timer);
  }, [activeIndex, slideDuration, slides.length, isVisible]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !canAnimate) return;

    if (isVisible) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isVisible, canAnimate, currentSlide.videoSrc]);

  const handleDotClick = (index: number) => {
    setActiveIndex(index);
    setSlideDuration(USER_CLICK_INTERVAL_MS);
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="flex w-full flex-col px-4 pb-4 md:px-[24px] md:pb-[24px] pt-[22px]"
    >
      <motion.div
        initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.25, ease: "easeOut", delay: 0.05 }}
        className="relative flex h-[calc(100svh-98px)] md:h-[calc(100svh-118px)] w-full flex-col items-center justify-center overflow-hidden rounded-[24px] md:rounded-[52px] bg-black shadow-[0_24px_70px_rgba(0,0,0,0.38)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-white/[0.12]"
        />

        {/* Instant LCP Poster Frame */}
        <img
          src={posterSrc}
          alt=""
          aria-hidden="true"
          fetchPriority={activeIndex === 0 ? "high" : "auto"}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />

        {/* Background Video only when device/network can handle playback */}
        {canAnimate && (
          <video
            ref={videoRef}
            key={currentSlide.videoSrc}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={posterSrc}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          >
            <source
              src={currentSlide.videoSrc.replace(/\.mp4$/, ".webm")}
              type="video/webm"
            />
            <source src={currentSlide.videoSrc} type="video/mp4" />
          </video>
        )}

        {/* Ambient Darkening Gradient Overlays */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(rgba(0, 0, 0, 0) 50%, rgba(0, 0, 0, 0.6) 100%), linear-gradient(0deg, rgba(0, 0, 0, 0.2) 0%, rgba(0, 0, 0, 0.2) 100%)",
          }}
        />

        {/* Clean Centered Content Container (Visible Immediately for Fast LCP) */}
        <div
          dir={dir}
          className="relative z-10 flex h-full w-full max-w-5xl flex-col items-center justify-center gap-6 px-4 py-8 text-center sm:gap-8 sm:px-6"
        >
          <h1 className="font-display flex flex-col items-center justify-center text-[1.75rem] font-bold leading-[1.3] text-white drop-shadow-[0_2.4px_4.8px_rgba(0,0,0,0.25)] sm:text-[2.25rem] md:text-[3.25rem] lg:text-[4rem]">
            <span className="inline-flex flex-wrap items-center justify-center gap-x-2.5">
              <span className="shrink-0 text-white">{h.leadingWord}</span>

              <span className="relative inline-flex items-center justify-center">
                {canAnimate ? (
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={currentSlide.prefix}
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
                ) : (
                  <span className="inline-flex flex-wrap items-center justify-center gap-x-2 text-center text-white">
                    {currentSlide.prefix}
                  </span>
                )}
              </span>
            </span>

            <span className="inline-flex flex-wrap items-center justify-center gap-x-2.5 py-1">
              <span className="relative inline-flex items-center justify-center">
                {canAnimate ? (
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={currentSlide.suffix}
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
                ) : (
                  <span className="inline-flex flex-wrap items-center justify-center gap-x-2 text-center text-white">
                    {currentSlide.suffix}
                  </span>
                )}
              </span>

              <span className="shrink-0 text-white">{h.trailingWord}</span>
            </span>
          </h1>

          <div className="flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
            <Button
              href={lp("/contact")}
              variant="primary"
              size="lg"
              className="w-full sm:w-auto min-w-40"
            >
              {h.contactCta}
            </Button>
            <Button
              href={lp("/#about")}
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto min-w-40"
            >
              {h.aboutCta}
            </Button>
          </div>
        </div>

        {/* Interactive Pagination Indicators */}
        <div
          role="tablist"
          aria-label={h.dotsAria}
          className="absolute bottom-6 z-20 flex flex-row items-center justify-center gap-1.5"
        >
          {slides.map((slide, index) => {
            const isSelected = index === activeIndex;
            return (
              <button
                key={`${slide.prefix}-${slide.suffix}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={`${h.slideAriaPrefix} ${index + 1}: ${slide.prefix} ${slide.suffix}`}
                onClick={() => handleDotClick(index)}
                className={`h-[6px] rounded-full transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? "w-7 bg-white/[0.56]"
                    : "w-2 bg-white/[0.12] hover:bg-white/30"
                }`}
              />
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
