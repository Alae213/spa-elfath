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
    slug: "couette-satinee",
    nameFr: "Couette en fibre polyester, tissu satiné",
    titleAr: "لحاف ساتان (Couette satinée)",
    family: "final",
    stage: "fini",
    customAvailable: true,
    contactGroup: "final",
    description: {
      commercial:
        "لحاف دافئ وخفيف بجودة عالية وقماش ساتان (Tissu satiné) ناعم الملمس بلمعان أنيق، متوفر بوزن 250 غ و300 غ. يناسب محلات المفروشات الراقية والفنادق وتجهيز العرائس، ويتوفر بمقاس شخص واحد (1 place) وشخصين (2 places) ومقاسات خاصة بجميع الألوان.",
      technical:
        "القماش: Tissu satiné (جودة عالية).\nالوزن (Grammage): 250 غ/م² و300 غ/م².\nالحشو: ألياف بوليستر (Fibre polyester).\nالمقاسات: 1 place (160×220 سم)، 2 places (220×240 سم)، ومقاسات خاصة.",
      usage:
        "غرف النوم المنزلية، الفنادق، تجهيز العرائس (Trousseau)، محلات المفروشات، التوزيع بالجملة والتصدير.",
    },
    variants: [
      { label: "الوزن (Grammage)", options: ["250 غ", "300 غ"] },
      { label: "المقاس (Taille)", options: ["1 place", "2 places", "مقاس خاص"] },
      { label: "اللون (Couleur)", options: ["جميع الألوان"] },
    ],
    attributes: [
      { label: "مكان الصنع", value: "الجزائر" },
      { label: "القماش", value: "ساتان (Tissu satiné)" },
      { label: "الحشو", value: "ألياف بوليستر" },
      { label: "التخصيص", value: "مقاس ولون ووزن" },
      { label: "الاستخدام", value: "منزلي وفندقي" },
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
        q: "ما الأوزان المتوفرة للحاف الساتان؟",
        a: "يتوفر بوزن 250 غ و300 غ، بملمس ناعم ولمعان أنيق.",
      },
      {
        q: "هل تتوفر مقاسات خاصة؟",
        a: "نعم، نصنّع أي مقاس حسب الطلب بالإضافة إلى 1 place و2 places.",
      },
      {
        q: "هل يمكن وضع علامتنا على الغلاف؟",
        a: "نعم، بنظام White label.",
      },
    ],
  },
  {
    slug: "couette-chinee",
    nameFr: "Couette en fibre polyester, tissu chiné",
    titleAr: "لحاف شيني (Couette chinée)",
    family: "final",
    stage: "fini",
    customAvailable: true,
    contactGroup: "final",
    description: {
      commercial:
        "لحاف اقتصادي عملي بقماش Tissu chiné بوزن 180 غ، مخصص للكميات الكبيرة والأسعار التنافسية دون التنازل عن الدفء والخفة. متوفر بمقاس شخص واحد (1 place) وشخصين (2 places) وبجميع الألوان، وهو خيار رابح لتجار الجملة والإقامات.",
      technical:
        "القماش: Tissu chiné (جودة اقتصادية).\nالوزن (Grammage): 180 غ/م².\nالحشو: ألياف بوليستر (Fibre polyester).\nالمقاسات: 1 place (160×220 سم)، 2 places (220×240 سم)، ومقاسات خاصة.",
      usage:
        "الإقامات الجامعية، المبيتات، البيع بالجملة والأسواق الشعبية، الفنادق الاقتصادية، التصدير.",
    },
    variants: [
      { label: "الوزن (Grammage)", options: ["180 غ"] },
      { label: "المقاس (Taille)", options: ["1 place", "2 places", "مقاس خاص"] },
      { label: "اللون (Couleur)", options: ["جميع الألوان"] },
    ],
    attributes: [
      { label: "مكان الصنع", value: "الجزائر" },
      { label: "القماش", value: "Tissu chiné" },
      { label: "الحشو", value: "ألياف بوليستر" },
      { label: "التخصيص", value: "مقاس ولون وتغليف" },
      { label: "الفئة", value: "اقتصادي للكميات الكبيرة" },
    ],
    packaging: [
      { label: "التغليف الفردي", value: "كيس بلاستيكي PE أو كيس بسحّاب PVC" },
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
        q: "ما الفرق بين لحاف شيني ولحاف ساتان؟",
        a: "لحاف شيني بقماش Tissu chiné ووزن 180 غ وهو موجه للأسعار الاقتصادية والكميات الكبيرة، بينما لحاف ساتان بقماش ناعم لامع ووزن 250 أو 300 غ.",
      },
      {
        q: "ما الألوان المتوفرة؟",
        a: "جميع الألوان حسب الطلب.",
      },
      {
        q: "هل يتوفر بمقاسات خاصة؟",
        a: "نعم، يمكن تصنيع مقاسات مخصصة للكميات.",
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
    slug: "oreiller-or-drwhite",
    nameFr: "Oreiller OR-DRWhite en fibre polyester",
    titleAr: "وسادة بيضاء اقتصادية",
    family: "final",
    stage: "fini",
    customAvailable: true,
    contactGroup: "final",
    description: {
      commercial:
        "وسادة بيضاء اقتصادية (OR-DRWhite) بحشو ألياف البوليستر (Fibre polyester)، مصممة للحجم والكميات الكبيرة والأسعار التنافسية. متوفرة بجميع المقاسات والأوزان وحسب الطلب، مع إمكانية التغليف بعلامة العميل.",
      technical:
        "النوع: OR-DRWhite.\nالحشو: ألياف بوليستر (Fibre polyester).\nالغلاف: قماش أبيض اقتصادي.\nالمقاسات: جميع المقاسات مثل 50×70 سم، والأوزان حسب الطلب.",
      usage:
        "الإقامات الجامعية، المبيتات، المستشفيات، التوزيع بالجملة، التصدير بكميات كبيرة.",
    },
    variants: [
      { label: "المقاس", options: ["50×70 سم", "جميع المقاسات"] },
      { label: "الوزن", options: ["جميع الأوزان حسب الطلب"] },
    ],
    attributes: [
      { label: "مكان الصنع", value: "الجزائر" },
      { label: "المرجع", value: "OR-DRWhite" },
      { label: "الحشو", value: "ألياف بوليستر" },
      { label: "التخصيص", value: "مقاس ووزن وغلاف" },
      { label: "العلامة", value: "علامتنا أو White label" },
    ],
    packaging: [
      { label: "التغليف الفردي", value: "كيس PE لكل وسادة" },
      { label: "الشحن", value: "كرتون ضغط للتصدير" },
    ],
    trust: {
      moq: "100 قطعة",
      responseTime: DEFAULT_RESPONSE,
      leadTime: "3 إلى 7 أيام",
    },
    badges: ALL_BADGES,
    faq: [
      {
        q: "لمن تناسب وسادة OR-DRWhite؟",
        a: "هي وسادة بيضاء اقتصادية مخصصة للكميات الكبيرة والموزعين والإقامات.",
      },
      {
        q: "هل يمكن طلب وزن ومقاس خاصين؟",
        a: "نعم، جميع المقاسات والأوزان متاحة.",
      },
      {
        q: "هل توفرون علامة بيضاء؟",
        a: "نعم.",
      },
    ],
  },
  {
    slug: "oreiller-or-tissu-blgc",
    nameFr: "Oreiller OR-Tissu-BLGC en fibre polyester",
    titleAr: "وسادة بقماش بلجيكي عالي الجودة ",
    family: "final",
    stage: "fini",
    customAvailable: true,
    contactGroup: "final",
    description: {
      commercial:
        "وسادة بقماش عالي الجودة (OR-Tissu-BLGC) وحشو ألياف بوليستر مريح ومتوازن، تمنح مظهرًا فخمًا ومتانة أعلى للاستخدام الفندقي والمنزلي. متوفرة بجميع المقاسات والأوزان وحسب الطلب.",
      technical:
        "النوع: OR-Tissu-BLGC.\nالحشو: ألياف بوليستر عالية الانتفاخ.\nالغلاف: قماش عالي الجودة (Tissu BLGC).\nالمقاسات: جميع المقاسات مثل 50×70 سم، والأوزان حسب الطلب.",
      usage:
        "الفنادق ودور الضيافة، غرف النوم المنزلية، محلات المفروشات، التوزيع بالجملة.",
    },
    variants: [
      { label: "المقاس", options: ["50×70 سم", "جميع المقاسات"] },
      { label: "الوزن", options: ["جميع الأوزان حسب الطلب"] },
    ],
    attributes: [
      { label: "مكان الصنع", value: "الجزائر" },
      { label: "المرجع", value: "OR-Tissu-BLGC" },
      { label: "الغلاف", value: "قماش عالي الجودة (Tissu BLGC)" },
      { label: "التخصيص", value: "مقاس ووزن وتغليف" },
      { label: "العلامة", value: "علامتنا أو White label" },
    ],
    packaging: [
      { label: "التغليف الفردي", value: "كيس PE أو كيس بسحّاب لكل وسادة" },
      { label: "الشحن", value: "كرتون ضغط للتصدير" },
    ],
    trust: {
      moq: "100 قطعة",
      responseTime: DEFAULT_RESPONSE,
      leadTime: "3 إلى 7 أيام",
    },
    badges: ALL_BADGES,
    faq: [
      {
        q: "ما الذي يميز وسادة OR-Tissu-BLGC؟",
        a: "تتميز بغلاف قماش عالي الجودة (BLGC) يمنح مظهرًا أفضل ومتانة أكبر مقارنة بالوسادة الاقتصادية.",
      },
      {
        q: "هل تصلح للفنادق؟",
        a: "نعم، هي خيار مناسب جدًا للفنادق ومحلات المفروشات.",
      },
      {
        q: "هل يمكن طلب وزن ومقاس خاصين؟",
        a: "نعم، حسب الطلب.",
      },
    ],
  },
  {
    slug: "oreiller-visco",
    nameFr: "Oreiller Visco en mousse viscoélastique",
    titleAr: "وسادة فيسكو (Oreiller Visco)",
    family: "final",
    stage: "fini",
    customAvailable: true,
    contactGroup: "final",
    description: {
      commercial:
        "وسادة من إسفنج الفيسكو إيلاستيك المرن (Mousse viscoélastique / mémoire de forme) تتشكل حسب انحناءات الرأس والرقبة لتوفير دعم مريح وراحة أعلى أثناء النوم. مغطاة بقماش عالي الجودة ومتوفرة بمقاسات وأوزان حسب الطلب.",
      technical:
        "النوع: OR-Visco-BLGC.\nالحشو: إسفنج فيسكو إيلاستيك (Mousse viscoélastique).\nالغلاف: قماش عالي الجودة قابل للتهوية.\nالمقاسات: 50×70 سم أو مقاسات خاصة حسب الطلب.",
      usage:
        "غرف النوم الراقية، الفنادق، الاستخدام المريح للرقبة والظهر، محلات المفروشات.",
    },
    variants: [
      { label: "المقاس", options: ["50×70 سم", "جميع المقاسات"] },
      { label: "الكثافة", options: ["إسفنج Visco حسب الطلب"] },
    ],
    attributes: [
      { label: "مكان الصنع", value: "الجزائر" },
      { label: "المادة", value: "إسفنج فيسكو إيلاستيك (Visco)" },
      { label: "الغلاف", value: "قماش عالي الجودة (BLGC)" },
      { label: "التخصيص", value: "مقاس وكثافة وتغليف" },
      { label: "العلامة", value: "علامتنا أو White label" },
    ],
    packaging: [
      { label: "التغليف الفردي", value: "كيس PE أو كيس بسحّاب" },
      { label: "الشحن", value: "كرتون تجميع" },
    ],
    trust: {
      moq: "50 قطعة",
      responseTime: DEFAULT_RESPONSE,
      leadTime: "5 إلى 10 أيام",
    },
    badges: ALL_BADGES,
    faq: [
      {
        q: "ما ميزة وسادة الفيسكو (Visco)؟",
        a: "إسفنج الفيسكو يتشكل على الرأس والرقبة ويوزع الضغط بالتساوي، مما يوفر راحة ودعمًا أعلى من الوسائد العادية.",
      },
      {
        q: "هل الغطاء قابل للإزالة أو التخصيص؟",
        a: "نعم، يمكن تخصيص القماش والتغليف حسب الطلب.",
      },
      {
        q: "هل توفرون علامة بيضاء؟",
        a: "نعم.",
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
      {
        q: "ما الفرق بينها وبين Mousse HR؟",
        a: "ألواح إسفنج الراحة تغطي الكثافات العادية، أما HR فهو بمرونة وتحمّل أعلى.",
      },
    ],
  },
  {
    slug: "mousse-hr",
    nameFr: "Mousse HR (haute résilience)",
    titleAr: "إسفنج HR (Mousse HR)",
    family: "foam",
    stage: "semi-fini",
    customAvailable: true,
    contactGroup: "mousse",
    description: {
      commercial:
        "إسفنج عالي المرونة (HR) يحتفظ بشكله مع الاستعمال اليومي الطويل ويعطي دعمًا وراحة أفضل من الإسفنج العادي. اختيار مثالي للمراتب الراقية وللمقاعد التي تتحمل الاستخدام الكثيف. متوفر ككتل أو مقصوص حسب الطلب.",
      technical:
        "الكثافة: من 30 إلى 40 كغ/م³ عادةً.\nالخاصية: مرونة عالية (Résilience) وتحمّل للانضغاط المتكرر.\nالأشكال: كتل أو قطع مقصوصة حسب الطلب.",
      usage: "مراتب الفنادق والمراتب الراقية، مقاعد الأرائك والمكاتب، الاستعمال الطبي.",
    },
    variants: [
      { label: "الشكل", options: ["كتلة (Bloc)", "قطع مقصوصة"] },
      { label: "الكثافة", options: ["حسب الطلب (30–40 كغ/م³)"] },
      { label: "الأبعاد", options: ["حسب الطلب"] },
    ],
    attributes: [
      { label: "مكان الصنع", value: "الجزائر" },
      { label: "المادة", value: "بولي يوريثان عالي المرونة" },
      { label: "الكثافة", value: "30–40 كغ/م³" },
      { label: "التخصيص", value: "أبعاد وكثافة" },
    ],
    packaging: [
      { label: "التغليف", value: "فيلم تمدد PE" },
      { label: "الشحن", value: "تحميل مباشر على شاحنة" },
    ],
    trust: {
      moq: "5 م³",
      responseTime: DEFAULT_RESPONSE,
      leadTime: "3 إلى 7 أيام",
    },
    badges: ALL_BADGES,
    faq: [
      {
        q: "ما معنى HR؟",
        a: "Haute résilience، أي مرونة عالية تعيد الإسفنج لشكله بعد الضغط.",
      },
      {
        q: "متى أختاره بدل الإسفنج العادي؟",
        a: "عند الحاجة لعمر أطول وراحة أعلى، خاصة في المراتب والمقاعد.",
      },
      {
        q: "هل يتوفر مقصوصًا حسب المقاس؟",
        a: "نعم.",
      },
    ],
  },
  {
    slug: "mousse-technique",
    nameFr: "Mousse technique (filtration, automobile)",
    titleAr: "الإسفنج التقني (Mousse technique)",
    family: "foam",
    stage: "semi-fini",
    customAvailable: true,
    contactGroup: "mousse",
    description: {
      commercial:
        "إسفنج بمواصفات تقنية للصناعة: ترشيح الهواء والسوائل، وتبطين مقاعد السيارات، والعزل الصوتي، وإحكام الغلق. نقصّه بالأبعاد والأشكال التي يطلبها مصنعك.",
      technical:
        "نوع الترشيح (Filtration): إسفنج بخلايا مفتوحة (Cellules ouvertes).\nنوع السيارات (Automobile): كثافات عالية للمقاعد والتبطين والعزل.\nالقص: حسب الرسم أو العينة المقدمة.",
      usage:
        "مرشحات الهواء والمياه، مقاعد المركبات، العزل الصوتي للآلات والمصانع، الحشوات ومنع تسرب الهواء والماء.",
    },
    variants: [
      { label: "التطبيق", options: ["ترشيح (Filtration)", "سيارات (Automobile)", "عزل صوتي"] },
      { label: "الكثافة", options: ["حسب الطلب"] },
      { label: "الشكل", options: ["حسب الرسم"] },
    ],
    attributes: [
      { label: "مكان الصنع", value: "الجزائر" },
      { label: "المادة", value: "بولي يوريثان" },
      { label: "التخصيص", value: "شكل وكثافة وسماكة" },
      { label: "المستهلكون", value: "مصانع السيارات والمعدات" },
    ],
    packaging: [{ label: "التغليف", value: "أكياس PE أو كرتون" }],
    trust: {
      moq: "حسب المشروع",
      responseTime: DEFAULT_RESPONSE,
      leadTime: "7 إلى 15 يومًا",
    },
    badges: ALL_BADGES,
    faq: [
      {
        q: "هل تقصون حسب الرسم؟",
        a: "نعم، حسب الرسم أو العينة.",
      },
      {
        q: "هل تصلح للعزل الصوتي؟",
        a: "نعم، حسب الكثافة المختارة.",
      },
      {
        q: "ما الكمية الدنيا؟",
        a: "تُحدد حسب المشروع.",
      },
    ],
  },
  {
    slug: "mousse-rigide",
    nameFr: "Mousse rigide polyuréthane (isolation, panneaux)",
    titleAr: "الإسفنج الصلب (Mousse rigide)",
    family: "foam",
    stage: "semi-fini",
    customAvailable: true,
    contactGroup: "mousse",
    description: {
      commercial:
        "إسفنج بولي يوريثان صلب بكثافة عالية يُستخدم كلبّ عازل في ألواح الساندويتش (Panneaux sandwich) وفي غرف التبريد والعزل الحراري. جودة منتظمة وكميات منتظمة للمصانع.",
      technical:
        "المادة: بولي يوريثان صلب (PUR).\nالكثافة: من 35 إلى 45 كغ/م³ عادةً.\nالأشكال: كتل أو ألواح مقصوصة.\nالخاصية: عزل حراري عالٍ.",
      usage:
        "ألواح الساندويتش للأسقف والواجهات (Toiture, Bardage)، غرف التبريد (Chambres froides)، عزل الأنابيب والخزانات.",
    },
    variants: [
      { label: "الكثافة", options: ["حسب الطلب (35–45 كغ/م³)"] },
      { label: "الشكل", options: ["كتل", "ألواح"] },
      { label: "السماكة", options: ["حسب الطلب"] },
    ],
    attributes: [
      { label: "مكان الصنع", value: "الجزائر" },
      { label: "المادة", value: "بولي يوريثان صلب (PUR)" },
      { label: "التخصيص", value: "كثافة وأبعاد" },
      { label: "المستهلكون", value: "مصانع الألواح وغرف التبريد" },
    ],
    packaging: [{ label: "التغليف", value: "فيلم PE على منصة" }],
    trust: {
      moq: "5 م³",
      responseTime: DEFAULT_RESPONSE,
      leadTime: "5 إلى 10 أيام",
    },
    badges: ALL_BADGES,
    faq: [
      {
        q: "ما استخدامات الإسفنج الصلب؟",
        a: "العزل الحراري ولب الألواح الساندويتش.",
      },
      {
        q: "هل تقصون الألواح حسب السماكة؟",
        a: "نعم.",
      },
      {
        q: "ما الكثافة المناسبة للألواح؟",
        a: "نحدد الكثافة حسب المشروع، تواصل مع فريق المبيعات.",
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
