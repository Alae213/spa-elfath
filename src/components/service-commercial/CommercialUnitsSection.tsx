"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { WhatsappIcon } from "@hugeicons/core-free-icons";
import BidiText from "@/components/ui/BidiText";
import {
  buildWhatsAppUrl,
  formatPhoneGrouped,
  getLocalizedCommercialUnits,
} from "@/data/service_comercial";
import { useLocale } from "@/i18n/LocaleContext";

export default function CommercialUnitsSection() {
  const { locale, dict } = useLocale();
  const c = dict.pages.contact;
  const units = getLocalizedCommercialUnits(locale);

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-5 py-10 md:px-8 md:py-16">
      <div className="flex flex-col gap-3">
        <h1 className="font-display text-3xl font-bold text-white md:text-5xl">
          {c.title}
        </h1>
        <p className="max-w-2xl text-base text-white/70 md:text-lg">
          {c.subtitle}
        </p>
      </div>

      {/* Each Unité in its own container (Pure Flexbox) */}
      <div className="-mx-3 flex flex-wrap">
        {units.map((unit) => (
          <div key={unit.id} className="w-full p-3 md:w-1/2">
            <div className="flex h-full flex-col gap-5 rounded-3xl bg-neutral-900 p-6">
              <h2 className="font-display text-xl font-bold text-white md:text-2xl">
                <BidiText text={unit.unitName} />
              </h2>

              {/* Number items styled with large numbers and standard WhatsApp button */}
              <div className="flex flex-col gap-2.5">
                {unit.entries.map((entry, idx) => (
                  <div
                    key={`${unit.id}-${entry.phone}-${idx}`}
                    className="flex flex-col gap-3 rounded-2xl bg-neutral-800/80 p-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    {/* Department name and large clickable phone number */}
                    <div className="flex flex-col gap-0.5">
                      <span className="text-xs font-medium text-white/60 sm:text-sm">
                        <BidiText text={entry.department} />
                      </span>
                      <a
                        href={`tel:${entry.phone}`}
                        dir="ltr"
                        aria-label={`${c.callAriaPrefix} ${entry.phone}`}
                        className="text-right text-2xl font-bold tabular-nums tracking-wide text-white hover:underline underline-offset-4 active:opacity-75 sm:text-3xl"
                      >
                        {formatPhoneGrouped(entry.phone)}
                      </a>
                    </div>

                    {/* Green WhatsApp Button with label */}
                    <a
                      href={buildWhatsAppUrl(entry.phone, c.whatsappDefaultMsg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${c.whatsappAriaPrefix} ${entry.department}`}
                      className="btn-pill inline-flex shrink-0 items-center justify-center gap-2 bg-emerald-500/20 px-4 py-2.5 text-sm font-bold text-emerald-400 transition-all hover:bg-emerald-500 hover:text-white active:scale-95"
                    >
                      <HugeiconsIcon icon={WhatsappIcon} size={18} strokeWidth={2} />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
