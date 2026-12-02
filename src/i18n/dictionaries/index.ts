import type { Locale } from "@/i18n/config";
import type { Dictionary } from "./types";
import { ar } from "./ar";
import { fr } from "./fr";
import { en } from "./en";
import { cn } from "./cn";

const DICTIONARIES: Record<Locale, Dictionary> = {
  ar,
  fr,
  en,
  cn,
};

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale] ?? DICTIONARIES.ar;
}

export type { Dictionary };
