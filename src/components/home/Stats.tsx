"use client";

import { motion, type Variants } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Calendar03Icon,
  Coins01Icon,
  Globe02Icon,
  UserGroup02Icon,
  Briefcase02Icon,
} from "@hugeicons/core-free-icons";
import { useMotionCapability } from "@/components/ui/MotionProvider";
import { useLocale } from "@/i18n/LocaleContext";

const STAT_ICONS = [
  Calendar03Icon,
  Coins01Icon,
  Globe02Icon,
  Briefcase02Icon,
  UserGroup02Icon,
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.05,
    },
  },
};

const cardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 16,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease: "easeOut",
    },
  },
};

export default function Stats() {
  const { dict } = useLocale();
  const { canAnimate } = useMotionCapability();
  const stats = dict.home.stats.items;

  return (
    <section className="relative w-full px-5 py-12 md:py-16">
      <div className="mx-auto flex max-w-6xl flex-col items-center">
        {/* Strictly flex-based layout: wrap into 2 columns on mobile, single row of 5 on desktop */}
        <motion.div
          className="flex w-full flex-wrap items-stretch justify-center gap-3 sm:gap-4"
          variants={containerVariants}
          initial={canAnimate ? "hidden" : false}
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {stats.map((stat, idx) => {
            const isFeatured = stat.number === "+3000";
            const Icon = STAT_ICONS[idx] ?? Calendar03Icon;
            return (
              <motion.div
                key={idx}
                variants={cardVariants}
                className={`group relative flex min-h-[140px] flex-col justify-end overflow-hidden rounded-3xl bg-neutral-900/80 p-5 transition-colors duration-300 hover:bg-neutral-800 md:min-w-0 md:basis-0 md:rounded-3xl md:p-6 ${
                  isFeatured
                    ? "order-first w-full basis-full flex-none md:order-none md:w-auto md:flex-1"
                    : "flex-1 basis-40"
                }`}
              >
                {/* Subtle watermark / floating icon in top corner */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute end-3 top-3 text-white/10 transition-all duration-300 group-hover:scale-110 group-hover:text-white/20 md:end-4 md:top-4"
                >
                  <HugeiconsIcon icon={Icon} size={40} strokeWidth={1.5} />
                </div>

                {/* Stat Content */}
                <div className="relative z-10 flex flex-col items-start gap-1">
                  <span className="font-display styled-font text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl leading-tight">
                    {stat.number}
                  </span>
                  <span className="text-xs font-normal text-white/60 sm:text-sm">
                    {stat.label}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
