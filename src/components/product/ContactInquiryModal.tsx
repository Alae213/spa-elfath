"use client";

import { useEffect, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { WhatsappIcon } from "@hugeicons/core-free-icons";
import Modal from "@/components/ui/Modal";
import BidiText from "@/components/ui/BidiText";
import {
  buildWhatsAppUrl,
  formatPhoneGrouped,
  getLocalizedContactGroup,
  type ContactGroupId,
} from "@/data/service_comercial";
import { useLocale } from "@/i18n/LocaleContext";

interface ContactInquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  productTitle: string;
  productSlug?: string;
  groupId: ContactGroupId;
}

export default function ContactInquiryModal({
  isOpen,
  onClose,
  productTitle,
  groupId,
}: ContactInquiryModalProps) {
  const [pageUrl, setPageUrl] = useState("");
  const { locale, dict } = useLocale();
  const t = dict.pages.product;

  useEffect(() => {
    if (typeof window !== "undefined") {
      setPageUrl(window.location.href);
    }
  }, []);

  const group = getLocalizedContactGroup(groupId, locale);

  const whatsappMessage = productTitle
    ? t.whatsappProductTemplate
        .replace("{title}", productTitle)
        .replace("{url}", pageUrl ? ` - ${pageUrl}` : "")
    : t.whatsappFallback;

  const displayBranches = group.branches;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={t.inquiryModalTitle}
      maxWidthClassName="max-w-4xl"
    >
      <div className="flex flex-col gap-6">
        {/* 3 Columns Layout for Locations with scrollbar hidden & large font */}
        <div className="flex flex-col gap-4 overflow-y-auto max-h-[65vh] [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden md:flex-row md:gap-4">
          {displayBranches.map((branch) => (
            <div
              key={branch.name}
              className="flex flex-1 flex-col gap-4 rounded-3xl bg-neutral-800/80 p-5"
            >
              {/* Branch / Location Header */}
              <div className="flex flex-col items-start gap-1">
                <span className="font-display text-lg font-bold text-white md:text-xl">
                  <BidiText text={branch.name} />
                </span>
                <span className="text-sm font-medium text-white/60">
                  {t.commercialServiceLabel}
                </span>
              </div>

              {/* Phone List */}
              <div className="flex flex-col gap-2.5">
                {branch.phones.map((phone) => (
                  <div
                    key={phone}
                    className="flex flex-row items-center justify-between gap-3 rounded-2xl bg-neutral-900 p-3"
                  >
                    {/* Green WhatsApp Icon Button */}
                    <a
                      href={buildWhatsAppUrl(phone, whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`واتساب ${branch.name}`}
                      className="btn-pill flex h-9 w-9 shrink-0 items-center justify-center bg-emerald-500/20 text-emerald-400 transition-colors hover:bg-emerald-500 hover:text-white"
                    >
                      <HugeiconsIcon icon={WhatsappIcon} size={20} strokeWidth={2} />
                    </a>

                    {/* Clickable Phone Number - underline on hover only */}
                    <a
                      href={`tel:${phone}`}
                      dir="ltr"
                      aria-label={`اتصال برقم ${phone}`}
                      className="flex-1 whitespace-nowrap text-right text-base font-bold tabular-nums tracking-wide text-white hover:underline underline-offset-4 active:opacity-75 md:text-lg"
                    >
                      {formatPhoneGrouped(phone)}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Modal>
  );
}
