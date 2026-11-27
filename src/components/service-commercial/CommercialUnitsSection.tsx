import { HugeiconsIcon } from "@hugeicons/react";
import { CallIcon, Message01Icon } from "@hugeicons/core-free-icons";
import BidiText from "@/components/ui/BidiText";
import Button from "@/components/ui/Button";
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

              <div className="flex flex-col gap-3">
                {unit.entries.map((entry) => (
                  <div
                    key={`${unit.id}-${entry.phone}`}
                    className="flex flex-col gap-3 rounded-2xl bg-neutral-800/70 p-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex flex-col gap-1">
                      <span className="text-sm font-medium text-white/70">
                        <BidiText text={entry.department} />
                      </span>
                      <a
                        href={`tel:${entry.phone}`}
                        dir="ltr"
                        className="text-right text-2xl font-bold tabular-nums tracking-wide text-white transition-opacity hover:opacity-80 md:text-3xl"
                      >
                        {formatPhoneGrouped(entry.phone)}
                      </a>
                    </div>

                    <div className="flex flex-row items-center gap-2">
                      <Button
                        href={`tel:${entry.phone}`}
                        variant="primary"
                        size="sm"
                        className="gap-1.5"
                      >
                        <HugeiconsIcon icon={CallIcon} size={15} strokeWidth={2} />
                        <span>اتصال</span>
                      </Button>
                      <Button
                        href={buildWhatsAppUrl(entry.phone, DEFAULT_WHATSAPP_MSG)}
                        variant="secondary"
                        size="sm"
                        className="gap-1.5"
                      >
                        <HugeiconsIcon icon={Message01Icon} size={15} strokeWidth={2} />
                        <span>واتساب</span>
                      </Button>
                    </div>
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
