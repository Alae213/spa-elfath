"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { Add01Icon, MinusSignIcon } from "@hugeicons/core-free-icons";
import { useMotionCapability } from "@/components/ui/MotionProvider";
import { useLocale } from "@/i18n/LocaleContext";

export default function FAQ() {
  const { dict } = useLocale();
  const { canAnimate } = useMotionCapability();
  const f = dict.home.faq;
  const [openId, setOpenId] = useState<string | null>(f.items[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="relative w-full px-5 py-20 md:py-28">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-12 md:gap-16">
        <div className="flex flex-col items-center gap-3 text-center">
          <h2 className="font-display styled-font text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            {f.sectionTitle}
          </h2>
          <p className="max-w-xl text-sm text-white/70 sm:text-base">
            {f.sectionSubtitle}
          </p>
        </div>

        <div className="flex w-full flex-col gap-4">
          {f.items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-3xl bg-neutral-900 transition-colors duration-200"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 p-6 text-start transition-colors hover:bg-neutral-800/80 cursor-pointer sm:p-7"
                >
                  <span className="font-display styled-font text-lg font-bold text-white sm:text-xl md:text-2xl">
                    {item.question}
                  </span>

                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${
                      isOpen
                        ? "bg-neutral-800/80 text-white"
                        : "bg-neutral-800 text-white"
                    }`}
                  >
                    <HugeiconsIcon
                      icon={isOpen ? MinusSignIcon : Add01Icon}
                      size={18}
                      strokeWidth={2}
                    />
                  </div>
                </button>

                {canAnimate ? (
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 pt-1 text-base leading-relaxed text-white/80 sm:px-7 sm:pb-7 sm:text-lg md:text-xl">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                ) : (
                  isOpen && (
                    <div className="px-6 pb-6 pt-1 text-base leading-relaxed text-white/80 sm:px-7 sm:pb-7 sm:text-lg md:text-xl">
                      {item.answer}
                    </div>
                  )
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
