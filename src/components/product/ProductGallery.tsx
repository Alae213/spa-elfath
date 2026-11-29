"use client";

import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
  Cancel01Icon,
  Image01Icon,
} from "@hugeicons/core-free-icons";
import { getProductImages } from "@/data/service_comercial";

interface ProductGalleryProps {
  slug: string;
  title: string;
}

export default function ProductGallery({ slug, title }: ProductGalleryProps) {
  const images = getProductImages(slug);
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedMap, setFailedMap] = useState<Record<number, boolean>>({});
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
    setTouchStartX(null);
  };

  const isMainFailed = Boolean(failedMap[activeIndex]) || !images[activeIndex];

  return (
    <div className="flex flex-row gap-3">
      <button
        type="button"
        onClick={() => {
          if (!isMainFailed) setLightboxOpen(true);
        }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        aria-label={`تكبير صورة ${title}`}
        className="aspect-square relative flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-3xl bg-neutral-900"
      >
        {!isMainFailed ? (
          <img
            src={images[activeIndex]}
            alt={`${title} - ${activeIndex + 1}`}
            onError={() =>
              setFailedMap((prev) => ({ ...prev, [activeIndex]: true }))
            }
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex flex-col items-center justify-center gap-2 text-white/30">
            <HugeiconsIcon icon={Image01Icon} size={48} strokeWidth={1.5} />
            <span className="text-sm text-white/40">{title}</span>
          </div>
        )}
      </button>

      {images.length > 1 && (
        <div className="flex flex-col flex-wrap gap-2">
          {images.map((src, idx) => {
            const isSelected = idx === activeIndex;
            const isThumbFailed = Boolean(failedMap[idx]);
            return (
              <button
                key={src}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`عرض الصورة ${idx + 1}`}
                className={`aspect-square flex h-14 w-14 cursor-pointer items-center justify-center overflow-hidden rounded-xl bg-neutral-900 transition-all sm:h-16 sm:w-16 ${
                  isSelected
                    ? "opacity-100 ring-2 ring-white/80"
                    : "opacity-50 hover:opacity-80"
                }`}
              >
                {!isThumbFailed ? (
                  <img
                    src={src}
                    alt={`${title} مصغرة ${idx + 1}`}
                    onError={() =>
                      setFailedMap((prev) => ({ ...prev, [idx]: true }))
                    }
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <HugeiconsIcon
                    icon={Image01Icon}
                    size={16}
                    strokeWidth={1.5}
                    className="text-white/30"
                  />
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Lightbox Modal */}
      {lightboxOpen && !isMainFailed && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="إغلاق"
            className="absolute right-5 top-5 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/12 text-white hover:bg-white hover:text-black"
          >
            <HugeiconsIcon icon={Cancel01Icon} size={22} strokeWidth={2} />
          </button>

          <div
            className="relative flex max-h-screen max-w-4xl items-center justify-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            {images.length > 1 && (
              <button
                type="button"
                onClick={handlePrev}
                aria-label="الصورة السابقة"
                className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/12 text-white hover:bg-white hover:text-black"
              >
                <HugeiconsIcon icon={ArrowLeft01Icon} size={22} strokeWidth={2} />
              </button>
            )}

            <img
              src={images[activeIndex]}
              alt={`${title} - ${activeIndex + 1}`}
              className="max-h-screen max-w-full rounded-2xl object-contain"
            />

            {images.length > 1 && (
              <button
                type="button"
                onClick={handleNext}
                aria-label="الصورة التالية"
                className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/12 text-white hover:bg-white hover:text-black"
              >
                <HugeiconsIcon icon={ArrowRight01Icon} size={22} strokeWidth={2} />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
