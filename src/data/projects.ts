import type { Locale } from "@/i18n/config";

export type ProjectCategory = "all" | "travaux" | "immobilier";

export type ProjectStatus = "en-cours-de-realisation" | "finis" | "en-lancement";

export interface Project {
  id: string;
  slug: string;
  titleAr: string;
  titleFr: string;
  category: "travaux" | "immobilier";
  categoryAr: string;
  locationAr: string;
  cityAr: string;
  status: ProjectStatus;
  statusAr: string;
  descAr: string;
  image: string;
}

export const PROJECT_CHIPS = [
  { value: "all", label: "كافة المشاريع" },
  { value: "travaux", label: "الأشغال العمومية (EGTPH)" },
  { value: "immobilier", label: "الترقية العقارية" },
] as const;

export const PROJECTS: readonly Project[] = [
  {
    id: "bechar-toumiat-railway-lot1",
    slug: "ligne-ferroviaire-bechar-toumiat-t152b",
    titleAr: "إنجاز الخط السككي المنجمي بشار - توميَات (قطب T152 B)",
    titleFr: "Ligne Ferroviaire Béchar - Toumiat (Pôle T152 B)",
    category: "travaux",
    categoryAr: "الأشغال العمومية",
    locationAr: "بشار",
    cityAr: "بشار",
    status: "en-cours-de-realisation",
    statusAr: "قيد الإنجاز",
    descAr: "أشغال الدبليس الصخري بعد استخدام المتفجرات الصناعية (الحصة رقم 1) ضمن مشروع الخط السككي المنجمي بشار - توميَات.",
    image: "/projects/ligne-ferroviaire-bechar-toumiat-t152b/cover.jpg",
  },
  {
    id: "cw06-zeribet-el-oued",
    slug: "renforcement-cw-06-zeribet-el-oued",
    titleAr: "تعزيز وتدعيم الطريق الولائي رقم 06 (زريبة الوادي)",
    titleFr: "Renforcement du Chemin de Wilaya CW 06 (Zéribet El Oued)",
    category: "travaux",
    categoryAr: "الأشغال العمومية",
    locationAr: "زريبة الوادي",
    cityAr: "بسكرة",
    status: "en-cours-de-realisation",
    statusAr: "قيد الإنجاز",
    descAr: "أشغال تقوية وتدعيم الطريق الولائي CW 06 من النقطة الكيلومترية PK 07 إلى PK 23 على مسافة 16 كم.",
    image: "/projects/renforcement-cw-06-zeribet-el-oued/cover.jpg",
  },
  {
    id: "rn83-dedoublement-biskra",
    slug: "dedoublement-rn-83-biskra",
    titleAr: "مشروع ازدواجية وتوسيع الطريق الوطني رقم 83",
    titleFr: "Dédoublement et Modernisation de la RN 83",
    category: "travaux",
    categoryAr: "الأشغال العمومية",
    locationAr: "بسكرة",
    cityAr: "بسكرة",
    status: "en-cours-de-realisation",
    statusAr: "قيد الإنجاز",
    descAr: "ازدواجية وتأهيل مقطع الطريق الوطني رقم 83 بين PK 262 و PK 274 على طول 12 كم.",
    image: "/projects/dedoublement-rn-83-biskra/cover.jpg",
  },
  {
    id: "rn03-renforcement-biskra",
    slug: "renforcement-rn-03-biskra",
    titleAr: "صيانة وتدعيم الطريق الوطني رقم 03 (شطر بسكرة)",
    titleFr: "Renforcement de la Route Nationale RN 03 (Section Biskra)",
    category: "travaux",
    categoryAr: "الأشغال العمومية",
    locationAr: "بسكرة",
    cityAr: "بسكرة",
    status: "en-cours-de-realisation",
    statusAr: "قيد الإنجاز",
    descAr: "أشغال صيانة وتعزيز الطريق الوطني رقم 03 من PK 322+000 إلى PK 327+000 على مسافة 5 كم في الاتجاهين المزدوجين.",
    image: "/projects/renforcement-rn-03-biskra/cover.jpg",
  },
  {
    id: "bechar-gara-djebilet-plateformes",
    slug: "protection-plateformes-bechar-gara-djebilet",
    titleAr: "حماية منصات السكة الحديدية والمنشآت الهيدروليكية (بشار - غار جبيلات / قطب 152 A)",
    titleFr: "Protection des Plateformes & Aménagement d'Oued (Béchar - Gâra Djebilet)",
    category: "travaux",
    categoryAr: "الأشغال العمومية",
    locationAr: "بشار",
    cityAr: "بشار",
    status: "en-cours-de-realisation",
    statusAr: "قيد الإنجاز",
    descAr: "أشغال حماية المنصات السككية والتهيئة الهيدروليكية لمجاري الأودية من PK 50+000 إلى PK 110+000 قطب 152 A.",
    image: "/projects/protection-plateformes-bechar-gara-djebilet/cover.jpg",
  },
  {
    id: "nouvelle-vallee-2",
    slug: "nouvelle-vallee-2-djenane-sfari-birkhadem",
    titleAr: "مشروع الوادي الجديد 2",
    titleFr: "Nouvelle Vallée 2",
    category: "immobilier",
    categoryAr: "الترقية العقارية",
    locationAr: "جنان سفاري",
    cityAr: "بئر خادم",
    status: "en-cours-de-realisation",
    statusAr: "قيد الإنجاز",
    descAr: "مجمع سكني راقٍ بمعمار معاصر، يضم شققاً رحبة من 3 إلى 5 غرف ووحدات دوبلكس وتريبلكس بمساحات واسعة وإضاءة طبيعية مدروسة.",
    image: "/projects/nouvelle-vallee-2-djenane-sfari-birkhadem/cover.webp",
  },
  {
    id: "nouvelle-vallee-1",
    slug: "nouvelle-vallee-djenane-sfari-birkhadem",
    titleAr: "مشروع الوادي الجديد 1",
    titleFr: "Nouvelle Vallée 1",
    category: "immobilier",
    categoryAr: "الترقية العقارية",
    locationAr: "جنان سفاري",
    cityAr: "بئر خادم",
    status: "finis",
    statusAr: "مُنجز",
    descAr: "مشروع سكني مكتمل ومسلّم بالكامل، يجسد معايير التشطيب الفاخر والبنية التحتية المتكاملة في أرقى مناطق بئر خادم.",
    image: "/projects/nouvelle-vallee-djenane-sfari-birkhadem/cover.webp",
  },
  {
    id: "nuvola",
    slug: "nuvola-bab-ezzouar-alger",
    titleAr: "إقامة نوفولا",
    titleFr: "Résidence Nuvola",
    category: "immobilier",
    categoryAr: "الترقية العقارية",
    locationAr: "باب الزوار",
    cityAr: "الجزائر العاصمة",
    status: "en-cours-de-realisation",
    statusAr: "قيد الإنجاز",
    descAr: "مشروع سكني وتجاري واعد في باب الزوار، يتميز بتصميم مستقبلي ومرافق خدمية متطورة.",
    image: "/projects/nuvola-bab-ezzouar-alger/cover.webp",
  },
  {
    id: "castellum-2",
    slug: "castellum-2-calvaire-alger",
    titleAr: "إقامة كاستيلوم 2",
    titleFr: "Résidence Castellum 2",
    category: "immobilier",
    categoryAr: "الترقية العقارية",
    locationAr: "كالفير",
    cityAr: "الجزائر العاصمة",
    status: "en-cours-de-realisation",
    statusAr: "قيد الإنجاز",
    descAr: "إقامة سكنية راقية بموقع حيوي في كالفير بطوابق متعددة وتصاميم فخمة تناسب العائلات.",
    image: "/projects/castellum-2-calvaire-alger/cover.webp",
  },
  {
    id: "castellum-1",
    slug: "castellum-1-vieux-kouba-alger",
    titleAr: "إقامة كاستيلوم 1",
    titleFr: "Résidence Castellum 1",
    category: "immobilier",
    categoryAr: "الترقية العقارية",
    locationAr: "القبة القديمة",
    cityAr: "الجزائر العاصمة",
    status: "en-cours-de-realisation",
    statusAr: "قيد الإنجاز",
    descAr: "مشروع معماري مميز في القبة، يضم وحدات دوبلكس وشققاً من 3 إلى 5 غرف بتشطيبات عالية الجودة.",
    image: "/projects/castellum-1-vieux-kouba-alger/cover.webp",
  },
];

const PROJECT_CHIPS_I18N: Record<ProjectCategory, Record<Locale, string>> = {
  all: { ar: "كافة المشاريع", fr: "Tous les projets", en: "All Projects", cn: "全部项目" },
  travaux: { ar: "الأشغال العمومية (EGTPH)", fr: "Travaux Publics (EGTPH)", en: "Public Works (EGTPH)", cn: "公共工程 (EGTPH)" },
  immobilier: { ar: "الترقية العقارية", fr: "Promotion Immobilière", en: "Real Estate", cn: "房地产开发" },
};

export function getLocalizedProjectChips(locale: Locale) {
  return PROJECT_CHIPS.map((c) => ({
    value: c.value,
    label: PROJECT_CHIPS_I18N[c.value][locale],
  }));
}

const PROJECT_STATUS_I18N: Record<ProjectStatus, Record<Locale, string>> = {
  "en-cours-de-realisation": { ar: "قيد الإنجاز", fr: "En cours", en: "In Progress", cn: "在建中" },
  finis: { ar: "مُنجز", fr: "Achevé", en: "Completed", cn: "已竣工" },
  "en-lancement": { ar: "قيد الانطلاق", fr: "En lancement", en: "Launching", cn: "即将启动" },
};

const PROJECT_TITLE_EN_CN: Record<string, { en: string; cn: string; locFr: string; locEn: string; locCn: string; cityFr: string; cityEn: string; cityCn: string }> = {
  "bechar-toumiat-railway-lot1": { en: "Béchar - Toumiat Mining Railway Line (Pole T152 B)", cn: "贝沙尔-图米亚特矿区铁路线 (T152 B)", locFr: "Béchar", locEn: "Béchar", locCn: "贝沙尔", cityFr: "Béchar", cityEn: "Béchar", cityCn: "贝沙尔" },
  "cw06-zeribet-el-oued": { en: "Wilaya Road CW 06 Reinforcement (Zéribet El Oued)", cn: "CW 06 省道加固工程（泽里拜特瓦德）", locFr: "Zéribet El Oued", locEn: "Zéribet El Oued", locCn: "泽里拜特瓦德", cityFr: "Biskra", cityEn: "Biskra", cityCn: "比斯克拉" },
  "rn83-dedoublement-biskra": { en: "National Highway RN 83 Duplication & Upgrade", cn: "RN 83 国道复线扩建与升级工程", locFr: "Biskra", locEn: "Biskra", locCn: "比斯克拉", cityFr: "Biskra", cityEn: "Biskra", cityCn: "比斯克拉" },
  "rn03-renforcement-biskra": { en: "National Highway RN 03 Reinforcement (Biskra Section)", cn: "RN 03 国道维护加固工程（比斯克拉段）", locFr: "Biskra", locEn: "Biskra", locCn: "比斯克拉", cityFr: "Biskra", cityEn: "Biskra", cityCn: "比斯克拉" },
  "bechar-gara-djebilet-plateformes": { en: "Railway Platform & Hydraulic Protection (Béchar - Gâra Djebilet)", cn: "铁路路基与水利防护工程（贝沙尔-加拉杰比莱特）", locFr: "Béchar", locEn: "Béchar", locCn: "贝沙尔", cityFr: "Béchar", cityEn: "Béchar", cityCn: "贝沙尔" },
  "nouvelle-vallee-2": { en: "Nouvelle Vallée 2 Residence", cn: "新谷二期住宅项目 (Nouvelle Vallée 2)", locFr: "Djenane Sfari", locEn: "Djenane Sfari", locCn: "杰南·斯法里", cityFr: "Birkhadem", cityEn: "Birkhadem", cityCn: "比尔哈德姆" },
  "nouvelle-vallee-1": { en: "Nouvelle Vallée 1 Residence", cn: "新谷一期住宅项目 (Nouvelle Vallée 1)", locFr: "Djenane Sfari", locEn: "Djenane Sfari", locCn: "杰南·斯法里", cityFr: "Birkhadem", cityEn: "Birkhadem", cityCn: "比尔哈德姆" },
  nuvola: { en: "Nuvola Residence", cn: "诺沃拉公馆 (Résidence Nuvola)", locFr: "Bab Ezzouar", locEn: "Bab Ezzouar", locCn: "巴卜·埃祖瓦尔", cityFr: "Alger", cityEn: "Algiers", cityCn: "阿尔及尔" },
  "castellum-2": { en: "Castellum 2 Residence", cn: "卡斯特鲁姆二期公馆 (Castellum 2)", locFr: "Calvaire", locEn: "Calvaire", locCn: "卡尔韦尔", cityFr: "Alger", cityEn: "Algiers", cityCn: "阿尔及尔" },
  "castellum-1": { en: "Castellum 1 Residence", cn: "卡斯特鲁姆一期公馆 (Castellum 1)", locFr: "Vieux Kouba", locEn: "Vieux Kouba", locCn: "老库巴", cityFr: "Alger", cityEn: "Algiers", cityCn: "阿尔及尔" },
};

export function getLocalizedProjects(locale: Locale): Project[] {
  if (locale === "ar") return [...PROJECTS];
  return PROJECTS.map((p) => {
    const tr = PROJECT_TITLE_EN_CN[p.id];
    const title = locale === "fr" ? p.titleFr : tr?.[locale] ?? p.titleFr;
    const location = locale === "fr" ? tr?.locFr ?? p.locationAr : tr?.[locale === "en" ? "locEn" : "locCn"] ?? p.locationAr;
    const city = locale === "fr" ? tr?.cityFr ?? p.cityAr : tr?.[locale === "en" ? "cityEn" : "cityCn"] ?? p.cityAr;
    return {
      ...p,
      titleAr: title,
      locationAr: location,
      cityAr: city,
      statusAr: PROJECT_STATUS_I18N[p.status][locale],
      categoryAr: PROJECT_CHIPS_I18N[p.category][locale],
    };
  });
}
