"use client";

import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Call02Icon } from "@hugeicons/core-free-icons";
import ContactInquiryModal from "@/components/product/ContactInquiryModal";
import type { ContactGroupId } from "@/data/service_comercial";
import { useLocale } from "@/i18n/LocaleContext";

interface ProductInquiryButtonProps {
  productTitle: string;
  productSlug: string;
  groupId: ContactGroupId;
  fullWidth?: boolean;
}

export default function ProductInquiryButton({
  productTitle,
  productSlug,
  groupId,
  fullWidth = false,
}: ProductInquiryButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { dict } = useLocale();

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className={`btn-pill inline-flex cursor-pointer items-center justify-center gap-2 bg-white px-6 py-4 text-base font-bold text-black transition-all hover:bg-white/90 active:scale-98 ${
          fullWidth ? "w-full" : ""
        }`}
      >
        <HugeiconsIcon icon={Call02Icon} size={20} strokeWidth={2} />
        <span>{dict.pages.product.inquiryButton}</span>
      </button>

      <ContactInquiryModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        productTitle={productTitle}
        productSlug={productSlug}
        groupId={groupId}
      />
    </>
  );
}
