"use client";

import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";
import BidiText from "@/components/ui/BidiText";
import { useLocale } from "@/i18n/LocaleContext";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  const { dir, dict } = useLocale();
  if (!items || items.length === 0) return null;

  return (
    <nav aria-label={dict.nav.breadcrumbAria} className="flex items-center">
      <ol className="flex flex-wrap items-center gap-2 text-sm text-white/60">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-2">
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className="transition-colors hover:text-white"
                >
                  <BidiText text={item.label} />
                </Link>
              ) : (
                <span className={isLast ? "font-bold text-white" : ""}>
                  <BidiText text={item.label} />
                </span>
              )}

              {!isLast && (
                <span aria-hidden="true" className="flex items-center text-white/40">
                  <HugeiconsIcon
                    icon={dir === "rtl" ? ArrowLeft01Icon : ArrowRight01Icon}
                    size={14}
                    strokeWidth={2}
                  />
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
