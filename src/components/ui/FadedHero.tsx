"use client";

import { useEffect, useState } from "react";
import { SITE } from "@/data/service_comercial";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface FadedHeroProps {
  breadcrumbs?: BreadcrumbItem[];
  videoSrc?: string;
  posterSrc?: string;
}

export default function FadedHero({
  breadcrumbs,
  videoSrc = SITE.HERO_VIDEO_SRC,
  posterSrc = SITE.HERO_POSTER_SRC,
}: FadedHeroProps) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const showVideo = !prefersReducedMotion && !videoFailed && Boolean(videoSrc);

  return (
    <section className="relative flex h-[45vh] w-full flex-col items-center justify-center overflow-hidden bg-black pt-20 md:h-[55vh]">
      {/* Background Video or Fallback Surface */}
      {showVideo ? (
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={posterSrc}
          onError={() => setVideoFailed(true)}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-90"
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-neutral-900"
        />
      )}

      {/* Edge-to-edge Bottom Fade Gradient Overlay matching page background (#000000) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0, 0, 0, 0.5) 0%, rgba(0, 0, 0, 0.15) 40%, rgba(0, 0, 0, 0.85) 82%, #000000 100%)",
        }}
      />
    </section>
  );
}
