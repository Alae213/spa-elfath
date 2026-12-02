"use client";

import BidiText from "@/components/ui/BidiText";
import { useLocale } from "@/i18n/LocaleContext";

interface ProductFAQProps {
  items: { q: string; a: string }[];
}

export default function ProductFAQ({ items }: ProductFAQProps) {
  const { dict } = useLocale();
  if (items.length === 0) return null;

  return (
    <div className="flex flex-col gap-6 text-start">
      <h3 className="font-display text-lg font-bold text-white">
        <BidiText text={dict.pages.product.faqTitle} />
      </h3>

      <div className="flex flex-col gap-5">
        {items.map((item, idx) => (
          <div key={`${item.q}-${idx}`} className="flex flex-col gap-1.5">
            <h4 className="font-display text-base font-bold text-white">
              <BidiText text={`• ${item.q}`} />
            </h4>
            <p className="text-sm leading-relaxed text-white/75 md:text-base">
              <BidiText text={item.a} />
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
