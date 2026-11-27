"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { Add01Icon, MinusSignIcon } from "@hugeicons/core-free-icons";
import BidiText from "@/components/ui/BidiText";

interface ProductFAQProps {
  items: { q: string; a: string }[];
}

export default function ProductFAQ({ items }: ProductFAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(
    items.length > 0 ? 0 : null
  );

  if (items.length === 0) return null;

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 py-12 md:px-8">
      <h2 className="font-display text-2xl font-bold text-white md:text-3xl">
        <BidiText text="الأسئلة الشائعة (FAQ)" />
      </h2>

      <div className="flex w-full flex-col gap-3">
        {items.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={`${item.q}-${idx}`}
              className="overflow-hidden rounded-3xl bg-neutral-900 transition-colors duration-200"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex((prev) => (prev === idx ? null : idx))}
                className="flex w-full cursor-pointer items-center justify-between gap-4 p-5 text-right transition-colors hover:bg-neutral-800/80 md:p-6"
              >
                <span className="font-display text-base font-bold text-white md:text-xl">
                  <BidiText text={item.q} />
                </span>
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors ${
                    isOpen ? "bg-white text-black" : "bg-neutral-800 text-white"
                  }`}
                >
                  <HugeiconsIcon
                    icon={isOpen ? MinusSignIcon : Add01Icon}
                    size={18}
                    strokeWidth={2}
                  />
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 pt-1 text-sm leading-relaxed text-white/80 md:px-6 md:pb-6 md:text-base">
                      <BidiText text={item.a} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
