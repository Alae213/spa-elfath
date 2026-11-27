"use client";

import { useState } from "react";
import BidiText from "@/components/ui/BidiText";
import PillFilter, { type PillOption } from "@/components/ui/PillFilter";
import Description from "@/components/product/Description";
import ProductFAQ from "@/components/product/ProductFAQ";

type TabId = "description" | "attributes" | "packaging" | "faq";

const TAB_OPTIONS: readonly PillOption<TabId>[] = [
  { value: "description", label: "الوصف" },
  { value: "attributes", label: "المواصفات الأساسية" },
  { value: "packaging", label: "التغليف والتسليم" },
  { value: "faq", label: "الأسئلة الشائعة" },
];

interface ProductTabsProps {
  description: {
    commercial: string;
    technical: string;
    usage: string;
  };
  attributes: { label: string; value: string }[];
  packagingRows: { label: string; value: string }[];
  faq: { q: string; a: string }[];
}

export default function ProductTabs({
  description,
  attributes,
  packagingRows,
  faq,
}: ProductTabsProps) {
  const [activeTab, setActiveTab] = useState<TabId>("description");

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-8 md:px-8 md:py-12">
      <div className="flex justify-start">
        <PillFilter
          options={TAB_OPTIONS}
          activeValue={activeTab}
          onChange={setActiveTab}
          ariaLabel="تفاصيل المنتج"
        />
      </div>

      {activeTab === "description" && (
        <Description
          commercial={description.commercial}
          technical={description.technical}
          usage={description.usage}
        />
      )}

      {activeTab === "attributes" && (
        <div className="flex flex-col gap-3 rounded-3xl bg-neutral-900 p-6">
          <h2 className="font-display text-lg font-bold text-white md:text-xl">
            المواصفات الأساسية
          </h2>
          <div className="flex flex-col gap-2">
            {attributes.map((attr) => (
              <div
                key={attr.label}
                className="flex flex-row items-center gap-4 rounded-2xl bg-neutral-800/50 px-4 py-3"
              >
                <span className="w-1/3 shrink-0 text-sm font-medium text-white/65">
                  <BidiText text={attr.label} />
                </span>
                <span className="flex-1 text-sm font-bold text-white">
                  <BidiText text={attr.value} />
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "packaging" && (
        <div className="flex flex-col gap-3 rounded-3xl bg-neutral-900 p-6">
          <h2 className="font-display text-lg font-bold text-white md:text-xl">
            التغليف والتسليم
          </h2>
          <div className="flex flex-col gap-2">
            {packagingRows.map((row) => (
              <div
                key={`${row.label}-${row.value}`}
                className="flex flex-row items-center gap-4 rounded-2xl bg-neutral-800/50 px-4 py-3"
              >
                <span className="w-1/3 shrink-0 text-sm font-medium text-white/65">
                  <BidiText text={row.label} />
                </span>
                <span className="flex-1 text-sm font-bold text-white">
                  <BidiText text={row.value} />
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "faq" && <ProductFAQ items={faq} />}
    </section>
  );
}
