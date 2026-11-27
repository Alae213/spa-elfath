"use client";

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
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="flex flex-wrap items-center justify-center gap-2.5"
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
            className={`btn-pill cursor-pointer px-5 py-2.5 text-sm font-bold transition-all duration-150 md:text-base ${
              isActive
                ? "bg-white text-black"
                : "bg-white/12 glass-effect text-white/80 hover:bg-white/20 hover:text-white"
            }`}
          >
            <BidiText text={option.label} />
          </button>
        );
      })}
    </div>
  );
}
