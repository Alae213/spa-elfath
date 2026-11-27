"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Add01Icon,
  CallIcon,
  Cancel01Icon,
  ChevronLeft,
  ChevronRight,
  Message01Icon,
  MinusSignIcon,
} from "@hugeicons/core-free-icons";
import BidiText from "@/components/ui/BidiText";
import {
  CONTACT_GROUPS,
  buildWhatsAppUrl,
  formatPhoneGrouped,
  type ContactGroupId,
} from "@/data/service_comercial";

const panelVariants: Variants = {
  hidden: {
    opacity: 0,
    x: 24,
    y: 18,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.45,
      ease: "easeOut",
    },
  },
  exit: {
    opacity: 0,
    x: 24,
    y: 18,
    filter: "blur(8px)",
    transition: {
      duration: 0.25,
      ease: "easeIn",
    },
  },
};

const mobileSheetVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 18,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.45,
      ease: "easeOut",
    },
  },
  exit: {
    opacity: 0,
    y: 18,
    filter: "blur(8px)",
    transition: {
      duration: 0.25,
      ease: "easeIn",
    },
  },
};

interface FloatingContactCardProps {
  groupIds: ContactGroupId[];
  productTitle?: string;
}

export default function FloatingContactCard({
  groupIds,
  productTitle,
}: FloatingContactCardProps) {
  const [desktopExpanded, setDesktopExpanded] = useState(false);
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<ContactGroupId | null>(
    groupIds[0] ?? null
  );
  const [pageUrl, setPageUrl] = useState("");

  useEffect(() => {
    setPageUrl(window.location.href);
    setDesktopExpanded(window.innerWidth >= 1280);
  }, []);

  const whatsappMessage = productTitle
    ? `السلام عليكم، أريد الاستفسار عن: ${productTitle}${pageUrl ? ` - ${pageUrl}` : ""}`
    : "السلام عليكم، أريد الاستفسار عن منتجاتكم.";

  const renderGroupList = () => (
    <div className="flex flex-col gap-4">
      {groupIds.map((gid) => {
        const group = CONTACT_GROUPS[gid];
        const isGroupOpen = groupIds.length === 1 || openGroup === gid;

        return (
          <div key={gid} className="flex flex-col gap-3 rounded-2xl bg-neutral-800/70 p-3.5">
            {groupIds.length > 1 && (
              <button
                type="button"
                aria-expanded={isGroupOpen}
                onClick={() => setOpenGroup((prev) => (prev === gid ? null : gid))}
                className="flex w-full cursor-pointer items-center justify-between gap-2 text-right font-bold text-white"
              >
                <span className="text-sm">
                  <BidiText text={group.title} />
                </span>
                <HugeiconsIcon
                  icon={isGroupOpen ? MinusSignIcon : Add01Icon}
                  size={16}
                  strokeWidth={2}
                />
              </button>
            )}

            {isGroupOpen && (
              <div className="flex flex-col gap-3">
                {group.branches.map((branch) => (
                  <div key={branch.name} className="flex flex-col gap-2">
                    <div className="text-sm font-semibold text-white/90">
                      <BidiText text={branch.name} />
                    </div>
                    <div className="flex flex-col gap-2">
                      {branch.phones.map((phone) => (
                        <div
                          key={phone}
                          className="flex flex-row items-center justify-between gap-2 rounded-xl bg-neutral-900 p-2.5"
                        >
                          <div className="flex flex-row items-center gap-1.5 shrink-0">
                            <a
                              href={`tel:${phone}`}
                              aria-label="اتصال"
                              className="btn-pill h-7 w-7 bg-white text-black hover:bg-white/90"
                            >
                              <HugeiconsIcon icon={CallIcon} size={14} strokeWidth={2} />
                            </a>
                            <a
                              href={buildWhatsAppUrl(phone, whatsappMessage)}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label="واتساب"
                              className="btn-pill h-7 w-7 bg-white/12 text-white hover:bg-white hover:text-black"
                            >
                              <HugeiconsIcon icon={Message01Icon} size={14} strokeWidth={2} />
                            </a>
                          </div>
                          <span
                            dir="ltr"
                            className="whitespace-nowrap text-right text-base font-bold tabular-nums tracking-normal text-white"
                          >
                            {formatPhoneGrouped(phone)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );

  return (
    <>
      {/* Desktop Floating Card fixed on physical right */}
      <aside
        aria-label="اتصل بنا"
        dir="rtl"
        className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-row items-center md:flex"
      >
        {/* Collapse / Expand Handle */}
        <button
          type="button"
          aria-expanded={desktopExpanded}
          aria-label={desktopExpanded ? "طي بطاقة الاتصال" : "فتح بطاقة الاتصال"}
          onClick={() => setDesktopExpanded((prev) => !prev)}
          className="flex h-14 w-9 cursor-pointer items-center justify-center rounded-r-2xl bg-white text-black shadow-lg transition-opacity hover:opacity-90"
        >
          <HugeiconsIcon
            icon={desktopExpanded ? ChevronRight : ChevronLeft}
            size={20}
            strokeWidth={2}
          />
        </button>

        <AnimatePresence>
          {desktopExpanded && (
            <motion.div
              variants={panelVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="contact-scroll-body flex w-88 flex-col gap-3 overflow-y-auto rounded-l-3xl bg-neutral-900 p-4 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-bold text-white">
                  <BidiText text="اتصل بنا (Contact)" />
                </h3>
              </div>
              {renderGroupList()}
            </motion.div>
          )}
        </AnimatePresence>
      </aside>

      {/* Mobile Bottom Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex bg-black/90 p-3 backdrop-blur-md md:hidden">
        <button
          type="button"
          onClick={() => setMobileSheetOpen(true)}
          className="btn-pill w-full gap-2 bg-white py-3 text-base font-bold text-black"
        >
          <HugeiconsIcon icon={CallIcon} size={18} strokeWidth={2} />
          <span>اتصل بنا</span>
        </button>
      </div>

      {/* Mobile Bottom Sheet */}
      <AnimatePresence>
        {mobileSheetOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="اتصل بنا"
            className="fixed inset-0 z-50 flex flex-col justify-end bg-black/75 backdrop-blur-sm md:hidden"
            onClick={() => setMobileSheetOpen(false)}
          >
            <motion.div
              variants={mobileSheetVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="contact-scroll-body flex w-full flex-col gap-4 overflow-y-auto rounded-t-3xl bg-neutral-900 p-5"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-xl font-bold text-white">
                  <BidiText text="اتصل بنا (Contact)" />
                </h3>
                <button
                  type="button"
                  onClick={() => setMobileSheetOpen(false)}
                  aria-label="إغلاق"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/12 text-white"
                >
                  <HugeiconsIcon icon={Cancel01Icon} size={18} strokeWidth={2} />
                </button>
              </div>
              {renderGroupList()}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
