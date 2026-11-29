export const SITE = {
  companyName: "الفتح (SPA El Fath)",
  country: "الجزائر",
  industry: "تصنيع الإسفنج والمفروشات (Mousse & Literie)",
  yearsInBusiness: "42+",
  responseTime: "خلال 24 ساعة",
  HERO_VIDEO_SRC: "/media/hero.mp4",
  HERO_POSTER_SRC: "/images/hero-poster.jpg",
} as const;

export type ContactGroupId = "mousse" | "final" | "ouateGeotextile" | "fibre";

export interface ContactBranch {
  name: string;
  phones: readonly string[];
}

export interface ContactGroup {
  title: string;
  branches: readonly ContactBranch[];
}

export interface CommercialServiceEntry {
  department: string;
  phone: string;
}

export interface CommercialUnit {
  id: string;
  unitName: string;
  entries: readonly CommercialServiceEntry[];
}

/**
 * Single source of truth for all commercial service phone numbers
 * structured from elfath_official_commercial_services.xlsx + Oran branch.
 */
export const COMMERCIAL_UNITS: readonly CommercialUnit[] = [
  {
    id: "larbaa-blida",
    unitName: "الأربعاء | بليدة",
    entries: [
      { department: "المصلحة التجارية | المسؤول التجاري", phone: "0560560143" },
      { department: "المصلحة التجارية | الصوف الصناعي", phone: "0560301600" },
      { department: "المصلحة التجارية | الإسفنج", phone: "0555060110" },
      { department: "المصلحة التجارية | المراتب", phone: "0555053704" },
      { department: "المصلحة التجارية | المراتب", phone: "0555053771" },
    ],
  },
  {
    id: "barika-unit-5",
    unitName: "بريكة | الوحدة 5",
    entries: [
      { department: "المصلحة التجارية", phone: "0560251940" },
      { department: "المصلحة التجارية", phone: "0555053714" },
      { department: "المصلحة التجارية", phone: "0555053727" },
    ],
  },
  {
    id: "barika-unit-1",
    unitName: "بريكة | الوحدة 1",
    entries: [
      { department: "المصلحة التجارية", phone: "0555027877" },
      { department: "المصلحة التجارية", phone: "0560963223" },
      { department: "المصلحة التجارية", phone: "0555053747" },
    ],
  },
  {
    id: "barika-fiber",
    unitName: "بريكة | وحدة الألياف",
    entries: [
      { department: "المصلحة التجارية (الألياف)", phone: "0561738459" },
      { department: "المصلحة التجارية (الألياف)", phone: "0555053780" },
      { department: "المصلحة التجارية (الألياف)", phone: "0560065440" },
      { department: "المصلحة التجارية (الألياف)", phone: "0550951113" },
    ],
  },
  {
    id: "barika-unit-2",
    unitName: "بريكة | الوحدة 2",
    entries: [
      { department: "المصلحة التجارية", phone: "0550898217" },
      { department: "المصلحة التجارية", phone: "0560952534" },
    ],
  },
  {
    id: "barika-unit-3",
    unitName: "بريكة | الوحدة 3",
    entries: [
      { department: "المصلحة التجارية", phone: "0560113558" },
      { department: "المصلحة التجارية", phone: "0550898200" },
      { department: "المصلحة التجارية", phone: "0560255951" },
    ],
  },
  {
    id: "oran",
    unitName: "وهران (Oran)",
    entries: [
      { department: "المصلحة التجارية | الإسفنج والمراتب", phone: "0555053715" },
      { department: "المصلحة التجارية | الإسفنج والمراتب", phone: "0555053716" },
    ],
  },
  {
    id: "public-works",
    unitName: "الأشغال العمومية",
    entries: [
      { department: "فرع المقاولة", phone: "0560089869" },
      { department: "فرع الكراء", phone: "0561615464" },
    ],
  },
  {
    id: "birkhadem-hq",
    unitName: "الإدارة العامة | بئر خادم",
    entries: [
      { department: "استقبال وتوجيه", phone: "0560174472" },
      { department: "استقبال وتوجيه", phone: "0550951114" },
      { department: "استقبال وتوجيه", phone: "0550951106" },
    ],
  },
  {
    id: "training-service",
    unitName: "مصلحة التكوين والتمهين",
    entries: [
      { department: "استقبال وتوجيه", phone: "0560999192" },
      { department: "استقبال وتوجيه", phone: "0560671413" },
    ],
  },
] as const;

/**
 * Product-context contact groups derived from the official numbers above.
 */
export const CONTACT_GROUPS: Record<ContactGroupId, ContactGroup> = {
  mousse: {
    title: "الإسفنج (Mousse)",
    branches: [
      { name: "بريكة (Barika)", phones: ["0555027877", "0560963223", "0555053747"] },
      { name: "الأربعاء (Larbaa)", phones: ["0560560143", "0555060110"] },
      { name: "وهران (Oran)", phones: ["0555053715", "0555053716"] },
    ],
  },
  final: {
    title: "المنتجات النهائية (Produits finis)",
    branches: [
      { name: "بريكة (Barika)", phones: ["0560251940", "0555053714", "0555053727"] },
      { name: "الأربعاء (Larbaa)", phones: ["0560560143", "0555053771", "0555053704"] },
      { name: "وهران (Oran)", phones: ["0555053715", "0555053716"] },
    ],
  },
  ouateGeotextile: {
    title: "الأوات والجيوتكستيل (Ouate & Géotextile)",
    branches: [
      { name: "بريكة (Barika)", phones: ["0550898217", "0560952534"] },
      { name: "الأربعاء (Larbaa)", phones: ["0560560143", "0560301600"] },
    ],
  },
  fibre: {
    title: "الألياف (Fibre)",
    branches: [
      {
        name: "بريكة (Barika)",
        phones: ["0561738459", "0555053780", "0560065440", "0550951113"],
      },
    ],
  },
};

export type FilterValue = "all" | "final" | "semi-fini" | "foam" | "ouate";

export interface FilterChipOption {
  value: FilterValue;
  label: string;
}

export const FAMILY_CHIPS: readonly FilterChipOption[] = [
  { value: "all", label: "الكل" },
  { value: "final", label: "منتجات نهائية (Produits finis)" },
  { value: "semi-fini", label: "المنتجات الوسيطة (Semi-finis)" },
  { value: "foam", label: "الإسفنج" },
  { value: "ouate", label: "صوف الصناعي" },
];

export type BadgeId =
  | "local"
  | "freeShipping"
  | "guarantee"
  | "highQuality"
  | "oem"
  | "whiteLabel";

export const BADGE_DEFINITIONS: Record<BadgeId, { label: string }> = {
  local: { label: "إنتاج محلي (Production locale)" },
  freeShipping: { label: "توصيل مجاني لـ 69 ولاية (Livraison gratuite)" },
  guarantee: { label: "ضمان (Garantie)" },
  highQuality: { label: "جودة عالية (Haute qualité)" },
  oem: { label: "تصنيع حسب الطلب (OEM)" },
  whiteLabel: { label: "علامة بيضاء (White label)" },
};

export const BADGE_ORDER: readonly BadgeId[] = [
  "local",
  "freeShipping",
  "guarantee",
  "highQuality",
  "oem",
  "whiteLabel",
];

export const DEFAULT_PACKAGING: readonly { label: string; value: string }[] = [
  { label: "التسليم (Livraison)", value: "جميع الولايات الـ 69" },
  { label: "الاستلام", value: "من المصنع أو التوصيل بشاحنة المصنع" },
  { label: "طريقة الدفع", value: "حسب الاتفاق" },
  { label: "التصدير (Export)", value: "تونس، ليبيا، موريتانيا، غرب أفريقيا" },
];

export const PRODUCT_IMAGE_MAP: Record<string, string[]> = {
  "matelas-roule": ["/product/matelas-mousse-roule.png"],
  "matelas-ouvert": ["/product/matelas-mousse-ouvert.png"],
  "matelas-a-ressorts": ["/product/Spring-mattresses.jpg"],
  "couette": ["/product/couette.png"],
  "parure-de-draps": ["/product/parure-de-drap.png"],
  "oreiller": ["/product/oreiller.png"],
  "bloc-de-mousse": ["/product/bloc-de-mousse.png"],
  "plaques-de-mousse-confort": ["/product/matelas-mousse-nus.png"],
  "geotextile": ["/product/geotextile.png"],
  "rouleaux-douate": ["/product/rouleaux-de-ouate.png"],
  "fibre-cardee": ["/product/fibre-cardee.png"],
  "fibre-brute": ["/product/fibre-brute.png"],
  "tissus-ouatine": ["/product/tissus-ouatine.png"],
  "mousse-reconstituee": ["/product/mousse-reconstituee.png"],
  "raqaiq-pet": ["/product/PET.jpg"],
  "sifflet": ["/product/sifflet.png"],
};

export function getProductImages(slug: string): string[] {
  return PRODUCT_IMAGE_MAP[slug] || [];
}

export function formatPhoneGrouped(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  return digits.replace(/(\d{2})(?=\d)/g, "$1 ").trim();
}

export function buildWhatsAppUrl(phone: string, text: string): string {
  const normalized = phone.replace(/\D/g, "").replace(/^0/, "");
  return `https://wa.me/213${normalized}?text=${encodeURIComponent(text)}`;
}
