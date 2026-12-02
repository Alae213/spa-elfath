import type { Dictionary } from "./types";

export const cn: Dictionary = {
  seo: {
    siteName: "SPA ELFATH",
    defaultTitle: "SPA ELFATH | 阿尔及利亚工业与建筑集团",
    titleTemplate: "%s | SPA ELFATH",
    defaultDescription:
      "SPA ELFATH 成立于1984年，是阿尔及利亚领先的股份制工业与建筑集团：聚氨酯海绵、床垫、聚酯纤维与絮棉、PET再生瓶片及公共工程（EGTPH）。",
    keywords: [
      "SPA ELFATH",
      "阿尔及利亚聚氨酯海绵",
      "床垫制造",
      "聚酯纤维与絮棉",
      "无纺土工布",
      "PET再生瓶片",
      "EGTPH公共工程",
      "阿尔及利亚房地产",
    ],
    pages: {
      about: {
        title: "关于我们",
        description:
          "了解成立于1984年的阿尔及利亚工业与建筑集团 SPA ELFATH，业务覆盖全阿尔及利亚及30多个国家。",
      },
      career: {
        title: "加入我们",
        description:
          "加入 SPA ELFATH 团队，在领先的工业制造与建筑集团探索职业发展机会。",
      },
      contact: {
        title: "联系我们",
        description:
          "SPA ELFATH 各生产基地及商务部门直线电话：巴里卡、拉尔巴（卜利达）、奥兰、比尔哈德姆及公共工程部。",
      },
      egtph: {
        title: "公共工程与建筑 (EGTPH)",
        description:
          "SPA ELFATH 旗下 EGTPH 分公司 — 公路、矿区铁路、水利工程、工业建筑及重型机械租赁。",
      },
      product: {
        title: "产品目录",
        description:
          "SPA ELFATH 工业产品目录：床垫、被褥、枕头、海绵块与海绵板、土工布、絮棉、聚酯纤维及PET瓶片。",
      },
      projects: {
        title: "工程与项目",
        description:
          "SPA ELFATH 在阿尔及利亚各地承建的重点公共工程（EGTPH）与房地产开发项目。",
      },
    },
  },
  nav: {
    ariaLabel: "主导航",
    openMenu: "打开菜单",
    logoAlt: "SPA ELFATH 标志",
    logoAria: "SPA ELFATH - 首页",
    links: {
      home: "首页",
      sectors: "业务板块",
      products: "产品中心",
      projects: "工程项目",
      career: "加入我们",
    },
    aboutCta: "关于我们",
    contactCta: "联系我们",
    breadcrumbHome: "首页",
    breadcrumbProducts: "产品中心",
    breadcrumbAria: "面包屑导航",
  },
  footer: {
    logoAlt: "SPA ELFATH",
    links: {
      home: "首页",
      about: "关于我们",
      sectors: "业务板块",
      products: "产品中心",
      projects: "工程项目",
      career: "加入我们",
      contact: "联系我们",
    },
    copyright: "版权所有 SPA ELFATH © 2027",
    languageLabel: "切换语言",
  },
  home: {
    hero: {
      leadingWord: "阿尔及利亚领先的",
      trailingWord: "工业集团",
      slides: [
        { prefix: "现代化", suffix: "聚氨酯海绵制造", videoSrc: "/hero/foam.mp4" },
        { prefix: "专业", suffix: "床垫与寝具生产", videoSrc: "/hero/mattresses.mp4" },
        { prefix: "高品质", suffix: "合成絮棉生产", videoSrc: "/hero/SyntheticWool.mp4" },
        { prefix: "规模化", suffix: "聚酯纤维制造", videoSrc: "/hero/Fibers.mp4" },
        { prefix: "环保", suffix: "PET塑料再生中心", videoSrc: "/hero/recycling.mp4" },
        { prefix: "大型", suffix: "公共工程与建筑承包", videoSrc: "/hero/civil-works.mp4" },
      ],
      dotsAria: "幻灯片指示器",
      slideAriaPrefix: "幻灯片",
      contactCta: "联系我们",
      aboutCta: "关于我们",
    },
    stats: {
      items: [
        { number: "1984", label: "创立年份" },
        { number: "20亿第纳尔", label: "注册资本" },
        { number: "+30", label: "合作国家" },
        { number: "+3000", label: "专业员工" },
        { number: "+1200", label: "合作客户" },
      ],
    },
    about: {
      sectionTitle: "关于我们",
      cards: [
        {
          title: "阿尔及利亚\n现代化工厂网络",
          description:
            "SPA ELFATH 成立于1984年，是一家活跃于工业与建筑领域的股份制集团，业务遍及全阿尔及利亚并出口至30多个国家。",
          buttonText: "关于我们",
          buttonHref: "/about",
        },
        {
          title: "专业寝具制造\n与健康睡眠",
          description:
            "阿尔及利亚床垫与家用纺织品制造标杆，产品广泛服务于家庭、医院与酒店。",
          buttonText: "浏览产品目录",
          buttonHref: "/product?family=final",
        },
        {
          title: "B2B 半成品与\n工业原料供应",
          description:
            "为阿尔及利亚及海外工厂提供稳定的工业半成品与原材料，满足本地及出口需求。",
          buttonText: "半成品目录",
          buttonHref: "/product?family=semi-fini",
        },
        {
          title: "大型施工机械\n与基建车队",
          description:
            "旗下 EGTPH 分公司拥有现代化重型机械车队，承建公路、铁路、水利及工业民用建筑，并提供设备租赁服务。",
          buttonText: "了解 EGTPH",
          buttonHref: "/egtph",
        },
      ],
    },
    sectors: {
      headingLine1: "探索所有",
      headingLine2: "阿尔法特业务板块",
      col1Right: [
        { id: "foam", name: "海绵制造" },
        { id: "synthetic-wool", name: "合成絮棉" },
        { id: "training", name: "职业培训" },
      ],
      col2Right: [
        { id: "mattress", name: "床垫制造" },
        { id: "linens", name: "床上用品" },
      ],
      col4Left: [
        { id: "plastic-recycling", name: "塑料再生" },
        { id: "synthetic-fibers", name: "合成纤维" },
      ],
      col5Left: [
        { id: "public-works", name: "公共工程" },
        { id: "construction", name: "建筑工程" },
        { id: "turning", name: "车削加工" },
      ],
    },
    locations: {
      sectionTitle: "生产基地与网点",
      mapTitlePrefix: "地图",
      googleMapsBtn: "Google 地图",
      items: [
        { id: "headquarters", name: "集团总部", role: "行政管理中心", city: "阿尔及尔", address: "Birkhadem, Djenane Sfari, Algiers" },
        { id: "larbaa", name: "拉尔巴基地", role: "海绵与寝具工厂", city: "卜利达", address: "拉尔巴工业区，卜利达省" },
        { id: "oran", name: "奥兰基地", role: "西部物流与分销中心", city: "奥兰", address: "奥兰工业区" },
        { id: "fibers", name: "纤维生产基地", role: "纤维与合成絮棉", city: "巴里卡", address: "巴里卡纤维与絮棉生产基地" },
        { id: "unit-01", name: "第一工厂", role: "海绵与床垫制造", city: "巴里卡", address: "巴里卡工业区" },
        { id: "unit-02", name: "第二工厂", role: "床垫与寝具制造", city: "巴里卡", address: "巴里卡工业区第二单元" },
        { id: "unit-03", name: "第三工厂 - 再生中心", role: "PET 塑料再生", city: "巴里卡", address: "巴里卡塑料再生工厂" },
        { id: "unit-05", name: "第五工厂", role: "巴里卡工业园", city: "巴里卡", address: "巴里卡工业区第五单元" },
      ],
    },
    faq: {
      sectionTitle: "常见问题",
      sectionSubtitle: "关于我们的服务、工业产品与工程项目的直接解答",
      items: [
        {
          id: "delivery",
          question: "SPA ELFATH 是否提供全阿尔及利亚配送服务？",
          answer:
            "是的，SPA ELFATH 拥有覆盖全国的现代化物流车队与分销网络，并根据商业协议为经销商与合作伙伴提供免费配送。",
        },
        {
          id: "wholesale",
          question: "工厂和车间如何批量订购原材料与半成品？",
          answer:
            "请直接联系纤维生产基地、再生中心或我们的商务直线，我们的团队将为您提供具有竞争力的批发报价。",
        },
        {
          id: "machinery",
          question: "重型施工机械租赁有哪些条件？",
          answer:
            "EGTPH 分公司向公私营企业提供挖掘机、重卡、平地机等重型设备租赁服务，合同灵活并包含维护与现场技术支持。",
        },
        {
          id: "recruitment",
          question: "如何申请加入 SPA ELFATH？",
          answer:
            "我们欢迎工程、技术及管理类人才，您可将简历发送至集团总部人力资源部或就近工业基地。",
        },
      ],
    },
  },
  pages: {
    about: {
      title: "关于我们",
      subtitle: "探索 SPA ELFATH 自1984年以来的发展历程",
      emptyTitle: "内容正在筹备中",
      emptySubtitle: "关注我们的社交媒体账号，获取集团最新动态与成果",
    },
    career: {
      title: "加入我们",
      subtitle: "加入 SPA ELFATH 团队",
      emptyTitle: "暂无开放职位",
      emptySubtitle: "关注我们的社交媒体账号，及时获取最新招聘信息",
    },
    contact: {
      breadcrumb: "联系我们",
      title: "商务部门与生产基地联系电话",
      subtitle: "通过电话或 WhatsApp 直接联系对应生产基地或商务部门。",
      whatsappDefaultMsg: "您好，我想咨询贵公司的产品与服务。",
      callAriaPrefix: "拨打",
      whatsappAriaPrefix: "WhatsApp",
    },
    egtph: {
      leadingWord: "阿尔及利亚领先的",
      trailingWord: "工程力量",
      slides: [
        { prefix: "专业", suffix: "公共工程承包" },
        { prefix: "大型", suffix: "工业与民用建筑" },
        { prefix: "高效", suffix: "重型设备租赁" },
      ],
      subtitle: "EGTPH 分公司 — 国家基础设施建设与重型机械租赁的战略合作伙伴",
      dotsAria: "EGTPH 业务板块",
      cards: [
        {
          title: "公共工程与\n大型基础设施",
          description:
            "按照最高质量与安全标准承建国道、省道、矿区铁路路基及水利防护工程。",
          buttonText: "查看工程项目",
          buttonHref: "#egtph-projects",
        },
        {
          title: "工业与民用\n综合建筑",
          description:
            "承建工业厂房、住宅小区及公共设施，以先进工程方案保障结构耐久与按期交付。",
          buttonText: "联系工程部",
          buttonHref: "/contact",
        },
        {
          title: "重型机械与\n设备租赁",
          description:
            "提供挖掘机、重型卡车、推土机、平地机等现代化设备租赁，配套定期保养与现场技术支持。",
          buttonText: "申请设备租赁",
          buttonHref: "/contact",
        },
      ],
      projectsTitle: "公共工程项目",
      projectsSubtitle: "公路网络、铁路路基及水利工程重点项目展示",
      viewAllProjects: "查看全部项目",
      faqTitle: "EGTPH 常见问题",
      faqSubtitle: "关于公共工程、建筑施工及重型设备租赁的解答",
      faqItems: [
        {
          id: "public-works-scope",
          question: "EGTPH 分公司涵盖哪些公共工程领域？",
          answer:
            "涵盖国道与省道建设加固、岩石爆破开挖、矿区铁路路基及河道水利防护工程。",
        },
        {
          id: "construction-services",
          question: "是否承接公私营建筑工程？",
          answer:
            "是的，建筑部承建工业厂房、办公大楼及住宅小区，严格遵循技术规范与交付周期。",
        },
        {
          id: "equipment-rental",
          question: "重型设备租赁条件如何？",
          answer:
            "提供灵活的日租或月租合同，包含预防性维护及施工现场技术支持。",
        },
        {
          id: "egtph-contact",
          question: "如何联系工程承包部或设备租赁部？",
          answer:
            "工程承包部：0560089869，设备租赁部：0561615464，或访问联系我们页面。",
        },
      ],
    },
    projects: {
      title: "工程与项目",
      subtitle: "覆盖阿尔及利亚各地的重点公共工程与房地产开发项目",
      filterAria: "按类别筛选项目",
    },
    product: {
      title: "探索我们的产品",
      subtitle: "阿尔及利亚制造",
      filterAria: "按类别筛选产品",
      viewProduct: "查看产品",
      notFoundTitle: "未找到该产品",
      companyHeading: "SPA ELFATH | 阿尔及利亚股份公司",
      countryName: "阿尔及利亚",
      wholesaleOnly: "仅限批发",
      freeShipping: "免费配送",
      qualityGuarantee: "品质保证",
      localQualityBadge: "本地制造 · 国际品质",
      variantsTitle: "规格与选项",
      inquiryButton: "询价与咨询",
      inquiryModalTitle: "询价与咨询",
      commercialServiceLabel: "商务部门",
      similarProductsTitle: "相关产品",
      descriptionCommercialTitle: "产品优势与介绍",
      descriptionTechnicalTitle: "技术参数",
      descriptionUsageTitle: "应用场景",
      faqTitle: "产品常见问题",
      shortDescFinalTemplate: "{title} 适用于 {usage}，兼具高品质、舒适性与耐用性。",
      shortDescSemiFiniTemplate: "{title} 专为 {usage} 打造，严格遵循工业制造标准。",
      whatsappProductTemplate: "您好，我想咨询产品：{title}{url}",
      whatsappFallback: "您好，我想咨询贵公司的产品。",
    },
  },
};
