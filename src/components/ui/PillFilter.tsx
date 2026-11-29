"use client";

import { useEffect, useRef, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";
import BidiText from "@/components/ui/BidiText";

export interface PillOption<T extends string = string> {
  value: T;
  label: string;
}

interface PillFilterProps<T extends string = string> {
  options: readonly PillOption<T>[];
  activeValue: T;
  onChange: (value: T) => void;
  ariaLabel?: string;
}

export default function PillFilter<T extends string = string>({
  options,
  activeValue,
  onChange,
  ariaLabel = "تصفية",
}: PillFilterProps<T>) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollStart, setCanScrollStart] = useState(false);
  const [canScrollEnd, setCanScrollEnd] = useState(false);

  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;

    // In RTL, scrollLeft can be negative or positive depending on browser implementation,
    // or maxScroll is computed with scrollWidth - clientWidth.
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 1) {
      setCanScrollStart(false);
      setCanScrollEnd(false);
      return;
    }

    const currentScroll = Math.abs(el.scrollLeft);
    // At initial rightmost edge (start in RTL), currentScroll is ~ 0
    setCanScrollStart(currentScroll > 4);
    // At leftmost edge (end in RTL), currentScroll is ~ maxScroll
    setCanScrollEnd(currentScroll < maxScroll - 4);
  };

  useEffect(() => {
    checkScroll();
    const el = scrollRef.current;
    if (!el) return;

    const handleResize = () => checkScroll();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [options]);

  const scrollByAmount = (direction: "right" | "left") => {
    const el = scrollRef.current;
    if (!el) return;

    // In RTL layout:
    // "right" moves toward the beginning (start), "left" moves deeper into the list (end)
    const amount = 220;
    // In Chromium/Firefox RTL, scrolling towards left means scrollLeft decreases (negative)
    // Using scrollBy with left delta:
    const delta = direction === "left" ? -amount : amount;
    el.scrollBy({ left: delta, behavior: "smooth" });
  };

  return (
    <div className="relative flex w-fit items-center">
      {/* Right Arrow Button (Scroll to Start in RTL) */}
      {canScrollStart && (
        <button
          type="button"
          onClick={() => scrollByAmount("right")}
          aria-label="التمرير إلى اليمين"
          className="absolute right-0 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-neutral-900/90 text-white shadow-md transition-all duration-150 hover:bg-neutral-800"
        >
          <HugeiconsIcon icon={ArrowRight01Icon} size={18} strokeWidth={2} />
        </button>
      )}

      {/* Right Gradient Fade (Black to Transparent) */}
      {canScrollStart && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 bg-gradient-to-l from-black to-transparent"
        />
      )}

      {/* Horizontal Scrollable Container */}
      <div
        ref={scrollRef}
        onScroll={checkScroll}
        role="tablist"
        aria-label={ariaLabel}
        className="flex w-full flex-row items-center justify-start gap-1.5 overflow-x-auto rounded-full bg-neutral-900/60 p-1.5 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        {options.map((option) => {
          const isActive = option.value === activeValue;
          return (
            <button
              key={option.value}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onChange(option.value)}
              className={`btn-pill shrink-0 cursor-pointer whitespace-nowrap px-6 py-2 text-md font-bold transition-all duration-150 md:text-lg ${
                isActive
                  ? "bg-neutral-800 text-white shadow-sm"
                  : "bg-transparent text-white/60 hover:bg-neutral-800/50 hover:text-white/90"
              }`}
            >
              <BidiText text={option.label} />
            </button>
          );
        })}
      </div>

      {/* Left Gradient Fade (Black to Transparent) */}
      {canScrollEnd && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 bg-gradient-to-r from-black to-transparent"
        />
      )}

      {/* Left Arrow Button (Scroll to End in RTL) */}
      {canScrollEnd && (
        <button
          type="button"
          onClick={() => scrollByAmount("left")}
          aria-label="التمرير إلى اليسار"
          className="absolute left-0 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-neutral-900/90 text-white shadow-md transition-all duration-150 hover:bg-neutral-800"
        >
          <HugeiconsIcon icon={ArrowLeft01Icon} size={18} strokeWidth={2} />
        </button>
      )}
    </div>
  );
}
