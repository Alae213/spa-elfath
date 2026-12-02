import type { Dictionary } from "./types";

export const en: Dictionary = {
  seo: {
    siteName: "SPA ELFATH",
    defaultTitle: "SPA ELFATH | Algerian Industrial & Construction Group",
    titleTemplate: "%s | SPA ELFATH",
    defaultDescription:
      "SPA ELFATH, Algerian joint-stock company founded in 1984: polyurethane foam, mattresses, polyester wadding & fibers, PET recycling, and public works (EGTPH).",
    keywords: [
      "SPA ELFATH",
      "polyurethane foam Algeria",
      "mattress manufacturer Algeria",
      "polyester fiber and wadding",
      "non-woven geotextile Algeria",
      "PET recycling flakes",
      "EGTPH civil works",
      "real estate Algeria",
    ],
    pages: {
      about: {
        title: "About Us",
        description:
          "Discover SPA ELFATH, an Algerian industrial and construction group founded in 1984, operating nationwide and across more than 30 countries.",
      },
      career: {
        title: "Careers",
        description:
          "Join the SPA ELFATH team. Explore career opportunities in a leading industrial manufacturing and construction group.",
      },
      contact: {
        title: "Contact Us",
        description:
          "Direct phone numbers for SPA ELFATH commercial departments and units in Barika, Larbaa (Blida), Oran, Bir Khadem, and EGTPH.",
      },
      egtph: {
        title: "Public Works & Construction (EGTPH)",
        description:
          "SPA ELFATH EGTPH division — highways, mining railways, hydraulic engineering, industrial construction, and heavy equipment rental in Algeria.",
      },
      product: {
        title: "Our Products",
        description:
          "SPA ELFATH industrial catalog: mattresses, duvets, pillows, polyurethane foam blocks & sheets, geotextiles, wadding, polyester fibers, and PET flakes.",
      },
      projects: {
        title: "Projects & Achievements",
        description:
          "Major public works (EGTPH) and real estate development projects delivered by SPA ELFATH across Algeria.",
      },
    },
  },
  nav: {
    ariaLabel: "Main navigation",
    openMenu: "Open menu",
    logoAlt: "SPA ELFATH Logo",
    logoAria: "SPA ELFATH - Home",
    links: {
      home: "Home",
      sectors: "Sectors",
      products: "Products",
      projects: "Projects",
      career: "Careers",
    },
    aboutCta: "About Us",
    contactCta: "Contact Us",
    breadcrumbHome: "Home",
    breadcrumbProducts: "Products",
    breadcrumbAria: "Breadcrumb",
  },
  footer: {
    logoAlt: "SPA ELFATH",
    links: {
      home: "Home",
      about: "About",
      sectors: "Sectors",
      products: "Products",
      projects: "Projects",
      career: "Careers",
      contact: "Contact Us",
    },
    copyright: "All rights reserved to SPA ELFATH © 2027",
    languageLabel: "Change language",
  },
  home: {
    hero: {
      leadingWord: "Strongest",
      trailingWord: "in Algeria",
      slides: [
        { prefix: "industrial", suffix: "polyurethane foam", videoSrc: "/hero/foam.mp4" },
        { prefix: "industrial", suffix: "mattress manufacturing", videoSrc: "/hero/mattresses.mp4" },
        { prefix: "industrial", suffix: "synthetic wool & wadding", videoSrc: "/hero/SyntheticWool.mp4" },
        { prefix: "industrial", suffix: "polyester fibers", videoSrc: "/hero/Fibers.mp4" },
        { prefix: "plastic", suffix: "PET recycling center", videoSrc: "/hero/recycling.mp4" },
        { prefix: "civil works &", suffix: "construction contractor", videoSrc: "/hero/civil-works.mp4" },
      ],
      dotsAria: "Slide indicators",
      slideAriaPrefix: "Slide",
      contactCta: "Contact Us",
      aboutCta: "About Us",
    },
    stats: {
      items: [
        { number: "1984", label: "Founded" },
        { number: "2B DZD", label: "Share Capital" },
        { number: "+30", label: "Partner Countries" },
        { number: "+3000", label: "Specialists" },
        { number: "+1200", label: "Clients" },
      ],
    },
    about: {
      sectionTitle: "About Us",
      cards: [
        {
          title: "Algerian Industrial\nFactory Network",
          description:
            "SPA ELFATH is a joint-stock company founded in 1984, active across industrial and construction sectors with nationwide presence and partners in over 30 countries.",
          buttonText: "About Us",
          buttonHref: "/about",
        },
        {
          title: "Expertise in Bedding\n& Healthy Sleep",
          description:
            "Algeria's benchmark in mattress and home textile manufacturing, trusted by households, hospitals, and hotels across the country.",
          buttonText: "Browse Catalog",
          buttonHref: "/product?family=final",
        },
        {
          title: "B2B Semi-Finished\nRaw Materials",
          description:
            "We supply factories and workshops in Algeria and abroad with industrial production capacity tailored to local and export demand.",
          buttonText: "Semi-Finished Catalog",
          buttonHref: "/product?family=semi-fini",
        },
        {
          title: "Heavy Construction\nFleet & Projects",
          description:
            "Our EGTPH division operates a modern heavy machinery fleet for highways, railway earthworks, hydraulic infrastructure, and industrial/residential construction, plus equipment rental.",
          buttonText: "Explore EGTPH",
          buttonHref: "/egtph",
        },
      ],
    },
    sectors: {
      headingLine1: "Discover all",
      headingLine2: "El Fath sectors",
      col1Right: [
        { id: "foam", name: "Foam Manufacturing" },
        { id: "synthetic-wool", name: "Synthetic Wadding" },
        { id: "training", name: "Vocational Training" },
      ],
      col2Right: [
        { id: "mattress", name: "Mattress Production" },
        { id: "linens", name: "Bedding & Linens" },
      ],
      col4Left: [
        { id: "plastic-recycling", name: "Plastic Recycling" },
        { id: "synthetic-fibers", name: "Synthetic Fibers" },
      ],
      col5Left: [
        { id: "public-works", name: "Public Works" },
        { id: "construction", name: "Construction" },
        { id: "turning", name: "Turning" },
      ],
    },
    locations: {
      sectionTitle: "Our Locations",
      mapTitlePrefix: "Map of",
      googleMapsBtn: "Google Maps",
      items: [
        { id: "headquarters", name: "General Directorate", role: "Headquarters", city: "Algiers", address: "Birkhadem, Djenane Sfari, Algiers" },
        { id: "larbaa", name: "Larbaa Unit", role: "Foam & Bedding Plant", city: "Blida", address: "Larbaa Industrial Zone, Blida" },
        { id: "oran", name: "Oran Unit", role: "Western Hub & Distribution", city: "Oran", address: "Industrial Zone, Oran" },
        { id: "fibers", name: "Fibers Unit", role: "Fibers & Synthetic Wool", city: "Barika", address: "Fibers & Synthetic Wool Unit, Barika" },
        { id: "unit-01", name: "Unit 01", role: "Foam & Mattresses", city: "Barika", address: "Industrial Zone, Barika" },
        { id: "unit-02", name: "Unit 02", role: "Mattresses & Bedding", city: "Barika", address: "Industrial Zone, Barika, Unit 02" },
        { id: "unit-03", name: "Unit 03 - Recycling", role: "PET Plastic Recycling", city: "Barika", address: "Plastic Recycling Unit, Barika" },
        { id: "unit-05", name: "Unit 05", role: "Barika Industrial Complex", city: "Barika", address: "Industrial Zone, Barika, Unit 05" },
      ],
    },
    faq: {
      sectionTitle: "Frequently Asked Questions",
      sectionSubtitle: "Direct answers about our services, industrial products, and projects",
      items: [
        {
          id: "delivery",
          question: "Does SPA ELFATH deliver across all Algerian wilayas?",
          answer:
            "Yes, SPA ELFATH operates a nationwide distribution network and modern logistics fleet covering all wilayas, with free delivery for distributors and partners under commercial agreements.",
        },
        {
          id: "wholesale",
          question: "How can factories and workshops order raw and semi-finished materials in bulk?",
          answer:
            "Contact our specialized commercial departments at the Fibers Unit, Recycling Unit, or our direct commercial lines. Our team will prepare competitive wholesale quotes for local or export needs.",
        },
        {
          id: "machinery",
          question: "What are the terms for renting heavy construction machinery?",
          answer:
            "Our EGTPH division rents modern heavy equipment (excavators, trucks, graders, hydraulic machinery) to public and private contractors with flexible terms including maintenance and field support.",
        },
        {
          id: "recruitment",
          question: "How can I apply for job opportunities at SPA ELFATH?",
          answer:
            "We welcome engineering, technical, and administrative talent. You may submit your CV to our Human Resources department at headquarters or your nearest industrial unit.",
        },
      ],
    },
  },
  pages: {
    about: {
      title: "About Us",
      subtitle: "Discover SPA ELFATH's journey since 1984",
      emptyTitle: "Content Currently Under Preparation",
      emptySubtitle: "Follow us on social media for the latest company news and milestones",
    },
    career: {
      title: "Careers",
      subtitle: "Join the SPA ELFATH team",
      emptyTitle: "No Open Positions Currently Available",
      emptySubtitle: "Follow us on social media for upcoming job openings and opportunities",
    },
    contact: {
      breadcrumb: "Contact Us",
      title: "Commercial Services & Units",
      subtitle: "Reach the relevant unit or commercial department directly by phone or WhatsApp.",
      whatsappDefaultMsg: "Hello, I would like to inquire about your products and services.",
      callAriaPrefix: "Call",
      whatsappAriaPrefix: "WhatsApp",
    },
    egtph: {
      leadingWord: "Strongest",
      trailingWord: "in Algeria",
      slides: [
        { prefix: "in", suffix: "Public Works" },
        { prefix: "in", suffix: "Construction" },
        { prefix: "in", suffix: "Equipment Rental" },
      ],
      subtitle:
        "EGTPH Division — strategic partner in national infrastructure development and heavy equipment rental",
      dotsAria: "EGTPH sectors",
      cards: [
        {
          title: "Public Works &\nMajor Infrastructure",
          description:
            "Execution of national and regional highways, mining railway earthworks, and hydraulic protection projects to the highest quality and safety standards.",
          buttonText: "Explore Projects",
          buttonHref: "#egtph-projects",
        },
        {
          title: "Industrial & Urban\nConstruction",
          description:
            "Turnkey industrial facilities, residential complexes, and public buildings engineered for structural durability and on-time delivery.",
          buttonText: "Contact Department",
          buttonHref: "/contact",
        },
        {
          title: "Heavy Machinery &\nEquipment Rental",
          description:
            "Modern fleet of excavators, haul trucks, bulldozers, and graders available for rent with preventive maintenance and on-site technical support.",
          buttonText: "Request Rental",
          buttonHref: "/contact",
        },
      ],
      projectsTitle: "Public Works Projects",
      projectsSubtitle:
        "Selected strategic projects delivered across road networks, railways, and hydraulic works",
      viewAllProjects: "View All Projects",
      faqTitle: "EGTPH FAQ",
      faqSubtitle: "Direct answers on public works, construction, and heavy equipment rental",
      faqItems: [
        {
          id: "public-works-scope",
          question: "What areas does SPA ELFATH's EGTPH division cover?",
          answer:
            "EGTPH specializes in highway construction and reinforcement, rock excavation and mining railway platforms, as well as hydraulic protection and wadi channelization.",
        },
        {
          id: "construction-services",
          question: "Do you execute construction projects for both public and private sectors?",
          answer:
            "Yes, our construction branch builds industrial facilities, office buildings, and residential complexes in strict compliance with technical specifications.",
        },
        {
          id: "equipment-rental",
          question: "What are the heavy equipment rental terms?",
          answer:
            "We offer flexible daily or monthly rental contracts for excavators, bulldozers, heavy trucks, and graders, including preventive maintenance and field support.",
        },
        {
          id: "egtph-contact",
          question: "How can we contact the Contracting or Equipment Rental departments?",
          answer:
            "Call Contracting at 0560089869 or Equipment Rental at 0561615464, or visit our Contact page.",
        },
      ],
    },
    projects: {
      title: "Our Projects",
      subtitle: "Major public works and real estate developments across Algeria",
      filterAria: "Filter projects by category",
    },
    product: {
      title: "Discover Our Products",
      subtitle: "Made in Algeria",
      filterAria: "Filter products by category",
      viewProduct: "View Product",
      notFoundTitle: "Product Not Found",
      companyHeading: "SPA ELFATH | Joint-Stock Company",
      countryName: "Algeria",
      wholesaleOnly: "Wholesale Only",
      freeShipping: "Free Delivery",
      qualityGuarantee: "Quality Guarantee",
      localQualityBadge: "Local Manufacturing & Global Quality",
      variantsTitle: "Options & Variants",
      inquiryButton: "Request Quote & Inquiry",
      inquiryModalTitle: "Request Quote & Inquiry",
      commercialServiceLabel: "Commercial Service",
      similarProductsTitle: "Similar Products",
      descriptionCommercialTitle: "Commercial Description & Benefits",
      descriptionTechnicalTitle: "Technical Specifications",
      descriptionUsageTitle: "Applications & Usage",
      faqTitle: "Product FAQ",
      shortDescFinalTemplate:
        "{title} designed for {usage}, combining high quality, comfort, and durability.",
      shortDescSemiFiniTemplate:
        "{title} engineered for {usage}, manufactured to strict industrial standards.",
      whatsappProductTemplate: "Hello, I would like to inquire about: {title}{url}",
      whatsappFallback: "Hello, I would like to inquire about your products.",
    },
  },
};
