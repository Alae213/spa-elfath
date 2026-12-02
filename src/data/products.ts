import type { Locale } from "@/i18n/config";
import { PRODUCT_TRANSLATIONS } from "./products_i18n";
import { BADGE_ORDER, type BadgeId, type ContactGroupId } from "./service_comercial";

export type Family = "foam" | "final" | "ouate";
export type Stage = "fini" | "semi-fini";

export interface Product {
  slug: string;
  nameFr: string;
  titleAr: string;
  family: Family;
  stage: Stage;
  customAvailable: boolean;
  contactGroup: ContactGroupId;
  description: {
    commercial: string;
    technical: string;
    usage: string;
  };
  variants: { label: string; options: string[] }[];
  attributes: { label: string; value: string }[];
  packaging: { label: string; value: string }[];
  trust: { moq: string; responseTime: string; leadTime: string };
  badges: BadgeId[];
  faq: { q: string; a: string }[];
}

const ALL_BADGES: BadgeId[] = [...BADGE_ORDER];
const SEMI_FINI_BADGES: BadgeId[] = BADGE_ORDER.filter((b) => b !== "whiteLabel");
const DEFAULT_RESPONSE = "خلال 24 ساعة";

const RAW_PRODUCTS: Product[] = [
  {
    slug: "matelas-roule",
    nameFr: "Matelas roulé en mousse polyuréthane",
    titleAr: "المرتبة الملفوفة (Matelas roulé)",
    family: "final",
    stage: "fini",
    customAvailable: true,
    contactGroup: "final",
    description: {
      commercial:
        "مرتبة مضغوطة ومغلفة بالفراغ وملفوفة (Roulée) لتوفير المساحة في الشحن والتخزين مع الحفاظ على جودتها وراحتها بعد الفتح. نصنّعها بكثافات مختلفة تناسب كل ميزانية وكل سوق، من غطاء اقتصادي بسيط (Bordi) إلى قماش عالي الجودة مع طبقة أوات (Ouate) مريحة، وبجميع الألوان والمقاسات.",
      technical:
        "الحشو (Âme): إسفنج بولي يوريثان (Mousse polyuréthane) بكثافات حسب الطلب.\nالأغطية: Bordi غطاء بسيط بدون أوات، Tissu Local قماش محلي مع أوات، Tissu BLGC قماش عالي الجودة مع أوات.\nالمقاسات: 1 place (90×190 سم)، 2 places (140×190 سم)، Baby (60×120 سم)، ومقاسات خاصة.\nالسماكة: من 10 إلى 25 سم حسب الكثافة.\nالضغط: مضغوطة ومغلفة بالفراغ (Roulée).",
      usage:
        "الشحن لمسافات طويلة والتصدير نحو تونس وليبيا وموريتانيا وغرب أفريقيا، الموزعون وتجار الجملة، محلات المفروشات، غرف النوم المنزلية والإقامات.",
    },
    variants: [
      { label: "الكثافة (Densité)", options: ["حسب الطلب"] },
      { label: "الغطاء (Tissu)", options: ["Bordi", "Tissu Local", "Tissu BLGC"] },
      { label: "المقاس (Taille)", options: ["1 place", "2 places", "Baby", "مقاس خاص"] },
      { label: "اللون (Couleur)", options: ["جميع الألوان"] },
    ],
    attributes: [
      { label: "مكان الصنع", value: "الجزائر" },
      { label: "المادة", value: "إسفنج بولي يوريثان" },
      { label: "النوع", value: "مضغوطة ملفوفة (Roulée)" },
      { label: "العلامة", value: "علامتنا أو علامة بيضاء (White label)" },
      { label: "التخصيص", value: "مقاس، كثافة، قماش، لون" },
    ],
    packaging: [
      { label: "التغليف", value: "مضغوطة ومغلفة بغلاف بلاستيكي PE" },
      { label: "وسم المنتج", value: "يمكن وضع علامة العميل" },
    ],
    trust: {
      moq: "الجملة فقط",
      responseTime: DEFAULT_RESPONSE,
      leadTime: "3 إلى 7 أيام، والطلبات الخاصة 7 إلى 15 يومًا",
    },
    badges: ALL_BADGES,
    faq: [
      {
        q: "ما ميزة المرتبة الملفوفة (Roulée)؟",
        a: "المرتبة الملفوفة مضغوطة وتأخذ مساحة أقل بكثير في الشحن والتخزين، مما يجعلها مثالية للتصدير والكميات الكبيرة، وتعود لشكلها الكامل بعد فتح الغلاف.",
      },
      {
        q: "ما الفرق بين Bordi وTissu Local وTissu BLGC؟",
        a: "Bordi غطاء بسيط بدون أوات وهو الأوفر. Tissu Local قماش محلي مع طبقة أوات. Tissu BLGC قماش عالي الجودة مع أوات، وهو الأفضل للمظهر والراحة.",
      },
      {
        q: "هل يمكن تصنيع مراتب بعلامتنا الخاصة وبمقاسات خاصة؟",
        a: "نعم، نعمل بنظام العلامة البيضاء (White label) والتصنيع حسب الطلب (OEM).",
      },
      {
        q: "ما الحد الأدنى للطلب؟",
        a: "البيع بالجملة فقط، ويمكن الاتفاق على كمية تجريبية مناسبة.",
      },
    ],
  },
  {
    slug: "matelas-ouvert",
    nameFr: "Matelas ouvert en mousse polyuréthane",
    titleAr: "المرتبة المفتوحة (Matelas ouvert)",
    family: "final",
    stage: "fini",
    customAvailable: true,
    contactGroup: "final",
    description: {
      commercial:
        "مرتبة مفتوحة (Ouverte) تصل بشكلها الكامل وجاهزة للعرض المباشر في المحلات أو التجهيز الفوري للفنادق والمنازل. تتوفر بكثافات متنوعة وأغطية متعددة من Bordi إلى Tissu BLGC، بجميع الألوان وبمقاسات سرير شخص واحد (1 place) وسريرين (2 places) ومقاس الأطفال (Baby).",
      technical:
        "الحشو (Âme): إسفنج بولي يوريثان (Mousse polyuréthane) بكثافات حسب الطلب.\nالأغطية: Bordi غطاء بسيط بدون أوات، Tissu Local قماش محلي مع أوات، Tissu BLGC قماش عالي الجودة مع أوات.\nالمقاسات: 1 place (90×190 سم)، 2 places (140×190 سم)، Baby (60×120 سم)، ومقاسات خاصة.\nالسماكة: من 10 إلى 25 سم حسب الكثافة.\nالحالة: غير مضغوطة (Ouverte).",
      usage:
        "العرض المباشر في محلات المفروشات، الفنادق ودور الضيافة، الإقامات والمبيتات الجامعية، المستشفيات والعيادات، غرف النوم المنزلية.",
    },
    variants: [
      { label: "الكثافة (Densité)", options: ["حسب الطلب"] },
      { label: "الغطاء (Tissu)", options: ["Bordi", "Tissu Local", "Tissu BLGC"] },
      { label: "المقاس (Taille)", options: ["1 place", "2 places", "Baby", "مقاس خاص"] },
      { label: "اللون (Couleur)", options: ["جميع الألوان"] },
    ],
    attributes: [
      { label: "مكان الصنع", value: "الجزائر" },
      { label: "المادة", value: "إسفنج بولي يوريثان" },
      { label: "النوع", value: "مفتوحة جاهزة للعرض (Ouverte)" },
      { label: "العلامة", value: "علامتنا أو علامة بيضاء (White label)" },
      { label: "الاستخدام", value: "منزلي وفندقي" },
    ],
    packaging: [
      { label: "التغليف", value: "غلاف بلاستيكي شفاف على منصة نقل (Palette)" },
      { label: "وسم المنتج", value: "يمكن وضع علامة العميل" },
    ],
    trust: {
      moq: "الجملة فقط",
      responseTime: DEFAULT_RESPONSE,
      leadTime: "3 إلى 7 أيام، والطلبات الخاصة 7 إلى 15 يومًا",
    },
    badges: ALL_BADGES,
    faq: [
      {
        q: "ما الفرق بين المرتبة المفتوحة (Ouverte) والملفوفة (Roulée)؟",
        a: "المرتبة المفتوحة تصل بشكلها الكامل وجاهزة للعرض أو الاستخدام الفوري بدون انتظار، بينما الملفوفة تُضغط لتقليل حجم الشحن.",
      },
      {
        q: "هل تتوفر بأقمشة مختلفة؟",
        a: "نعم، تتوفر بأغطية Bordi وTissu Local وTissu BLGC حسب الميزانية المطلوبة.",
      },
      {
        q: "هل يمكن طلب مقاسات خاصة للفنادق؟",
        a: "نعم، نصنّع أي مقاس وكثافة حسب طلب المشروع.",
      },
    ],
  },
  {
    slug: "matelas-a-ressorts",
    nameFr: "Matelas à ressorts",
    titleAr: "المرتبة النابضية (Matelas à ressorts)",
    family: "final",
    stage: "fini",
    customAvailable: true,
    contactGroup: "final",
    description: {
      commercial:
        "مرتبة نابضية (Matelas à ressorts) تجمع بين الدعم المتوازن للنوابض وراحة طبقات الإسفنج والأوات (Ouate). مصممة للاستخدام اليومي المكثف في المنازل والفنادق، وتتوفر بمقاسات 1 place و2 places ومقاسات خاصة مع إمكانية التصنيع بعلامة بيضاء (White label).",
      technical:
        "الهيكل: نوابض معدنية مدعّمة بطبقات إسفنج بولي يوريثان.\nالأغطية: Tissu Local قماش محلي مع أوات، أو Tissu BLGC قماش عالي الجودة مع أوات.\nالمقاسات: 1 place (90×190 سم)، 2 places (140×190 سم)، ومقاسات خاصة.\nالسماكة: حسب الطلب والمواصفات.",
      usage:
        "الفنادق ودور الضيافة، غرف النوم المنزلية، محلات المفروشات الراقية، الموزعون والتصدير.",
    },
    variants: [
      { label: "الغطاء (Tissu)", options: ["Tissu Local", "Tissu BLGC"] },
      { label: "المقاس (Taille)", options: ["1 place", "2 places", "مقاس خاص"] },
      { label: "اللون (Couleur)", options: ["جميع الألوان"] },
    ],
    attributes: [
      { label: "مكان الصنع", value: "الجزائر" },
      { label: "البنية", value: "نوابض + إسفنج بولي يوريثان" },
      { label: "العلامة", value: "علامتنا أو علامة بيضاء (White label)" },
      { label: "التخصيص", value: "مقاس، قماش، لون" },
      { label: "الاستخدام", value: "منزلي وفندقي" },
    ],
    packaging: [
      { label: "التغليف", value: "غلاف بلاستيكي شفاف مقوّى على منصة نقل (Palette)" },
      { label: "وسم المنتج", value: "يمكن وضع علامة العميل" },
    ],
    trust: {
      moq: "الجملة فقط",
      responseTime: DEFAULT_RESPONSE,
      leadTime: "7 إلى 15 يومًا",
    },
    badges: ALL_BADGES,
    faq: [
      {
        q: "هل تتوفر المراتب النابضية بمقاسات خاصة؟",
        a: "نعم، متوفرة حسب الطلب بمقاسات 1 place و2 places وأي مقاس خاص بالأقمشة نفسها.",
      },
      {
        q: "هل تصلح للاستخدام الفندقي؟",
        a: "نعم، توفر ثباتًا وراحة مناسبين للفنادق ودور الضيافة.",
      },
      {
        q: "هل يمكن وضع علامتنا التجارية؟",
        a: "نعم، متوفرة بنظام العلامة البيضاء (White label).",
      },
    ],
  },
  {
    slug: "couette",
    nameFr: "Couette en fibre polyester (Satinée & Chinée)",
    titleAr: "لحاف (Couette)",
    family: "final",
    stage: "fini",
    customAvailable: true,
    contactGroup: "final",
    description: {
      commercial:
        "ألحفة دافئة وخفيفة بحشو ألياف البوليستر (Fibre polyester)، متوفرة بخيارين من الأقمشة: لحاف ساتان (Tissu satiné) ناعم الملمس وأنيق بوزن 250 غ و300 غ للفنادق والمنازل، ولحاف شيني اقتصادي (Tissu chiné) بوزن 180 غ للكميات الكبيرة والإقامات. متوفرة بمقاس سرير شخص واحد (1 place) وشخصين (2 places) ومقاسات خاصة بجميع الألوان.",
      technical:
        "الأنواع والأقمشة:\n1. لحاف ساتان (Couette satinée): قماش ساتان فاخر ناعم الملمس، أوزان 250 غ/م² و300 غ/م².\n2. لحاف شيني (Couette chinée): قماش Tissu chiné اقتصادي وعملي، وزن 180 غ/م².\nالحشو: ألياف بوليستر (Fibre polyester) عالية العزل والخفة.\nالمقاسات: 1 place (160×220 سم)، 2 places (220×240 سم)، ومقاسات خاصة حسب الطلب.",
      usage:
        "غرف النوم المنزلية، الفنادق ودور الضيافة، الإقامات والمبيتات، تجهيز العرائس (Trousseau)، محلات المفروشات، البيع بالجملة والتصدير.",
    },
    variants: [
      {
        label: "النوع (Type)",
        options: [
          "لحاف ساتان (Couette satinée - Tissu satiné)",
          "لحاف شيني (Couette chinée - Tissu chiné)",
        ],
      },
      {
        label: "الوزن (Grammage)",
        options: ["180 غ (شيني)", "250 غ (ساتان)", "300 غ (ساتان)", "حسب الطلب"],
      },
      { label: "المقاس (Taille)", options: ["1 place", "2 places", "مقاس خاص"] },
      { label: "اللون (Couleur)", options: ["جميع الألوان"] },
    ],
    attributes: [
      { label: "مكان الصنع", value: "الجزائر" },
      { label: "القماش", value: "ساتان (Satiné) أو شيني (Chiné)" },
      { label: "الحشو", value: "ألياف بوليستر (Fibre polyester)" },
      { label: "التخصيص", value: "نوع ومقاس ووزن ولون وتغليف" },
      { label: "الاستخدام", value: "منزلي، فندقي، واقتصادي للكميات" },
    ],
    packaging: [
      { label: "التغليف الفردي", value: "كيس بسحّاب PVC أو كيس بلاستيكي PE" },
      { label: "التجميع", value: "كرتون تجميع (Carton)" },
    ],
    trust: {
      moq: "50 قطعة",
      responseTime: DEFAULT_RESPONSE,
      leadTime: "5 إلى 10 أيام",
    },
    badges: ALL_BADGES,
    faq: [
      {
        q: "ما الفرق بين لحاف الساتان ولحاف الشيني؟",
        a: "لحاف الساتان يتميز بقماش ناعم فاخر وأوزان 250 غ و300 غ ومناسب للمنازل والفنادق الراقية، بينما لحاف الشيني يأتي بقماش اقتصادي ووزن 180 غ ومناسب للمشاريع والكميات الكبيرة والإقامات.",
      },
      {
        q: "ما هي المقاسات المتوفرة؟",
        a: "يتوفر بمقاس شخص واحد (1 place)، شخصين (2 places)، وأي مقاسات خاصة حسب متطلبات الطلب.",
      },
      {
        q: "هل تتوفر ألوان وتصاميم متنوعة؟",
        a: "نعم، نصنّع بجميع الألوان المطلوبة.",
      },
      {
        q: "هل يمكن وضع علامتنا على الغلاف (White label)؟",
        a: "نعم، متوفر لطلبات الجملة والتصدير.",
      },
    ],
  },
  {
    slug: "parure-de-draps",
    nameFr: "Parure de draps (drap-housse, drap plat, taie d'oreiller)",
    titleAr: "طقم أغطية السرير (Parure de draps)",
    family: "final",
    stage: "fini",
    customAvailable: true,
    contactGroup: "final",
    description: {
      commercial:
        "طقم أغطية سرير جاهز في عبوة واحدة، يجمع غطاء المرتبة المطاطي (Drap-housse) والملاءة (Drap) وغطاء الوسادة (Taie d'oreiller). متوفر لسرير شخص واحد (1 place) أو شخصين (2 places) وبجميع الألوان. عبوة موحّدة تسهّل العرض في المحلات وتناسب البيع بالجملة.",
      technical:
        "1 place (3 قطع): Drap-housse + Drap + Taie d'oreiller واحدة.\n2 places: Drap-housse + Drap + Taie d'oreiller عدد 2.\nالقماش: قطن/بوليستر (Coton/Polyester).\nالمقاسات: حسب مقاسات المراتب المصنّعة، وحسب الطلب.",
      usage:
        "غرف النوم المنزلية، الفنادق، الإقامات الجامعية، تجهيز العرائس، محلات المفروشات.",
    },
    variants: [
      { label: "الحجم", options: ["1 place (3 قطع)", "2 places"] },
      { label: "اللون", options: ["جميع الألوان"] },
      { label: "المقاس", options: ["حسب الطلب"] },
    ],
    attributes: [
      { label: "مكان الصنع", value: "الجزائر" },
      { label: "المحتوى", value: "Drap-housse + Drap + Taie(s) d'oreiller" },
      { label: "القماش", value: "قطن/بوليستر" },
      { label: "التخصيص", value: "لون ومقاس وتغليف" },
    ],
    packaging: [
      { label: "التغليف الفردي", value: "كيس PVC بسحّاب أو غلاف كرتوني للعرض" },
      { label: "التجميع", value: "كرتون تجميع" },
    ],
    trust: {
      moq: "50 طقم",
      responseTime: DEFAULT_RESPONSE,
      leadTime: "5 إلى 10 أيام",
    },
    badges: ALL_BADGES,
    faq: [
      {
        q: "ماذا يحتوي الطقم؟",
        a: "1 place: غطاء مرتبة مطاطي (Drap-housse) + ملاءة (Drap) + غطاء وسادة (Taie d'oreiller). 2 places: نفس القطع مع غطاءين للوسادة.",
      },
      {
        q: "ما الألوان المتوفرة؟",
        a: "جميع الألوان.",
      },
      {
        q: "هل تتوفر مقاسات تناسب مراتبنا الخاصة؟",
        a: "نعم، حسب الطلب.",
      },
      {
        q: "هل التغليف يحمل علامتنا؟",
        a: "نعم، بنظام White label.",
      },
    ],
  },
  {
    slug: "oreiller",
    nameFr: "Oreillers (Fibre polyester & Mousse viscoélastique)",
    titleAr: "وسائد (Oreiller)",
    family: "final",
    stage: "fini",
    customAvailable: true,
    contactGroup: "final",
    description: {
      commercial:
        "تشكيلة وسائد متكاملة مصممة للاستخدام المنزلي والفندقي والمؤسساتي، تشمل وسائد اقتصادية بيضاء (OR-DRWhite)، ووسائد بقماش عالي الجودة (OR-Tissu-BLGC)، ووسائد فيسكو إيلاستيك الطبية المريحة (Visco) لتوفير دعم مثالي للرأس والرقبة. متوفرة بجميع المقاسات والأوزان مع إمكانية التصنيع بعلامة بيضاء (White label).",
      technical:
        "الأنواع والخامات:\n1. وسادة بيضاء اقتصادية (OR-DRWhite): حشو ألياف بوليستر (Fibre polyester) مع غلاف أبيض اقتصادي.\n2. وسادة بقماش عالي الجودة (OR-Tissu-BLGC): حشو ألياف بوليستر عالية الانتفاخ مع غطاء قماش عالي الجودة متين ومظهر فخم.\n3. وسادة فيسكو (OR-Visco-BLGC): حشو إسفنج فيسكو إيلاستيك (Mousse viscoélastique / mémoire de forme) لتوزيع الضغط ودعم الرقبة مع غلاف مريح عالي الجودة.\nالمقاسات: 50×70 سم وجميع المقاسات والأوزان حسب الطلب.",
      usage:
        "الفنادق ودور الضيافة، غرف النوم المنزلية، الإقامات والمبيتات، المستشفيات والعيادات، محلات المفروشات، التوزيع بالجملة والتصدير.",
    },
    variants: [
      {
        label: "النوع (Type)",
        options: [
          "وسادة بيضاء اقتصادية (OR-DRWhite)",
          "وسادة بقماش عالي الجودة (OR-Tissu-BLGC)",
          "وسادة فيسكو (Oreiller Visco)",
        ],
      },
      { label: "المقاس (Taille)", options: ["50×70 سم", "جميع المقاسات حسب الطلب"] },
      { label: "الوزن / الكثافة", options: ["حسب الطلب والمواصفات"] },
    ],
    attributes: [
      { label: "مكان الصنع", value: "الجزائر" },
      { label: "المادة", value: "ألياف بوليستر / إسفنج فيسكو إيلاستيك" },
      { label: "الأغطية", value: "قماش أبيض اقتصادي / قماش عالي الجودة (BLGC)" },
      { label: "التخصيص", value: "نوع وحجم ووزن وتغليف" },
      { label: "العلامة", value: "علامتنا أو White label" },
    ],
    packaging: [
      { label: "التغليف الفردي", value: "كيس PE أو كيس بسحّاب لكل وسادة" },
      { label: "الشحن", value: "كرتون ضغط أو كرتون تجميع للتصدير والجملة" },
    ],
    trust: {
      moq: "50 إلى 100 قطعة",
      responseTime: DEFAULT_RESPONSE,
      leadTime: "3 إلى 7 أيام",
    },
    badges: ALL_BADGES,
    faq: [
      {
        q: "ما هي أنواع الوسائد المتوفرة؟",
        a: "نوفر ثلاثة أنواع رئيسية: الوسادة البيضاء الاقتصادية (OR-DRWhite)، والوسادة بقماش عالي الجودة (OR-Tissu-BLGC)، ووسادة الفيسكو المرنة الطبية (Oreiller Visco).",
      },
      {
        q: "ما الفرق بين وسادة الألياف ووسادة الفيسكو (Visco)؟",
        a: "وسائد الألياف محشوة بألياف البوليستر الخفيفة والمنتفخة ومناسبة للاستخدام العام والفندقي، بينما وسادة الفيسكو مصنوعة من إسفنج يتشكل حسب انحناءات الرأس والرقبة لتوفير دعم استثنائي وتخفيف الضغط.",
      },
      {
        q: "هل يمكن تصنيع مقاسات وأوزان مخصصة؟",
        a: "نعم، نصنّع جميع المقاسات والأوزان حسب طلب العميل وميزانية المشروع.",
      },
      {
        q: "هل تتوفر إمكانية وضع العلامة التجارية الخاصة (White label)؟",
        a: "نعم، متوفرة لطلبات الجملة والتصدير.",
      },
    ],
  },
  {
    slug: "bloc-de-mousse",
    nameFr: "Bloc de mousse polyuréthane",
    titleAr: "كتل الإسفنج (Bloc de mousse)",
    family: "foam",
    stage: "semi-fini",
    customAvailable: true,
    contactGroup: "mousse",
    description: {
      commercial:
        "كتل إسفنج بأحجام كبيرة من 200×150 سم إلى 320×200 سم، وبمجموعة كثافات واسعة تغطي مصانع المراتب والأرائك والتغليف. مادة أولية منتظمة الجودة مباشرة من المصنع، مع إمكانية القص حسب المقاس. خيار ممتاز لمصانع المراتب والأثاث والتصدير بالجملة.",
      technical:
        "المقاس: من 200×150 سم إلى 320×200 سم، الارتفاع حسب الطلب.\nالكثافات (Densités): D12، D16، D18، D20، D22، D25، D25 RF، D27، D28، D30، D36، D60، HR، VISCO.\nD25 RF: نسخة مقاومة للاشتعال (Retardateur de flamme).\nالكثافة بـ كغ/م³ (مثال D20 = 20 كغ/م³).\nالمادة: بولي يوريثان بولي إيثر.",
      usage:
        "مصانع المراتب، مصانع الأرائك والأثاث المنجّد، التغليف الواقي، القص حسب الطلب، التصدير.",
    },
    variants: [
      {
        label: "الكثافة (Densité)",
        options: [
          "D12",
          "D16",
          "D18",
          "D20",
          "D22",
          "D25",
          "D25 RF",
          "D27",
          "D28",
          "D30",
          "D36",
          "D60",
          "HR",
          "VISCO",
        ],
      },
      { label: "المقاس", options: ["من 200×150 إلى 320×200 سم"] },
      { label: "الارتفاع", options: ["حسب الطلب"] },
    ],
    attributes: [
      { label: "مكان الصنع", value: "الجزائر" },
      { label: "المادة", value: "بولي يوريثان" },
      { label: "عدد الكثافات", value: "14" },
      { label: "التخصيص", value: "مقاس وكثافة" },
      { label: "المستهلكون", value: "مصانع المراتب والأثاث" },
    ],
    packaging: [
      { label: "التغليف", value: "تغليف بفيلم PE (Film étirable) وشحن بدون منصة" },
      { label: "الشحن", value: "تحميل مباشر على شاحنة" },
    ],
    trust: {
      moq: "10 كتل أو حمولة مختلطة",
      responseTime: DEFAULT_RESPONSE,
      leadTime: "2 إلى 5 أيام",
    },
    badges: ALL_BADGES,
    faq: [
      {
        q: "ما الكثافات المتوفرة؟",
        a: "D12، D16، D18، D20، D22، D25، D25 RF، D27، D28، D30، D36، D60، وHR، وVISCO.",
      },
      {
        q: "ما أبعاد الكتل؟",
        a: "من 200×150 سم إلى 320×200 سم، والارتفاع حسب الطلب.",
      },
      {
        q: "أي كثافة أختار لصناعة المراتب؟",
        a: "المراتب الاقتصادية غالبًا من D20 إلى D25، والمتوسطة من D25 إلى D30، والعالية من D30 فأكثر وHR.",
      },
      {
        q: "هل تقصون الكتل حسب المقاس؟",
        a: "نعم، عبر منتج ألواح إسفنج  (Plaques de mousse).",
      },
    ],
  },
  {
    slug: "plaques-de-mousse-confort",
    nameFr: "Plaques de mousse confort (découpe sur mesure)",
    titleAr: "ألواح إسفنج  (Plaques de mousse )",
    family: "foam",
    stage: "semi-fini",
    customAvailable: true,
    contactGroup: "mousse",
    description: {
      commercial:
        "ألواح إسفنج مقصوصة جاهزة للاستخدام في المراتب والأرائك (Canapés)، بنفس كثافات الكتل ومقاسات مخصصة حسب طلبك. يوفّر عليك عملية القص ويقلل الهدر. مناسب لمصانع الأثاث وورشات التنجيد.",
      technical:
        "الكثافات: نفس كثافات كتل الإسفنج (D12 إلى D60، HR، VISCO).\nالمقاس: الطول والعرض والسماكة حسب الطلب، السماكة من 1 إلى 30 سم.\nالقص: بالآلة (Découpe) بحافة نظيفة، ويمكن تشكيل حواف أو ملفات خاصة.",
      usage:
        "حشو المراتب، مقاعد وظهور الأرائك والكراسي، وسائد الجلوس، ورشات التنجيد (Tapisserie).",
    },
    variants: [
      {
        label: "الكثافة (Densité)",
        options: [
          "D12",
          "D16",
          "D18",
          "D20",
          "D22",
          "D25",
          "D25 RF",
          "D27",
          "D28",
          "D30",
          "D36",
          "D60",
          "HR",
          "VISCO",
        ],
      },
      { label: "الأبعاد", options: ["حسب الطلب"] },
      { label: "السماكة", options: ["من 1 إلى 30 سم (حسب الطلب)"] },
    ],
    attributes: [
      { label: "مكان الصنع", value: "الجزائر" },
      { label: "المادة", value: "بولي يوريثان" },
      { label: "التخصيص", value: "أبعاد وكثافة" },
      { label: "الاستخدام", value: "مراتب وأرائك" },
    ],
    packaging: [{ label: "التغليف", value: "أكياس PE أو فيلم تمدد على منصة" }],
    trust: {
      moq: "50 قطعة أو 1 م³",
      responseTime: DEFAULT_RESPONSE,
      leadTime: "3 إلى 7 أيام",
    },
    badges: ALL_BADGES,
    faq: [
      {
        q: "هل يمكن قص أي مقاس؟",
        a: "نعم، المقاسات مخصصة حسب الطلب.",
      },
      {
        q: "هل هي بنفس كثافات الكتل؟",
        a: "نعم.",
      },
    ],
  },
  {
    slug: "geotextile",
    nameFr: "Géotextile non tissé aiguilleté",
    titleAr: "جيوتكستيل (Géotextile)",
    family: "ouate",
    stage: "semi-fini",
    customAvailable: true,
    contactGroup: "ouateGeotextile",
    description: {
      commercial:
        "جيوتكستيل غير منسوج بأوزان من 100 إلى 700 غ/م²، في رولات قياسية أو بمقاسات خاصة حسب مشروعك. حل عملي للفصل والترشيح والصرف وحماية الطبقات، وطلب شبه دائم في مشاريع الطرق والصرف والأساسات.",
      technical:
        "النوع: غير منسوج مثقوب بالإبر (Non-tissé aiguilleté).\nالمادة: بولي بروبيلين (Polypropylène).\nالوزن (Grammage): من 100 إلى 700 غ/م².\nالوظائف: فصل (Séparation)، ترشيح (Filtration)، صرف (Drainage)، حماية (Protection).\nالرولات: قياسية أو حسب الطلب. العرض 2 م أو 4 م.",
      usage:
        "الطرق والمسالك، شبكات الصرف والخنادق الصارفة، أساسات وأعمال البناء (BTP)، حماية الأغشية العازلة، السدود والأحواض.",
    },
    variants: [
      {
        label: "الوزن (Grammage)",
        options: ["100", "150", "200", "250", "300", "400", "500", "600", "700 غ/م²"],
      },
      { label: "الرولة", options: ["قياسية", "حسب الطلب"] },
      { label: "العرض والطول", options: ["2 م", "4 م", "حسب المشروع"] },
    ],
    attributes: [
      { label: "مكان الصنع", value: "الجزائر" },
      { label: "المادة", value: "بولي بروبيلين" },
      { label: "الوزن", value: "100–700 غ/م²" },
      { label: "التطبيق", value: "طرق، صرف، BTP" },
      { label: "التخصيص", value: "عرض وطول ووزن" },
    ],
    packaging: [
      { label: "التغليف", value: "رولة ملفوفة بفيلم PE مع بطاقة (العرض، الطول، الوزن)" },
      { label: "الشحن", value: "تحميل على شاحنة" },
    ],
    trust: {
      moq: "500 م²",
      responseTime: DEFAULT_RESPONSE,
      leadTime: "5 إلى 10 أيام",
    },
    badges: ALL_BADGES,
    faq: [
      {
        q: "ما الوزن المناسب لمشروعي؟",
        a: "الأوزان الخفيفة (100–200) للصرف والفصل البسيط، والمتوسطة (250–400) للطرق، والثقيلة (500–700) للحماية والأعمال الكبرى. يُنصح بمراجعة دفتر الشروط (Cahier des charges).",
      },
      {
        q: "هل تقدمون رولات بمقاسات خاصة؟",
        a: "نعم.",
      },
      {
        q: "هل التسليم لمواقع المشاريع؟",
        a: "نعم، حسب الولاية.",
      },
    ],
  },
  {
    slug: "rouleaux-douate",
    nameFr: "Ouate de polyester en rouleau",
    titleAr: "اللاوات ملفوف(Rouleaux d'ouate)",
    family: "ouate",
    stage: "semi-fini",
    customAvailable: true,
    contactGroup: "ouateGeotextile",
    description: {
      commercial:
        "أوات (Ouate) بوليستر في رولات بأوزان من 90 إلى 500 غ/م²، منتظمة السمك وخفيفة وناعمة. تُستخدم في حشو اللحافات والمراتب والأغطية. أنسب مادة لمصانع المراتب واللحافات.",
      technical:
        "المادة: ألياف بوليستر (Polyester).\nالربط: ربط حراري (Thermolié) أو بالراتنج (Résiné).\nالوزن (Grammage): من 90 إلى 500 غ/م².\nالعرض: حسب الطلب، من 1.5 إلى 2.2 م.",
      usage:
        "طبقة الراحة في المراتب، حشو اللحافات (Couettes)، تبطين الأرائك، الملابس الشتوية، التغليف.",
    },
    variants: [
      {
        label: "الوزن (Grammage)",
        options: ["90", "120", "150", "200", "250", "300", "400", "500 غ/م²"],
      },
      { label: "العرض", options: ["من 1.5 إلى 2.2 م (حسب الطلب)"] },
      { label: "الطول", options: ["حسب الطلب"] },
    ],
    attributes: [
      { label: "مكان الصنع", value: "الجزائر" },
      { label: "المادة", value: "بوليستر" },
      { label: "الوزن", value: "90–500 غ/م²" },
      { label: "التخصيص", value: "وزن وعرض" },
    ],
    packaging: [{ label: "التغليف", value: "رولات ملفوفة بفيلم PE" }],
    trust: {
      moq: "10 رولات",
      responseTime: DEFAULT_RESPONSE,
      leadTime: "3 إلى 7 أيام",
    },
    badges: ALL_BADGES,
    faq: [
      {
        q: "ما الأوزان المتوفرة؟",
        a: "من 90 إلى 500 غ/م².",
      },
      {
        q: "هل يمكن طلب عرض خاص؟",
        a: "نعم.",
      },
      {
        q: "هل تصلح للمراتب واللحافات؟",
        a: "نعم، وهي من استخداماتها الرئيسية.",
      },
    ],
  },
  {
    slug: "fibre-cardee",
    nameFr: "Fibre polyester cardée (normale ou siliconée)",
    titleAr: "الألياف المكرّدة (Fibre cardée)",
    family: "ouate",
    stage: "semi-fini",
    customAvailable: true,
    contactGroup: "fibre",
    description: {
      commercial:
        "ألياف بوليستر مكرّدة (Cardée) جاهزة للحشو، بسماكتين 7D و15D، بنسخة عادية (Normale) أو مسيّلكة (Siliconée) لملمس أنعم وانتفاخ أعلى. مثالية لحشو الوسائد والأغطية والوسائد الزخرفية.",
      technical:
        "المادة: بوليستر مجوف (Fibre creuse conjuguée).\nالدنيير (Denier): 7D (±1) أو 15D (±1).\nالنوع: Normale أو Siliconée (طبقة سيليكون حوالي 0.3%).\nالطول: من 32 إلى 76 مم.\nالحالة: مكرّدة (Cardée) وجاهزة للاستعمال المباشر.",
      usage:
        "حشو الوسائد (Oreillers)، اللحافات (Couettes)، الوسائد الزخرفية (Coussins)، الألعاب والدمى (Peluches)، حشو الأرائك.",
    },
    variants: [
      { label: "الدنيير (Denier)", options: ["7D", "15D"] },
      { label: "النوع", options: ["Normale", "Siliconée"] },
    ],
    attributes: [
      { label: "مكان الصنع", value: "الجزائر" },
      { label: "المادة", value: "بوليستر" },
      { label: "الدنيير", value: "7D / 15D" },
      { label: "المعالجة", value: "عادية أو سيليكون" },
    ],
    packaging: [
      { label: "الوزن", value: "بالات مضغوطة 25 كغ" },
      { label: "التغليف", value: "أكياس PE أو أكياس منسوجة" },
    ],
    trust: {
      moq: "500 كغ",
      responseTime: DEFAULT_RESPONSE,
      leadTime: "3 إلى 7 أيام",
    },
    badges: ALL_BADGES,
    faq: [
      {
        q: "ما الفرق بين 7D و15D؟",
        a: "الدنيير هو سمك الليف. 7D أنعم وأكثر ليونة، و15D أسمك وأكثر انتفاخًا ودعمًا.",
      },
      {
        q: "ما الفرق بين Normale وSiliconée؟",
        a: "المسيّلكة بملمس أنعم وانتفاخ أفضل وتعود لشكلها بسهولة.",
      },
      {
        q: "ما الفرق بين المكرّدة والخام؟",
        a: "المكرّدة جاهزة للحشو، أما الخام (Brute) فتُرسل بحالتها الأولية.",
      },
    ],
  },
  {
    slug: "fibre-brute",
    nameFr: "Fibre polyester brute (normale ou siliconée)",
    titleAr: "الألياف الخام (Fibre brute)",
    family: "ouate",
    stage: "semi-fini",
    customAvailable: true,
    contactGroup: "fibre",
    description: {
      commercial:
        "ألياف بوليستر خام (Brute) بسماكتين 7D و15D، بنسخة عادية أو مسيّلكة، بكميات الجملة لمصانع الوسائد واللحافات والأوات. خيار اقتصادي للمصانع التي تملك خطوط التكريد (Cardage) الخاصة بها.",
      technical:
        "المادة: بوليستر (Polyester).\nالدنيير: 7D أو 15D.\nالنوع: Normale أو Siliconée.\nالحالة: ألياف خام غير مكرّدة، بالات.",
      usage: "مصانع الأوات والحشو، مصانع الوسائد واللحافات التي تكرّد بنفسها، الصناعات النسيجية.",
    },
    variants: [
      { label: "الدنيير (Denier)", options: ["7D", "15D"] },
      { label: "النوع", options: ["Normale", "Siliconée"] },
    ],
    attributes: [
      { label: "مكان الصنع", value: "الجزائر" },
      { label: "المادة", value: "بوليستر" },
      { label: "الدنيير", value: "7D / 15D" },
      { label: "الحالة", value: "خام (Brute)" },
    ],
    packaging: [{ label: "التغليف", value: "بالات مضغوطة 25 إلى 50 كغ بأشرطة" }],
    trust: {
      moq: "1 طن",
      responseTime: DEFAULT_RESPONSE,
      leadTime: "5 إلى 10 أيام",
    },
    badges: ALL_BADGES,
    faq: [
      {
        q: "ما الفرق بين الخام والمكرّدة؟",
        a: "الخام غير مكرّد وتتولى أنت التكريد، والمكرّدة جاهزة للحشو.",
      },
      {
        q: "ما الدنيير المتوفر؟",
        a: "7D و15D.",
      },
      {
        q: "هل تتوفر كميات الجملة؟",
        a: "نعم، بالأطنان حسب الاتفاق.",
      },
    ],
  },
  {
    slug: "tissus-ouatine",
    nameFr: "Tissus ouatinés (piqués avec ouate)",
    titleAr: "أقمشة مبطنة بصوف صناعي",
    family: "ouate",
    stage: "semi-fini",
    customAvailable: true,
    contactGroup: "ouateGeotextile",
    description: {
      commercial:
        "أقمشة عالية الجودة مبطنة بطبقة من الأوات الصناعي (Tissus ouatinés) عبر تقنية الخياطة المبطنة (Matelassage). مصممة خصيصاً لمصنعي المراتب، المفروشات، والأثاث، وتوفر ملمساً ناعماً ومظهراً فخماً مع عزل مريح.",
      technical:
        "التركيب: قماش نسيجي مختار + طبقة أوات بوليستر (Ouate) بأوزان مختلفة.\nالعرض: حتى 240 سم حسب الطلب.\nالنقشات والتطريز: نقوش متعددة هندسية وكلاسيكية.\nالاستخدام: وجه للمراتب، بطانة للأغطية والوسائد، وتنجيد الأثاث.",
      usage:
        "مصانع المراتب، ورشات تصنيع الألحفة والأفرشة، مصانع الأثاث والديكور الداخلي.",
    },
    variants: [
      { label: "نوع القماش", options: ["Bordi", "Tissu Local", "Tissu BLGC", "حسب الطلب"] },
      { label: "وزن الأوات (Grammage)", options: ["100 g/m²", "150 g/m²", "200 g/m²", "300 g/m²"] },
      { label: "العرض", options: ["200 سم", "220 سم", "240 سم"] },
    ],
    attributes: [
      { label: "مكان الصنع", value: "الجزائر" },
      { label: "المادة", value: "قماش + ألياف بوليستر" },
      { label: "التقنية", value: "تبطين بالخياطة (Piquage matelassé)" },
      { label: "التخصيص", value: "الوزن، النقشة، والعرض" },
    ],
    packaging: [
      { label: "التغليف", value: "لفائف مغلفة بغلاف بلاستيكي محكم (Film étirable)" },
      { label: "الشحن", value: "تحميل مباشر على شاحنات المصنع" },
    ],
    trust: {
      moq: "حسب الاتفاق (باللفة)",
      responseTime: DEFAULT_RESPONSE,
      leadTime: "3 إلى 7 أيام",
    },
    badges: SEMI_FINI_BADGES,
    faq: [
      {
        q: "ما الأوزان المتوفرة لطبقة الأوات؟",
        a: "نوفر أوزاناً تبدأ من 100 غ/م² حتى 400 غ/م² حسب طلب العميل ونوع الاستخدام.",
      },
      {
        q: "هل يمكن توفير أقمشة خاصة بالعميل وتولي التبطين؟",
        a: "نعم، نقدم خدمة التبطين بالصوف الصناعي على أقمشة المصنع أو أقمشة يوفرها الزبون.",
      },
    ],
  },
  {
    slug: "mousse-reconstituee",
    nameFr: "Mousse reconstituée (agglomérée)",
    titleAr: "مخلفات إسفنج مضغوطة",
    family: "foam",
    stage: "semi-fini",
    customAvailable: true,
    contactGroup: "mousse",
    description: {
      commercial:
        "إسفنج معاد تشكيله ومضغوط بكثافة عالية ناتج عن إعادة تدوير وضغط قصاصات الإسفنج عالية الجودة (Mousse agglomérée). يتميز بصلابة استثنائية وعمر افتراضي طويل، ومثالي لقواعد المقاعد، مقاعد المركبات، وعزل الصوت والصدمات.",
      technical:
        "المادة: قصاصات إسفنج بولي يوريثان مضغوطة برابط خاص تحت ضغط وحرارة عالية.\nالكثافة: من D60 إلى D120 كغ/م³.\nالأشكال: كتل، ألواح مقصوصة بسماكات مختلفة.\nالمزايا: صلابة فائقة، مقاومة عالية للهبوط والتآكل، عزل صوتي وحراري ممتاز.",
      usage:
        "قواعد الصالونات والأرائك الصلبة، مقاعد الحافلات والمركبات، الصالات الرياضية وحصائر الجمباز، عزل الصوت في القاعات والمباني.",
    },
    variants: [
      { label: "الكثافة (Densité)", options: ["D60", "D80", "D100", "D120"] },
      { label: "السماكة", options: ["من 2 سم إلى 20 سم"] },
      { label: "المقاس", options: ["200×100 سم", "200×160 سم", "مقاسات خاصة"] },
    ],
    attributes: [
      { label: "مكان الصنع", value: "الجزائر" },
      { label: "المادة", value: "إسفنج بولي يوريثان معاد تشكيله" },
      { label: "الصلابة", value: "عالية جداً (Trés ferme)" },
      { label: "الاستدامة", value: "منتج صديق للبيئة معاد تدويره 100%" },
    ],
    packaging: [
      { label: "التغليف", value: "ألواح مجمعة أو كتل مغلفة بفيلم بلاستيكي" },
      { label: "الشحن", value: "شاحنة المصنع لجميع الولايات" },
    ],
    trust: {
      moq: "كميات الجملة والمشاريع",
      responseTime: DEFAULT_RESPONSE,
      leadTime: "3 إلى 7 أيام",
    },
    badges: SEMI_FINI_BADGES,
    faq: [
      {
        q: "ما أبرز استخدامات الإسفنج المعاد تشكيله؟",
        a: "يُستخدم في المقاعد التي تتطلب صلابة عالية مثل المقاعد المغربية، الصالونات الحديثة، مقاعد السيارات، وحصائر الرياضة.",
      },
      {
        q: "ما الكثافات المتوفرة؟",
        a: "نوفر كثافات تبدأ من D60 إلى D120 حسب مستوى الصلابة المطلوب.",
      },
    ],
  },
  {
    slug: "raqaiq-pet",
    nameFr: "Paillettes PET (Polyéthylène téréphtalate recyclé)",
    titleAr: "رقائق الـ PET (Paillettes PET)",
    family: "ouate",
    stage: "semi-fini",
    customAvailable: true,
    contactGroup: "fibre",
    description: {
      commercial:
        "رقائق بولي إيثيلين تيريفثالات (PET) ناتجة عن تكسير وغسيل زجاجات PET المعاد تدويرها، وهي المادة الخام الأساسية لإنتاج ألياف البوليستر والمواد البلاستيكية المعاد تصنيعها. ننتجها بنقاء استثنائي يصل إلى 99.9٪، مع لونين رئيسيين: شفافة (Incolore) وبيضاء (Blanc) ملائمة لمختلف تطبيقات الصناعة. تُعدّ المادة الأم لخطوط إنتاج الألياف، الخيوط الصناعية، وصناعات التعبئة والتغليف.",
      technical:
        "المادة: بولي إيثيلين تيريفثالات (Polyéthylène téréphtalate / PET) معاد تدويره من زجاجات PET.\nنسبة النقاء: 99.9٪ خالية من الملوثات والشوائب.\naللزوجة (IV): من 0.72 إلى 0.84 dl/g حسب الطلب والتطبيق.\nالرطوبة: أقل من 1٪.\nالألوان المتوفرة: شفاف (Incolore / Transparent)، أبيض (Blanc).\nالحجم (Taille): من 8 إلى 14 مم (قياسي).\nالكثافة المكدسة: من 300 إلى 450 كغ/م³.\nالمصدر: زجاجات PET معاد تدويرها ومعالجتها وفق معايير الجودة الصناعية.",
      usage:
        "خطوط إنتاج ألياف البوليستر (Fibre polyester)، مصانع الخيوط الصناعية (Fils texturés)، صناعة تعبئة وتغليف PET المعاد تدويرها، تصنيع الألواح والصفائح البلاستيكية، مصانع حبيبات PET للقولبة (Pellets / Granulés PET)، مصانع البلاستيك والتدوير الصناعي المحلية والإقليمية.",
    },
    variants: [
      { label: "اللون (Couleur)", options: ["شفاف (Incolore)", "أبيض (Blanc)"] },
      { label: "الحجم (Taille)", options: ["8 مم", "10 مم", "12 مم", "14 مم", "حسب الطلب"] },
      { label: "اللزوجة (IV)", options: ["0.72 dl/g", "0.76 dl/g", "0.80 dl/g", "0.84 dl/g"] },
      { label: "التغليف", options: ["أكياس Big Bag (1000 كغ)", "أكياس 25 كغ"] },
    ],
    attributes: [
      { label: "مكان الصنع", value: "الجزائر" },
      { label: "المادة", value: "PET معاد تدويره (rPET)" },
      { label: "نسبة النقاء", value: "99.9٪" },
      { label: "الاستدامة", value: "منتج صديق للبيئة 100٪ مواد معاد تدويرها" },
      { label: "التخصيص", value: "اللون، الحجم، اللزوجة" },
    ],
    packaging: [
      { label: "التغليف الكبير", value: "أكياس Big Bag سعة 1000 كغ" },
      { label: "التغليف الصغير", value: "أكياس مخيطة 25 كغ" },
      { label: "الشحن", value: "تحميل مباشر على شاحنات المصنع لجميع الولايات" },
    ],
    trust: {
      moq: "1 طن",
      responseTime: DEFAULT_RESPONSE,
      leadTime: "3 إلى 7 أيام",
    },
    badges: SEMI_FINI_BADGES,
    faq: [
      {
        q: "ما المقصود برقائق الـ PET وكيف تُنتج؟",
        a: "رقائق PET هي شرائح صغيرة ناتجة عن عملية تكسير (Broyage) وغسيل وفرز زجاجات البلاستيك PET المستعملة. يتم تنظيفها وتجفيفها للحصول على مادة خام نقية وجاهزة لإعادة التصنيع في خطوط إنتاج الألياف والبلاستيك.",
      },
      {
        q: "ما الفرق بين الرقائق الشفافة والبيضاء؟",
        a: "الرقائق الشفافة (Incolore) مصدرها زجاجات المياه الشفافة وتعطي ألياف بلون طبيعي قابل للصباغة بكل الألوان. الرقائق البيضاء مناسبة لبعض التطبيقات الصناعية كالألواح والصفائح البيضاء أو الألياف الفاتحة.",
      },
      {
        q: "ما هي قيمة اللزوجة (IV) المناسبة لإنتاج الألياف؟",
        a: "لإنتاج ألياف البوليستر يُنصح بلزوجة IV من 0.72 إلى 0.80 dl/g. أما القيم الأعلى (0.80–0.84) فهي للتطبيقات التي تتطلب خيوطاً أو مواد أكثر صلابة ومتانة.",
      },
      {
        q: "هل يمكن الحصول على كميات بالأطنان والتعاقد المنتظم؟",
        a: "نعم، لدينا طاقة إنتاجية تلبي احتياجات المصانع بكميات منتظمة. يُرجى التواصل مع فريقنا للاتفاق على الكميات والتسليمات الدورية.",
      },
      {
        q: "هل الرقائق مناسبة لمعايير الجودة الصناعية؟",
        a: "نعم، تخضع الرقائق لعملية غسيل وفرز ومراقبة جودة صارمة لضمان نقاء 99.9٪ وخلوّها من الملوثات، مما يجعلها مناسبة لأكثر خطوط الإنتاج حساسية.",
      },
    ],
  },
  {
    slug: "sifflet",
    nameFr: "Bande de bordure et galon pour matelas (Sifflet)",
    titleAr: "شريط إحكام الحواف (السفيفة)",
    family: "ouate",
    stage: "semi-fini",
    customAvailable: true,
    contactGroup: "final",
    description: {
      commercial:
        "شريط تقوية وإحكام الحواف (السفيفة / Galon de matelas) المخصص لخياطة وإغلاق حواف المراتب والوسائد. يُضفي متانة ميكانيكية استثنائية لدرزات المراتب ويمنحها تشطيباً جمالياً أنيقاً واحترافياً.",
      technical:
        "المادة: خيوط بوليستر منسوجة عالية المتانة ومقاومة للشد والاهتراء.\nالعرض القياسي: 30 مم إلى 42 مم.\nالألوان: أبيض، بيج، رمادي، وألوان مخصصة بتصاميم سادة ومخططة.\nالاستخدام: لماكينات حياكة وإغلاق حواف المراتب الأوتوماتيكية ونصف الأوتوماتيكية.",
      usage:
        "مصانع المراتب الإسفنجية والنوابض، ورشات تجديد وخياطة المفروشات، ومصانع الأغطية والوسائد.",
    },
    variants: [
      { label: "العرض", options: ["30 مم", "35 مم", "40 مم", "42 مم"] },
      { label: "اللون والتصميم", options: ["أبيض كلاسيكي", "مخطط", "ألوان خاصة"] },
      { label: "طول اللفة", options: ["100 متر", "200 متر", "حسب الطلب"] },
    ],
    attributes: [
      { label: "مكان الصنع", value: "الجزائر" },
      { label: "المادة", value: "بوليستر منسوج عالي المقاومة" },
      { label: "الاستخدام", value: "إغلاق وتقوية حواف المراتب" },
      { label: "التوافق", value: "مناسب لكافة ماكينات خياطة الحواف (Bordeuses)" },
    ],
    packaging: [
      { label: "التغليف", value: "بكرات / لفائف في كراتين محكمة" },
      { label: "التسليم", value: "شحن سريع لكافة الولايات" },
    ],
    trust: {
      moq: "بالكرتون (للمصانع والورشات)",
      responseTime: DEFAULT_RESPONSE,
      leadTime: "2 إلى 5 أيام",
    },
    badges: SEMI_FINI_BADGES,
    faq: [
      {
        q: "هل يتوافق الشريط مع ماكينات الحياكة الأوتوماتيكية للمراتب؟",
        a: "نعم، مصمم خصيصاً ليتحمل سرعات ماكينات إغلاق المراتب دون تمزق أو انثناء غير منتظم.",
      },
      {
        q: "هل تتوفر ألوان ونقوش مختلفة؟",
        a: "نعم، نوفر تشكيلة واسعة من الألوان السادة والمخططة المتناسقة مع أقمشة المراتب.",
      },
    ],
  },
];

export const PRODUCTS: Product[] = RAW_PRODUCTS.map((product) => ({
  ...product,
  badges: product.stage === "fini" ? ALL_BADGES : SEMI_FINI_BADGES,
}));

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getSimilarProducts(current: Product, count = 4): Product[] {
  const sameFamily = PRODUCTS.filter(
    (p) => p.slug !== current.slug && p.family === current.family
  );
  const others = PRODUCTS.filter(
    (p) => p.slug !== current.slug && p.family !== current.family
  );
  return [...sameFamily, ...others].slice(0, count);
}

export function getLocalizedProduct(product: Product, locale: Locale): Product {
  if (locale === "ar") return product;
  const tr = PRODUCT_TRANSLATIONS[product.slug]?.[locale];
  if (!tr) return product;
  return {
    ...product,
    titleAr: tr.title,
    description: tr.description,
    variants: tr.variants,
    faq: tr.faq,
  };
}

export function getLocalizedProducts(locale: Locale): Product[] {
  if (locale === "ar") return PRODUCTS;
  return PRODUCTS.map((p) => getLocalizedProduct(p, locale));
}
