"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import BidiText from "@/components/ui/BidiText";

interface DescriptionProps {
  commercial: string;
  technical: string;
  usage: string;
}

export default function Description({
  commercial,
  technical,
  usage,
}: DescriptionProps) {
  const [expanded, setExpanded] = useState(false);

  const technicalLines = technical
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  return (
    <div className="flex flex-col gap-4 rounded-3xl bg-neutral-900 p-6">
      {!expanded ? (
        <div className="relative overflow-hidden">
          <p className="line-clamp-2 text-base leading-relaxed text-white/85">
            <BidiText text={commercial} />
          </p>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-7 bg-gradient-to-t from-neutral-900 to-transparent"
          />
        </div>
      ) : (
        <AnimatePresence initial={false}>
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="flex flex-col gap-5 overflow-hidden"
          >
            <div className="flex flex-col gap-2">
              <h2 className="font-display text-lg font-bold text-white">
                الوصف التجاري (المزايا)
              </h2>
              <p className="text-base leading-relaxed text-white/85">
                <BidiText text={commercial} />
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h2 className="font-display text-lg font-bold text-white">
                الوصف التقني
              </h2>
              <ul className="flex flex-col gap-1.5 text-base leading-relaxed text-white/80">
                {technicalLines.map((line, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white/50" />
                    <BidiText text={line} />
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-2">
              <h2 className="font-display text-lg font-bold text-white">
                أمثلة الاستخدام
              </h2>
              <p className="text-base leading-relaxed text-white/85">
                <BidiText text={usage} />
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      )}

      <div className="flex">
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded((prev) => !prev)}
          className="btn-pill cursor-pointer bg-white/12 px-5 py-2 text-sm font-bold text-white transition-colors hover:bg-white hover:text-black"
        >
          {expanded ? "إخفاء" : "عرض المزيد"}
        </button>
      </div>
    </div>
  );
}
