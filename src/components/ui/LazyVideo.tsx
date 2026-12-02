"use client";

import { useEffect, useRef, useState } from "react";

export interface LazyVideoProps {
  videoBase: string;
  posterSrc?: string;
  className?: string;
  disablePlayback?: boolean;
  rootMargin?: string;
}

export default function LazyVideo({
  videoBase,
  posterSrc,
  className = "",
  disablePlayback = false,
  rootMargin = "250px",
}: LazyVideoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [isReady, setIsReady] = useState(false);

  const resolvedPoster = posterSrc ?? `${videoBase}.webp`;

  useEffect(() => {
    if (disablePlayback) return;
    const node = containerRef.current;
    if (!node) return;

    const loadObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoad(true);
          loadObserver.disconnect();
        }
      },
      { rootMargin }
    );

    const playObserver = new IntersectionObserver(
      (entries) => {
        setIsInView(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.05 }
    );

    loadObserver.observe(node);
    playObserver.observe(node);

    return () => {
      loadObserver.disconnect();
      playObserver.disconnect();
    };
  }, [disablePlayback, rootMargin]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldLoad || disablePlayback) return;

    if (isInView) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isInView, shouldLoad, disablePlayback]);

  return (
    <div ref={containerRef} className="relative h-full w-full overflow-hidden">
      <img
        src={resolvedPoster}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className={`h-full w-full object-cover ${className}`}
      />
      {shouldLoad && !disablePlayback && (
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="metadata"
          poster={resolvedPoster}
          aria-hidden="true"
          onCanPlay={() => setIsReady(true)}
          className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
            isReady ? "opacity-100" : "opacity-0"
          } ${className}`}
        >
          <source src={`${videoBase}.webm`} type="video/webm" />
          <source src={`${videoBase}.mp4`} type="video/mp4" />
        </video>
      )}
    </div>
  );
}
