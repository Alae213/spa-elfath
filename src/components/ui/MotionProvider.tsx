"use client";

import {
  createContext,
  useContext,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { MotionConfig } from "framer-motion";

interface NavigatorWithPerf extends Navigator {
  deviceMemory?: number;
  connection?: {
    saveData?: boolean;
    effectiveType?: string;
    addEventListener?: (type: string, listener: () => void) => void;
    removeEventListener?: (type: string, listener: () => void) => void;
  };
}

export interface MotionCapability {
  /** Safe for standard UI transitions & single in-view videos */
  canAnimate: boolean;
  /** Safe for heavy scroll-linked motion & multi-video grids */
  canHeavyAnimate: boolean;
  prefersReducedMotion: boolean;
}

const SERVER_CAPABILITY: MotionCapability = {
  canAnimate: false,
  canHeavyAnimate: false,
  prefersReducedMotion: false,
};

let cachedCapability: MotionCapability = SERVER_CAPABILITY;

function getClientSnapshot(): MotionCapability {
  if (typeof window === "undefined") return SERVER_CAPABILITY;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const nav = navigator as NavigatorWithPerf;
  const conn = nav.connection;
  const saveData = Boolean(conn?.saveData);
  const slowNet =
    conn?.effectiveType === "slow-2g" || conn?.effectiveType === "2g";
  const midNet = conn?.effectiveType === "3g";

  const cores = nav.hardwareConcurrency ?? 8;
  const memory = nav.deviceMemory ?? 8;

  const isLowEnd = cores <= 2 || memory <= 2;
  const isMidTier = cores <= 4 || memory <= 4;

  const canAnimate = !prefersReducedMotion && !saveData && !slowNet && !isLowEnd;
  const canHeavyAnimate = canAnimate && !isMidTier && !midNet;

  if (
    cachedCapability.canAnimate === canAnimate &&
    cachedCapability.canHeavyAnimate === canHeavyAnimate &&
    cachedCapability.prefersReducedMotion === prefersReducedMotion
  ) {
    return cachedCapability;
  }

  cachedCapability = { canAnimate, canHeavyAnimate, prefersReducedMotion };
  return cachedCapability;
}

function getServerSnapshot(): MotionCapability {
  return SERVER_CAPABILITY;
}

function subscribe(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") return () => {};

  const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
  mql.addEventListener("change", onStoreChange);

  const conn = (navigator as NavigatorWithPerf).connection;
  conn?.addEventListener?.("change", onStoreChange);

  return () => {
    mql.removeEventListener("change", onStoreChange);
    conn?.removeEventListener?.("change", onStoreChange);
  };
}

const MotionCapabilityContext =
  createContext<MotionCapability>(SERVER_CAPABILITY);

export function MotionProvider({ children }: { children: ReactNode }) {
  const capability = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot
  );

  return (
    <MotionCapabilityContext.Provider value={capability}>
      <MotionConfig reducedMotion={capability.canAnimate ? "user" : "always"}>
        {children}
      </MotionConfig>
    </MotionCapabilityContext.Provider>
  );
}

export function useMotionCapability(): MotionCapability {
  return useContext(MotionCapabilityContext);
}
