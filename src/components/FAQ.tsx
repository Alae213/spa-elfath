"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { Add01Icon, MinusSignIcon } from "@hugeicons/core-free-icons";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    id: "delivery",
    question: "هل توفر شركة الفتح التوصيل إلى جميع ولايات الوطن؟",
    answer:
      "نعم، يمتلك مجمع الفتح شبكة توزيع متكاملة وأسطول نقل لوجستي حديث يغطي كافة ولايات الجزائر الـ 58، ونوفر توصيلاً مجانياً للموزعين والعملاء والشركاء التجاريين وفق الاتفاقيات التجارية المعتمدة.",
  },
  {
    id: "wholesale",
    question: "كيف يمكن للمصانع والورشات طلب المواد الأولية والوسيطة بالجملة؟",
    answer:
      "يمكنكم التواصل مباشرة مع المصالح التجارية المتخصصة في وحدة الألياف أو وحدة الرسكلة أو عبر الاتصال بالأرقام التجارية المباشرة لمجمع الفتح. يقوم فريقنا بدراسة احتياجاتكم وتقديم عروض أسعار تنافسية تلبي متطلبات التصنيع المحلي والدولي.",
  },
  {
    id: "machinery",
    question: "ما هي شروط وإجراءات كراء آليات ومعدات البناء الثقيلة؟",
    answer:
      "يوفر فرع الأشغال العمومية والبناء لمجمع الفتح خدمة كراء الآليات والمعدات الثقيلة المتطورة (شاحنات، حفارات، آليات تسوية وعتاد هيدروليكي) للمشاريع والشركات العامة والخاصة بعقود مرنة تشمل الصيانة والدعم الفني الميداني.",
  },
  {
    id: "recruitment",
    question: "كيف يمكن التقديم على فرص التوظيف في مجمع الفتح؟",
    answer:
      "نرحب دائماً بالكفاءات الوطنية في مختلف التخصصات الهندسية، التقنية والإدارية. يمكنكم إرسال سيرتكم الذاتية إلى البريد الإلكتروني المخصص للتوظيف والموارد البشرية أو التقدم مباشرة لدى إدارة الموارد البشرية بالمديرية العامة أو أقرب وحدة صناعية.",
  },
];

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="relative w-full px-5 py-20 md:py-28">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-12 md:gap-16">
        {/* Section Header */}
        <div className="flex flex-col items-center gap-3 text-center">
          <h2 className="font-display styled-font text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            الأسئلة الشائعة
          </h2>
          <p className="max-w-xl text-sm text-white/70 sm:text-base">
            إجابات شاملة ومباشرة على أكثر الاستفسارات تكراراً حول خدماتنا، منتجاتنا ومشاريعنا
          </p>
        </div>

        {/* Single Expanding Accordion Stack (Pure flex-col, zero borders) */}
        <div className="flex w-full flex-col gap-4">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-3xl bg-neutral-900 transition-colors duration-200"
              >
                {/* Accordion Trigger Button */}
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 p-6 text-right transition-colors hover:bg-neutral-800/80 cursor-pointer sm:p-7"
                >
                  <span className="font-display styled-font text-lg font-bold text-white sm:text-xl md:text-2xl">
                    {item.question}
                  </span>

                  {/* Plus / Minus Icon Container */}
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${
                      isOpen ? "bg-white text-black" : "bg-neutral-800 text-white"
                    }`}
                  >
                    <HugeiconsIcon
                      icon={isOpen ? MinusSignIcon : Add01Icon}
                      size={18}
                      strokeWidth={2}
                    />
                  </div>
                </button>

                {/* Animated Answer Body */}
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
