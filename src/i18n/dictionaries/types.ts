export interface Dictionary {
  seo: {
    siteName: string;
    defaultTitle: string;
    titleTemplate: string;
    defaultDescription: string;
    keywords: string[];
    pages: {
      about: { title: string; description: string };
      career: { title: string; description: string };
      contact: { title: string; description: string };
      egtph: { title: string; description: string };
      product: { title: string; description: string };
      projects: { title: string; description: string };
    };
  };
  nav: {
    ariaLabel: string;
    openMenu: string;
    logoAlt: string;
    logoAria: string;
    links: {
      home: string;
      sectors: string;
      products: string;
      projects: string;
      career: string;
    };
    aboutCta: string;
    contactCta: string;
    breadcrumbHome: string;
    breadcrumbProducts: string;
    breadcrumbAria: string;
  };
  footer: {
    logoAlt: string;
    links: {
      home: string;
      about: string;
      sectors: string;
      products: string;
      projects: string;
      career: string;
      contact: string;
    };
    copyright: string;
    languageLabel: string;
  };
  home: {
    hero: {
      leadingWord: string;
      trailingWord: string;
      slides: { prefix: string; suffix: string; videoSrc: string }[];
      dotsAria: string;
      slideAriaPrefix: string;
      contactCta: string;
      aboutCta: string;
    };
    stats: {
      items: { number: string; label: string }[];
    };
    about: {
      sectionTitle: string;
      cards: {
        title: string;
        description: string;
        buttonText: string;
        buttonHref: string;
      }[];
    };
    sectors: {
      headingLine1: string;
      headingLine2: string;
      col1Right: { id: string; name: string }[];
      col2Right: { id: string; name: string }[];
      col4Left: { id: string; name: string }[];
      col5Left: { id: string; name: string }[];
    };
    locations: {
      sectionTitle: string;
      mapTitlePrefix: string;
      googleMapsBtn: string;
      items: {
        id: string;
        name: string;
        role: string;
        city: string;
        address: string;
      }[];
    };
    faq: {
      sectionTitle: string;
      sectionSubtitle: string;
      items: { id: string; question: string; answer: string }[];
    };
  };
  pages: {
    about: {
      title: string;
      subtitle: string;
      emptyTitle: string;
      emptySubtitle: string;
    };
    career: {
      title: string;
      subtitle: string;
      emptyTitle: string;
      emptySubtitle: string;
    };
    contact: {
      breadcrumb: string;
      title: string;
      subtitle: string;
      whatsappDefaultMsg: string;
      callAriaPrefix: string;
      whatsappAriaPrefix: string;
    };
    egtph: {
      leadingWord: string;
      trailingWord: string;
      slides: { prefix: string; suffix: string }[];
      subtitle: string;
      dotsAria: string;
      cards: {
        title: string;
        description: string;
        buttonText: string;
        buttonHref: string;
      }[];
      projectsTitle: string;
      projectsSubtitle: string;
      viewAllProjects: string;
      faqTitle: string;
      faqSubtitle: string;
      faqItems: { id: string; question: string; answer: string }[];
    };
    projects: {
      title: string;
      subtitle: string;
      filterAria: string;
    };
    product: {
      title: string;
      subtitle: string;
      filterAria: string;
      viewProduct: string;
      notFoundTitle: string;
      companyHeading: string;
      countryName: string;
      wholesaleOnly: string;
      freeShipping: string;
      qualityGuarantee: string;
      localQualityBadge: string;
      variantsTitle: string;
      inquiryButton: string;
      inquiryModalTitle: string;
      commercialServiceLabel: string;
      similarProductsTitle: string;
      descriptionCommercialTitle: string;
      descriptionTechnicalTitle: string;
      descriptionUsageTitle: string;
      faqTitle: string;
      shortDescFinalTemplate: string;
      shortDescSemiFiniTemplate: string;
      whatsappProductTemplate: string;
      whatsappFallback: string;
    };
  };
}
