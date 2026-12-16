const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://sincereglass.com";

/**
 * Organization schema — 公司信息，让 Google 认识这家公司
 * 可能在搜索结果右侧显示知识面板（Knowledge Panel）
 */
// SG-EEAT-ENTITY-V1: Organization entity graph with legal-entity disambiguation & Wikidata grounding
export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "Corporation"],
    "@id": `${SITE}/#organization`,
    name: "Sincere Glass",
    legalName: "Wuhan Xincheng Glass Co., Ltd.",
    alternateName: [
      "Sincere Glass Wuhan",
      "Wuhan Xincheng Glass Co., Ltd.",
      "Hubei Xinzhicheng Glass Co., Ltd.",
      "\u6b23\u57ce\u73bb\u7483",
      "\u6b66\u6c49\u6b23\u57ce\u73bb\u7483\u6709\u9650\u516c\u53f8",
      "\u6e56\u5317\u6b23\u4e4b\u57ce\u73bb\u7483\u6709\u9650\u516c\u53f8",
    ],
    url: SITE,
    logo: {
      "@type": "ImageObject",
      "@id": `${SITE}/#logo`,
      url: `${SITE}/images/logo.png`,
      contentUrl: `${SITE}/images/logo.png`,
      caption: "Sincere Glass (Wuhan Xincheng Glass Co., Ltd.) Logo",
    },
    image: `${SITE}/images/logo.png`,
    description:
      "Architectural glass deep-processing manufacturer based in Wuhan and Honghu, Hubei, China. Specializing in tempered, insulated (IGU), laminated, Low-E, low iron, curved tempered, and ceramic-frit enameled glass up to 3.3m x 15m across 20,000 m\u00b2 of production floor space. Founded in 2005, China 3C certified.",
    disambiguatingDescription:
      "Chinese architectural glass manufacturer operating in Wuhan and Honghu, Hubei Province, China (Wuhan Xincheng Glass Co., Ltd. and Hubei Xinzhicheng Glass Co., Ltd.), distinct from similarly named local glass businesses in Southeast Asia.",
    foundingDate: "2005",
    foundingLocation: {
      "@type": "Place",
      name: "Wuhan, Hubei, China",
    },
    numberOfEmployees: {
      "@type": "QuantitativeValue",
      minValue: 120,
    },
    founder: { "@id": `${SITE}/about#lichuanren` },
    employee: [
      { "@id": `${SITE}/about#licheng` },
      { "@id": `${SITE}/about#albar` },
    ],
    areaServed: [
      "Middle East",
      "Southeast Asia",
      "South Asia",
      "Latin America",
      "China",
      "Worldwide",
    ],
    address: [
      {
        "@type": "PostalAddress",
        streetAddress: "Wujin Industrial Park, Hannan District",
        addressLocality: "Wuhan",
        addressRegion: "Hubei",
        addressCountry: "CN",
      },
      {
        "@type": "PostalAddress",
        streetAddress: "Xintan Town Industrial Park",
        addressLocality: "Honghu",
        addressRegion: "Hubei",
        addressCountry: "CN",
      },
    ],
    location: [
      {
        "@type": "Place",
        name: "Sincere Glass Wuhan Headquarters & Factory (Wuhan Xincheng Glass Co., Ltd.)",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Wujin Industrial Park, Hannan District",
          addressLocality: "Wuhan",
          addressRegion: "Hubei",
          addressCountry: "CN",
        },
      },
      {
        "@type": "Place",
        name: "Sincere Glass Honghu Jumbo Processing Base (Hubei Xinzhicheng Glass Co., Ltd.)",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Xintan Town Industrial Park",
          addressLocality: "Honghu",
          addressRegion: "Hubei",
          addressCountry: "CN",
        },
      },
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "Sales",
        email: "inquiry@sincereglass.com",
        availableLanguage: ["English", "Spanish", "Chinese"],
        areaServed: ["Middle East", "Southeast Asia", "South Asia", "Latin America", "Worldwide"],
      },
      {
        "@type": "ContactPoint",
        contactType: "Technical Support",
        email: "inquiry@sincereglass.com",
        availableLanguage: ["English", "Chinese"],
        areaServed: "Worldwide",
      },
    ],
    sameAs: [
      "https://www.youtube.com/@XinchenGlass",
      "https://www.facebook.com/people/SincereGlass/61594988708395/",
      "https://www.linkedin.com/in/%E5%9F%8E-%E6%9D%8E-3136a7441/",
      "https://www.crunchbase.com/organization/wuhan-sincere-glss-co-ltd",
    ],
    knowsAbout: [
      {
        "@type": "Thing",
        name: "Tempered Glass",
        sameAs: "https://www.wikidata.org/wiki/Q239891",
      },
      {
        "@type": "Thing",
        name: "Insulated Glass",
        sameAs: "https://www.wikidata.org/wiki/Q1191295",
      },
      {
        "@type": "Thing",
        name: "Laminated Glass",
        sameAs: "https://www.wikidata.org/wiki/Q1458565",
      },
      {
        "@type": "Thing",
        name: "Low-E Glass",
        sameAs: "https://www.wikidata.org/wiki/Q2643083",
      },
      {
        "@type": "Thing",
        name: "Low Iron Glass",
        sameAs: "https://www.wikidata.org/wiki/Q1069727",
      },
      {
        "@type": "Thing",
        name: "Architectural Glass",
        sameAs: "https://www.wikidata.org/wiki/Q11469",
      },
      "Curved Tempered Glass",
      "Ceramic Frit Enameled Glass",
      "Curtain Wall Glazing",
      "Jumbo Architectural Glass Fabrication (3.3m x 15m)",
    ],
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "certification",
        name: "China Compulsory Certification (3C / CCC - GB 15763 Safety Glass)",
      },
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "quality-assurance",
        name: "Float Mill MTC Traceability & Third-Party Inspection Support (CNAS / SGS / Intertek / TUV)",
      },
    ],
  };
}

/**
 * WebSite schema — 让 Google 可能在搜索结果中显示站内搜索框
 */
export function getWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE}/#website`,
    url: SITE,
    name: "Sincere Glass",
    description: "Architectural glass manufacturer in China",
    publisher: { "@id": `${SITE}/#organization` },
    inLanguage: "en",
  };
}

// TOOLS-HUB-V1:schema.toolsHelpers

/**
 * SoftwareApplication schema for a free online tool or calculator.
 * Price 0, offers present (free), no aggregateRating (we do not fabricate ratings).
 */
export function getSoftwareApplicationSchema(opts: {
  name: string;
  description: string;
  url: string;
  category?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: opts.name,
    description: opts.description,
    url: opts.url,
    applicationCategory: opts.category || "BusinessApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    provider: { "@id": (process.env.NEXT_PUBLIC_SITE_URL || "https://sincereglass.com") + "/#organization" },
  };
}

/**
 * HowTo schema for a numbered step-by-step procedure (how-to-use a tool).
 */
export function getHowToSchema(opts: {
  name: string;
  steps: Array<{ name: string; text: string }>;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: opts.name,
    step: opts.steps.map((s, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: s.name,
      text: s.text,
    })),
  };
}

/**
 * FAQPage schema builder (keeps existing inline FAQ components and schema in sync).
 */
export function getFaqSchema(items: Array<{ q: string; a: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: { "@type": "Answer", text: it.a },
    })),
  };
}

/**
 * BreadcrumbList schema builder.
 */
export function getBreadcrumbSchema(crumbs: Array<{ name: string; url: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: c.url,
    })),
  };
}
