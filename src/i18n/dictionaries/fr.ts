import type { Dictionary } from "./types";

export const fr: Dictionary = {
  seo: {
    siteName: "SPA ELFATH",
    defaultTitle: "SPA ELFATH | Groupe Industriel et de Construction Algérien",
    titleTemplate: "%s | SPA ELFATH",
    defaultDescription:
      "SPA ELFATH, société par actions algérienne fondée en 1984 : fabrication de mousse polyuréthane, matelas, ouate et fibres polyester, recyclage PET et travaux publics (EGTPH).",
    keywords: [
      "SPA ELFATH",
      "mousse polyuréthane Algérie",
      "fabrication matelas Algérie",
      "ouate et fibres polyester",
      "géotextile Algérie",
      "recyclage PET",
      "EGTPH travaux publics",
      "promotion immobilière Algérie",
    ],
    pages: {
      about: {
        title: "À propos",
        description:
          "Découvrez SPA ELFATH, groupe industriel et de construction algérien fondé en 1984, présent sur tout le territoire national et dans plus de 30 pays.",
      },
      career: {
        title: "Carrières",
        description:
          "Rejoignez les équipes de SPA ELFATH. Découvrez nos opportunités d'emploi et de carrière au sein d'un groupe industriel leader.",
      },
      contact: {
        title: "Contact",
        description:
          "Numéros directs des services commerciaux et unités de SPA ELFATH à Barika, Larbaa (Blida), Oran, Bir Khadem et EGTPH.",
      },
      egtph: {
        title: "Travaux Publics et Bâtiment (EGTPH)",
        description:
          "Filiale EGTPH de SPA ELFATH — routes, plateformes ferroviaires, hydraulique, construction industrielle et location d'engins lourds en Algérie.",
      },
      product: {
        title: "Nos Produits",
        description:
          "Catalogue industriel SPA ELFATH : matelas, couettes, oreillers, blocs et plaques de mousse, géotextile, ouate, fibres polyester et paillettes PET.",
      },
      projects: {
        title: "Projets et Réalisations",
        description:
          "Grands projets de travaux publics (EGTPH) et de promotion immobilière réalisés par SPA ELFATH à travers l'Algérie.",
      },
    },
  },
  nav: {
    ariaLabel: "Navigation principale",
    openMenu: "Ouvrir le menu",
    logoAlt: "Logo SPA ELFATH",
    logoAria: "SPA ELFATH - Accueil",
    links: {
      home: "Accueil",
      sectors: "Secteurs",
      products: "Produits",
      projects: "Projets",
      career: "Carrières",
    },
    aboutCta: "À propos",
    contactCta: "Contactez-nous",
    breadcrumbHome: "Accueil",
    breadcrumbProducts: "Produits",
    breadcrumbAria: "Fil d'Ariane",
  },
  footer: {
    logoAlt: "SPA ELFATH",
    links: {
      home: "Accueil",
      about: "À propos",
      sectors: "Secteurs",
      products: "Produits",
      projects: "Projets",
      career: "Carrières",
      contact: "Contactez-nous",
    },
    copyright: "Tous droits réservés à SPA ELFATH © 2027",
    languageLabel: "Changer de langue",
  },
  home: {
    hero: {
      leadingWord: "Plus grand",
      trailingWord: "en Algérie",
      slides: [
        { prefix: "industriel en", suffix: "mousse polyuréthane", videoSrc: "/hero/foam.mp4" },
        { prefix: "industriel en", suffix: "literie et matelas", videoSrc: "/hero/mattresses.mp4" },
        { prefix: "industriel en", suffix: "ouate et laine synthétique", videoSrc: "/hero/SyntheticWool.mp4" },
        { prefix: "industriel en", suffix: "fibres polyester", videoSrc: "/hero/Fibers.mp4" },
        { prefix: "de", suffix: "recyclage plastique PET", videoSrc: "/hero/recycling.mp4" },
        { prefix: "en", suffix: "travaux publics et bâtiment", videoSrc: "/hero/civil-works.mp4" },
      ],
      dotsAria: "Indicateurs de diaporama",
      slideAriaPrefix: "Diapositive",
      contactCta: "Contactez-nous",
      aboutCta: "À propos",
    },
    stats: {
      items: [
        { number: "1984", label: "Année de création" },
        { number: "2 Mrds DZD", label: "Capital social" },
        { number: "+30", label: "Pays partenaires" },
        { number: "+3000", label: "Collaborateurs" },
        { number: "+1200", label: "Clients" },
      ],
    },
    about: {
      sectionTitle: "À propos de nous",
      cards: [
        {
          title: "Réseau d'usines\nalgériennes",
          description:
            "SPA ELFATH est une société par actions fondée en 1984, active dans les secteurs industriels et du BTP, présente dans toutes les wilayas et auprès de partenaires dans plus de 30 pays.",
          buttonText: "À propos",
          buttonHref: "/about",
        },
        {
          title: "Expertise en literie\net confort du sommeil",
          description:
            "Référence algérienne dans la fabrication de matelas et de linge de maison, nos produits équipent les foyers, hôpitaux et hôtels à travers tout le pays.",
          buttonText: "Voir le catalogue",
          buttonHref: "/product?family=final",
        },
        {
          title: "Fourniture de matières\nsemi-finies B2B",
          description:
            "Nous approvisionnons les usines et ateliers en Algérie et à l'international avec une capacité industrielle adaptée à la demande locale et à l'export.",
          buttonText: "Catalogue semi-finis",
          buttonHref: "/product?family=semi-fini",
        },
        {
          title: "Parc d'engins et\nchantiers d'envergure",
          description:
            "Notre filiale EGTPH dispose d'un parc moderne d'engins lourds pour la réalisation de routes, voies ferrées, ouvrages hydrauliques et bâtiments, avec service de location.",
          buttonText: "Découvrir EGTPH",
          buttonHref: "/egtph",
        },
      ],
    },
    sectors: {
      headingLine1: "Découvrez tous",
      headingLine2: "les secteurs d'El Fath",
      col1Right: [
        { id: "foam", name: "Mousse polyuréthane" },
        { id: "synthetic-wool", name: "Ouate synthétique" },
        { id: "training", name: "Formation professionnelle" },
      ],
      col2Right: [
        { id: "mattress", name: "Matelas & Literie" },
        { id: "linens", name: "Linge de maison" },
      ],
      col4Left: [
        { id: "plastic-recycling", name: "Recyclage plastique" },
        { id: "synthetic-fibers", name: "Fibres synthétiques" },
      ],
      col5Left: [
        { id: "public-works", name: "Travaux publics" },
        { id: "construction", name: "Bâtiment" },
        { id: "turning", name: "Tournage" },
      ],
    },
    locations: {
      sectionTitle: "Nos implantations",
      mapTitlePrefix: "Carte",
      googleMapsBtn: "Google Maps",
      items: [
        { id: "headquarters", name: "Direction Générale", role: "Siège social", city: "Alger", address: "Birkhadem, Djenane Sfari, Alger" },
        { id: "larbaa", name: "Unité Larbaa", role: "Mousse et literie", city: "Blida", address: "Zone industrielle Larbaa, Wilaya de Blida" },
        { id: "oran", name: "Unité Oran", role: "Pôle Ouest & distribution", city: "Oran", address: "Zone industrielle, Oran" },
        { id: "fibers", name: "Unité Fibres", role: "Fibres et ouate synthétique", city: "Barika", address: "Unité de production de fibres et ouate, Barika" },
        { id: "unit-01", name: "Unité 01", role: "Mousse et matelas", city: "Barika", address: "Zone industrielle, Barika" },
        { id: "unit-02", name: "Unité 02", role: "Matelas et literie", city: "Barika", address: "Zone industrielle, Barika, Unité 02" },
        { id: "unit-03", name: "Unité 03 - Recyclage", role: "Recyclage plastique PET", city: "Barika", address: "Unité de recyclage plastique, Barika" },
        { id: "unit-05", name: "Unité 05", role: "Complexe industriel Barika", city: "Barika", address: "Zone industrielle, Barika, Unité 05" },
      ],
    },
    faq: {
      sectionTitle: "Questions fréquentes",
      sectionSubtitle: "Réponses directes sur nos services, produits industriels et projets",
      items: [
        {
          id: "delivery",
          question: "SPA ELFATH assure-t-elle la livraison dans toutes les wilayas ?",
          answer:
            "Oui, SPA ELFATH dispose d'un réseau de distribution national et d'une flotte logistique moderne couvrant toute l'Algérie, avec livraison gratuite pour les distributeurs et partenaires selon les accords commerciaux.",
        },
        {
          id: "wholesale",
          question: "Comment commander des matières premières et semi-finies en gros ?",
          answer:
            "Contactez directement les services commerciaux de l'unité Fibres, Recyclage ou nos lignes commerciales directes. Nos équipes étudient vos besoins et proposent des offres compétitives.",
        },
        {
          id: "machinery",
          question: "Quelles sont les conditions de location d'engins de chantier ?",
          answer:
            "Notre branche EGTPH loue des engins lourds (pelles, camions, niveleuses, équipements hydrauliques) aux entreprises publiques et privées avec contrats flexibles incluant maintenance et assistance terrain.",
        },
        {
          id: "recruitment",
          question: "Comment postuler chez SPA ELFATH ?",
          answer:
            "Nous accueillons les talents en ingénierie, technique et gestion. Déposez votre candidature auprès de la Direction des Ressources Humaines ou de l'unité industrielle la plus proche.",
        },
      ],
    },
  },
  pages: {
    about: {
      title: "À propos",
      subtitle: "Découvrez l'histoire de SPA ELFATH depuis 1984",
      emptyTitle: "Contenu en cours de préparation",
      emptySubtitle: "Suivez-nous sur les réseaux sociaux pour les dernières actualités du groupe",
    },
    career: {
      title: "Carrières",
      subtitle: "Rejoignez les équipes de SPA ELFATH",
      emptyTitle: "Aucune offre disponible pour le moment",
      emptySubtitle: "Suivez-nous sur les réseaux sociaux pour être informé de nos prochains recrutements",
    },
    contact: {
      breadcrumb: "Contactez-nous",
      title: "Services commerciaux et unités",
      subtitle: "Contactez directement l'unité ou le service concerné par téléphone ou WhatsApp.",
      whatsappDefaultMsg: "Bonjour, je souhaite obtenir des informations sur vos produits et services.",
      callAriaPrefix: "Appeler le",
      whatsappAriaPrefix: "WhatsApp",
    },
    egtph: {
      leadingWord: "Plus grand",
      trailingWord: "en Algérie",
      slides: [
        { prefix: "en", suffix: "Travaux Publics" },
        { prefix: "en", suffix: "Bâtiment" },
        { prefix: "en", suffix: "Location d'Engins" },
      ],
      subtitle:
        "Filiale EGTPH — partenaire stratégique pour les infrastructures nationales et la location d'engins lourds",
      dotsAria: "Secteurs EGTPH",
      cards: [
        {
          title: "Travaux Publics\net Grands Ouvrages",
          description:
            "Réalisation de routes nationales et de wilaya, plateformes ferroviaires minières et aménagements hydrauliques selon les plus hauts standards de qualité.",
          buttonText: "Voir nos projets",
          buttonHref: "#egtph-projects",
        },
        {
          title: "Bâtiment Industriel\net Résidentiel",
          description:
            "Construction d'usines, ensembles résidentiels et équipements publics avec des solutions d'ingénierie garantissant durabilité et respect des délais.",
          buttonText: "Contacter le service",
          buttonHref: "/contact",
        },
        {
          title: "Location d'Engins\net Matériel Lourd",
          description:
            "Parc moderne d'engins lourds (pelles, camions, bulldozers, niveleuses) disponible à la location avec maintenance préventive et support technique sur site.",
          buttonText: "Demander une location",
          buttonHref: "/contact",
        },
      ],
      projectsTitle: "Projets en Travaux Publics",
      projectsSubtitle:
        "Exemples de projets stratégiques réalisés sur les réseaux routiers, ferroviaires et hydrauliques",
      viewAllProjects: "Voir tous les projets",
      faqTitle: "FAQ EGTPH",
      faqSubtitle: "Réponses sur nos chantiers de travaux publics, bâtiment et location d'engins",
      faqItems: [
        {
          id: "public-works-scope",
          question: "Quels sont les domaines d'intervention d'EGTPH ?",
          answer:
            "EGTPH réalise le renforcement et le dédoublement de routes, les terrassements rocheux et plateformes ferroviaires minières, ainsi que les ouvrages de protection hydraulique.",
        },
        {
          id: "construction-services",
          question: "Réalisez-vous des projets pour les secteurs public et privé ?",
          answer:
            "Oui, notre branche bâtiment réalise des usines, immeubles administratifs et résidences conformes aux cahiers des charges.",
        },
        {
          id: "equipment-rental",
          question: "Quelles sont les conditions de location d'engins ?",
          answer:
            "Nous proposons des contrats journaliers ou mensuels flexibles incluant la maintenance et l'assistance technique sur chantier.",
        },
        {
          id: "egtph-contact",
          question: "Comment contacter les services Entreprise ou Location ?",
          answer:
            "Appelez la branche Entreprise au 0560089869 ou la branche Location au 0561615464, ou consultez la page Contact.",
        },
      ],
    },
    projects: {
      title: "Nos Projets",
      subtitle: "Grands chantiers de travaux publics et programmes immobiliers à travers l'Algérie",
      filterAria: "Filtrer les projets par catégorie",
    },
    product: {
      title: "Découvrez nos produits",
      subtitle: "Fabriqué en Algérie",
      filterAria: "Filtrer les produits par famille",
      viewProduct: "Voir le produit",
      notFoundTitle: "Produit introuvable",
      companyHeading: "SPA ELFATH | Société par Actions",
      countryName: "Algérie",
      wholesaleOnly: "Gros uniquement",
      freeShipping: "Livraison gratuite",
      qualityGuarantee: "Garantie qualité",
      localQualityBadge: "Fabrication locale & Qualité internationale",
      variantsTitle: "Options & Variantes",
      inquiryButton: "Demande & Devis",
      inquiryModalTitle: "Demande & Devis",
      commercialServiceLabel: "Service Commercial",
      similarProductsTitle: "Produits similaires",
      descriptionCommercialTitle: "Description commerciale & Avantages",
      descriptionTechnicalTitle: "Spécifications techniques",
      descriptionUsageTitle: "Applications & Usages",
      faqTitle: "Questions fréquentes sur le produit",
      shortDescFinalTemplate:
        "{title} conçu pour {usage}, alliant haute qualité, confort optimal et durabilité.",
      shortDescSemiFiniTemplate:
        "{title} destiné à {usage}, fabriqué selon les standards industriels les plus exigeants.",
      whatsappProductTemplate: "Bonjour, je souhaite des informations sur : {title}{url}",
      whatsappFallback: "Bonjour, je souhaite des informations sur vos produits.",
    },
  },
};
