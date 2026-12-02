"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowDown01Icon,
  Tick02Icon,
} from "@hugeicons/core-free-icons";
import {
  LOCALES,
  LOCALE_COOKIE,
  LOCALE_META,
  isValidLocale,
  type Locale,
} from "@/i18n/config";
import { useLocale } from "@/i18n/LocaleContext";

interface LanguageSwitcherProps {
  iconOnly?: boolean;
  placement?: "top" | "bottom";
}

export default function LanguageSwitcher({
  iconOnly = false,
  placement = "top",
}: LanguageSwitcherProps) {
  const { locale, dict } = useLocale();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleSelect = (targetLocale: Locale) => {
    setOpen(false);
    if (targetLocale === locale) return;

    document.cookie = `${LOCALE_COOKIE}=${targetLocale}; path=/; max-age=31536000; SameSite=Lax`;

    const segments = pathname.split("/").filter(Boolean);
    const restSegments =
      segments[0] && isValidLocale(segments[0]) ? segments.slice(1) : segments;
    const restPath = restSegments.length > 0 ? `/${restSegments.join("/")}` : "";
    const search = typeof window !== "undefined" ? window.location.search : "";

    router.push(`/${targetLocale}${restPath}${search}`);
  };

  return (
    <div ref={containerRef} className="relative flex items-center">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={dict.footer.languageLabel}
        className={
          iconOnly
            ? "flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/12 text-white/90 transition-colors hover:bg-white/20 hover:text-white"
            : "btn-pill cursor-pointer gap-2 bg-white/12 px-3.5 py-2 text-xs font-medium text-white/90 transition-colors hover:bg-white/20 hover:text-white"
        }
      >
        <img
          src={LOCALE_META[locale].flag}
          alt=""
          aria-hidden="true"
          className="h-3.5 w-5 shrink-0 rounded-sm object-cover"
        />
        {!iconOnly && (
          <>
            <span>{LOCALE_META[locale].nativeLabel}</span>
            <HugeiconsIcon
              icon={ArrowDown01Icon}
              size={14}
              strokeWidth={2}
              className={`transition-transform duration-150 ${open ? "rotate-180" : ""}`}
            />
          </>
        )}
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={dict.footer.languageLabel}
          className={`absolute z-50 flex min-w-36 flex-col gap-1 rounded-2xl bg-neutral-900 p-1.5 shadow-2xl ${
            placement === "bottom" ? "start-0 top-full mt-2" : "end-0 bottom-full mb-2"
          }`}
        >
          {LOCALES.map((loc) => {
            const meta = LOCALE_META[loc];
            const isActive = loc === locale;
            return (
              <button
                key={loc}
                type="button"
                role="option"
                aria-selected={isActive}
                onClick={() => handleSelect(loc)}
                className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2 text-xs font-medium transition-colors ${
                  isActive
                    ? "bg-white text-black"
                    : "text-white/80 hover:bg-white/12 hover:text-white"
                }`}
              >
                <span className="flex items-center gap-2">
                  <img
                    src={meta.flag}
                    alt=""
                    aria-hidden="true"
                    className="h-3.5 w-5 shrink-0 rounded-sm object-cover"
                  />
                  <span>{meta.nativeLabel}</span>
                </span>
                {isActive && (
                  <HugeiconsIcon icon={Tick02Icon} size={14} strokeWidth={2.5} />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
