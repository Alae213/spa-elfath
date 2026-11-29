import { HugeiconsIcon } from "@hugeicons/react";
import { WhatsappIcon } from "@hugeicons/core-free-icons";
import BidiText from "@/components/ui/BidiText";
import {
  COMMERCIAL_UNITS,
  buildWhatsAppUrl,
  formatPhoneGrouped,
} from "@/data/service_comercial";

const DEFAULT_WHATSAPP_MSG = "السلام عليكم، أريد الاستفسار عن خدماتكم ومنتجاتكم.";

export default function CommercialUnitsSection() {
  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-5 py-10 md:px-8 md:py-16">
      <div className="flex flex-col gap-3">
        <h1 className="font-display text-3xl font-bold text-white md:text-5xl">
          أرقام المصالح التجارية والوحدات
        </h1>
        <p className="max-w-2xl text-base text-white/70 md:text-lg">
          تواصل مباشرة مع الوحدة أو المصلحة المختصة عبر الهاتف أو واتساب.
        </p>
      </div>

      {/* Each Unité in its own container (Pure Flexbox) */}
      <div className="-mx-3 flex flex-wrap">
        {COMMERCIAL_UNITS.map((unit) => (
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
                        aria-label={`اتصال برقم ${entry.phone}`}
                        className="text-right text-2xl font-bold tabular-nums tracking-wide text-white hover:underline underline-offset-4 active:opacity-75 sm:text-3xl"
                      >
                        {formatPhoneGrouped(entry.phone)}
                      </a>
                    </div>

                    {/* Green WhatsApp Button with label */}
                    <a
                      href={buildWhatsAppUrl(entry.phone, DEFAULT_WHATSAPP_MSG)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`واتساب ${entry.department}`}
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
