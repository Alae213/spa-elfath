"use client";

import { useEffect, useRef, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";
import BidiText from "@/components/ui/BidiText";
import { useLocale } from "@/i18n/LocaleContext";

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
  const { dir } = useLocale();

  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;

    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 1) {
      setCanScrollStart(false);
      setCanScrollEnd(false);
      return;
    }

    if (dir === "rtl") {
      const currentScroll = Math.abs(el.scrollLeft);
      setCanScrollStart(currentScroll > 4);
      setCanScrollEnd(currentScroll < maxScroll - 4);
    } else {
      setCanScrollStart(el.scrollLeft > 4);
      setCanScrollEnd(el.scrollLeft < maxScroll - 4);
    }
  };

  useEffect(() => {
    checkScroll();
    const el = scrollRef.current;
    if (!el) return;

    const handleResize = () => checkScroll();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [options, dir]);

  const scrollByAmount = (edge: "start" | "end") => {
    const el = scrollRef.current;
    if (!el) return;

    const amount = 220;
    const isRtl = dir === "rtl";
    const delta =
      edge === "start" ? (isRtl ? amount : -amount) : isRtl ? -amount : amount;
    el.scrollBy({ left: delta, behavior: "smooth" });
  };

  return (
    <div className="relative flex w-fit max-w-full items-center">
      {/* Start Arrow Button */}
      {canScrollStart && (
        <button
          type="button"
          onClick={() => scrollByAmount("start")}
          aria-label={dir === "rtl" ? "التمرير إلى اليمين" : "Scroll left"}
          className="absolute start-0 z-20 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-neutral-900/90 text-white shadow-md transition-all duration-150 hover:bg-neutral-800 md:h-9 md:w-9"
        >
          <HugeiconsIcon
            icon={dir === "rtl" ? ArrowRight01Icon : ArrowLeft01Icon}
            size={18}
            strokeWidth={2}
          />
        </button>
      )}

      {/* Start Gradient Fade */}
      {canScrollStart && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 start-0 z-10 w-10 md:w-14 ${
            dir === "rtl" ? "bg-gradient-to-l" : "bg-gradient-to-r"
          } from-black to-transparent`}
        />
      )}

      {/* Horizontal Scrollable Container */}
      <div
        ref={scrollRef}
        onScroll={checkScroll}
        role="tablist"
        aria-label={ariaLabel}
        className="flex w-full flex-row items-center justify-start gap-1 overflow-x-auto rounded-full bg-neutral-900/60 p-1 [scrollbar-width:none] [-ms-overflow-style:none] md:gap-1.5 md:p-1.5 [&::-webkit-scrollbar]:hidden"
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
              className={`btn-pill shrink-0 cursor-pointer whitespace-nowrap px-4 py-1.5 text-sm font-bold transition-all duration-150 md:px-6 md:py-2 md:text-lg ${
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

      {/* End Gradient Fade */}
      {canScrollEnd && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 end-0 z-10 w-10 md:w-14 ${
            dir === "rtl" ? "bg-gradient-to-r" : "bg-gradient-to-l"
          } from-black to-transparent`}
        />
      )}

      {/* End Arrow Button */}
      {canScrollEnd && (
        <button
          type="button"
          onClick={() => scrollByAmount("end")}
          aria-label={dir === "rtl" ? "التمرير إلى اليسار" : "Scroll right"}
          className="absolute end-0 z-20 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-neutral-900/90 text-white shadow-md transition-all duration-150 hover:bg-neutral-800 md:h-9 md:w-9"
        >
          <HugeiconsIcon
            icon={dir === "rtl" ? ArrowLeft01Icon : ArrowRight01Icon}
            size={18}
            strokeWidth={2}
          />
        </button>
      )}
    </div>
  );
}
