import type { Metadata } from "next";

export const LOCALES = ["ar", "fr", "en", "cn"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "ar";
export const LOCALE_COOKIE = "elfath_locale";
export const BASE_URL = "https://www.spaelfath.com";

export interface LocaleMeta {
  code: Locale;
  htmlLang: string;
  hreflang: string;
  ogLocale: string;
  dir: "rtl" | "ltr";
  nativeLabel: string;
  flag: string;
  logoSrc: string;
}

export const LOCALE_META: Record<Locale, LocaleMeta> = {
  ar: {
    code: "ar",
    htmlLang: "ar",
    hreflang: "ar",
    ogLocale: "ar_DZ",
    dir: "rtl",
    nativeLabel: "العربية",
    flag: "/flags/dz.svg",
    logoSrc: "/logo-ar.svg",
  },
  fr: {
    code: "fr",
    htmlLang: "fr",
    hreflang: "fr",
    ogLocale: "fr_DZ",
    dir: "ltr",
    nativeLabel: "Français",
    flag: "/flags/fr.svg",
    logoSrc: "/logo-fr.svg",
  },
  en: {
    code: "en",
    htmlLang: "en",
    hreflang: "en",
    ogLocale: "en_US",
    dir: "ltr",
    nativeLabel: "English",
    flag: "/flags/gb.svg",
    logoSrc: "/logo-fr.svg",
  },
  cn: {
    code: "cn",
    htmlLang: "zh-CN",
    hreflang: "zh-CN",
    ogLocale: "zh_CN",
    dir: "ltr",
    nativeLabel: "中文",
    flag: "/flags/cn.svg",
    logoSrc: "/logo-fr.svg",
  },
};

export function isValidLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/**
 * Parses the HTTP Accept-Language header and returns the best matching Locale.
 */
export function detectBrowserLocale(acceptLanguage: string | null): Locale {
  if (!acceptLanguage) return DEFAULT_LOCALE;

  const candidates = acceptLanguage
    .split(",")
    .map((part) => {
      const [langPart, qPart] = part.trim().split(";q=");
      const q = qPart ? parseFloat(qPart) : 1.0;
      return { lang: (langPart || "").toLowerCase(), q: Number.isNaN(q) ? 0 : q };
    })
    .sort((a, b) => b.q - a.q);

  for (const { lang } of candidates) {
    if (lang.startsWith("zh")) return "cn";
    if (lang.startsWith("fr")) return "fr";
    if (lang.startsWith("en")) return "en";
    if (lang.startsWith("ar")) return "ar";
  }

  return DEFAULT_LOCALE;
}

/**
 * Prefixes an internal path with /{locale}, preserving #hash and ?query.
 */
export function localePath(locale: Locale, path: string): string {
  if (!path) return `/${locale}`;
  if (path.startsWith("http://") || path.startsWith("https://") || path.startsWith("tel:") || path.startsWith("mailto:")) {
    return path;
  }
  if (path.startsWith("#")) {
    return `/${locale}${path}`;
  }
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (normalized === "/") {
    return `/${locale}`;
  }
  return `/${locale}${normalized}`;
}

/**
 * Builds canonical & hreflang alternates for Next.js Metadata.
 */
export function buildAlternates(
  locale: Locale,
  subpath = ""
): NonNullable<Metadata["alternates"]> {
  const cleanSub = subpath === "/" ? "" : subpath.startsWith("/") ? subpath : subpath ? `/${subpath}` : "";
  return {
    canonical: `/${locale}${cleanSub}`,
    languages: {
      ar: `${BASE_URL}/ar${cleanSub}`,
      fr: `${BASE_URL}/fr${cleanSub}`,
      en: `${BASE_URL}/en${cleanSub}`,
      "zh-CN": `${BASE_URL}/cn${cleanSub}`,
      "x-default": `${BASE_URL}/${DEFAULT_LOCALE}${cleanSub}`,
    },
  };
}
