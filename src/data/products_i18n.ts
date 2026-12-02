import type { Locale } from "@/i18n/config";
import type { Product } from "./products";

export interface ProductTranslation {
  title: string;
  description: {
    commercial: string;
    technical: string;
    usage: string;
  };
  variants: { label: string; options: string[] }[];
  faq: { q: string; a: string }[];
}

export const PRODUCT_TRANSLATIONS: Record<
  string,
  Record<Exclude<Locale, "ar">, ProductTranslation>
> = {
  "matelas-roule": {
    fr: {
      title: "Matelas roulé (en mousse)",
      description: {
        commercial:
          "Matelas compressé sous vide et roulé pour optimiser le transport et le stockage tout en conservant sa qualité et son confort après ouverture. Disponible en plusieurs densités et revêtements (Bordi, Tissu Local, Tissu BLGC), toutes tailles et couleurs.",
        technical:
          "Âme : mousse polyuréthane selon la densité demandée.\nRevêtements : Bordi (économique sans ouate), Tissu Local (avec ouate), Tissu BLGC (haute qualité avec ouate).\nDimensions : 1 place (90×190 cm), 2 places (140×190 cm), Baby (60×120 cm) et sur mesure.\nÉpaisseur : 10 à 25 cm.",
        usage:
          "Exportation (Tunisie, Libye, Mauritanie, Afrique de l'Ouest), distributeurs et grossistes, magasins de literie, chambres à coucher et résidences.",
      },
      variants: [
        { label: "Densité", options: ["Sur demande"] },
        { label: "Revêtement", options: ["Bordi", "Tissu Local", "Tissu BLGC"] },
        { label: "Taille", options: ["1 place", "2 places", "Baby", "Sur mesure"] },
        { label: "Couleur", options: ["Toutes couleurs"] },
      ],
      faq: [
        {
          q: "Quel est l'avantage du matelas roulé ?",
          a: "Compressé et roulé sous vide, il réduit considérablement le volume de transport et de stockage, idéal pour l'export et les grandes quantités.",
        },
        {
          q: "Quelle différence entre Bordi, Tissu Local et Tissu BLGC ?",
          a: "Bordi est un revêtement économique sans ouate. Tissu Local inclut une couche d'ouate. Tissu BLGC offre une finition haut de gamme avec ouate.",
        },
        {
          q: "Proposez-vous la fabrication en marque blanche (White label) ?",
          a: "Oui, nous fabriquons en OEM et en marque blanche selon vos dimensions et densités.",
        },
      ],
    },
    en: {
      title: "Rolled Mattress (Polyurethane Foam)",
      description: {
        commercial:
          "Vacuum-compressed and rolled mattress engineered to minimize shipping and storage volume while restoring full comfort after unrolling. Available in custom densities and covers (Bordi, Tissu Local, Tissu BLGC).",
        technical:
          "Core: Polyurethane foam in custom densities.\nCovers: Bordi (standard without wadding), Tissu Local (with wadding), Tissu BLGC (premium with wadding).\nSizes: Single (90×190 cm), Double (140×190 cm), Baby (60×120 cm), custom.\nThickness: 10 to 25 cm.",
        usage:
          "Long-distance shipping and export, wholesalers and distributors, bedding stores, residential bedrooms and dormitories.",
      },
      variants: [
        { label: "Density", options: ["Custom"] },
        { label: "Cover", options: ["Bordi", "Tissu Local", "Tissu BLGC"] },
        { label: "Size", options: ["Single (1p)", "Double (2p)", "Baby", "Custom"] },
        { label: "Color", options: ["All colors"] },
      ],
      faq: [
        {
          q: "Why choose a rolled mattress?",
          a: "Vacuum compression drastically cuts freight and warehousing costs, making it ideal for wholesale and export.",
        },
        {
          q: "Do you offer OEM / White label manufacturing?",
          a: "Yes, we manufacture under your brand with custom dimensions and foam densities.",
        },
      ],
    },
    cn: {
      title: "卷装海绵床垫 (Matelas roulé)",
      description: {
        commercial:
          "采用真空压缩卷装工艺的聚氨酯海绵床垫，大幅节省运输与仓储空间，拆封后迅速回弹并保持舒适支撑。提供多种密度与面料选择。",
        technical:
          "内芯：定制密度聚氨酯海绵。\n面料：Bordi（经济款）、Tissu Local（含絮棉）、Tissu BLGC（高端絮棉面料）。\n尺寸：单人（90×190 cm）、双人（140×190 cm）、婴儿床（60×120 cm）及定制尺寸。\n厚度：10–25 cm。",
        usage: "长途运输与出口、批发商与经销商、家具卖场、家用及宿舍。",
      },
      variants: [
        { label: "密度", options: ["按需定制"] },
        { label: "面料", options: ["Bordi", "Tissu Local", "Tissu BLGC"] },
        { label: "尺寸", options: ["单人", "双人", "婴儿", "定制"] },
        { label: "颜色", options: ["全色系"] },
      ],
      faq: [
        {
          q: "卷装床垫有什么优势？",
          a: "真空压缩卷装可大幅降低海运与仓储成本，特别适合大批量批发与出口。",
        },
        {
          q: "是否支持 OEM 贴牌生产？",
          a: "支持，我们可根据您的品牌、尺寸和海绵密度要求进行贴牌定制。",
        },
      ],
    },
  },
  "matelas-ouvert": {
    fr: {
      title: "Matelas ouvert (en mousse)",
      description: {
        commercial:
          "Matelas non compressé, livré dans son format complet prêt pour l'exposition en magasin ou l'équipement immédiat des hôtels et foyers. Disponible en plusieurs densités et tissus.",
        technical:
          "Âme : mousse polyuréthane.\nRevêtements : Bordi, Tissu Local, Tissu BLGC.\nDimensions : 1 place (90×190 cm), 2 places (140×190 cm), Baby (60×120 cm), sur mesure.\nÉpaisseur : 10 à 25 cm.",
        usage: "Magasins de literie, hôtels, résidences universitaires, hôpitaux et foyers.",
      },
      variants: [
        { label: "Densité", options: ["Sur demande"] },
        { label: "Revêtement", options: ["Bordi", "Tissu Local", "Tissu BLGC"] },
        { label: "Taille", options: ["1 place", "2 places", "Baby", "Sur mesure"] },
        { label: "Couleur", options: ["Toutes couleurs"] },
      ],
      faq: [
        {
          q: "Quelle différence entre matelas ouvert et roulé ?",
          a: "Le matelas ouvert est livré prêt à l'emploi sans compression, idéal pour l'exposition directe en boutique.",
        },
        {
          q: "Fabriquez-vous des dimensions spéciales pour hôtels ?",
          a: "Oui, toutes dimensions et densités sur commande.",
        },
      ],
    },
    en: {
      title: "Open Mattress (Polyurethane Foam)",
      description: {
        commercial:
          "Uncompressed, full-form mattress ready for immediate showroom display or hotel and home installation. Available in multiple densities and fabrics.",
        technical:
          "Core: Polyurethane foam.\nCovers: Bordi, Tissu Local, Tissu BLGC.\nSizes: Single, Double, Baby, and custom dimensions.\nThickness: 10 to 25 cm.",
        usage: "Retail showrooms, hotels, student residences, hospitals, and homes.",
      },
      variants: [
        { label: "Density", options: ["Custom"] },
        { label: "Cover", options: ["Bordi", "Tissu Local", "Tissu BLGC"] },
        { label: "Size", options: ["Single (1p)", "Double (2p)", "Baby", "Custom"] },
        { label: "Color", options: ["All colors"] },
      ],
      faq: [
        {
          q: "What is the difference between open and rolled mattresses?",
          a: "Open mattresses arrive uncompressed and ready for immediate showroom display or use.",
        },
      ],
    },
    cn: {
      title: "常规平铺海绵床垫 (Matelas ouvert)",
      description: {
        commercial:
          "非压缩常规平铺床垫，到货即可直接展厅陈列或酒店、家庭使用。提供多种海绵密度及面料选择。",
        technical:
          "内芯：聚氨酯海绵。\n面料：Bordi、Tissu Local、Tissu BLGC。\n尺寸：单人、双人、婴儿床及定制。\n厚度：10–25 cm。",
        usage: "家具展厅直陈、酒店、学生公寓、医院及家庭卧室。",
      },
      variants: [
        { label: "密度", options: ["按需定制"] },
        { label: "面料", options: ["Bordi", "Tissu Local", "Tissu BLGC"] },
        { label: "尺寸", options: ["单人", "双人", "婴儿", "定制"] },
        { label: "颜色", options: ["全色系"] },
      ],
      faq: [
        {
          q: "平铺床垫与卷装床垫的区别是什么？",
          a: "平铺床垫未经压缩，收货后无需等待回弹即可直接展示或使用。",
        },
      ],
    },
  },
  "matelas-a-ressorts": {
    fr: {
      title: "Matelas à ressorts",
      description: {
        commercial:
          "Matelas à ressorts combinant le maintien équilibré des ressorts métalliques et le confort des couches de mousse polyuréthane et d'ouate. Conçu pour un usage intensif.",
        technical:
          "Structure : ressorts métalliques + couches de mousse polyuréthane.\nRevêtements : Tissu Local ou Tissu BLGC avec ouate.\nTailles : 1 place, 2 places et sur mesure.",
        usage: "Hôtels, maisons d'hôtes, chambres à coucher, distributeurs.",
      },
      variants: [
        { label: "Revêtement", options: ["Tissu Local", "Tissu BLGC"] },
        { label: "Taille", options: ["1 place", "2 places", "Sur mesure"] },
        { label: "Couleur", options: ["Toutes couleurs"] },
      ],
      faq: [
        {
          q: "Convient-il à l'hôtellerie ?",
          a: "Oui, il offre une excellente durabilité et un soutien adapté à un usage hôtelier intensif.",
        },
      ],
    },
    en: {
      title: "Spring Mattress",
      description: {
        commercial:
          "Spring mattress combining balanced coil support with comfortable polyurethane foam and wadding layers, engineered for intensive daily use in homes and hotels.",
        technical:
          "Structure: Metal spring core reinforced with polyurethane foam layers.\nCovers: Tissu Local or Tissu BLGC with wadding.\nSizes: Single, Double, and custom.",
        usage: "Hotels, guesthouses, residential bedrooms, retail & export.",
      },
      variants: [
        { label: "Cover", options: ["Tissu Local", "Tissu BLGC"] },
        { label: "Size", options: ["Single (1p)", "Double (2p)", "Custom"] },
        { label: "Color", options: ["All colors"] },
      ],
      faq: [
        {
          q: "Is it suitable for hotels?",
          a: "Yes, its reinforced spring structure provides lasting stability and comfort for hospitality use.",
        },
      ],
    },
    cn: {
      title: "弹簧床垫 (Matelas à ressorts)",
      description: {
        commercial:
          "结合金属弹簧均衡支撑与聚氨酯海绵、絮棉舒适层的弹簧床垫，专为家庭及酒店高频使用而设计。",
        technical:
          "结构：金属弹簧内芯+聚氨酯海绵舒适层。\n面料：Tissu Local 或 Tissu BLGC 含絮棉。\n尺寸：单人、双人及定制尺寸。",
        usage: "酒店、民宿、家庭卧室、高端家具卖场及出口。",
      },
      variants: [
        { label: "面料", options: ["Tissu Local", "Tissu BLGC"] },
        { label: "尺寸", options: ["单人", "双人", "定制"] },
        { label: "颜色", options: ["全色系"] },
      ],
      faq: [
        {
          q: "适合酒店项目使用吗？",
          a: "非常适合，支撑稳固且耐用性高。",
        },
      ],
    },
  },
  couette: {
    fr: {
      title: "Couette (Satinée & Chinée)",
      description: {
        commercial:
          "Couette chaude et légère disponible en deux gammes : Satinée haut de gamme (250 g / 300 g) au toucher doux, et Chinée économique (180 g) idéale pour les grands volumes.",
        technical:
          "Tissu : Satiné (250 g, 300 g) ou Chiné (180 g).\nGarnissage : fibre polyester.\nTailles : 1 place (160×220 cm), 2 places (220×240 cm) et sur mesure.",
        usage: "Chambres à coucher, hôtels, résidences, trousseaux et vente en gros.",
      },
      variants: [
        { label: "Gamme", options: ["Satinée 250g", "Satinée 300g", "Chinée 180g"] },
        { label: "Taille", options: ["1 place", "2 places", "Sur mesure"] },
        { label: "Couleur", options: ["Toutes couleurs"] },
      ],
      faq: [
        {
          q: "Quelle différence entre Satinée et Chinée ?",
          a: "La gamme Satinée (250/300 g) offre un toucher soyeux haut de gamme, tandis que la Chinée (180 g) est optimisée pour les prix compétitifs.",
        },
      ],
    },
    en: {
      title: "Duvet (Satin & Chiné)",
      description: {
        commercial:
          "Warm, lightweight polyester-filled duvet in two tiers: premium Satin (250g / 300g) with a smooth sheen, and economical Chiné (180g) for high-volume wholesale.",
        technical:
          "Fabric: Satin (250g, 300g) or Chiné (180g).\nFilling: Polyester fiber.\nSizes: Single (160×220 cm), Double (220×240 cm), and custom.",
        usage: "Homes, hotels, student dorms, bridal sets, wholesale & export.",
      },
      variants: [
        { label: "Grade", options: ["Satin 250g", "Satin 300g", "Chiné 180g"] },
        { label: "Size", options: ["Single (1p)", "Double (2p)", "Custom"] },
        { label: "Color", options: ["All colors"] },
      ],
      faq: [
        {
          q: "What is the difference between Satin and Chiné?",
          a: "Satin (250g/300g) offers a soft premium finish, while Chiné (180g) is an economical option for bulk orders.",
        },
      ],
    },
    cn: {
      title: "聚酯纤维被 (Couette Satinée & Chinée)",
      description: {
        commercial:
          "轻盈保暖的聚酯纤维被，提供高端缎面（250g/300g）与高性价比花纱（180g）两个系列，满足不同市场需求。",
        technical:
          "面料：缎面（250g / 300g）或花纱（180g）。\n填充：聚酯纤维。\n尺寸：单人（160×220 cm）、双人（220×240 cm）及定制。",
        usage: "家庭卧室、酒店、学生宿舍、批发及出口。",
      },
      variants: [
        { label: "规格", options: ["缎面 250g", "缎面 300g", "花纱 180g"] },
        { label: "尺寸", options: ["单人", "双人", "定制"] },
        { label: "颜色", options: ["全色系"] },
      ],
      faq: [
        {
          q: "缎面与花纱款有什么区别？",
          a: "缎面款（250g/300g）手感丝滑高端，花纱款（180g）更具价格优势，适合大批量采购。",
        },
      ],
    },
  },
  "parure-de-draps": {
    fr: {
      title: "Parure de draps",
      description: {
        commercial:
          "Ensemble de linge de lit complet prêt à la vente : drap-housse élastiqué, drap plat et taie(s) d'oreiller. Disponible en 1 place et 2 places, toutes couleurs.",
        technical:
          "1 place (3 pièces) : drap-housse + drap plat + 1 taie.\n2 places (4 pièces) : drap-housse + drap plat + 2 taies.\nTissu : coton/polyester.",
        usage: "Chambres à coucher, hôtels, résidences, magasins de literie.",
      },
      variants: [
        { label: "Format", options: ["1 place (3 pièces)", "2 places (4 pièces)"] },
        { label: "Couleur", options: ["Toutes couleurs"] },
        { label: "Taille", options: ["Sur mesure"] },
      ],
      faq: [
        {
          q: "Que contient la parure ?",
          a: "Un drap-housse, un drap plat et 1 taie (1 place) ou 2 taies (2 places).",
        },
      ],
    },
    en: {
      title: "Bed Sheet Set",
      description: {
        commercial:
          "Complete retail-ready bedding set combining a fitted sheet, flat sheet, and pillowcase(s). Available in Single and Double sizes across all colors.",
        technical:
          "Single (3 pcs): fitted sheet + flat sheet + 1 pillowcase.\nDouble (4 pcs): fitted sheet + flat sheet + 2 pillowcases.\nFabric: Cotton/Polyester blend.",
        usage: "Homes, hotels, dormitories, bridal sets, retail stores.",
      },
      variants: [
        { label: "Set Size", options: ["Single (3 pcs)", "Double (4 pcs)"] },
        { label: "Color", options: ["All colors"] },
        { label: "Dimensions", options: ["Custom"] },
      ],
      faq: [
        {
          q: "What is included in the set?",
          a: "A fitted sheet, flat sheet, and 1 pillowcase (Single) or 2 pillowcases (Double).",
        },
      ],
    },
    cn: {
      title: "床单四件套/三件套 (Parure de draps)",
      description: {
        commercial:
          "即售包装床上用品套装，包含床笠、平单及枕套，提供单人三件套与双人四件套，支持全色系及定制尺寸。",
        technical:
          "单人（3件套）：床笠 + 床单 + 1个枕套。\n双人（4件套）：床笠 + 床单 + 2个枕套。\n面料：棉涤混纺。",
        usage: "家庭卧室、酒店、学生宿舍、家居卖场。",
      },
      variants: [
        { label: "规格", options: ["单人 3件套", "双人 4件套"] },
        { label: "颜色", options: ["全色系"] },
        { label: "尺寸", options: ["按需定制"] },
      ],
      faq: [
        {
          q: "套装包含哪些配件？",
          a: "单人含床笠、平单和1个枕套；双人含床笠、平单和2个枕套。",
        },
      ],
    },
  },
  oreiller: {
    fr: {
      title: "Oreiller (OR-DRWhite, Tissu-BLGC, Visco)",
      description: {
        commercial:
          "Trois gammes d'oreillers pour chaque marché : OR-DRWhite économique, OR-Tissu-BLGC en tissu haut de gamme, et Visco en mousse viscoélastique à mémoire de forme.",
        technical:
          "OR-DRWhite : fibre polyester, enveloppe blanche.\nOR-Tissu-BLGC : fibre polyester haute résilience, tissu BLGC.\nVisco : mousse viscoélastique ergonomique.\nTailles : 50×70 cm et sur mesure.",
        usage: "Chambres à coucher, hôtels, hôpitaux, grossistes et export.",
      },
      variants: [
        { label: "Modèle", options: ["OR-DRWhite", "OR-Tissu-BLGC", "Visco"] },
        { label: "Taille", options: ["50×70 cm", "Toutes tailles"] },
        { label: "Poids", options: ["Sur demande"] },
      ],
      faq: [
        {
          q: "Quelle différence entre les trois modèles ?",
          a: "OR-DRWhite est économique, OR-Tissu-BLGC offre un tissu haut de gamme, et Visco est en mousse à mémoire de forme.",
        },
      ],
    },
    en: {
      title: "Pillow (OR-DRWhite, Tissu-BLGC, Visco)",
      description: {
        commercial:
          "Three pillow lines for every segment: economical OR-DRWhite, premium OR-Tissu-BLGC, and ergonomic Visco memory foam.",
        technical:
          "OR-DRWhite: Polyester fiber, white cover.\nOR-Tissu-BLGC: High-loft polyester fiber, BLGC fabric.\nVisco: Viscoelastic memory foam.\nSizes: 50×70 cm and custom.",
        usage: "Bedrooms, hotels, clinics, wholesale & export.",
      },
      variants: [
        { label: "Model", options: ["OR-DRWhite", "OR-Tissu-BLGC", "Visco"] },
        { label: "Size", options: ["50×70 cm", "All sizes"] },
        { label: "Weight", options: ["Custom"] },
      ],
      faq: [
        {
          q: "What is the difference between the three models?",
          a: "OR-DRWhite is economical, OR-Tissu-BLGC features premium fabric, and Visco uses ergonomic memory foam.",
        },
      ],
    },
    cn: {
      title: "枕头系列 (OR-DRWhite / Tissu-BLGC / Visco)",
      description: {
        commercial:
          "三大枕头系列覆盖不同市场需求：经济型 OR-DRWhite、高端面料 OR-Tissu-BLGC 以及记忆棉 Visco 护颈枕。",
        technical:
          "OR-DRWhite：聚酯纤维填充，白色面料。\nOR-Tissu-BLGC：高蓬松纤维，BLGC 高端面料。\nVisco：慢回弹记忆海绵。\n尺寸：50×70 cm 及定制。",
        usage: "家庭卧室、酒店、医院、批发及出口。",
      },
      variants: [
        { label: "型号", options: ["OR-DRWhite", "OR-Tissu-BLGC", "Visco"] },
        { label: "尺寸", options: ["50×70 cm", "全尺寸"] },
        { label: "克重", options: ["按需定制"] },
      ],
      faq: [
        {
          q: "三款枕头有什么区别？",
          a: "OR-DRWhite 为经济款，OR-Tissu-BLGC 采用高端面料，Visco 为慢回弹记忆海绵。",
        },
      ],
    },
  },
  "bloc-de-mousse": {
    fr: {
      title: "Bloc de mousse polyuréthane",
      description: {
        commercial:
          "Blocs de mousse polyuréthane grand format (200×150 cm à 320×200 cm) disponibles en 14 densités (D12 à D60, D25 RF, HR, VISCO) pour fabricants de matelas, salons et emballage.",
        technical:
          "Dimensions : 200×150 cm à 320×200 cm, hauteur sur demande.\nDensités : D12, D16, D18, D20, D22, D25, D25 RF (ignifugée), D27, D28, D30, D36, D60, HR, VISCO.",
        usage: "Usines de matelas, fabricants de canapés et meubles, découpe sur mesure, export.",
      },
      variants: [
        { label: "Densité", options: ["D12", "D16", "D18", "D20", "D22", "D25", "D25 RF", "D27", "D28", "D30", "D36", "D60", "HR", "VISCO"] },
        { label: "Format", options: ["200×150 à 320×200 cm"] },
      ],
      faq: [
        {
          q: "Quelles densités proposez-vous ?",
          a: "14 densités de D12 à D60, incluant D25 RF (retardateur de flamme), HR et VISCO.",
        },
      ],
    },
    en: {
      title: "Polyurethane Foam Block",
      description: {
        commercial:
          "Large-format polyurethane foam blocks (200×150 cm to 320×200 cm) in 14 densities (D12 to D60, D25 RF, HR, VISCO) for mattress, furniture, and packaging manufacturers.",
        technical:
          "Size: 200×150 cm to 320×200 cm, custom height.\nDensities: D12–D60, D25 RF (flame-retardant), HR (high resilience), VISCO.",
        usage: "Mattress factories, upholstery & sofa manufacturers, custom cutting, export.",
      },
      variants: [
        { label: "Density", options: ["D12", "D16", "D18", "D20", "D22", "D25", "D25 RF", "D27", "D28", "D30", "D36", "D60", "HR", "VISCO"] },
        { label: "Size", options: ["200×150 to 320×200 cm"] },
      ],
      faq: [
        {
          q: "Which densities are available?",
          a: "14 grades from D12 to D60, plus D25 RF (flame-retardant), HR, and VISCO.",
        },
      ],
    },
    cn: {
      title: "聚氨酯海绵大块 (Bloc de mousse)",
      description: {
        commercial:
          "大尺寸聚氨酯海绵方坯（200×150 cm 至 320×200 cm），提供14种密度（D12–D60、阻燃 D25 RF、高回弹 HR、慢回弹 VISCO），直供床垫与家具工厂。",
        technical:
          "尺寸：200×150 cm 至 320×200 cm，高度定制。\n密度：D12–D60、D25 RF（阻燃）、HR、VISCO。",
        usage: "床垫制造厂、沙发软体家具厂、防护包装及出口。",
      },
      variants: [
        { label: "密度", options: ["D12", "D16", "D18", "D20", "D22", "D25", "D25 RF", "D27", "D28", "D30", "D36", "D60", "HR", "VISCO"] },
        { label: "尺寸", options: ["200×150 至 320×200 cm"] },
      ],
      faq: [
        {
          q: "提供哪些海绵密度？",
          a: "共14种密度，涵盖 D12 至 D60，以及阻燃 D25 RF、高回弹 HR 和慢回弹 VISCO。",
        },
      ],
    },
  },
  "plaques-de-mousse-confort": {
    fr: {
      title: "Plaques de mousse confort (découpe sur mesure)",
      description: {
        commercial:
          "Plaques de mousse découpées à la machine aux dimensions et épaisseurs exactes pour matelas, canapés et tapisserie, réduisant les chutes en atelier.",
        technical:
          "Densités : D12 à D60, HR, VISCO.\nÉpaisseur : 1 à 30 cm, longueur et largeur sur mesure.",
        usage: "Âmes de matelas, assises et dossiers de canapés, ateliers de tapisserie.",
      },
      variants: [
        { label: "Densité", options: ["D12–D60", "D25 RF", "HR", "VISCO"] },
        { label: "Épaisseur", options: ["1 à 30 cm (sur mesure)"] },
      ],
      faq: [
        {
          q: "Découpez-vous sur mesure ?",
          a: "Oui, longueur, largeur et épaisseur sont coupées à la demande.",
        },
      ],
    },
    en: {
      title: "Comfort Foam Sheets (Custom Cut)",
      description: {
        commercial:
          "Precision machine-cut foam sheets ready for mattresses, sofas, and upholstery, available in all block densities to minimize workshop waste.",
        technical:
          "Densities: D12 to D60, HR, VISCO.\nThickness: 1 to 30 cm, custom length and width.",
        usage: "Mattress cores, sofa seats & backrests, upholstery workshops.",
      },
      variants: [
        { label: "Density", options: ["D12–D60", "D25 RF", "HR", "VISCO"] },
        { label: "Thickness", options: ["1 to 30 cm (Custom)"] },
      ],
      faq: [
        {
          q: "Can you cut any custom size?",
          a: "Yes, length, width, and thickness are cut to your exact specifications.",
        },
      ],
    },
    cn: {
      title: "定制切割海绵板材 (Plaques de mousse confort)",
      description: {
        commercial:
          "按需精密机切的海绵板材，可直接用于床垫与沙发生产，大幅减少裁剪损耗。",
        technical:
          "密度：D12–D60、HR、VISCO。\n厚度：1–30 cm，长宽按需定制。",
        usage: "床垫内芯、沙发座垫与靠背、软体包覆车间。",
      },
      variants: [
        { label: "密度", options: ["D12–D60", "D25 RF", "HR", "VISCO"] },
        { label: "厚度", options: ["1–30 cm（定制）"] },
      ],
      faq: [
        {
          q: "是否支持任意尺寸切割？",
          a: "支持，长、宽、厚均可按客户图纸或要求定制切割。",
        },
      ],
    },
  },
  geotextile: {
    fr: {
      title: "Géotextile non tissé aiguilleté",
      description: {
        commercial:
          "Géotextile non tissé aiguilleté en polypropylène (100 à 700 g/m²) pour séparation, filtration, drainage et protection dans les chantiers routiers et BTP.",
        technical:
          "Matière : polypropylène.\nGrammage : 100 à 700 g/m².\nLargeurs : 2 m ou 4 m, rouleaux standard ou sur mesure.",
        usage: "Routes, réseaux de drainage, terrassements BTP, protection de géomembranes.",
      },
      variants: [
        { label: "Grammage", options: ["100", "150", "200", "250", "300", "400", "500", "600", "700 g/m²"] },
        { label: "Largeur", options: ["2 m", "4 m", "Sur mesure"] },
      ],
      faq: [
        {
          q: "Quel grammage choisir ?",
          a: "100–200 g/m² pour drainage/séparation légère, 250–400 g/m² pour voirie, 500–700 g/m² pour protection lourde.",
        },
      ],
    },
    en: {
      title: "Needle-Punched Non-Woven Geotextile",
      description: {
        commercial:
          "Polypropylene needle-punched non-woven geotextile (100 to 700 g/m²) for separation, filtration, drainage, and protection in road and civil engineering works.",
        technical:
          "Material: Polypropylene.\nWeight: 100 to 700 g/m².\nRoll width: 2m or 4m, standard or custom.",
        usage: "Highways, drainage trenches, BTP foundations, geomembrane protection.",
      },
      variants: [
        { label: "Weight", options: ["100", "150", "200", "250", "300", "400", "500", "600", "700 g/m²"] },
        { label: "Width", options: ["2 m", "4 m", "Custom"] },
      ],
      faq: [
        {
          q: "Which weight suits my project?",
          a: "100–200 g/m² for light drainage, 250–400 g/m² for roads, and 500–700 g/m² for heavy protection.",
        },
      ],
    },
    cn: {
      title: "针刺无纺土工布 (Géotextile)",
      description: {
        commercial:
          "聚丙稀针刺无纺土工布（100–700 g/m²），具备隔离、过滤、排水与防护功能，广泛用于公路、排水与土木工程。",
        technical:
          "材质：聚丙烯（PP）。\n克重：100–700 g/m²。\n幅宽：2米或4米，支持定制。",
        usage: "公路路基、排水管沟、建筑地基、防渗膜保护。",
      },
      variants: [
        { label: "克重", options: ["100", "150", "200", "250", "300", "400", "500", "600", "700 g/m²"] },
        { label: "幅宽", options: ["2 m", "4 m", "定制"] },
      ],
      faq: [
        {
          q: "不同工程应选择多少克重？",
          a: "100–200g 适用于排水隔离，250–400g 适用于道路工程，500–700g 适用于重型防护。",
        },
      ],
    },
  },
  "rouleaux-douate": {
    fr: {
      title: "Rouleaux d'ouate de polyester",
      description: {
        commercial:
          "Ouate de polyester en rouleaux (90 à 500 g/m²), épaisseur régulière, légère et douce, destinée au garnissage des matelas, couettes et canapés.",
        technical:
          "Matière : polyester (thermolié ou résiné).\nGrammage : 90 à 500 g/m².\nLargeur : 1,5 à 2,2 m sur demande.",
        usage: "Couche de confort des matelas, couettes, rembourrage de canapés.",
      },
      variants: [
        { label: "Grammage", options: ["90", "120", "150", "200", "250", "300", "400", "500 g/m²"] },
        { label: "Largeur", options: ["1,5 à 2,2 m"] },
      ],
      faq: [
        {
          q: "Peut-on commander une largeur spécifique ?",
          a: "Oui, entre 1,5 m et 2,2 m selon vos besoins.",
        },
      ],
    },
    en: {
      title: "Polyester Wadding Rolls",
      description: {
        commercial:
          "Uniform, soft polyester wadding rolls (90 to 500 g/m²) ideal for mattress comfort layers, duvets, and furniture upholstery.",
        technical:
          "Material: Polyester (thermally or resin bonded).\nWeight: 90 to 500 g/m².\nWidth: 1.5m to 2.2m custom.",
        usage: "Mattress quilting, duvet filling, sofa padding, winter apparel.",
      },
      variants: [
        { label: "Weight", options: ["90", "120", "150", "200", "250", "300", "400", "500 g/m²"] },
        { label: "Width", options: ["1.5m to 2.2m"] },
      ],
      faq: [
        {
          q: "Can I order a custom roll width?",
          a: "Yes, widths from 1.5m to 2.2m are available on request.",
        },
      ],
    },
    cn: {
      title: "卷装聚酯絮棉 (Rouleaux d'ouate)",
      description: {
        commercial:
          "厚度均匀、轻盈柔软的卷装聚酯絮棉（90–500 g/m²），适用于床垫舒适层、被芯及沙发填充。",
        technical:
          "材质：聚酯纤维（热风或喷胶）。\n克重：90–500 g/m²。\n幅宽：1.5–2.2 m 按需定制。",
        usage: "床垫裥棉层、被褥填充、沙发软包。",
      },
      variants: [
        { label: "克重", options: ["90", "120", "150", "200", "250", "300", "400", "500 g/m²"] },
        { label: "幅宽", options: ["1.5–2.2 m"] },
      ],
      faq: [
        {
          q: "是否支持定制幅宽？",
          a: "支持，1.5m 至 2.2m 之间可按需定制。",
        },
      ],
    },
  },
  "fibre-cardee": {
    fr: {
      title: "Fibre polyester cardée",
      description: {
        commercial:
          "Fibre polyester creuse conjuguée cardée (7D et 15D), normale ou siliconée, prête à l'emploi pour le garnissage d'oreillers, couettes et coussins.",
        technical:
          "Denier : 7D ou 15D.\nTraitement : Normale ou Siliconée.\nLongueur : 32 à 76 mm. Balles compressées de 25 kg.",
        usage: "Garnissage d'oreillers, couettes, coussins, peluches et canapés.",
      },
      variants: [
        { label: "Denier", options: ["7D", "15D"] },
        { label: "Traitement", options: ["Normale", "Siliconée"] },
      ],
      faq: [
        {
          q: "Quelle différence entre 7D et 15D ?",
          a: "Le 7D est plus fin et plus doux, le 15D offre plus de gonflant et de soutien.",
        },
      ],
    },
    en: {
      title: "Carded Polyester Fiber",
      description: {
        commercial:
          "Ready-to-stuff hollow conjugated carded polyester fiber (7D and 15D), regular or siliconized for superior loft and softness in pillows and duvets.",
        technical:
          "Denier: 7D or 15D.\nFinish: Regular or Siliconized.\nLength: 32–76 mm. Compressed 25 kg bales.",
        usage: "Pillows, duvets, decorative cushions, plush toys, sofa filling.",
      },
      variants: [
        { label: "Denier", options: ["7D", "15D"] },
        { label: "Finish", options: ["Regular", "Siliconized"] },
      ],
      faq: [
        {
          q: "What is the difference between 7D and 15D?",
          a: "7D is finer and softer; 15D is thicker with higher loft and firmer support.",
        },
      ],
    },
    cn: {
      title: "梳理聚酯纤维 (Fibre cardée)",
      description: {
        commercial:
          "即用型中空三维卷曲梳理聚酯纤维（7D / 15D），提供普通与硅化两种工艺，蓬松度高、手感细腻，适合枕芯与被芯填充。",
        technical:
          "纤度：7D 或 15D。\n工艺：普通型或硅化型。\n长度：32–76 mm，25 kg 压缩包。",
        usage: "枕头、被子、抱枕、毛绒玩具及沙发填充。",
      },
      variants: [
        { label: "纤度", options: ["7D", "15D"] },
        { label: "工艺", options: ["普通", "硅化"] },
      ],
      faq: [
        {
          q: "7D 与 15D 有什么区别？",
          a: "7D 纤维更细更柔软，15D 更粗且蓬松支撑性更强。",
        },
      ],
    },
  },
  "fibre-brute": {
    fr: {
      title: "Fibre polyester brute",
      description: {
        commercial:
          "Fibre polyester brute (7D et 15D, normale ou siliconée) en balles de gros pour les usines disposant de leurs propres lignes de cardage.",
        technical:
          "Denier : 7D ou 15D.\nTraitement : Normale ou Siliconée.\nConditionnement : balles compressées de 25 à 50 kg.",
        usage: "Usines d'ouate, fabricants d'oreillers et couettes équipés de cardeuses.",
      },
      variants: [
        { label: "Denier", options: ["7D", "15D"] },
        { label: "Traitement", options: ["Normale", "Siliconée"] },
      ],
      faq: [
        {
          q: "Quelle différence avec la fibre cardée ?",
          a: "La fibre brute est non cardée (en balles brutes), économique pour les usines équipées de cardeuses.",
        },
      ],
    },
    en: {
      title: "Raw Polyester Fiber",
      description: {
        commercial:
          "Bulk raw polyester staple fiber (7D and 15D, regular or siliconized) in compressed bales for factories operating their own carding lines.",
        technical:
          "Denier: 7D or 15D.\nFinish: Regular or Siliconized.\nPackaging: 25–50 kg compressed bales.",
        usage: "Wadding mills, pillow & duvet factories with in-house carding, textile industry.",
      },
      variants: [
        { label: "Denier", options: ["7D", "15D"] },
        { label: "Finish", options: ["Regular", "Siliconized"] },
      ],
      faq: [
        {
          q: "How does raw fiber differ from carded fiber?",
          a: "Raw fiber is uncarded and supplied in bulk bales for factories that perform carding in-house.",
        },
      ],
    },
    cn: {
      title: "原生聚酯短纤 (Fibre brute)",
      description: {
        commercial:
          "大宗原生聚酯短纤（7D / 15D，普通或硅化），压缩打包供应，适合自备开松梳理生产线的工厂采购。",
        technical:
          "纤度：7D 或 15D。\n工艺：普通型或硅化型。\n包装：25–50 kg 压缩包。",
        usage: "絮棉厂、自备梳理线的枕被制造厂、纺织工业。",
      },
      variants: [
        { label: "纤度", options: ["7D", "15D"] },
        { label: "工艺", options: ["普通", "硅化"] },
      ],
      faq: [
        {
          q: "原生纤维与梳理纤维有何区别？",
          a: "原生纤维未经开松梳理，适合拥有自有梳理设备的工厂批量采购。",
        },
      ],
    },
  },
  "tissus-ouatine": {
    fr: {
      title: "Tissus ouatinés",
      description: {
        commercial:
          "Tissus matelassés avec couche d'ouate polyester offrant confort et finition soignée pour matelas, couettes et ameublement.",
        technical:
          "Structure : tissu extérieur piqué avec couche d'ouate polyester.\nGrammage et motifs : sur demande.",
        usage: "Revêtement de matelas, dessus-de-lit, couettes et ameublement.",
      },
      variants: [
        { label: "Type", options: ["Sur demande"] },
        { label: "Couleur", options: ["Toutes couleurs"] },
      ],
      faq: [
        {
          q: "Peut-on personnaliser le piquage ?",
          a: "Oui, selon le grammage d'ouate et le motif souhaités.",
        },
      ],
    },
    en: {
      title: "Quilted Wadding Fabrics",
      description: {
        commercial:
          "Quilted fabrics bonded with polyester wadding, delivering a refined finish and plush comfort for mattresses, bedding, and upholstery.",
        technical:
          "Structure: Outer fabric quilted with polyester wadding layer.\nWeight & patterns: Custom.",
        usage: "Mattress covers, bedspreads, duvets, and upholstery.",
      },
      variants: [
        { label: "Type", options: ["Custom"] },
        { label: "Color", options: ["All colors"] },
      ],
      faq: [
        {
          q: "Can quilting patterns be customized?",
          a: "Yes, both wadding weight and quilting patterns can be tailored to order.",
        },
      ],
    },
    cn: {
      title: "复合絮棉面料 (Tissus ouatinés)",
      description: {
        commercial:
          "表层布料与聚酯絮棉绗缝复合面料，兼具细腻外观与柔软触感，适用于床垫与家纺制造。",
        technical:
          "结构：表层织物与聚酯絮棉层绗缝复合。\n克重与花型：按需定制。",
        usage: "床垫面料、床罩、被套及软体家具。",
      },
      variants: [
        { label: "规格", options: ["按需定制"] },
        { label: "颜色", options: ["全色系"] },
      ],
      faq: [
        {
          q: "支持定制绗缝花型吗？",
          a: "支持，可根据要求定制絮棉克重与绗缝图案。",
        },
      ],
    },
  },
  "mousse-reconstituee": {
    fr: {
      title: "Mousse reconstituée (Agglomérée)",
      description: {
        commercial:
          "Mousse haute densité issue du recyclage et du pressage de flocons de polyuréthane, offrant une grande fermeté pour matelas orthopédiques, isolation et tapis.",
        technical:
          "Matière : polyuréthane aggloméré haute densité.\nFormat : blocs ou plaques découpées sur mesure.",
        usage: "Matelas fermes, tapis de sport, isolation acoustique et thermique, rembourrage lourd.",
      },
      variants: [
        { label: "Densité", options: ["Haute densité (sur demande)"] },
        { label: "Format", options: ["Blocs", "Plaques"] },
      ],
      faq: [
        {
          q: "Quels sont les avantages de la mousse reconstituée ?",
          a: "Très haute fermeté, excellente résistance à l'écrasement et isolation phonique efficace.",
        },
      ],
    },
    en: {
      title: "Rebonded Foam",
      description: {
        commercial:
          "High-density rebonded polyurethane foam engineered for firm support, heavy-duty cushioning, acoustic insulation, and orthopedic mattresses.",
        technical:
          "Material: High-density bonded polyurethane.\nFormat: Blocks or custom-cut sheets.",
        usage: "Firm/orthopedic mattresses, gym mats, acoustic insulation, heavy upholstery.",
      },
      variants: [
        { label: "Density", options: ["High density (Custom)"] },
        { label: "Format", options: ["Blocks", "Sheets"] },
      ],
      faq: [
        {
          q: "Where is rebonded foam used?",
          a: "Ideal where extra firmness, load-bearing support, or sound insulation is required.",
        },
      ],
    },
    cn: {
      title: "再生复合海绵 (Mousse reconstituée)",
      description: {
        commercial:
          "高密度聚氨酯再生压缩海绵，具备极佳的硬度与抗压性，适用于硬质床垫、隔音材料及重型衬垫。",
        technical: "材质：高密度聚氨酯再生海绵。\n形态：方坯或定制板材。",
        usage: "硬质护脊床垫、运动垫、隔音隔热、重型软包。",
      },
      variants: [
        { label: "密度", options: ["高密度（定制）"] },
        { label: "形态", options: ["大块", "板材"] },
      ],
      faq: [
        {
          q: "再生海绵的主要特点是什么？",
          a: "支撑力强、抗压耐磨且隔音性能优异。",
        },
      ],
    },
  },
  "raqaiq-pet": {
    fr: {
      title: "Paillettes PET recyclées",
      description: {
        commercial:
          "Paillettes de plastique PET issues de notre unité de recyclage, lavées et triées avec régularité pour la filature de fibres polyester et la plasturgie.",
        technical:
          "Matière : PET recyclé (Polyéthylène téréphtalate).\nTraitement : lavé à chaud, trié et séché.\nConditionnement : big bags ou sacs industriels.",
        usage: "Production de fibres polyester, feuillards PET, thermoformage et plasturgie.",
      },
      variants: [
        { label: "Couleur", options: ["Transparent", "Bleu", "Vert", "Mixte"] },
        { label: "Conditionnement", options: ["Big Bag", "Sacs"] },
      ],
      faq: [
        {
          q: "Les paillettes sont-elles lavées ?",
          a: "Oui, elles sont lavées, triées et séchées pour un usage industriel direct.",
        },
      ],
    },
    en: {
      title: "Recycled PET Flakes",
      description: {
        commercial:
          "High-purity recycled PET flakes from our recycling unit, hot-washed and sorted for polyester fiber spinning, strapping, and plastic manufacturing.",
        technical:
          "Material: Recycled PET.\nProcess: Hot-washed, sorted, and dried.\nPackaging: Big bags or industrial sacks.",
        usage: "Polyester staple fiber production, PET strapping, sheet extrusion.",
      },
      variants: [
        { label: "Color", options: ["Clear", "Blue", "Green", "Mixed"] },
        { label: "Packaging", options: ["Big Bag", "Sacks"] },
      ],
      faq: [
        {
          q: "Are the PET flakes washed and ready for extrusion?",
          a: "Yes, they undergo hot washing, sorting, and drying for direct industrial processing.",
        },
      ],
    },
    cn: {
      title: "再生 PET 瓶片 (Paillettes PET)",
      description: {
        commercial:
          "源自巴里卡再生中心的高纯度再生 PET 瓶片，经热洗、分选与烘干，直供聚酯纤维纺丝及塑料加工企业。",
        technical:
          "材质：再生聚对苯二甲酸乙二醇酯（PET）。\n工艺：热洗、分选、烘干。\n包装：吨袋或工业编织袋。",
        usage: "聚酯短纤纺丝、PET 打包带、片材挤出及塑料制品。",
      },
      variants: [
        { label: "颜色", options: ["透明", "蓝色", "绿色", "混合"] },
        { label: "包装", options: ["吨袋", "编织袋"] },
      ],
      faq: [
        {
          q: "瓶片是否经过清洗？",
          a: "是的，经过热洗、分选与烘干处理，可直接投入工业生产。",
        },
      ],
    },
  },
  sifflet: {
    fr: {
      title: "Sifflet (Bande / Garniture)",
      description: {
        commercial:
          "Accessoire industriel en mousse ou textile technique destiné au calage, à la finition et à l'assemblage dans les secteurs de la literie et de l'ameublement.",
        technical:
          "Format et dimensions : sur demande selon les spécifications de l'atelier.",
        usage: "Finition de matelas, garnissage et assemblage industriel.",
      },
      variants: [
        { label: "Format", options: ["Sur demande"] },
      ],
      faq: [
        {
          q: "Peut-on commander des dimensions spécifiques ?",
          a: "Oui, fabrication sur mesure selon vos besoins.",
        },
      ],
    },
    en: {
      title: "Sifflet (Foam/Textile Trim)",
      description: {
        commercial:
          "Industrial foam/textile trim component used for edge finishing, cushioning, and assembly in mattress and upholstery manufacturing.",
        technical: "Format & dimensions: Custom-cut to workshop specifications.",
        usage: "Mattress edge finishing, upholstery assembly, industrial padding.",
      },
      variants: [
        { label: "Format", options: ["Custom"] },
      ],
      faq: [
        {
          q: "Is custom sizing available?",
          a: "Yes, manufactured to your exact dimensions.",
        },
      ],
    },
    cn: {
      title: "工业海绵/纺织辅料条 (Sifflet)",
      description: {
        commercial:
          "用于床垫及家具制造中的包边、缓冲与装配的工业级海绵/纺织辅料组件。",
        technical: "规格与尺寸：按车间需求定制。",
        usage: "床垫包边、软体装配及工业衬垫。",
      },
      variants: [
        { label: "规格", options: ["按需定制"] },
      ],
      faq: [
        {
          q: "支持定制尺寸吗？",
          a: "支持，可按您的规格定制生产。",
        },
      ],
    },
  },
};
