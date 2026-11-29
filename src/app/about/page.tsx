"use client";

import { motion } from "framer-motion";
import FadedHero from "@/components/ui/FadedHero";
import { HugeiconsIcon } from "@hugeicons/react";
import { FactoryIcon } from "@hugeicons/core-free-icons";
import { SOCIAL_LINKS } from "@/components/ui/Footer";

export default function AboutPage() {
  return (
    <div className="flex w-full flex-1 flex-col">
      {/* Edge-to-edge Faded Hero */}
      <FadedHero videoSrc="" />

      {/* Main Section */}
      <section className="relative z-10 mx-auto -mt-[250px] flex w-full max-w-6xl flex-col gap-8 overflow-visible px-5 py-8 md:px-8 md:py-12">
        {/* Title & Subtitle on Right RTL */}
        <div className="flex flex-col items-start gap-3 text-right">
          <h1 className="font-display text-hero font-bold text-white">
            من نحن
          </h1>
          <p className="text-base font-medium text-white/80 md:text-xl">
            تعرف على مسيرة شركة الفتح منذ عام 1984
          </p>
        </div>

        {/* Empty State Main Content (Transparent Container with Icon + Title + Social Media) */}
        <motion.div
          initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="flex w-full flex-col items-center justify-center gap-5 py-24 text-center md:py-32"
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-full text-white/40">
            <HugeiconsIcon icon={FactoryIcon} size={40} strokeWidth={1.5} />
          </div>
          <div className="flex flex-col items-center gap-2">
            <h2 className="font-display text-xl font-bold text-white md:text-2xl">
              المحتوى قيد الإعداد حالياً
            </h2>
            <p className="max-w-md text-sm text-white/60 md:text-base">
              تابعنا على منصات التواصل الاجتماعي للاطلاع على آخر أخبار الشركة وإنجازاتها
            </p>
          </div>

          {/* Social Media Buttons */}
          <div className="flex items-center gap-2 pt-2">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.name}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                href={social.href}
                className="flex h-10 w-10 items-center justify-center rounded-full text-white/75 transition-opacity hover:opacity-100 motion-reduce:transition-none"
              >
                <HugeiconsIcon icon={social.icon} size={24} strokeWidth={1.5} />
              </a>
            ))}
          </div>
        </motion.div>
      </section>
    </div>
  );
}
