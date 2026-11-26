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

interface StatItem {
  number: string;
  label: string;
  icon: typeof Calendar03Icon;
}

const STATS: StatItem[] = [
  {
    number: "1984",
    label: "سنة التأسيس",
    icon: Calendar03Icon,
  },
  {
    number: "2 مليار دج",
    label: "رأس مال الشركة",
    icon: Coins01Icon,
  },
  {
    number: "+30",
    label: "دولة نتعامل معها",
    icon: Globe02Icon,
  },
  {
    number: "+3000",
    label: "موظف متخصص",
    icon: Briefcase02Icon,
  },
  {
    number: "+1200",
    label: "عميل",
    icon: UserGroup02Icon,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const cardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 18,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.45,
      ease: "easeOut",
    },
  },
};

export default function Stats() {
  return (
    <section className="relative w-full px-5 py-12 md:py-16">
      <div className="mx-auto flex max-w-6xl flex-col items-center">
        {/* Strictly flex-based layout: wrap into 2 columns on mobile, single row of 5 on desktop */}
        <motion.div
          className="flex w-full flex-wrap items-stretch justify-center gap-3 sm:gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {STATS.map((stat, idx) => {
            const isFeatured = stat.number === "+3000";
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
                  className="pointer-events-none absolute left-3 top-3 text-white/10 transition-all duration-300 group-hover:scale-110 group-hover:text-white/20 md:left-4 md:top-4"
                >
                  <HugeiconsIcon icon={stat.icon} size={40} strokeWidth={1.5} />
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

