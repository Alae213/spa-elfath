"use client";

import BidiText from "@/components/ui/BidiText";
import { useLocale } from "@/i18n/LocaleContext";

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
  const { dict } = useLocale();
  const t = dict.pages.product;
  const technicalLines = technical
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  return (
    <div className="flex flex-col gap-6 text-start">
      {/* Commercial Description */}
      <div className="flex flex-col gap-2">
        <h3 className="font-display text-lg font-bold text-white">
          <BidiText text={t.descriptionCommercialTitle} />
        </h3>
        <p className="text-base leading-relaxed text-white/80">
          <BidiText text={commercial} />
        </p>
      </div>

      {/* Technical Description */}
      <div className="flex flex-col gap-2">
        <h3 className="font-display text-lg font-bold text-white">
          <BidiText text={t.descriptionTechnicalTitle} />
        </h3>
        <ul className="flex flex-col gap-1.5 text-base leading-relaxed text-white/80">
          {technicalLines.map((line, i) => (
            <li key={i} className="flex items-start gap-2">
              <span
                aria-hidden="true"
                className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-white/50"
              />
              <BidiText text={line} />
            </li>
          ))}
        </ul>
      </div>

      {/* Usage Examples */}
      <div className="flex flex-col gap-2">
        <h3 className="font-display text-lg font-bold text-white">
          <BidiText text={t.descriptionUsageTitle} />
        </h3>
        <p className="text-base leading-relaxed text-white/80">
          <BidiText text={usage} />
        </p>
      </div>
    </div>
  );
}
