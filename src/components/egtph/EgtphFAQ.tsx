"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { Add01Icon, MinusSignIcon } from "@hugeicons/core-free-icons";
import { useLocale } from "@/i18n/LocaleContext";

interface EgtphFAQItem {
  id: string;
  question: string;
  answer: string;
}

const EGTPH_FAQ_ITEMS: readonly EgtphFAQItem[] = [
  {
    id: "public-works-scope",
    question: "ما هي مجالات تدخل شركة الفتح في قطاع الأشغال العمومية؟",
    answer:
      "يتخصص فرع الأشغال العمومية (EGTPH) في إنجاز وتدعيم الطرق الوطنية والولائية، أشغال الحفر الصخري ومنصات السكك الحديدية المنجمية، إضافة إلى مشاريع الحماية الهيدروليكية وتهيئة مجاري الأودية.",
  },
  {
    id: "construction-services",
    question: "هل تنفذ الشركة مشاريع البناء للقطاعين العام والخاص؟",
    answer:
      "نعم، يتولى فرع البناء تنفيذ المنشآت الصناعية، المباني الإدارية، والمجمعات السكنية وفق دفتر الشروط والمعايير التقنية المعتمدة مع الالتزام الصارم بجودة المواد وآجال التسليم.",
  },
  {
    id: "equipment-rental",
    question: "ما هي شروط كراء العتاد والآليات الثقيلة؟",
    answer:
      "نوفر أسطولاً متكاملاً من الآليات الثقيلة (حفارات، جرافات، شاحنات نقل ثقيل، وآليات التسوية والرص) بعقود كراء مرنة يومية أو شهرية، تشمل الصيانة الوقائية والدعم التقني الميداني في مواقع الورشات.",
  },
  {
    id: "egtph-contact",
    question: "كيف يمكن التواصل مع مصلحة المقاولة أو مصلحة كراء العتاد؟",
    answer:
      "يمكنكم التواصل مباشرة مع فرع المقاولة عبر الرقم 0560089869 أو فرع كراء العتاد عبر الرقم 0561615464، أو زيارة صفحة اتصل بنا لتقديم طلبات عروض الأسعار والشراكة.",
  },
];

export default function EgtphFAQ() {
  const { dict } = useLocale();
  const e = dict.pages.egtph;
  const [openId, setOpenId] = useState<string | null>(e.faqItems[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="egtph-faq" className="relative w-full px-5 py-20 md:py-28">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-12 md:gap-16">
        {/* Section Header */}
        <div className="flex flex-col items-center gap-3 text-center">
          <h2 className="font-display styled-font text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            {e.faqTitle}
          </h2>
          <p className="max-w-xl text-sm text-white/70 sm:text-base">
            {e.faqSubtitle}
          </p>
        </div>

        {/* Single Expanding Accordion Stack (Pure flex-col, zero borders) */}
        <div className="flex w-full flex-col gap-4">
          {e.faqItems.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-3xl bg-neutral-900 transition-colors duration-200"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 p-6 text-start transition-colors hover:bg-neutral-800/80 cursor-pointer sm:p-7"
                >
                  <span className="font-display styled-font text-lg font-bold text-white sm:text-xl md:text-2xl">
                    {item.question}
                  </span>

                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${
                      isOpen ? "bg-neutral-800/80 text-white" : "bg-neutral-800 text-white"
                    }`}
                  >
                    <HugeiconsIcon
                      icon={isOpen ? MinusSignIcon : Add01Icon}
                      size={18}
                      strokeWidth={2}
                    />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-1 text-base leading-relaxed text-white/80 sm:px-7 sm:pb-7 sm:text-lg md:text-xl">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
