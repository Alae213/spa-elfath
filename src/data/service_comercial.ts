import type { Locale } from "@/i18n/config";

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

const UNIT_NAME_I18N: Record<string, Record<Locale, string>> = {
  "larbaa-blida": { ar: "الأربعاء | بليدة", fr: "Larbaa | Blida", en: "Larbaa | Blida", cn: "拉尔巴 | 卜利达" },
  "barika-unit-5": { ar: "بريكة | الوحدة 5", fr: "Barika | Unité 5", en: "Barika | Unit 5", cn: "巴里卡 | 第五工厂" },
  "barika-unit-1": { ar: "بريكة | الوحدة 1", fr: "Barika | Unité 1", en: "Barika | Unit 1", cn: "巴里卡 | 第一工厂" },
  "barika-fiber": { ar: "بريكة | وحدة الألياف", fr: "Barika | Unité Fibres", en: "Barika | Fibers Unit", cn: "巴里卡 | 纤维基地" },
  "barika-unit-2": { ar: "بريكة | الوحدة 2", fr: "Barika | Unité 2", en: "Barika | Unit 2", cn: "巴里卡 | 第二工厂" },
  "barika-unit-3": { ar: "بريكة | الوحدة 3", fr: "Barika | Unité 3", en: "Barika | Unit 3", cn: "巴里卡 | 第三工厂" },
  oran: { ar: "وهران (Oran)", fr: "Oran", en: "Oran", cn: "奥兰" },
  "public-works": { ar: "الأشغال العمومية", fr: "Travaux Publics (EGTPH)", en: "Public Works (EGTPH)", cn: "公共工程 (EGTPH)" },
  "birkhadem-hq": { ar: "الإدارة العامة | بئر خادم", fr: "Direction Générale | Birkhadem", en: "Headquarters | Birkhadem", cn: "集团总部 | 比尔哈德姆" },
  "training-service": { ar: "مصلحة التكوين والتمهين", fr: "Service Formation & Apprentissage", en: "Vocational Training Service", cn: "职业培训中心" },
};

const DEPT_I18N: Record<string, Record<Locale, string>> = {
  "المصلحة التجارية | المسؤول التجاري": { ar: "المصلحة التجارية | المسؤول التجاري", fr: "Service Commercial | Responsable Commercial", en: "Commercial Service | Commercial Manager", cn: "商务部 | 商务经理" },
  "المصلحة التجارية | الصوف الصناعي": { ar: "المصلحة التجارية | الصوف الصناعي", fr: "Service Commercial | Ouate Synthétique", en: "Commercial Service | Synthetic Wadding", cn: "商务部 | 合成絮棉" },
  "المصلحة التجارية | الإسفنج": { ar: "المصلحة التجارية | الإسفنج", fr: "Service Commercial | Mousse", en: "Commercial Service | Foam", cn: "商务部 | 海绵" },
  "المصلحة التجارية | المراتب": { ar: "المصلحة التجارية | المراتب", fr: "Service Commercial | Matelas", en: "Commercial Service | Mattresses", cn: "商务部 | 床垫" },
  "المصلحة التجارية": { ar: "المصلحة التجارية", fr: "Service Commercial", en: "Commercial Service", cn: "商务部" },
  "المصلحة التجارية (الألياف)": { ar: "المصلحة التجارية (الألياف)", fr: "Service Commercial (Fibres)", en: "Commercial Service (Fibers)", cn: "商务部（纤维）" },
  "المصلحة التجارية | الإسفنج والمراتب": { ar: "المصلحة التجارية | الإسفنج والمراتب", fr: "Service Commercial | Mousse & Matelas", en: "Commercial Service | Foam & Mattresses", cn: "商务部 | 海绵与床垫" },
  "فرع المقاولة": { ar: "فرع المقاولة", fr: "Branche Entreprise", en: "Contracting Division", cn: "工程承包部" },
  "فرع الكراء": { ar: "فرع الكراء", fr: "Branche Location", en: "Equipment Rental Division", cn: "设备租赁部" },
  "استقبال وتوجيه": { ar: "استقبال وتوجيه", fr: "Accueil & Orientation", en: "Reception & Guidance", cn: "接待与咨询" },
};

export function getLocalizedCommercialUnits(locale: Locale): CommercialUnit[] {
  return COMMERCIAL_UNITS.map((unit) => ({
    id: unit.id,
    unitName: UNIT_NAME_I18N[unit.id]?.[locale] ?? unit.unitName,
    entries: unit.entries.map((entry) => ({
      department: DEPT_I18N[entry.department]?.[locale] ?? entry.department,
      phone: entry.phone,
    })),
  }));
}

const BRANCH_NAME_I18N: Record<string, Record<Locale, string>> = {
  "بريكة (Barika)": { ar: "بريكة (Barika)", fr: "Barika", en: "Barika", cn: "巴里卡 (Barika)" },
  "الأربعاء (Larbaa)": { ar: "الأربعاء (Larbaa)", fr: "Larbaa (Blida)", en: "Larbaa (Blida)", cn: "拉尔巴 (Larbaa)" },
  "وهران (Oran)": { ar: "وهران (Oran)", fr: "Oran", en: "Oran", cn: "奥兰 (Oran)" },
};

export function getLocalizedContactGroup(
  groupId: ContactGroupId,
  locale: Locale
): ContactGroup {
  const group = CONTACT_GROUPS[groupId] || CONTACT_GROUPS.mousse;
  return {
    title: group.title,
    branches: group.branches.map((b) => ({
      name: BRANCH_NAME_I18N[b.name]?.[locale] ?? b.name,
      phones: b.phones,
    })),
  };
}

const FAMILY_CHIPS_I18N: Record<FilterValue, Record<Locale, string>> = {
  all: { ar: "الكل", fr: "Tous", en: "All", cn: "全部" },
  final: { ar: "منتجات نهائية (Produits finis)", fr: "Produits finis", en: "Finished Products", cn: "成品系列" },
  "semi-fini": { ar: "المنتجات الوسيطة (Semi-finis)", fr: "Produits semi-finis", en: "Semi-Finished Products", cn: "半成品系列" },
  foam: { ar: "الإسفنج", fr: "Mousse", en: "Foam", cn: "海绵系列" },
  ouate: { ar: "صوف الصناعي", fr: "Ouate & Fibres", en: "Wadding & Fibers", cn: "絮棉与纤维" },
};

export function getLocalizedFamilyChips(locale: Locale): FilterChipOption[] {
  return FAMILY_CHIPS.map((chip) => ({
    value: chip.value,
    label: FAMILY_CHIPS_I18N[chip.value]?.[locale] ?? chip.label,
  }));
}
