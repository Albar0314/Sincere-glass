export interface BlogArticle {
  slug: string;
  title: string;
  excerpt: string;
  targetKeyword: string;
  secondaryKeywords?: string[];
  /** Synonyms, abbreviations, CN translations — powers fuzzy search */
  searchKeywords: string[];
  publishDate: string;        // YYYY-MM-DD
  updatedDate?: string;
  category: BlogCategory;
  tags: string[];
  heroImage: string;          // path in /public/images/blog/
  heroImageAlt: string;
  heroImagePrompt?: string;   // AI image generation prompt
  author: {
    name: string;
    url: string;
    title?: string;   // v2: shown in AuthorBioBox
    bio?: string;     // v2: short bio paragraph for AuthorBioBox
    image?: string;   // v2: path under /public, e.g. /images/author-images.jpg
  };
  // --- SOP v2 fields ---
  /** Technical reviewer, shown as "Reviewed by:" in AuthorBioBox */
  reviewedBy?: { name: string; title?: string };
  /** 3-5 key takeaways rendered as a TLDRBox at top of article */
  tldr?: string[];
  /** Buyer-intent FAQ (MOQ / shipping / cert); separate from spec FAQ */
  buyerFaq?: Array<{ q: string; a: string }>;
  /** Product slugs to render in RelatedProductsCards at end of article */
  relatedProductSlugs?: string[];
  /** Article type — drives component template selection */
  articleType?: 'comparison' | 'technical' | 'buyer-guide' | 'case-study';
  /** Topic cluster this article belongs to — drives breadcrumb hierarchy + listing filters */
  cluster: BlogCluster;
  /** Translation slug map for hreflang. Add entries when translations publish. */
  translations?: Partial<Record<'es' | 'de' | 'ar' | 'fr' | 'ru', string>>;
  /** Changelog entries, shown at end of article in "Updated on" block */
  changelog?: Array<{ date: string; note: string }>;
  readingTime: number;        // minutes
  featured?: boolean;
  /** Pillar Page: hub article linking to all sub-articles in its cluster */
  isPillar?: boolean;
}

export type BlogCategory =
  | 'Technical Guide'
  | 'Industry News'
  | 'Product Knowledge'
  | 'Project Case Study'
  | 'Buyer Guide'
  | 'Manufacturing';

export const CATEGORY_LABELS: Record<BlogCategory, string> = {
  'Technical Guide': 'Technical Guide',
  'Industry News': 'Industry News',
  'Product Knowledge': 'Product Knowledge',
  'Project Case Study': 'Case Study',
  'Buyer Guide': "Buyer's Guide",
  'Manufacturing': 'Manufacturing',
};

// ─── Topic Clusters (URL stays flat; hierarchy via breadcrumbs only) ────────
export type BlogCluster =
  | 'comparison'      // Glass Comparisons — tempered vs laminated, etc.
  | 'technical'       // Technical Guides — manufacturing, specs, standards
  | 'application'     // Applications — curtain wall, shower, skylight
  | 'buyer-guide'     // Buyer's Guide — sourcing, MOQ, logistics, certs
  | 'product';        // Product Deep Dives — long-tail product keywords

export const CLUSTER_LABELS: Record<BlogCluster, string> = {
  comparison: 'Glass Comparisons',
  technical: 'Technical Guides',
  application: 'Applications',
  'buyer-guide': "Buyer's Guide",
  product: 'Product Deep Dives',
};

/** Cluster descriptions — used in future Pillar Pages and meta descriptions */
export const CLUSTER_DESCRIPTIONS: Record<BlogCluster, string> = {
  comparison: 'Side-by-side comparisons of architectural glass types to help you choose the right product for your project.',
  technical: 'In-depth technical articles on glass manufacturing processes, standards, and specifications.',
  application: 'How different glass types perform in real-world architectural applications.',
  'buyer-guide': 'Practical guides for sourcing, importing, and specifying architectural glass from China.',
  product: 'Detailed product guides covering specifications, pricing, and selection criteria.',
};

// Default author per project preferences
export const DEFAULT_AUTHOR = {
  name: 'Li Cheng',
  url: 'https://sincereglass.com/about',
  title: 'CEO at Sincere Glass',
  bio: 'CEO at Sincere Glass (\u6b23\u57ce\u73bb\u7483) with 10+ years in architectural glass. Oversees production and quality at our 20,000 m\u00b2 Wuhan facility.',
};

/**
 * ARTICLE REGISTRY
 * 
 * Every published blog article must be registered here.
 * Before adding a new article, audit targetKeyword against
 * existing entries to prevent keyword cannibalization.
 * 
 * Each article's page lives at: src/app/blog/<slug>/page.tsx
 */
export const blogArticles: BlogArticle[] = [
  // Articles will be added here as they are written.
  // Example entry:
  // {
  //   slug: 'soundproof-laminated-glass-guide',
  //   title: 'Soundproof Laminated Glass: The Complete Acoustic Performance Guide',
  //   excerpt: 'Learn how laminated glass reduces noise by up to 40dB...',
  //   targetKeyword: 'soundproof laminated glass',
  //   secondaryKeywords: ['acoustic laminated glass', 'noise reduction glass'],
  //   publishDate: '2026-10-06',
  //   category: 'Technical Guide',
  //   tags: ['laminated glass', 'soundproofing', 'acoustic performance'],
  //   heroImage: '/images/blog/soundproof-laminated-glass.webp',
  //   heroImageAlt: 'Cross-section of laminated glass showing PVB interlayer',
  //   heroImagePrompt: 'Architectural photography of...',
  //   author: DEFAULT_AUTHOR,
  //   readingTime: 12,
  //   featured: true,
  // },
  {
    slug: 'tempered-glass-vs-laminated-glass',
    title: 'Tempered Glass vs Laminated Glass: 7 Differences Buyers Must Know',
    excerpt: 'Compare breakage patterns, strength, cost, UV and sound performance side by side. Includes interactive visuals, an application decision matrix, and buyer procurement FAQ from a glass manufacturer.',
    targetKeyword: 'tempered glass vs laminated glass',
    searchKeywords: ['tempered vs laminated', 'tempered or laminated', 'safety glass comparison', 'laminated vs tempered', 'glass selection', 'glass types', 'PVB vs tempered', 'breakage pattern', 'safety glazing', 'facade glass', '钢化 夹胶', '安全玻璃 对比', '钢化玻璃 夹胶玻璃', '玻璃选型'],
    secondaryKeywords: [
      'tempered vs laminated glass',
      'difference between tempered and laminated glass',
      'toughened glass vs laminated glass',
      'tempered laminated glass',
      'safety glass comparison'
    ],
    publishDate: '2026-10-06',
    updatedDate: '2026-10-07',
    category: 'Buyer Guide' as const,
    tags: ['tempered glass', 'laminated glass', 'safety glass', 'glass comparison', 'building glass', 'architectural glass'],
    heroImage: '/images/blog/tempered-vs-laminated-hero.jpg',
    heroImageAlt: 'Tempered glass and laminated glass cross-section comparison showing breakage patterns',
    heroImagePrompt: 'Professional product photography: two pieces of safety glass side by side on a clean light grey surface. Left: tempered glass with small cuboid fragments scattered showing breakage pattern. Right: laminated glass with spider-web crack pattern, all fragments bonded by visible PVB interlayer. Soft studio lighting from above-left, shallow depth of field on cross-sections. Neutral greys, warm amber accent light. 30-degree elevated angle. No text, no people. 4K photorealistic.',
    author: DEFAULT_AUTHOR,
    readingTime: 14,
    featured: true,
    // SOP v2 fields
    reviewedBy: { name: 'Albar', title: 'Technical Lead' },
    articleType: 'comparison' as const,
    cluster: 'comparison',
    relatedProductSlugs: ['tempered-glass', 'laminated-glass', 'insulated-glass'],
    translations: {},
    changelog: [
      { date: '2026-10-06', note: 'Initial publish' },
      { date: '2026-10-07', note: 'SOP v2 rewrite: factory POV, standards citations, buyer FAQ, lead magnet CTA, related products' }
    ],
  },

  {
    slug: 'insulated-glass-vs-laminated-glass',
    title: "Insulated vs. Laminated Glass: U-Value, STC & Hybrid IGUs",
    excerpt: "Insulated glass vs. laminated glass compared by U-value, acoustic STC rating, impact safety, and cost - plus when to specify a laminated IGU hybrid unit.",
    targetKeyword: 'insulated glass vs laminated glass',
    secondaryKeywords: ['IGU vs laminated glass', 'laminated vs insulated', 'double glazing vs laminated', 'IG vs PVB glass'],
    searchKeywords: [
      'insulated vs laminated', 'laminated vs insulated', 'IGU vs laminated',
      'IG vs laminated', 'double glazing vs laminated', 'thermal vs acoustic glass',
      'IGU', 'PVB', 'SGP', 'U-value', 'STC', 'Low-E', 'argon fill',
      '中空玻璃 夹胶玻璃', '中空 夹胶 对比', '隔音 隔热 玻璃', '玻璃选型 中空 夹胶'
    ],
    publishDate: '2026-10-07',
    updatedDate: "2026-11-24" /* SG-GSC-OPT-202611-V1:insulated-glass-vs-laminated-glass */,
    category: 'Buyer Guide' as const,
    tags: ['insulated glass', 'laminated glass', 'IGU', 'PVB', 'acoustic glass', 'thermal performance'],
    heroImage: '/images/blog/insulated-vs-laminated-hero.webp',
    heroImageAlt: 'Side-by-side cross-section comparison: insulated glass unit with argon gap vs laminated glass with PVB interlayer',
    heroImagePrompt: 'Studio product photography, two architectural glass samples side by side on polished dark concrete surface. Left: insulated glass unit cross-section showing two glass panes separated by a visible aluminum spacer with argon-gap, Low-E coating gives subtle gold tint to inner surface. Right: laminated glass cross-section showing two glass panes bonded by thin translucent PVB interlayer with one small spider-web crack held in place by the interlayer. 45-degree camera angle, soft daylight from above-left, shallow depth of field. Neutral grey and warm amber accent lighting. No text, no humans, 4K photorealistic, museum-exhibit quality.',
    author: DEFAULT_AUTHOR,
    readingTime: 11,
    featured: false,
    reviewedBy: { name: 'Albar', title: 'Technical Lead' },
    articleType: 'comparison' as const,
    cluster: 'comparison',
    relatedProductSlugs: ['insulated-glass', 'laminated-glass', 'low-e-glass'],
    translations: {},
    changelog: [
      { date: '2026-10-07', note: 'Initial publish' }
    ],
  },

  {
    slug: 'tempered-glass-vs-annealed-glass',
    title: "Annealed vs. Tempered Glass: Definition, Strength & Codes",
    excerpt: "What is annealed float glass vs. tempered safety glass? Compare 4-5x impact strength, breakage patterns, cutting rules, and IBC/EN code mandates side by side.",
    targetKeyword: 'tempered glass vs annealed glass',
    secondaryKeywords: ['annealed vs tempered glass', 'tempered vs regular glass', 'float glass vs tempered', 'what is annealed glass'],
    searchKeywords: [
      'tempered vs annealed', 'annealed vs tempered', 'tempered vs regular glass',
      'tempered vs float glass', 'what is annealed glass', 'is annealed glass safe',
      'float glass', 'annealed float', 'surface compressive stress',
      'GB 15763', 'ASTM C1048', 'EN 12150',
      '钢化玻璃 普通玻璃', '退火玻璃 钢化玻璃', '浮法玻璃 钢化', '安全玻璃 普通玻璃'
    ],
    publishDate: '2026-10-07',
    updatedDate: "2026-11-24" /* SG-GSC-OPT-202611-V1:tempered-glass-vs-annealed-glass */,
    category: 'Buyer Guide' as const,
    tags: ['tempered glass', 'annealed glass', 'float glass', 'safety glazing', 'building codes'],
    heroImage: '/images/blog/tempered-vs-annealed-hero.webp',
    heroImageAlt: 'Side-by-side comparison of annealed glass with large dagger-shaped shards versus tempered glass with small cuboid granules after breakage',
    heroImagePrompt: 'Studio product photography, two broken architectural glass panels side by side on polished dark concrete surface. Left panel: 6mm annealed glass broken into large jagged dagger-shaped shards radiating from a center impact point, several pieces still standing upright, dangerous-looking sharp edges, muted blue-grey tone. Right panel: 6mm tempered glass broken into thousands of uniform small cuboid granules scattered like coarse salt or diced ice, warm amber under-lighting glowing through granule pile. 30-degree elevated camera angle, soft daylight from above-left, shallow depth of field. Clean neutral grey background, no humans, no text. 4K photorealistic, museum-exhibit quality, dramatic contrast between the two breakage patterns.',
    author: DEFAULT_AUTHOR,
    readingTime: 12,
    featured: false,
    reviewedBy: { name: 'Albar', title: 'Technical Lead' },
    articleType: 'comparison' as const,
    cluster: 'comparison',
    relatedProductSlugs: ['tempered-glass', 'laminated-glass', 'low-e-glass'],
    translations: {},
    changelog: [
      { date: '2026-10-07', note: 'Initial publish' }
    ],
  },

  {
    slug: 'architectural-glass-types-guide',
    title: "Architectural Glass Types: The Complete Buyer's Guide",
    excerpt: "Five families of architectural glass, nine products, one decision framework. Interactive selector finds the right glass for your project in 3 clicks — with deep-dive links to every comparison.",
    targetKeyword: 'architectural glass types',
    secondaryKeywords: ['types of architectural glass', 'glass selection guide', 'architectural glass buyer guide', 'how to choose architectural glass'],
    searchKeywords: [
      'architectural glass types', 'types of architectural glass', 'glass selection guide',
      'how to choose architectural glass', 'glass buyer guide', 'glass pillar guide',
      'architectural glass family', 'glass selection framework',
      'IGU', 'PVB', 'SGP', 'Low-E', 'tempered laminated insulated',
      '建筑玻璃分类', '建筑玻璃选型', '建筑玻璃种类', '玻璃选型指南', '玻璃产品分类'
    ],
    publishDate: '2026-10-07',
    updatedDate: '2026-10-07',
    category: 'Buyer Guide' as const,
    tags: ['pillar', 'architectural glass', 'buyer guide', 'glass selection', 'tempered', 'laminated', 'insulated', 'low-e'],
    heroImage: '/images/blog/architectural-glass-types-hero.webp',
    heroImageAlt: 'Five architectural glass samples arranged in a vertical stack — annealed, tempered, laminated, insulated, and Low-E — showing the family hierarchy of architectural glass products',
    heroImagePrompt: 'Studio product photography, five rectangular architectural glass samples arranged in an elegant vertical stack on polished dark concrete, each sample slightly offset for visibility. Top to bottom: 1) plain clear annealed glass, 2) tempered glass with subtle optical distortion visible at edges, 3) laminated glass with visible PVB interlayer line, 4) insulated glass unit with visible aluminum spacer and dual panes, 5) Low-E coated glass with faint iridescent coating sheen. Each sample has a small warm amber label number (1-5) visible. Soft warm daylight from above-left, deep shadows below each sample, shallow depth of field on the stack. Clean neutral grey background, no humans, no text other than the small numbers. 4K photorealistic, museum-exhibit quality, museum catalog aesthetic.',
    author: DEFAULT_AUTHOR,
    readingTime: 14,
    featured: true,
    isPillar: true,
    reviewedBy: { name: 'Albar', title: 'Technical Lead' },
    articleType: 'buyer-guide' as const,
    cluster: 'comparison',
    relatedProductSlugs: ['tempered-glass', 'laminated-glass', 'insulated-glass', 'low-e-glass', 'enameled-glass'],
    translations: {},
    changelog: [
      { date: '2026-10-07', note: 'Initial pillar publish' }
    ],
  },

  {
    slug: 'how-is-tempered-glass-made',
    title: "How Is Tempered Glass Made? A Factory-Floor Walk-Through of the 7-Phase Production Line",
    excerpt: "Not a textbook explanation. A production-floor walk-through: cutting tolerances, edge micro-cracks, 620°C furnace, the 15-second quench that locks in 4-5× strength, and the NiS risk nobody talks about. Written from a working Wuhan tempering line.",
    targetKeyword: 'how is tempered glass made',
    secondaryKeywords: ['tempered glass manufacturing process', 'how tempered glass is made', 'tempered glass production', 'glass tempering process'],
    searchKeywords: [
      'how is tempered glass made', 'tempered glass manufacturing',
      'glass tempering process', 'how to temper glass', 'tempered glass production line',
      'glass quenching process', 'glass heat treatment', 'glass furnace tempering',
      'tempering furnace', 'quench', 'surface compressive stress', 'NiS inclusion',
      '钢化玻璃生产', '钢化玻璃工艺', '玻璃钢化流程', '玻璃淬火'
    ],
    publishDate: '2026-10-07',
    updatedDate: '2026-10-07',
    category: 'Technical Guide' as const,
    tags: ['tempered glass', 'manufacturing', 'glass tempering', 'production process', 'quality control'],
    heroImage: '/images/blog/how-tempered-glass-made-hero.webp',
    heroImageAlt: 'Industrial glass tempering furnace with glowing orange glass panels passing through on ceramic rollers, viewed from the operator side',
    heroImagePrompt: 'Industrial photography inside a modern glass tempering furnace. A large architectural glass panel (approximately 2m x 3m) glowing orange-red at ~620°C passing through a horizontal roller-hearth furnace on ceramic rollers, captured mid-production. Furnace interior with visible heating elements glowing deep red above and below the glass. Industrial lighting with warm amber glow from the furnace heat spilling onto adjacent dark machinery and concrete floor. 25-degree camera angle from the operator viewing window, shallow depth of field focused on the glowing glass panel. Realistic factory environment, visible safety barriers, no humans in frame. Dramatic contrast between the molten-looking orange glass and the surrounding dark industrial machinery. 4K photorealistic, documentary-style, no text or watermarks.',
    author: DEFAULT_AUTHOR,
    readingTime: 14,
    featured: false,
    reviewedBy: { name: 'Albar', title: 'Technical Lead' },
    articleType: 'technical' as const,
    cluster: 'technical',
    relatedProductSlugs: ['tempered-glass', 'laminated-glass', 'low-e-glass'],
    translations: {},
    changelog: [
      { date: '2026-10-07', note: 'Initial publish — first article in Technical Guides cluster' }
    ],
  },

  {
    slug: 'how-is-laminated-glass-made',
    title: "How Is Laminated Glass Made? Inside the Autoclave That Chemically Fuses Glass to PVB",
    excerpt: "Not just 'two panes with plastic between.' A factory walk-through of the lamination autoclave cycle: 140°C, 12 bar, 2.5 hours — plus the PVB vs SGP decision, dust-free assembly, and the defects nobody writes about.",
    targetKeyword: 'how is laminated glass made',
    secondaryKeywords: ['laminated glass manufacturing process', 'how laminated glass is made', 'laminated glass production', 'glass lamination process'],
    searchKeywords: [
      'how is laminated glass made', 'laminated glass manufacturing',
      'glass lamination process', 'how to laminate glass', 'laminated glass production line',
      'autoclave lamination', 'PVB lamination', 'SGP lamination',
      'autoclave', 'PVB', 'SGP', 'SentryGlas', 'EVA interlayer', 'acoustic PVB',
      '夹胶玻璃生产', '夹胶玻璃工艺', '玻璃夹胶流程', 'PVB夹胶'
    ],
    publishDate: '2026-10-07',
    updatedDate: '2026-10-07',
    category: 'Technical Guide' as const,
    tags: ['laminated glass', 'manufacturing', 'autoclave', 'PVB', 'SGP', 'production process'],
    heroImage: '/images/blog/how-laminated-glass-made-hero.webp',
    heroImageAlt: 'Industrial glass lamination autoclave with large laminated glass panels being loaded into the cylindrical pressure vessel, viewed from the loading end',
    heroImagePrompt: 'Industrial photography of a glass lamination autoclave facility. A large cylindrical autoclave (approximately 3m diameter, 15m long) in a modern factory, cylindrical door open at the loading end revealing a stack of multi-layer architectural glass panels on a loading rack ready to enter. The glass panels show the characteristic translucent PVB interlayer sandwich (3 layers: glass + PVB + glass) with slight blue-green tint. Industrial lighting from overhead fluorescents mixing with warm amber accent lighting on the autoclave shell. Visible pressure gauges, control panel, and safety barriers in the frame. 20-degree camera angle from the operator viewing position, shallow depth of field focused on the open autoclave door and loaded panels. Clean industrial environment, no humans in frame. 4K photorealistic, documentary-style, no text or watermarks.',
    author: DEFAULT_AUTHOR,
    readingTime: 15,
    featured: false,
    reviewedBy: { name: 'Albar', title: 'Technical Lead' },
    articleType: 'technical' as const,
    cluster: 'technical',
    relatedProductSlugs: ['laminated-glass', 'tempered-glass', 'insulated-glass'],
    translations: {},
    changelog: [
      { date: '2026-10-07', note: 'Initial publish — second article in Technical Guides cluster' }
    ],
  },

  {
    slug: 'how-is-insulated-glass-made',
    title: "How Is Insulated Glass Made? Insulated Glazing (IGU) Process", /* SG-INSULATED-GLAZING-ROUTING-V1 */
    excerpt: "Inside an insulated glazing (IGU) factory line in Wuhan: 5 components, dual-seal chemistry, argon fill mechanics, and QC tests for 25+ year seal life.",
    targetKeyword: 'how is insulated glass made',
    secondaryKeywords: ['insulated glass manufacturing', 'IGU production process', 'how insulated glass is made', 'double glazing production', 'insulated glass assembly'],
    searchKeywords: [
      'how is insulated glass made', 'insulated glass manufacturing', 'IGU production',
      'double glazing production', 'IGU assembly', 'insulated glass unit production',
      'how to make IGU', 'argon fill IGU', 'warm edge spacer', 'IGU dual seal',
      'IGU', 'DGU', 'spacer bar', 'desiccant', 'PIB', 'silicone secondary seal',
      '中空玻璃生产', '中空玻璃工艺', '中空玻璃组装', '氩气填充'
    ],
    publishDate: '2026-10-07',
    updatedDate: '2026-12-24',
    category: 'Technical Guide' as const,
    tags: ['insulated glass', 'IGU', 'manufacturing', 'argon fill', 'warm-edge spacer', 'production process'],
    heroImage: '/images/blog/how-insulated-glass-made-hero.webp',
    heroImageAlt: 'Industrial insulated glass unit assembly line showing a large IGU being sealed with argon gas injection and dual seal application',
    heroImagePrompt: 'Industrial photography of a modern automated insulated glass unit (IGU) production line. Center frame: a large architectural glass panel (approximately 2m x 3m) with visible aluminum spacer bar being assembled into a sealed IGU. Fine jets of argon gas filling the cavity between two glass lites, with black butyl primary seal visible along the edges and silicone secondary seal being applied by robotic arm. Background: continuous production line with multiple IGU panels at various stations. Industrial lighting from overhead with warm amber accent lighting on the glass creating subtle reflections. 25-degree camera angle from the operator viewing position, shallow depth of field focused on the central panel. Clean modern factory environment, visible safety barriers, pressure gauges, and gas supply lines. No humans in frame. 4K photorealistic, documentary-style, no text or watermarks.',
    author: DEFAULT_AUTHOR,
    readingTime: 16,
    featured: false,
    reviewedBy: { name: 'Albar', title: 'Technical Lead' },
    articleType: 'technical' as const,
    cluster: 'technical',
    relatedProductSlugs: ['insulated-glass', 'low-e-glass', 'laminated-glass'],
    translations: {},
    changelog: [
      { date: '2026-10-07', note: 'Initial publish — third article in Technical Guides cluster (unlocks Pillar)' }
    ],
  },

  {
    slug: 'architectural-glass-manufacturing-guide',
    title: "Architectural Glass Manufacturing: The Complete Buyer's Process Guide",
    excerpt: "Three fabrication processes — tempering, lamination, IGU assembly — convert raw annealed glass into every architectural product. A buyer's map to which process creates what, which supplier capabilities matter, and how to audit a factory properly.",
    targetKeyword: 'architectural glass manufacturing process',
    secondaryKeywords: ['glass manufacturing process', 'how is architectural glass made', 'glass fabrication process', 'glass production processes', 'architectural glass fabrication'],
    searchKeywords: [
      'architectural glass manufacturing', 'glass manufacturing process',
      'glass fabrication', 'glass production processes', 'how is glass made',
      'tempering lamination IGU', 'glass processing', 'glass factory process',
      'tempering', 'lamination', 'IGU assembly', 'autoclave', 'glass furnace',
      'glass pillar guide', 'glass manufacturing hub',
      '建筑玻璃生产', '建筑玻璃工艺', '玻璃深加工', '玻璃制造流程'
    ],
    publishDate: '2026-10-07',
    updatedDate: '2026-10-07',
    category: 'Technical Guide' as const,
    tags: ['architectural glass', 'manufacturing', 'tempering', 'lamination', 'IGU', 'pillar page', 'supplier audit'],
    heroImage: '/images/blog/architectural-glass-manufacturing-hero.webp',
    heroImageAlt: 'Modern architectural glass factory interior showing three parallel production lines: tempering furnace, lamination autoclave, and IGU assembly line, with large glass panels at various production stages',
    heroImagePrompt: 'Wide-angle industrial photography of a modern architectural glass factory interior. Three distinct production lines visible in parallel: left side a horizontal tempering furnace with a glowing orange glass panel inside visible through the operator window, center a large cylindrical lamination autoclave (door open, racked laminated panels inside with visible translucent PVB interlayer), right side an IGU assembly station with a technician robot arm applying silicone secondary seal to an insulated glass unit. High ceiling with industrial lighting, polished concrete floor, visible safety barriers and overhead crane rails. Warm amber accent lighting from the tempering furnace glow pooling on nearby surfaces. 20-degree camera angle from a mezzanine viewing position, deep depth of field showing all three lines in focus. Clean modern factory environment, no humans in frame. 4K photorealistic, documentary-style, no text or watermarks.',
    author: DEFAULT_AUTHOR,
    readingTime: 17,
    featured: true,
    reviewedBy: { name: 'Albar', title: 'Technical Lead' },
    articleType: 'buyer-guide' as const,
    cluster: 'technical',
    isPillar: true,
    relatedProductSlugs: ['tempered-glass', 'laminated-glass', 'insulated-glass', 'low-e-glass', 'enameled-glass'],
    translations: {},
    changelog: [
      { date: '2026-10-07', note: 'Initial publish — Pillar Page for Technical Guides cluster' }
    ],
  },

  {
    slug: 'curtain-wall-glass-specification',
    title: "Curtain Wall Glass Specification: Build-ups, Codes, and the 4 Objectives Every Spec Must Satisfy",
    excerpt: "The 4 objectives of curtain wall glass (safety, thermal, wind load, acoustic), 4 typical build-ups from basic to hurricane-rated, regional code requirements across IBC/EN/GB/AS, and the procurement pitfalls that create expensive problems later.",
    targetKeyword: 'curtain wall glass specification',
    secondaryKeywords: ['curtain wall glass', 'glass for curtain wall', 'curtain wall glazing', 'facade glass specification', 'curtain wall glass types'],
    searchKeywords: [
      'curtain wall glass', 'curtain wall glass specification', 'glass for curtain wall',
      'curtain wall glazing', 'facade glass', 'curtain wall glass types', 'facade glass specification',
      'curtain wall IGU', 'curtain wall laminated glass', 'high-rise glass spec',
      'curtain wall', 'facade', 'Low-E IGU', 'laminated IGU', 'SGP curtain wall',
      '幕墙玻璃', '幕墙玻璃规格', '建筑幕墙玻璃', '幕墙玻璃选型', '幕墙中空玻璃'
    ],
    publishDate: '2026-10-07',
    updatedDate: '2026-10-07',
    category: 'Buyer Guide' as const,
    tags: ['curtain wall', 'facade glass', 'specification', 'IGU', 'laminated glass', 'building codes'],
    heroImage: '/images/blog/curtain-wall-glass-hero.webp',
    heroImageAlt: 'Modern high-rise commercial building facade with curtain wall glass system showing uniform reflective glass panels and aluminum framing against blue sky',
    heroImagePrompt: 'Professional architectural photography of a modern commercial high-rise building facade featuring a glass curtain wall system. Clean geometric pattern of large rectangular glass panels (approximately 1.5m x 3m each) held in slim aluminum framing. The glass has a subtle blue-green reflective tint from Low-E coating, reflecting partial sky and adjacent buildings. 25-degree upward camera angle capturing the facade from street level, with the building extending beyond the frame upward. Clear blue sky background with soft afternoon sunlight creating warm reflections on the glass. Clean modern architecture, no cluttered background elements, no visible humans or vehicles. Shallow depth of field focused on the mid-facade panels. 4K photorealistic, documentary architectural photography style, no text or watermarks.',
    author: DEFAULT_AUTHOR,
    readingTime: 16,
    featured: false,
    reviewedBy: { name: 'Albar', title: 'Technical Lead' },
    articleType: 'buyer-guide' as const,
    cluster: 'application',
    relatedProductSlugs: ['insulated-glass', 'laminated-glass', 'tempered-glass', 'low-e-glass', 'enameled-glass'],
    translations: {},
    changelog: [
      { date: '2026-10-07', note: 'Initial publish — first article in Application cluster' }
    ],
  },
  {
    slug: 'shower-glass-thickness-guide',
    title: "Shower Glass Thickness Guide: 5, 8, 10 or 12 mm — Which Is Right for Your Enclosure?",
    excerpt: "Four variables decide shower glass thickness: support type, use case, panel geometry, and local code. Interactive selector, hardware-load math, and the global code map (CPSC / EN / GB / AS) in one factory-floor guide.",
    targetKeyword: 'shower glass thickness guide',
    secondaryKeywords: ['shower door glass thickness', 'frameless shower glass thickness', '10mm vs 12mm shower glass', 'shower enclosure glass thickness', 'how thick should shower glass be'],
    searchKeywords: [
      'shower glass thickness', 'shower door thickness', 'frameless shower glass thickness',
      '10mm vs 12mm shower glass', 'how thick should shower glass be', 'shower enclosure glass',
      'walk-in shower glass thickness', 'tempered shower door glass',
      'CPSC 1201', 'EN 14428', 'GB 15763.2', 'AS 1288', 'tempered glass', 'safety glazing',
      '淋浴房玻璃厚度', '淋浴玻璃', '钢化淋浴房', '无框淋浴房 厚度'
    ],
    publishDate: '2026-10-12',
    updatedDate: '2026-10-12',
    category: 'Buyer Guide' as const,
    tags: ['shower glass', 'tempered glass', 'safety glass', 'frameless shower', 'bathroom glass', 'glass specification'],
    heroImage: '/images/blog/shower-glass-thickness-hero.webp',
    heroImageAlt: 'Frameless 10mm clear tempered shower enclosure with brass hinges, warm bathroom lighting, showing the typical panel geometry of a residential walk-in shower',
    heroImagePrompt: 'Professional architectural interior photography of a modern luxury bathroom featuring a frameless walk-in shower enclosure. 10 mm clear tempered glass panels, approximately 2000 mm tall × 900 mm wide, held by brushed brass wall-mounted clamps and a single pivot hinge on the door. Edge of the glass visible showing the characteristic clean polished arris. Warm bathroom lighting from a wall sconce creates soft reflections and highlights the glass thickness at the edge. Background: matte beige large-format porcelain tile walls, polished brass fixtures, a floor-standing rainfall shower head. 30-degree camera angle from the bathroom entrance, shallow depth of field focused on the glass edge and hinge detail. No humans in frame. Clean neutral palette with warm amber accent lighting matching Sincere Glass brand (dark #1C1F26, amber #DAA745 undertones). 4K photorealistic, architectural digest style, no text or watermarks.',
    author: DEFAULT_AUTHOR,
    readingTime: 15,
    featured: false,
    reviewedBy: { name: 'Albar', title: 'Technical Lead' },
    articleType: 'buyer-guide' as const,
    cluster: 'application',
    relatedProductSlugs: ['tempered-glass', 'laminated-glass', 'low-e-glass'],
    translations: {},
    changelog: [
      { date: '2026-10-12', note: 'Initial publish — second article in Application cluster' }
    ],
  },

  {
    slug: 'balustrade-glass-specification',
    title: 'Balustrade Glass Specification: Loads, Build-ups, and the Pendulum Test That Decides the Spec',
    excerpt: "Balustrade glass is not specified by thickness — it is specified by load case and failure behaviour. The 4 load inputs, 3 real-world build-ups (monolithic / PVB / SGP), EN 12600 impact classes, and the hardware decisions that quietly drive the glass make-up. Factory-perspective guide from a Wuhan laminating line.",
    targetKeyword: 'balustrade glass specification',
    secondaryKeywords: [
      'glass balustrade specification',
      'glass balustrade thickness',
      'glass railing specification',
      'balcony glass specification',
      'frameless glass balustrade',
      'laminated glass balustrade'
    ],
    searchKeywords: [
      'balustrade glass', 'balustrade glass specification', 'glass balustrade',
      'glass railing specification', 'glass guard specification',
      'frameless glass balustrade', 'laminated glass balustrade',
      'balcony glass thickness', 'glass railing thickness',
      'EN 12600', 'EN 1991-1-1', 'ASCE 7', 'IBC 2407', 'AS 1288', 'GB 50210',
      'SGP SentryGlas', 'PVB laminated', 'pendulum impact test',
      '栏杆玻璃', '玻璃栏杆', '阳台玻璃栏杆', '夹胶玻璃栏板', '栏板玻璃'
    ],
    publishDate: '2026-10-12',
    updatedDate: '2026-10-12',
    category: 'Buyer Guide' as const,
    tags: ['balustrade', 'glass railing', 'laminated glass', 'tempered glass', 'SGP', 'EN 12600', 'building codes', 'application'],
    heroImage: '/images/blog/balustrade-glass-hero.webp',
    heroImageAlt: 'Modern frameless glass balustrade on a commercial mezzanine with slim base-shoe mounting and continuous laminated panels',
    heroImagePrompt: 'Professional architectural photography of a modern commercial mezzanine with a frameless glass balustrade. Four large laminated glass panels (approximately 1.5m wide by 1.1m high each) mounted in a continuous slim stainless-steel base shoe, no top-rail, creating an uninterrupted glass guard along the mezzanine edge. The glass has a subtle greenish tint from the SGP interlayer visible at the laminated edge seam. Polished concrete floor on the mezzanine side, visible atrium drop beyond the glass showing a clean modern commercial interior with warm wood accents. 25-degree camera angle looking along the balustrade run with shallow depth of field focused on the mid-panel, mounting hardware visible but understated. Soft daylight from an atrium skylight above casting cool natural light on the glass with warm amber accent lighting on nearby surfaces. Clean modern architecture, no humans in frame, no cluttered background elements, no text or watermarks. 4K photorealistic, architectural documentary style.',
    author: DEFAULT_AUTHOR,
    readingTime: 15,
    featured: false,
    reviewedBy: { name: 'Albar', title: 'Technical Lead' },
    articleType: 'buyer-guide' as const,
    cluster: 'application' as const,
    relatedProductSlugs: ['laminated-glass', 'tempered-glass', 'insulated-glass'],
    tldr: [
      'Balustrade glass is specified by load case, not thickness. The four inputs are: horizontal line load (kN/m), concentrated point load, infill area load, and soft-body impact class (EN 12600).',
      'Framed and frameless balustrades are different structural problems. Frameless makes the glass a cantilever and roughly doubles the required thickness.',
      'Monolithic tempered is now restricted in most codes for guard duty. The default commercial build-up is 8+1.52+8 PVB (framed) or 10+1.52+10 SGP (frameless).',
      'EN 12600 Class 1(B)1 — 1200 mm pendulum drop — is required for frameless or public-access balustrades. Class 2(B)2 (450 mm) is the residential minimum.',
      'Mounting hardware drives the glass spec. Base shoe allows the thinnest viable build-up; standoff fittings and spigots step the glass up one notch.',
      'Heat-soaked (EN 14179) tempered is non-optional for balustrade work. The ~15% cost premium eliminates spontaneous NiS failure after installation.'
    ],
    buyerFaq: [
      {
        q: "What's the typical MOQ for custom balustrade glass orders?",
        a: 'Our standard MOQ for laminated tempered balustrade glass is 100 m² per order, or roughly 60 panels at typical 1.5 m × 1.1 m dimensions. For specialty build-ups (SGP interlayer, jumbo sizes above 3 m, custom coloured interlayer) MOQ steps up to 200 m². We quote smaller runs case-by-case, especially for repeat projects.',
      },
      {
        q: 'How long does a balustrade glass order take from PO to shipment?',
        a: 'Standard build-ups ship in 25–35 days from PO. Heat-soaked tempered laminated with PVB: 30 days. SGP laminated: 35–40 days (SGP interlayer has a slightly longer autoclave cycle and is sometimes stock-limited). Jumbo sizes above 3 m: add 7–10 days for scheduling the jumbo line. Sea freight to EU/US/AU adds 25–40 days depending on route.',
      },
      {
        q: 'What test certificates do you provide with balustrade glass shipments?',
        a: 'Every shipment includes mill test certificates for the base glass, EN 12150 or ASTM C1048 tempering certificates with surface compressive stress values, EN 12600 or equivalent pendulum impact test reports for the specific build-up, EN 14179 heat-soak test certificates when specified, and SGP/PVB interlayer MSDS and performance datasheets. For EU shipments we provide CE marking documentation per EN 14449.',
      }
    ],
    translations: {},
    changelog: [
      { date: '2026-10-12', note: 'Initial publish — third article in Application cluster, unlocks Pillar eligibility' }
    ],
  },

  {
    slug: 'architectural-glass-applications-guide',
    title: "Architectural Glass Applications: The Complete Buyer's Zone Guide",
    excerpt: "Six application zones cover 95% of commercial glazing — facade, interior, balustrade, shower, skylight, floor. Each has its own code, its own loads, its own default build-up. Interactive building explorer, decoded glazing schedule, and the zone-by-product decision matrix.",
    targetKeyword: 'architectural glass applications',
    secondaryKeywords: [
      'glass by application',
      'glass selection by application',
      'architectural glazing applications',
      'glass application guide',
      'glazing applications guide'
    ],
    searchKeywords: [
      'architectural glass applications', 'glass applications', 'glazing applications',
      'glass by application', 'glass selection by application',
      'application pillar guide', 'glass zone guide',
      'glazing schedule', 'glass spec sheet', 'glass application matrix',
      'facade glass', 'balustrade glass', 'shower glass', 'skylight glass', 'interior glass',
      'glass floor', 'glass stair', 'IGU facade', 'laminated balustrade',
      '建筑玻璃应用', '建筑玻璃选型', '幕墙 栏杆 淋浴 天窗', '玻璃应用场景', '按应用选玻璃'
    ],
    publishDate: '2026-10-12',
    updatedDate: '2026-10-12',
    category: 'Buyer Guide' as const,
    tags: ['pillar', 'architectural glass', 'applications', 'facade', 'balustrade', 'shower', 'skylight', 'glazing schedule', 'specification'],
    heroImage: '/images/blog/architectural-glass-applications-hero.webp',
    heroImageAlt: 'Modern mixed-use commercial building interior cutaway showing six distinct glass application zones — curtain wall facade, interior glass partition, atrium balustrade, shower enclosure, overhead skylight, and glass floor landing — in one unified architectural scene',
    heroImagePrompt: 'Wide-angle architectural illustration photograph of a modern mixed-use commercial building interior, cutaway cross-section view showing six distinct glass application zones in one scene: a floor-to-ceiling curtain wall facade on the far left reflecting cool daylight, an interior glass office partition center-left with subtle acoustic laminated edge visible, a frameless glass atrium balustrade with slim stainless base shoe center-right overlooking a lower atrium level, a frameless shower enclosure visible through an open bathroom door on the right, a geometric glass skylight overhead casting patterned light, and a small structural glass stair tread visible in the lower right. Clean modern architecture with polished concrete floors, warm wood accents, exposed structural steel. Each glass zone has subtle warm amber highlight showing its position. 25-degree camera angle with deep depth of field, cinematic daylight from the skylight above mixing with warm interior lighting. No humans in frame, no cluttered details, no text or watermarks. 4K photorealistic, museum-exhibit quality, documentary architectural style.',
    author: DEFAULT_AUTHOR,
    readingTime: 16,
    featured: true,
    isPillar: true,
    reviewedBy: { name: 'Albar', title: 'Technical Lead' },
    articleType: 'buyer-guide' as const,
    cluster: 'application' as const,
    relatedProductSlugs: ['tempered-glass', 'laminated-glass', 'insulated-glass', 'low-e-glass', 'enameled-glass'],
    tldr: [
      'Specify glass by application zone, not by product. Each of the six zones (facade / interior / balustrade / shower / skylight / floor) has its own code, loads, and default build-up.',
      'A glazing schedule compresses an entire specification into one line of notation. Reading it correctly — especially the surface number (#2 vs #3) and interlayer type (PVB vs SGP) — is where most specification errors hide.',
      'The decision flows in one direction: application → loads → required failure mode → build-up → certification. Starting from a product and working backward produces over-engineered facades and under-engineered balustrades.',
      'Tempered monolithic is restricted or forbidden in most life-safety applications (balustrade, skylight, floor) because it offers zero post-breakage retention. The shower is the one zone where it dominates.',
      'IGU and Low-E IGU dominate facade and overhead zones but are explicitly inappropriate for balustrade, shower, and floor applications. Any "IGU" outside facade/overhead is a probable specification error.',
      'One project typically has 3–5 distinct glass marks. A single "project glass" is almost always wrong — it either over-specifies partitions or under-specifies safety-critical zones.'
    ],
    buyerFaq: [
      {
        q: 'Can one factory supply all glass marks on a project, or do I need multiple vendors?',
        a: 'We can supply all five families (tempered, laminated, IGU, Low-E IGU, enameled) from the Wuhan plant for any project where the dimensions and quantities meet MOQ. The advantage of single-source is consistent certification paperwork, matched glass tint across marks (small colour differences between batches become visible when panels are adjacent), and consolidated shipping. For projects below 300 m² total, single-source is almost always more economical than multi-vendor.',
      },
      {
        q: 'What is the fastest turnaround for a mixed-mark project?',
        a: 'A typical project with 4-5 marks totalling 500–1500 m² ships 35–45 days from PO with full certification paperwork. Facade IGU and balustrade laminated are the critical-path items because they require the IGU line and the autoclave respectively — both operate on scheduled cycles. Shower and partition tempered run on the tempering line directly and are rarely the bottleneck. Sea freight to EU/US/AU adds 25–40 days.',
      },
      {
        q: "Can you work from an architect's drawing set directly, or do you need a glass schedule?",
        a: 'Both. Our estimating team routinely reads full drawing sets (plans, sections, elevations) and extracts a glass schedule when the architect has not provided one — this is included in the quote process for projects over 500 m². For smaller projects we ask for the schedule or a filled-in RFQ template; working from scratch for small volumes delays the quote by 2-3 days.',
      }
    ],
    translations: {},
    changelog: [
      { date: '2026-10-12', note: 'Initial pillar publish — Application cluster Pillar Page, completing the three-pillar architecture (Types / Manufacturing / Applications)' }
    ],
  },

  {
    slug: "how-to-import-glass-from-china",
    title: "How to Import Architectural Glass from China: A Buyer's 5-Stage Playbook",
    excerpt: "The 5-stage import journey architects and glazing contractors actually run — supplier scorecard, Incoterms explorer, container load calculator, and a worked landed-cost build-up from an operating Wuhan factory.",
    targetKeyword: "how to import glass from China",
    secondaryKeywords: [
      "import glass from China",
      "China glass supplier verification",
      "architectural glass sourcing China",
      "China glass FOB CIF",
      "import tempered glass from China",
      "import laminated glass from China to US"
    ],
    searchKeywords: [
      "import glass from China", "how to import glass", "China glass supplier",
      "sourcing glass from China", "China glass factory", "glass procurement China",
      "import laminated glass from China to US", "import tempered glass from China",
      "FOB glass China", "CIF glass China", "DDP glass",
      "Incoterms 2020 glass", "VGM SOLAS glass", "glass container loading",
      "architectural glass import", "China glass MOQ", "China glass CCC verification",
      "进口中国玻璃", "中国玻璃供应商", "玻璃出口", "玻璃外贸", "幕墙玻璃采购"
    ],
    publishDate: "2026-10-13",
    updatedDate: "2026-10-13",
    category: "Buyer Guide",
    tags: ["buyer guide", "sourcing", "import", "Incoterms", "freight", "supplier verification", "China manufacturing"],
    heroImage: "/images/blog/how-to-import-glass-from-china-hero.webp",
    heroImageAlt: "A Chinese glass factory loading dock with a 20-foot shipping container being loaded with crated architectural glass panels destined for export",
    heroImagePrompt: "Industrial documentary photography of a modern Chinese architectural glass factory loading dock. Foreground: a 20-foot steel shipping container with its doors open, revealing standing A-frame crates holding large laminated and tempered glass panels (approximately 1.5m x 2.5m) carefully loaded with wooden dunnage and corner protectors visible, the glass showing subtle blue-green Low-E tint. A forklift with soft forks is positioned mid-loading, lifting an A-frame crate toward the container. Background: clean modern factory loading bay, polished concrete floor, 'EXPORT' zone markings, overhead gantry crane rails, late-afternoon warm amber sunlight pouring in from an open bay door creating long shadows. Visible shipping documents on a clipboard on a nearby pallet. 25-degree camera angle from behind the loading forklift. Shallow depth of field focused on the container doorway and crated glass inside. No humans in frame, no visible brand logos, no text or watermarks. 4K photorealistic, documentary industrial photography style, warm late-afternoon lighting with warm amber accents on the dark steel container.",
    author: DEFAULT_AUTHOR,
    readingTime: 18,
    featured: false,
    reviewedBy: { name: "Albar", title: "Technical Lead" },
    articleType: "buyer-guide" as const,
    cluster: "buyer-guide",
    relatedProductSlugs: ["tempered-glass", "laminated-glass", "insulated-glass", "low-e-glass"],
    translations: {},
    tldr: [
      "A direct China buy saves 30–50% vs local supply on orders above roughly 200 m² — below that threshold freight and clearance fixed costs eat the margin.",
      "The 5-stage journey: shortlist (3–5 vetted factories) → verify (credentials + sample + audit) → specify (unambiguous RFQ) → logistics (Incoterms + VGM) → QC (pre-shipment inspection + container loading).",
      "FOB is the right default Incoterm for most glass buyers; CIF buries freight you can't verify; DDP sounds attractive but is rarely well executed.",
      "A 20-foot container is the right choice for architectural glass: the limit is weight (~24 tonnes), not cube (33 m³) — a 40' HQ earns its place only when panels exceed ~2.6 m height.",
      "Worked example: 100 panels of 6-1.52-6 laminate (375 m²) land in Los Angeles at ~USD 34/m² all-in, versus ~USD 55–80/m² from a local distributor."
    ],
    buyerFaq: [
      {
        q: "What does it typically cost to import laminated glass from China to the United States?",
        a: "A worked example: one 20-foot container of 6-1.52-6 clear laminated glass from Shanghai (approximately 375 m², or 100 panels of 1500×2500 mm) lands in Los Angeles at roughly USD 12,500–13,500 total — about USD 33–36 per m² delivered. The build-up: glass FOB (~USD 22/m²), ocean freight (~USD 2,400 per 20'), 4.9% MFN duty under HTSUS 7007, 0.3% marine insurance, customs broker and port fees, plus ~50-mile inland drayage. The same specification sourced from a US distributor typically runs USD 55–80 per m² delivered — a 40–55% delta that only scales above roughly 200 m² where freight and clearance fixed costs are absorbed. Verify current duty rates at hts.usitc.gov and get a live ocean freight quote before committing to a budget.",
      },
      {
        q: "What is the MOQ for architectural glass export orders from China?",
        a: "Most Chinese glass factories, Sincere Glass included, accept orders starting at one 20-foot container (approximately 200–400 m² depending on glass thickness and panel size). Below that volume, per-m² freight and clearance costs climb sharply and local supply usually wins. For specialty or small-batch orders, a trading company can consolidate but at a markup.",
      },
      {
        q: "What certifications do I need from a Chinese glass supplier for export shipments?",
        a: "The baseline is ISO 9001:2015 and the China 3C (CCC) certificate under GB 15763.2-2005 (tempered) or GB 15763.3-2009 (laminated). For Europe, you additionally need EN 12150-1:2015 and EN 14449:2005 test reports to support CE marking. For North America, ANSI Z97.1-2015 or CPSC 16 CFR 1201 test reports where safety-glazing categories apply. Always verify the certificate number on the issuing body's website rather than trusting a PDF.",
      },
      {
        q: "What is the typical lead time for a custom glass order from China?",
        a: "From our Wuhan plant, standard tempered glass runs 25–35 days from PO to ex-works ready. Laminated and Low-E coated glass runs 30–45 days because the coating lead time and interlayer cure window stack sequentially. Insulated glass units with Low-E are similar. Add 1–2 weeks for pre-shipment inspection and container loading, then transit time (18–35 days by sea depending on destination).",
      },
      {
        q: "What's the difference between FOB and CIF when quoting glass from China?",
        a: "FOB (Free On Board) means the seller gets the goods onto the vessel at a Chinese port; the buyer handles ocean freight, insurance, destination clearance and delivery. CIF (Cost, Insurance, Freight) adds ocean freight and minimum marine insurance to the seller's scope, through arrival at the destination port. Risk still transfers to the buyer at the Chinese port of loading under both — a common misunderstanding. FOB is the default for buyers with their own forwarder; CIF simplifies budgeting but can be more expensive than FOB plus independent freight.",
      },
      {
        q: "Can Sincere Glass ship DDP (duty paid) to my country?",
        a: "DDP service for architectural glass is possible for specific destinations but introduces significant risk the seller cannot always manage well — local permits, customs classification disputes, destination trucking variability. For most buyers we recommend FOB Shanghai or Ningbo with your preferred forwarder, or CIF to a named port if you want a landed-at-port number. We're happy to quote DDP for established destinations; email the contact page to request a specific lane.",
      },
      {
        q: "What payment terms should I expect from a Chinese glass factory?",
        a: "Industry norm for first orders is 30% T/T deposit on PO confirmation, 70% T/T balance against a copy of the bill of lading (or against pre-shipment inspection report, if third-party inspection is used). L/C at sight is accepted for larger orders. 100% advance payment is a red flag — a serious factory should not need it. For repeat business some suppliers extend to 20/80 or offer OA (open account) terms after 2–3 successful shipments.",
      }
    ],
    changelog: [
      { date: "2026-10-13", note: "Initial publish — first article in Buyer's Guide cluster. v1.1: SSR methodology shadow + table caption + US FAQ" }
    ],
  },

  {
    slug: 'glass-shipping-container-loading-guide',
    title: "Glass Container Shipping: The Factory Playbook for Crating, Loading, and Zero-Damage Delivery",
    excerpt: "The operational guide behind every architectural glass container we seal: 4 crate types, weight-vs-volume math, the 7-step loading protocol, the 6 damage zones to design against, FCL vs LCL, ICC marine insurance, HS codes, and the 5 pre-seal photos every buyer should demand.",
    targetKeyword: 'glass container shipping',
    secondaryKeywords: [
      'shipping glass in containers',
      'glass container loading',
      'glass container packaging',
      'glass FCL vs LCL',
      'how to ship glass from china',
      'glass sea freight packaging'
    ],
    searchKeywords: [
      'glass container shipping', 'shipping glass in containers', 'glass container loading',
      'glass FCL', 'glass LCL', 'how to ship glass from china', 'glass sea freight',
      'glass packaging export', 'glass crate types', 'A-frame glass crate',
      'L-type glass crate', 'glass container weight', '20DC glass', '40HQ glass',
      'ISPM-15', 'ICC A clause', 'marine insurance glass', 'HS code 7007', 'HS code 7008',
      '玻璃海运', '玻璃集装箱', '玻璃出口装柜', '玻璃海运包装'
    ],
    publishDate: '2026-10-14',
    updatedDate: '2026-10-14',
    category: 'Buyer Guide',
    tags: ['logistics', 'export packaging', 'container shipping', 'marine insurance', 'HS codes', 'buyer guide'],
    heroImage: '/images/blog/glass-shipping-container-loading-hero.webp',
    heroImageAlt: 'Open 40-foot high-cube shipping container at a dock showing vertically crated architectural glass panels secured with ratchet straps, moisture absorber bags visible near ceiling',
    heroImagePrompt: "Industrial dock photography, late afternoon: a 40-foot high-cube shipping container with its rear doors fully open, revealing custom-built wooden A-frame crates stacked vertically against both side walls, each crate holding large architectural glass panels wrapped in foam padding and translucent plastic sheeting. Yellow ratchet straps clearly visible securing crates to interior tie-down rails. White moisture-absorber bags hanging from ceiling tie-down loops near the top of the container. Warm amber-golden sunlight streaming in through the open doors, casting long directional light across the glass stack and polished concrete dock floor. Weathered concrete port apron, forklift tines partially visible on the lower-left edge, container number stencilled on door panel. 25-degree camera angle slightly below the container doorway looking in, deep depth of field showing crates in the front and the rear door frame simultaneously. Clean industrial dock environment, no humans in frame. 4K photorealistic, documentary logistics-photography style, no text on crates or overlays.",
    author: DEFAULT_AUTHOR,
    readingTime: 17,
    featured: false,
    reviewedBy: { name: 'Albar', title: 'Technical Lead' },
    articleType: 'buyer-guide' as const,
    cluster: 'buyer-guide',
    relatedProductSlugs: ['tempered-glass', 'laminated-glass', 'insulated-glass'],
    translations: {},
    changelog: [
      { date: '2026-10-14', note: 'Initial publish — Buyer-Guide cluster article 2 of 3 (Pillar activates at 3)' }
    ],
  },
  {
    slug: "architectural-glass-supplier-china-vetting",
    title: "How to Vet a China Glass Supplier: A 5-Risk Threat Model from the Factory Floor",
    excerpt: "The deep-dive playbook on supplier vetting: five independent risks, the free document checks that cost nothing, the 90-minute video audit script by station, the eight certifications decoded against their public registries, and the signals that are negotiable vs the ones to walk away from.",
    targetKeyword: "how to vet a china glass supplier",
    secondaryKeywords: [
      "china glass supplier audit",
      "vet glass manufacturer china",
      "glass factory audit checklist",
      "verify china glass factory",
      "chinese glass supplier verification"
    ],
    searchKeywords: [
      "how to vet a china glass supplier",
      "china glass supplier audit",
      "glass factory audit checklist",
      "verify china glass factory",
      "vet glass manufacturer china",
      "chinese glass supplier verification",
      "glass supplier vetting",
      "glass supplier due diligence",
      "pre-shipment inspection glass",
      "SGCC verification",
      "CNAS",
      "GSXT",
      "SGS CCIC BV",
      "DoP CE marking",
      "NANDO",
      "工厂审核",
      "玻璃厂验厂",
      "供应商审核清单",
      "营业执照查询",
      "企查查 天眼查"
    ],
    publishDate: "2026-10-15",
    updatedDate: "2026-10-15",
    category: "Buyer Guide",
    tags: [
      "supplier vetting",
      "china sourcing",
      "factory audit",
      "pre-shipment inspection",
      "certification verification",
      "GB 15763",
      "EN 12150",
      "CE marking",
      "ANSI Z97.1",
      "buyer guide"
    ],
    heroImage: "/images/blog/supplier-vetting-hero.webp",
    heroImageAlt: "A buyer on a video call conducting a live factory audit, laptop showing a split view of a Chinese glass tempering furnace line next to a vetting checklist, business licence document on the desk",
    heroImagePrompt: "Documentary photography, over-the-shoulder shot of a business buyer at a wooden office desk conducting a live video audit of a Chinese glass factory. Laptop screen fills the center of the frame showing a split view: left side a live video feed of a glass tempering furnace with glowing orange glass panels inside and a factory operator holding a smartphone camera, right side a digital checklist with checkboxes next to station names like 'cutting', 'tempering', 'IGU assembly'. On the desk next to the laptop: a printed business licence document, a notepad with handwritten notes, a coffee cup, and a smartphone showing a WhatsApp video call interface. Warm afternoon window light from the left casting soft shadows. Shallow depth of field focused on the laptop screen. Clean modern office setting, no identifying brand marks or logos. No humans in frame beyond the buyer's hands on the keyboard at the lower edge. 4K photorealistic, documentary journalism style, no text or watermarks beyond what appears naturally in the on-screen interfaces.",
    author: DEFAULT_AUTHOR,
    readingTime: 18,
    featured: false,
    reviewedBy: { name: "Albar", title: "Technical Lead" },
    articleType: "buyer-guide" as const,
    cluster: "buyer-guide",
    relatedProductSlugs: ["tempered-glass", "laminated-glass", "insulated-glass"],
    translations: {},
    changelog: [
      { date: "2026-10-15", note: "Initial publish — third article in Buyer-Guide cluster (unlocks Pillar activation)" }
    ],
  },


  {
    slug: 'architectural-glass-china-buyer-guide',
    title: "The China Architectural Glass Buyer Guide: Who, Why, and How to Source Right",
    excerpt: "2026 China architectural glass sourcing hub: 6-phase lifecycle, landed-cost math, and links to vetting, shipping, Middle East SABER & ASEAN FORM E guides.",
    targetKeyword: 'architectural glass china buyer guide',
    secondaryKeywords: [
      'buying architectural glass from china',
      'china glass sourcing guide',
      'how to buy glass from china manufacturer',
      'architectural glass procurement china',
      'china architectural glass sourcing'
    ],
    searchKeywords: [
      'architectural glass china buyer guide', 'china glass sourcing', 'buying glass from china',
      'how to source glass china', 'china architectural glass procurement',
      'buyer guide glass china', 'china glass factory buyer', 'importing glass china guide',
      'china glass supplier guide', 'glass sourcing hub china',
      '中国建筑玻璃采购', '从中国采购玻璃', '中国玻璃厂采购指南', '中国建筑玻璃供应商选择',
      'FOB', 'IGU', 'landed cost', 'HS code glass'
    ],
    publishDate: '2026-10-19',
    updatedDate: '2026-12-28',
    category: 'Buyer Guide',
    tags: ['pillar', 'buyer guide', 'china sourcing', 'architectural glass', 'sourcing lifecycle', 'landed cost', 'supplier vetting'],
    heroImage: '/images/blog/architectural-glass-china-buyer-guide-hero.webp',
    heroImageAlt: "A buyer's desk with an architectural glass sample, a shipping container drawing, a RFQ document, and a pen — overview of the China sourcing process",
    heroImagePrompt: "Professional editorial photography, overhead flat-lay on a dark wood desk. Composition includes: (1) a small rectangular architectural glass sample with visible Low-E coating sheen in the top-left, (2) a half-unfolded technical drawing of a 40-foot shipping container with glass crates stacked inside in the top-right, (3) a RFQ specification document with legible headings like 'Make-up', 'Standards', 'Lead time' in the center, (4) a dark fountain pen diagonally resting across the RFQ, (5) a small Chinese business card with a factory logo partially tucked under the drawing in the bottom-right. Warm amber desk lamp light from above-left casting soft long shadows. Rich dark wood texture with subtle grain. Shallow depth of field focused on the center RFQ document. Muted palette with warm amber accents. Documentary editorial aesthetic. No visible text other than the generic specification headings. 4K photorealistic.",
    author: DEFAULT_AUTHOR,
    readingTime: 20,
    featured: true,
    isPillar: true,
    reviewedBy: { name: 'Albar', title: 'Technical Lead' },
    articleType: 'buyer-guide',
    cluster: 'buyer-guide',
    relatedProductSlugs: ['tempered-glass', 'laminated-glass', 'insulated-glass', 'low-e-glass', 'enameled-glass'],
    translations: {},
    changelog: [
      { date: '2026-10-19', note: 'Initial publish — Pillar Page for Buyer-Guide cluster (hub for #13 import, #14 shipping, #15 vetting)' }
    ],
  },
  {
    slug: '12mm-tempered-glass-specifications',
    title: "12mm Tempered Glass: Weight, Max Size, Specs & Price",
    excerpt: "12mm tempered glass specs: 30 kg/m2 weight, max jumbo size 3.3x15m, balustrade & storefront load limits, plus 2026 FOB Wuhan pricing & 10-15 day lead time.",
    targetKeyword: '12mm tempered glass',
    secondaryKeywords: ['12mm toughened glass', '12mm tempered glass specifications', '12mm tempered glass max size', '12mm tempered glass price', '12mm safety glass'],
    searchKeywords: [
      '12mm tempered', '12mm tempered glass', '12mm toughened glass', '1/2 inch tempered glass',
      '12mm safety glass', '12 mm tempered', 'half inch tempered',
      'tempered glass thickness', 'tempered glass panel size', 'tempered balustrade glass',
      'GB 15763.2', 'ASTM C1048', 'EN 12150', 'ANSI Z97.1',
      '12\u6beb\u7c73\u94a2\u5316\u73bb\u7483', '12mm\u94a2\u5316\u73bb\u7483', '12\u539a\u94a2\u5316', '\u680f\u6746\u94a2\u5316\u73bb\u7483', '\u94a2\u5316\u539a\u5ea6'
    ],
    publishDate: '2026-10-20',
    updatedDate: "2026-11-24" /* SG-GSC-OPT-202611-V1:12mm-tempered-glass-specifications */,
    category: 'Product Knowledge' as const,
    tags: ['tempered glass', '12mm', 'specifications', 'balustrade', 'storefront', 'product deep dive'],
    heroImage: '/images/blog/12mm-tempered-glass-hero.webp',
    heroImageAlt: 'Stack of 12mm tempered glass panels on a factory handling frame with cut edges clearly visible showing the exact thickness',
    heroImagePrompt: "Industrial photography of a vertical stack of 12mm tempered architectural glass panels mounted on a steel handling frame inside a modern glass factory. Panels are approximately 2m x 3m, visibly 12mm thick on the exposed edges, with clear factory-fresh float-glass tint. Soft overhead industrial lighting with warm amber accent light pooling on the top edges revealing the exact thickness. Shallow depth of field focused on the exposed stack edges where thickness is visible. Clean neutral grey concrete floor, a dark painted steel A-frame holding the panels upright. 25-degree camera angle from the handling bay. No humans in frame, no visible text or branding. 4K photorealistic, documentary industrial style.",
    author: DEFAULT_AUTHOR,
    readingTime: 14,
    featured: false,
    reviewedBy: { name: 'Albar', title: 'Technical Lead' },
    articleType: 'buyer-guide' as const,
    cluster: 'product',
    relatedProductSlugs: ['tempered-glass', 'laminated-glass', 'low-e-glass'],
    translations: {},
    changelog: [
      { date: '2026-10-20', note: 'Initial publish \u2014 first article in Product Deep Dives cluster' }
    ],
  },
  {
    slug: 'sgp-vs-pvb-interlayer-cost',
    title: "SGP vs PVB Interlayer Cost: When the Ionoplast Premium Pays Back (And When It Doesn't)",
    excerpt: "The interlayer alone is 15 to 40 percent of a laminated glass invoice. A factory-perspective guide to the real cost delta of SGP vs PVB, the performance SGP actually buys, the six specification scenarios we see most often, and a lifecycle ROI framework from a Wuhan laminating line.",
    targetKeyword: 'sgp vs pvb interlayer cost',
    secondaryKeywords: [
      'sgp vs pvb cost',
      'sgp interlayer price',
      'pvb vs sgp price difference',
      'ionoplast vs pvb cost',
      'sentryglas vs pvb cost',
      'when to use sgp instead of pvb'
    ],
    searchKeywords: [
      'sgp vs pvb cost', 'sgp interlayer price', 'pvb vs sgp price difference',
      'ionoplast vs pvb cost', 'sentryglas pvb comparison cost',
      'when to use sgp interlayer', 'sgp premium laminated glass',
      'SGP', 'PVB', 'SG', 'ionoplast', 'SentryGlas',
      'SGP\u5939\u5c42\u4ef7\u683c', 'PVB\u4e0eSGP\u6210\u672c'
    ],
    publishDate: '2026-10-21',
    updatedDate: '2026-10-21',
    category: 'Product Knowledge' as const,
    tags: ['laminated glass', 'SGP', 'PVB', 'interlayer', 'cost analysis', 'product deep dive', 'buyer guide'],
    heroImage: '/images/blog/sgp-vs-pvb-interlayer-cost-hero.webp',
    heroImageAlt: 'Macro split-screen comparison of PVB and SGP laminated glass edges showing the warm-amber PVB interlayer on the left and the crystal-clear SGP ionoplast interlayer on the right',
    heroImagePrompt: "Macro split-screen studio photography of two laminated glass edge samples standing on polished dark concrete surface. Left sample: 10mm+PVB+10mm laminated glass, edge-on view showing the characteristic warm-amber translucent PVB interlayer (0.76mm thick band) sandwiched between two clear glass panes, subtle optical warmth and slight visible flex at the interlayer line. Right sample: 10mm+SGP+10mm laminated glass, edge-on view showing the crystal-clear SGP ionoplast interlayer (1.52mm thick band), visually rigid structural lattice appearance, no amber tint. Both samples labelled with small discreet brass tag at the base reading just 'PVB' and 'SGP' in minimal serif font. Dark #1C1F26 background with warm #DAA745 amber rim lighting raking across the glass edges from the left, highlighting the interlayer bands. Shallow depth of field focused precisely on both interlayer bands simultaneously. 16:9 cinematic composition, 25-degree slight-above camera angle. No humans, no additional text, no brand logos. 4K photorealistic, museum-exhibit quality, documentary industrial photography style.",
    author: DEFAULT_AUTHOR,
    readingTime: 15,
    featured: false,
    reviewedBy: { name: 'Albar', title: 'Technical Lead' },
    articleType: 'buyer-guide' as const,
    cluster: 'product',
    relatedProductSlugs: ['laminated-glass', 'tempered-glass', 'insulated-glass'],
    tldr: [
      "On a 6-0.76-6 clear laminate, PVB is about 15 percent of FOB cost. Swap to 1.52 mm SGP and the interlayer jumps to 35-40 percent of the finished laminate.",
      "SGP buys three things PVB cannot deliver at any thickness: 100x the shear modulus (composite action), hours of post-breakage retention, and open-edge durability in humid climates.",
      "SGP is not an acoustic upgrade. Standard PVB outperforms SGP on STC at the same build-up; acoustic PVB beats both.",
      "Mix PVB and SGP in the same project. Facade IGUs and interior partitions: PVB. Balustrade, overhead, and open-edge details: SGP.",
      "Edge sealing, delamination remediation, and the hardware upside of thinner SGP build-ups are hidden cost lines that quietly swing lifecycle math.",
      "Decision rule: if the application is structural or safety-critical, or the edge is exposed, or the warranty is 10+ years, SGP wins on lifecycle cost even when PVB wins on day 0."
    ],
    buyerFaq: [
      {
        q: "What is the MOQ for SGP vs PVB laminated glass export orders?",
        a: "Standard PVB laminated runs at 100 m2 MOQ. SGP is 200 m2 because the material is often stock-limited and the autoclave cycle is longer. Below those thresholds the per-m2 price steps up for both.",
      },
      {
        q: "How much longer is the lead time for an SGP order?",
        a: "Standard PVB ships 25-35 days from PO. SGP typically ships 35-45 days. The delta is driven by SGP material lead time at Kuraray or Trosifol plus the longer autoclave cycle. For time-critical orders we reserve the SGP material at PO signing.",
      },
      {
        q: "Can you supply both PVB and SGP marks under one PO?",
        a: "Yes. Most projects we ship include a mix. Consolidating under one supplier gets you matched glass tint across marks, consistent certification paperwork, and a single bill of lading. Mixing cost delta is marginal — the SGP marks carry their own cost; the PVB marks keep theirs.",
      },
      {
        q: "What certifications do you supply with SGP laminated glass?",
        a: "Mill test certificates for the base glass, EN 12150 or ASTM C1048 tempering reports with surface compressive stress values, EN 12600 pendulum impact test reports for the specific build-up, EN 14449 CE marking documentation for EU shipments, and the Kuraray or Trosifol interlayer certificate of analysis with batch traceability. Heat-soak (EN 14179) certificates when specified.",
      },
      {
        q: "How do I RFQ an SGP vs PVB cost comparison from your plant?",
        a: "Send the glass schedule with each mark's build-up (e.g. '10-1.52-10 tempered SGP') plus the quantities per mark. We return a line-by-line PVB and SGP comparison for marks where both are credible, so you see the real delta for your specific project rather than a generic index.",
      }
    ],
    translations: {},
    changelog: [
      { date: '2026-10-21', note: 'Initial publish — second article in Product Deep Dives cluster' }
    ],
  },
  {
    slug: 'jumbo-architectural-glass-panels',
    title: "Jumbo Architectural Glass Panels: Capability, Specs, and Sourcing for 3 m x 15 m Builds",
    excerpt: "Jumbo glass starts at the point most factories can't produce it. A capability-driven guide to the physical limits of oversized tempered, laminated, and insulated panels, the four hard gates that filter the global supplier set, the transport reality from port to crane, and the 10-field RFQ that stops a landmark facade from drifting over budget. Written from a Wuhan line that runs 3 m x 15 m tempering and dry-laminating daily.",
    targetKeyword: 'jumbo architectural glass panels',
    secondaryKeywords: [
      'oversized tempered glass',
      'large format glass panels',
      'jumbo tempered glass size',
      'maximum glass panel size',
      '3.3.3m x 15m glass',
      'oversized architectural glass'
    ],
    searchKeywords: [
      'jumbo glass', 'jumbo architectural glass', 'oversized glass panels',
      'oversized tempered glass', 'large format glass', 'maximum tempered glass size',
      'jumbo laminated glass', 'jumbo IGU', 'oversized IG unit',
      'jumbo furnace', 'large architectural glass panels',
      '3.3.3m x 15m glass', '3000 x 15000 mm glass', 'ultra-jumbo glass',
      '\u8d85\u5927\u73bb\u7483', '\u8d85\u5927\u5c3a\u5bf8\u94a2\u5316\u73bb\u7483',
      '\u5de8\u578b\u73bb\u7483\u5e55\u5899', '\u5f02\u578b\u8d85\u5927\u5939\u80f6\u73bb\u7483'
    ],
    publishDate: '2026-10-22',
    updatedDate: '2026-10-22',
    category: 'Product Knowledge' as const,
    tags: ['tempered glass', 'laminated glass', 'insulated glass', 'jumbo glass', 'oversized glass', 'procurement', 'product deep dive'],
    heroImage: '/images/blog/jumbo-architectural-glass-panels-hero.webp',
    heroImageAlt: 'Industrial photography of a 3 m by 15 m jumbo tempered architectural glass panel being lifted vertically by overhead crane rig from a jumbo tempering furnace in a modern factory',
    heroImagePrompt: "Wide-angle industrial photography inside a modern jumbo glass tempering plant. Centerpiece: a single 3 m x 15 m ultra-large tempered architectural glass panel suspended vertically by an overhead gantry crane with specialized vacuum-cup lifting rig gripping the top edge. Panel appears pristine with a subtle warm reflection catching rim-light from the still-visible furnace glow in the background. Scale is emphasized by a human-less environment with proportional industrial elements: the panel visibly reaches from near the polished concrete floor to several meters below the high factory ceiling. Behind the panel, the open end of a horizontal roller-hearth jumbo tempering furnace is visible, interior still radiating warm orange glow from heating elements. Overhead ceiling-mounted crane rail runs the full length of the frame. Industrial lighting with warm amber accent from the furnace creating subtle highlights across the glass surface and polished concrete floor. 25-degree camera angle from mezzanine viewing position, deep depth of field keeping both the panel and the furnace in focus. Clean modern factory environment, no humans in frame, no visible text or watermarks. 4K photorealistic, documentary industrial photography style, museum-exhibit quality lighting.",
    author: DEFAULT_AUTHOR,
    readingTime: 17,
    featured: false,
    reviewedBy: { name: 'Albar', title: 'Technical Lead' },
    articleType: 'buyer-guide' as const,
    cluster: 'product',
    relatedProductSlugs: ['tempered-glass', 'laminated-glass', 'insulated-glass'],
    tldr: [
      "Jumbo is not one threshold. Tempered mono jumps to jumbo past 2.6 x 5 m, laminated past 2.5 x 6 m, and sealed IGU past 2.5 x 4 m. Mix them at RFQ and get three different no answers.",
      "Four hard gates filter global jumbo capability: tempering furnace envelope, laminating autoclave, IG assembly line, and transport. Any single gate failing blocks the panel.",
      "The Sincere Wuhan envelope is 3 x 15 m tempering, 3 x 15 m dry-laminating autoclave, and 3 x 6 m sealed IG. Beyond 3 x 15 m, the global supplier count collapses to the low hundreds.",
      "Transport almost never bottlenecks jumbo. 40 ft high-cube handles up to 11.8 m longest side; flat rack covers 12 m; breakbulk handles the rest. Port handling and site crane access collapse projects first.",
      "Three failure modes become serious at jumbo scale: uneven quench thermal breakage, roller wave distortion, and delamination edge creep. Supplier quality systems that catch these are the ones that survive the warranty period.",
      "On RFQ, the five confirm-explicitly questions a jumbo-capable factory should answer in its first reply are the shortlist filter. A supplier who dodges question one is not jumbo-ready."
    ],
    buyerFaq: [
      {
        q: "What is the MOQ for jumbo architectural glass export orders?",
        a: "Standard jumbo tempered monolithic MOQ is 50 m2 at our Wuhan plant. Jumbo laminated runs 100 m2 MOQ. Jumbo sealed IGU is 150 m2. Below those thresholds the per-m2 price steps up because jumbo-line setup and furnace-fill-factor costs cannot be amortized across the order.",
      },
      {
        q: "How long is lead time for jumbo tempered glass vs standard sizes?",
        a: "Standard-size tempered ships 25 to 35 days from PO. Jumbo tempered monolithic ships 8 to 10 weeks because jumbo furnace slot allocation is scheduled 4 to 6 weeks out. Jumbo laminated adds 2 to 3 weeks for the autoclave cycle and interlayer lead time. Jumbo IGU adds 1 to 2 weeks beyond that. For time-critical orders we reserve the jumbo-line slot at PO signing.",
      },
      {
        q: "Can you supply jumbo and standard-size panels under one PO?",
        a: "Yes, and we recommend it on mixed-bay projects. Jumbo panels for the landmark bays, standard-size panels for the regular bays, consolidated under one PO. You get matched glass tint across all marks, consistent certification paperwork, a single bill of lading, and often a materially lower blended per-m2 price than quoting the jumbo and standard panels to separate suppliers.",
      },
      {
        q: "What certifications do you supply with jumbo architectural glass?",
        a: "Mill test certificate for the base float glass, EN 12150 or ASTM C1048 tempering report with surface compressive stress values, EN 14179 heat-soak certificate (included by default on all jumbo tempered), EN 12543 or ASTM C1172 lamination certificate with Kuraray or Trosifol or Eastman interlayer batch traceability, EN 1279 IGU durability report with argon fill rate measurement, EN 14449 CE marking documentation for EU shipments. SGCC certification for US bid work on request.",
      },
      {
        q: "How do I RFQ jumbo glass from your plant?",
        a: "Use the RFQ builder in this article to generate a 10-field RFQ block, then send it to our export team at the address on our contact page. The 10 fields are the minimum we need to quote accurately; the five confirm-explicitly questions in the generated RFQ are the ones we answer in our first reply so you can shortlist us against other suppliers on equal information.",
      }
    ],
    translations: {},
    changelog: [
      { date: '2026-10-22', note: 'Initial publish \u2014 third article in Product Deep Dives cluster (activates Pillar threshold)' }
    ],
  },

  {
    slug: "architectural-glass-specification-guide",
    title: "Architectural Glass Specifications for Architects (2026)",
    excerpt: "Glazing specifications for architects & facade engineers: ASTM/EN tolerances, 4-19mm limits up to 3.3x15m, makeup codes & Wuhan factory RFQ templates.",
    targetKeyword: "architectural glass specification",
    secondaryKeywords: [
      "how to specify architectural glass",
      "architectural glass spec sheet",
      "glass specification guide",
      "architectural glass specifications",
      "custom architectural glass specification"
    ],
    searchKeywords: [
      "architectural glass specification",
      "architectural glass spec",
      "how to specify glass",
      "glass spec sheet",
      "glass specification template",
      "architectural glass RFQ",
      "glass code",
      "glass makeup code",
      "glass stackup",
      "specification pillar",
      "6T+12A+6T Low-E",
      "SGP PVB IGU specification",
      "architectural glass tolerance",
      "glass surface position",
      "Low-E#2 Low-E#3",
      "GB 15763 EN 12150 ASTM E1300",
      "glass specification jurisdiction",
      "glass specification capability envelope",
      "custom architectural glass",
      "architectural glass procurement",
      "jumbo panel specification",
      "glass specification pitfalls",
      "glass specification checklist",
      "glass takeoff schedule",
      "glazing schedule",
      "\u5efa\u7b51\u73bb\u7483 \u89c4\u683c\u4e66",
      "\u73bb\u7483 \u89c4\u683c \u6307\u5357",
      "\u73bb\u7483 \u89c4\u683c \u6a21\u677f",
      "\u73bb\u7483 \u914d\u7f6e \u7f16\u7801",
      "\u73bb\u7483 \u89c4\u683c \u8bbe\u8ba1"
    ],
    publishDate: "2026-10-23",
    updatedDate: "2026-12-28" /* SG-GSC-OPT-202611-V1:architectural-glass-specification-guide */,
    category: "Product Knowledge",
    tags: [
      "pillar",
      "architectural glass",
      "specification",
      "glass codes",
      "capability envelope",
      "product deep dives",
      "procurement"
    ],
    heroImage: "/images/blog/architectural-glass-specification-hero.webp",
    heroImageAlt: "Flat-lay of a glass specification schedule document with DWG shop drawings and six physical glass samples arranged in a decision-tree layout, representing the six-attribute architectural glass specification framework",
    heroImagePrompt: "Overhead flat-lay professional architectural photography on a polished dark concrete surface. Center: an open specification schedule document with a visible glass takeoff table showing codes like 6T+12A(Ar)+6T Low-E#2 printed in clean serif typography, partially covered by a translucent architect trace with handwritten revision marks in warm amber ink. Around the document, six physical architectural glass samples (approximately 100 x 150 mm each) arranged in a loose semicircle: clear annealed float, tempered with subtle optical distortion, laminated with visible PVB interlayer line, insulated glass unit cross-section with aluminum spacer visible, Low-E coated with faint iridescent sheen, ceramic frit enameled in warm bronze. Supporting props: a rolled DWG drawing, a wooden folding ruler extended to 1200 mm, a pair of brass drafting compasses, a cup of black coffee. Soft diffuse daylight from the top-left casting long gentle shadows at a 20-degree angle. Shallow depth of field focused on the central specification document. Neutral grey and dark concrete palette with the warm amber ink and the amber Low-E sheen as the only chromatic accents. No humans, no text other than the specification document itself. 4K photorealistic, museum catalog aesthetic, documentary architectural photography style.",
    author: DEFAULT_AUTHOR,
    readingTime: 17,
    featured: true,
    isPillar: true,
    reviewedBy: { name: "Albar", title: "Technical Lead" },
    articleType: "buyer-guide",
    cluster: "product",
    relatedProductSlugs: ["tempered-glass", "laminated-glass", "insulated-glass", "low-e-glass", "enameled-glass"],
    translations: {},
    changelog: [
      { date: "2026-10-23", note: "Initial publish \u2014 Pillar Page for Product Deep Dives cluster (activated at 3-article threshold with articles 16, 17, 18)." }
    ],
  },
  {
    slug: 'curved-glass-vs-flat-glass',
    title: "Curved Glass vs Flat Glass: When the Shape Premium Is Worth It (And When It Is Not)",
    excerpt: "Flat tempered glass is the default; curved is what you reach for when a specific constraint forces it. A factory-side guide to the real cost delta, the geometry decisions that actually require a curve, and six project scenarios with specific build-up and cost recommendations from a Wuhan line that produces both.",
    targetKeyword: 'curved glass vs flat glass',
    secondaryKeywords: [
      'curved vs flat glass',
      'curved vs flat tempered',
      'bent glass vs flat glass',
      'when to use curved glass',
      'curved vs flat facade',
      'curved glass cost comparison'
    ],
    searchKeywords: [
      'curved glass vs flat glass', 'curved vs flat tempered', 'bent glass vs flat',
      'curved vs flat facade', 'when to use curved glass', 'curved glass comparison',
      'curved glass cost', 'curved tempered price', 'flat vs bent glass',
      'curved', 'bent', 'flat', 'cylindrical', 'spherical', 'free-form',
      '\u5f2f\u94a2\u73bb\u7483 \u5e73\u73bb\u7483', '\u5f2f\u73bb\u7483\u5bf9\u6bd4', '\u70ed\u5f2f\u5e73\u73bb\u7483'
    ],
    publishDate: '2026-10-26',
    updatedDate: '2026-10-26',
    category: 'Buyer Guide' as const,
    tags: ['curved glass', 'flat glass', 'tempered glass', 'comparison', 'facade', 'cost analysis'],
    heroImage: '/images/blog/curved-vs-flat-glass-hero.webp',
    heroImageAlt: 'Side-by-side comparison of a curved tempered glass panel on the left and a flat tempered glass panel on the right, both standing vertically on polished dark concrete under warm amber industrial lighting',
    heroImagePrompt: "Studio product photography, two architectural tempered glass panels standing vertically side by side on polished dark concrete surface. Left panel: curved tempered glass, approximately 2 m tall, single-axis cylindrical curve at roughly 1,500 mm radius, warm amber reflections subtly flowing across the curved surface. Right panel: flat tempered glass of identical height, same thickness, same dark concrete reflection at the base. Both panels edge-lit from above-left with warm amber accent lighting creating subtle golden rim highlights. Dark industrial backdrop (#1C1F26) with amber accent (#DAA745) rim lighting raking from the left. 25-degree slight-above camera angle, shallow depth of field focused on both panels simultaneously. Visible depth and transparency through both panels. 16:9 cinematic composition. No humans, no additional props, no text, no watermarks. 4K photorealistic, museum-exhibit quality, documentary industrial photography style.",
    author: DEFAULT_AUTHOR,
    readingTime: 14,
    featured: false,
    reviewedBy: { name: 'Albar', title: 'Technical Lead' },
    articleType: 'comparison' as const,
    cluster: 'comparison',
    relatedProductSlugs: ['curved-tempered-glass', 'tempered-glass', 'laminated-glass'],
    tldr: [
      "Flat tempered glass is the architectural default. Curved is what you reach for when a specific geometric or visual constraint forces it, not a stylistic equivalent.",
      "Curved cost premium: 70-110 percent over flat for standard cylindrical radii, 120-200 percent for tight radii under 800 mm, with spherical and free-form adding another 50 and 95 percent respectively.",
      "Flat still wins on cost per square meter, panel-size envelope, repair availability, standards uniformity, and container shipping efficiency (650-800 m2 per 40ft vs 350-550 m2 curved).",
      "Curved earns the premium when: (1) geometry physically demands it, (2) visual continuity matters at the viewing distance, (3) panels are large enough that facet joints would read, (4) budget absorbs the premium. Fewer than four pressure factors usually means hybrid is the right answer.",
      "Hybrid strategy keeps the glass premium under 25 percent of pure-curved budget: curved at ground-floor focal zones, faceted flat for upper floors and back-of-house.",
      "Lead time delta: 25-35 days curved cylindrical, 35-55 days spherical, 45-70 days free-form (vs 20-30 days flat). Budget mold archival and 1-2 spare panels on high-risk ground-floor curved installations."
    ],
    buyerFaq: [
      {
        q: "Can you quote both curved and flat options line-by-line for one project?",
        a: "Yes, and we recommend it. Send the glass schedule with each mark's intended spec. We return a comparison showing curved price, flat price, and the delta for every mark where both are credible. The decision then belongs to the design team with real numbers rather than a generic index.",
      },
      {
        q: "What is the smallest project you will quote curved tempered on?",
        a: "No hard minimum for cylindrical panels — single-panel orders are possible using our reusable steel molds. For spherical and free-form, 4 panels per unique profile is typical to keep per-unit mold cost reasonable. For projects under 10 m2 of curved glass, discuss directly — we may suggest a slightly adjusted radius that matches an existing archived mold to avoid new tooling cost.",
      },
      {
        q: "Do you ship curved and flat orders in the same container?",
        a: "Yes, routinely. Curved panels ship in custom nested cradles that occupy more volume per m2 than flat A-frame crates, so mixed-load container efficiency depends on the ratio. We provide a loading diagram at RFQ showing exact m2 per container for your specific order mix so you can model freight accurately before PO.",
      },
      {
        q: "Will your curved tempered glass meet US and EU safety standards?",
        a: "Yes. Our curved tempered is produced to GB 15763.2 (China safety glass) and EN 12150 (European tempered glass standard). It carries China 3C (CCC) certification. For export orders we provide EN 12150 test reports as standard and ANSI Z97.1 test reports on request. For Australian projects, AS 1288 compliance documentation is also available.",
      },
      {
        q: "How do I lock down a quote for a project that is still in design development?",
        a: "Send what you have — even a schematic layout and target radius range is enough for a planning-grade quote. We mark it clearly as planning estimate on the RFQ response and lock it only when the drawings are at construction-document stage. This lets your design team budget the glass line without waiting for final drawings.",
      }
    ],
    translations: {},
    changelog: [
      { date: '2026-10-26', note: 'Initial publish — fourth article in Comparison cluster, first curved-glass article in blog' }
    ],
  },
{
    slug: "heat-soaked-tempered-glass-guide",
    title: "Heat Soaked Tempered Glass: What It Is, When You Need It, How to Specify",
    excerpt: "A factory walk-through of EN 14179-1 heat soak testing: the nickel sulfide mechanism behind spontaneous breakage, the 290°C/2h cycle inside the oven, when HST is required vs recommended vs optional, and how to write it into a PO without triggering clarifying emails.",
    targetKeyword: "heat soaked tempered glass",
    secondaryKeywords: [
      "heat soak test tempered glass",
      "heat soak testing EN 14179",
      "nickel sulfide tempered glass",
      "spontaneous breakage tempered glass",
      "HST tempered glass certificate"
    ],
    searchKeywords: [
      "heat soaked tempered glass", "heat soak testing", "heat soak test tempered",
      "HST tempered glass", "EN 14179-1 heat soak", "nickel sulfide inclusion",
      "NiS inclusion", "spontaneous breakage tempered glass", "tempered glass self-destruct",
      "tempered glass exploding", "safety glass heat soak", "jumbo tempered HST",
      "overhead glazing HST", "facade HST", "heat soak oven cycle", "alpha beta phase NiS",
      "热浸处理", "钢化玻璃自爆", "硫化镂 钢化玻璃"
    ],
    publishDate: "2026-10-28",
    updatedDate: "2026-10-28",
    category: "Technical Guide" as const,
    tags: ["tempered glass", "heat soak testing", "HST", "EN 14179", "quality control", "facade glass", "spontaneous breakage"],
    heroImage: "/images/blog/heat-soaked-tempered-glass-hero.webp",
    heroImageAlt: "Interior of a modern industrial heat soak oven with large tempered glass panels racked vertically on steel frames at 290 degrees Celsius, visible temperature gauges and warm amber heating element glow",
    heroImagePrompt: "Interior view of a modern industrial heat soak oven. Large tempered glass panels (approximately 3m x 2m) racked vertically on steel frames inside the chamber, visible through the open loading door. Visible temperature gauges in the foreground reading 290 degrees Celsius. Warm orange-amber ambient lighting from heating elements along the chamber walls, slight thermal haze visible around the panels. Single large glass panel in sharp focus mid-frame catching the amber light with subtle refraction, surrounding panels in shallow depth of field. Cinematic photo, 16:9 aspect ratio. No people, no logos, no text overlay. Industrial realism with muted color grading aligned to the Sincere Glass brand palette (dark navy backdrop with amber accent lighting). Documentary architectural photography style, 4K photorealistic, museum-exhibit cleanliness.",
    author: DEFAULT_AUTHOR,
    readingTime: 15,
    featured: false,
    reviewedBy: { name: "Albar", title: "Technical Lead" },
    articleType: "technical" as const,
    cluster: "technical",
    tldr: [
      "Heat soak testing (HST) is a 290± 10°C / 2-hour post-tempering oven cycle per EN 14179-1 that forces critical-size nickel sulfide inclusions to fracture their host panels inside the factory instead of inside your building 1–7 years later.",
      "HST is required for overhead glazing almost everywhere, and for high-rise facades with public access below under most European codes. It is strongly recommended for mid-rise facades and elevated balustrades, and optional for interior partitions and small low-rise panels.",
      "Cost premium is +15–25% over standard tempered on the per-m² EXW price; lead time adds 3–5 working days. One oven cycle runs 7–8 hours end to end.",
      "HST reduces spontaneous fracture rate from ~1 per 400 tonnes shipped to ~1 per 2,000–4,000 tonnes — roughly an order of magnitude. Residual risk is non-zero but insurable at standard rates.",
      "Specify EN 14179-1:2016 as the test method even on US and AU projects, since no equivalent standard exists in ASTM C1048 or AS 1288. Always ask for per-batch compliance certificates at RFQ."
    ],
    buyerFaq: [
      { q: "Does Sincere Glass issue EN 14179-1 compliance certificates per batch?", a: "Yes, on request at RFQ. Default delivery includes a batch-level test report with time-temperature log; the formal EN 14179-1:2016 compliance certificate is issued on request and adds about one working day for paperwork." },
      { q: "Can HST be scheduled on the same lead time as standard tempered?", a: "Add 3–5 working days to standard tempered lead time. For orders under 20 m² we batch with other projects on the same cycle; expect a 2–4 day scheduling window on top." }
    ],
    relatedProductSlugs: ["tempered-glass", "laminated-glass", "insulated-glass"],
    translations: {},
    changelog: [
      { date: "2026-10-28", note: "Initial publish — fourth article in Technical Guides cluster" }
    ],
  },  {
    slug: "spandrel-glass-guide",
    title: "Spandrel Glass: Ceramic Frit, Thermal Stress & Facade Specs",
    excerpt:
      "Prevent facade spandrel glass thermal breakage & color mismatch. Compare ceramic frit vs opacifier film, heat-strengthened vs tempered specs, and shadow boxes.",
    targetKeyword: "spandrel glass",
    secondaryKeywords: [
      "spandrel glass thickness",
      "spandrel vs vision glass",
      "shadow box vs spandrel",
      "ceramic frit spandrel",
      "spandrel panel construction"
    ],
    searchKeywords: [
      "spandrel glass",
      "spandrel glass thickness",
      "spandrel vs vision glass",
      "shadow box vs spandrel",
      "ceramic frit spandrel",
      "opacifier spandrel glass",
      "spandrel glass heat soak",
      "spandrel panel construction",
      "spandrel color matching",
      "spandrel facade",
      "幕墙非视觉区玻璃",
      "彩釉背衬玻璃",
      "层间玻璃"
    ],
    publishDate: "2026-10-29",
    updatedDate: "2026-11-24" /* SG-GSC-OPT-202611-V1:spandrel-glass-guide */,
    category: "Technical Guide" as const,
    tags: [
      "spandrel glass",
      "ceramic frit",
      "curtain wall",
      "thermal stress",
      "facade",
      "heat-strengthened"
    ],
    heroImage: "/images/blog/spandrel-glass-hero.webp",
    heroImageAlt:
      "Modern high-rise commercial curtain wall facade showing dark bronze ceramic frit spandrel panels alternating with clear vision glass at golden hour",
    heroImagePrompt:
      "Architectural photography, exterior facade of a modern 12-story commercial curtain wall building shot from street level at golden hour. Clear vision glass on floors with warm interior lighting visible; opaque dark-bronze ceramic frit spandrel panels concealing floor slabs — spandrel and vision glass visually distinct but tonally harmonized. Shallow depth of field on upper floors, crisp detail on mid-building spandrel/vision transition. No people, no logos, no text. Cinematic muted color grade, slight teal-orange split-tone. 16:9, photorealistic, shot on Phase One, f/5.6, ISO 100.",
    author: DEFAULT_AUTHOR,
    reviewedBy: { name: "Albar", title: "Technical Lead" },
    articleType: "technical" as const,
    cluster: "application",
    relatedProductSlugs: ["enameled-glass", "tempered-glass", "insulated-glass"],
    translations: {},
    changelog: [
      { date: "2026-10-29", note: "Initial publish — Application cluster, 4th article" }
    ],
    readingTime: 15,
    featured: false,
  },

  // GROK-INSERT-V1:article-24-low-iron-pillar
  {
    slug: "low-iron-glass-complete-guide",
    title: "Low Iron Glass: The Complete Specifier's Guide (2026)",
    excerpt: "What makes glass low iron, when it is worth the 30 to 100 percent premium, and how to spec and source it from China. Interactive comparator, decision matrix, and budget calculator.",
    targetKeyword: "low iron glass",
    secondaryKeywords: [
      "ultra clear glass",
      "extra clear glass",
      ],
    // SHOWER-PURGE-V1:a32-shower-24: scanned, nothing to purge
    // LIT-PURGE-V1:a31-litempered-24: purged low-iron-tempered terms (ownership -> low-iron-tempered-glass)
    searchKeywords: [
      "low iron glass",
      "ultra clear glass",
      "extra clear glass",
      "starphire",
      "optiwhite",
      "pilkington optiwhite",
      "guardian ultraclear",
      "saint gobain diamant",
      "low iron tempered glass",
      "low iron laminated glass",
      "high transparency glass",
      "iron free glass",
      "超白玻璃",
      "低铁玻璃"
    ],
    publishDate: "2026-11-03",
    updatedDate: "2026-11-03",
    category: "Product Knowledge" as const,
    tags: ["pillar", "low iron glass", "ultra clear glass", "product deep dive", "buyer guide", "specifier"],
    heroImage: "/images/blog/low-iron-glass-complete-guide-hero.webp",
    heroImageAlt: "Two architectural glass panels standing side by side on polished concrete: left panel is standard clear float with visible green edge, right panel is low iron ultra clear glass with near colorless edge, showing a vivid red rose behind each panel to demonstrate color fidelity difference",
    heroImagePrompt: "Studio product photography, two architectural glass panels standing vertically side by side on a polished dark grey concrete surface. Left panel: standard clear float glass, 15mm thick, showing a distinctly visible green tint along its exposed edge and a greenish cast through its body, small tag at base reads Standard Float. Right panel: low iron ultra clear glass, same 15mm thickness, with a near colorless water clear edge and crystal transparency showing a vivid red rose on a white background placed behind it, small tag at base reads Low Iron. Behind both panels: a subtle colored test chart with red yellow and blue bars demonstrating color fidelity difference. 30 degree elevated camera angle, soft daylight from above left, shallow depth of field focused on the edges. Clean neutral grey background, no humans, no text other than the two small tags. 4K photorealistic, museum exhibit comparison quality, dramatic clarity contrast.",
    author: DEFAULT_AUTHOR,
    readingTime: 18,
    featured: true,
    isPillar: true,
    reviewedBy: { name: "Albar", title: "Technical Lead" },
    tldr: [
      "Low iron glass reduces iron oxide content from 0.10 to 0.15 percent down to below 0.01 percent, which removes the green tint and raises visible light transmission from about 83 to 91 percent.",
      "The decision rule is simple: thickness over 10 mm, exposed frameless edges, or a need for color fidelity behind the glass all justify low iron. Thin facade vision glass viewed from distance usually does not.",
      "Expect a 30 to 100 percent price premium over standard clear, widening at thinner sizes and narrowing at jumbo sizes. A 500 m2 tempered facade order sees roughly 40 to 60 percent total cost uplift.",
      "Low iron is sold under brand names including Starphire, Optiwhite, UltraClear, and Diamant, but the generic product from reputable manufacturers has essentially identical optical performance at lower cost.",
      "Our 20,000 m2 Wuhan facility processes low iron substrate on the same tempering, laminating, and IGU lines as standard clear, including jumbo panels up to 3.3 by 15 meters."
    ],
    buyerFaq: [
      {
        q: "What is the typical MOQ for low iron glass from a Chinese manufacturer?",
        a: "Export MOQ for low iron glass is usually higher than standard clear because of smaller production batches. Expect 100 m2 minimum for stock thicknesses and 200 to 500 m2 for non-stock thicknesses or jumbo sizes. Our Wuhan facility can run low iron on standard tempering lines, so MOQ is 100 m2 for processed low iron tempered or laminated.",
      },
      {
        q: "What is the lead time for low iron glass orders from China?",
        a: "Add 5 to 10 working days to standard glass lead times because low iron substrate often needs to be ordered from a float glass supplier rather than taken from stock. Typical cycle: low iron tempered 15 to 20 working days, low iron laminated 20 to 25 working days, low iron IGU 20 to 25 working days. Ocean freight transit is additional.",
      },
      {
        q: "Can you supply low iron glass with ASTM C1036 certification?",
        a: "Yes. Our low iron substrate meets ASTM C1036 clear glass requirements and can be supplied with mill test reports. We also provide EN 572 compliance documentation for EU buyers and GB 11614 ultra clear float documentation for mixed-market projects. Specify your required standard in the inquiry.",
      }
    ],
    relatedProductSlugs: ["tempered-glass", "laminated-glass", "enameled-glass"],
    articleType: "buyer-guide" as const,
    cluster: "product",
    translations: {},
    changelog: [
      { date: "2026-11-03", note: "Initial pillar publish" }
    ],
  },
  {
    slug: "low-iron-glass-vs-clear-glass",
    title: "Low Iron Glass vs Clear Glass: The Edge Test, the Numbers, and When It Is Worth the Premium",
    excerpt: "Clear float glass is not actually clear. See the green edge test, the 91% vs 83% VLT gap, the 15 to 40% price premium, and the four scenarios where low iron earns it from a Wuhan glass factory.",
    targetKeyword: "low iron glass vs clear glass",
    secondaryKeywords: [
      "low iron vs clear glass",
      "ultra clear glass vs clear glass",
      "starphire vs clear glass",
      "low iron glass premium",
      "when to use low iron glass"
    ],
    // SHOWER-PURGE-V1:a32-shower-25: scanned, nothing to purge
    // LIT-PURGE-V1:a31-litempered-25: scanned, nothing to purge
    searchKeywords: [
      "low iron glass vs clear glass",
      "low iron vs clear",
      "ultra clear vs clear",
      "starphire vs standard clear",
      "optiwhite vs clear",
      "when to use low iron",
      "low iron glass premium cost",
      "iron oxide glass green edge",
      "VLT low iron vs clear",
      "CRI low iron",
      "architectural glass selection",
      "low iron glass",
      "ultra clear glass",
      "clear float glass",
      "Fe2O3 glass",
      "超白玻璃 对比",
      "超白 普白",
      "低铁玻璃 普通玻璃",
      "玻璃选型 超白"
    ],
    publishDate: "2026-11-03",
    updatedDate: "2026-11-03",
    category: "Buyer Guide",
    tags: ["low iron glass", "clear glass", "ultra clear", "glass comparison", "architectural glass", "glass selection"],
    heroImage: "/images/blog/low-iron-vs-clear-hero.webp",
    heroImageAlt: "Two architectural glass samples standing on edge side by side on a white surface: standard clear float with a visible green edge at 10 mm thickness, and low iron glass with a near-colorless edge at the same thickness",
    heroImagePrompt: "Studio product photography, two 10 mm architectural glass samples standing vertically on edge side by side on a clean white matte surface, viewed from a 20-degree elevated angle. Left sample: standard clear float glass showing a distinct bottle-green edge color visible through the full 10 mm thickness. Right sample: low iron glass showing a near-colorless edge with only a very faint cool white tint, visibly more transparent than the left sample. Both samples the same height (300 mm) and width (200 mm) with crisp polished edges. Soft diffused daylight from above-left, shallow depth of field focused on the edges. Small typed white labels at the base reading Clear and Low Iron. Clean neutral grey background. No humans, no props. 4K photorealistic, museum catalog aesthetic.",
    author: {
      name: "Li Cheng",
      url: "https://sincereglass.com/about",
      title: "CEO at Sincere Glass",
      bio: "CEO at Sincere Glass with 10+ years in architectural glass. Oversees production and quality at our 20,000 m2 Wuhan facility.",
    },
    readingTime: 13,
    featured: false,
    reviewedBy: { name: "Albar", title: "Technical Lead" },
    articleType: "comparison",
    cluster: "comparison",
    relatedProductSlugs: ["laminated-glass", "tempered-glass", "insulated-glass"],
    translations: {},
    changelog: [
      { date: "2026-11-03", note: "Initial publish - Low Iron cluster article #1 under Pillar /blog/low-iron-glass-complete-guide" }
    ],
  },
  {
    slug: 'insulated-glass-complete-guide',
    title: "Insulated Glazing (IGU) Guide: SHGC, Specs & 25-Yr Life",
    excerpt: "Complete insulated glazing (IGU) spec guide from our Wuhan factory: double vs triple build-ups, low SHGC solar control, argon fill, 3.3x15m limits & 3C QC.",
    targetKeyword: 'insulated glass complete guide',
    secondaryKeywords: [
      "insulated glazing",
      'insulated glass unit guide',
      'igu specification',
      'double glazing complete guide',
      'insulated glass performance'
    ],
    searchKeywords: [
      'insulated glass', 'insulated glass unit', 'IGU', 'double glazed unit', 'DGU',
      'insulated glazing guide', 'igu specification guide', 'double pane glass guide',
      'triple pane igu', 'argon filled igu', 'low-e igu', 'igu u-value',
      'igu shgc', 'warm edge spacer', 'dual seal igu',
      'IGU', 'DGU', 'U-value', 'SHGC', 'STC',
      '中空玻璃', '中空玻璃规格', '中空玻璃完整指南'
    ],
    publishDate: '2026-11-04',
    updatedDate: '2026-11-04',
    category: 'Product Knowledge' as const,
    tags: ['insulated glass', 'IGU', 'specifications', 'performance', 'complete guide', 'product deep dive'],
    heroImage: '/images/blog/insulated-glass-complete-guide-hero.webp',
    heroImageAlt: 'Cross-section view of a dual-seal insulated glass unit with warm-edge spacer and low-e coating visible on the inner surface of the outer lite',
    heroImagePrompt: "Macro architectural photography of a vertical cross-section sample of a dual-sealed insulated glass unit mounted on a dark polished concrete plinth. Build-up visible edge-on: 6mm clear tempered outer lite, 12mm argon-filled cavity with grey warm-edge spacer bar, 6mm tempered inner lite with faint bluish Low-E coating sheen on surface 3. Dual seal clearly visible: inner PIB primary seal (thin black band) and outer silicone secondary seal (wider grey band). Soft overhead studio lighting with warm amber #DAA745 rim light raking across the top edge revealing the coating sheen. Dark #1C1F26 background, shallow depth of field focused on the seal zone. 16:9 cinematic composition, 20-degree slight-above camera angle. No humans, no text, no logos. 4K photorealistic, museum-exhibit quality, documentary industrial style.",
    author: DEFAULT_AUTHOR,
    readingTime: 18,
    featured: false,
    reviewedBy: { name: 'Albar', title: 'Technical Lead' },
    articleType: 'buyer-guide' as const,
    cluster: 'product',
    relatedProductSlugs: ['insulated-glass', 'low-e-glass', 'laminated-glass'],
    translations: {},
    changelog: [
      { date: '2026-11-04', note: 'Initial publish — complete guide for Insulated Glass in Product Deep Dives cluster' }
    ],
  },

  {
    slug: 'double-pane-vs-triple-pane-glass',
    title: "Double Pane vs Triple Pane Glass: Is the Upgrade Actually Worth It?",
    excerpt: "50% lower U-factor, 65% higher cost, 50% more weight. When triple pane pays back, when it does not, and the 7 trade-offs nobody puts in brochures. Climate-zone decision matrix from a Wuhan IGU line.",
    targetKeyword: 'triple pane windows',
    secondaryKeywords: [
      'double pane vs triple pane',
      'triple pane glass',
      'triple glazing vs double glazing',
      'triple glazed windows',
      'is triple pane worth it'
    ],
    searchKeywords: [
      'double pane vs triple pane', 'triple pane windows', 'triple glazing',
      'triple pane glass', 'triple glazed windows', 'triple pane IGU',
      'is triple pane worth it', 'triple pane cost',
      'IGU', 'U-factor', 'argon fill', 'Low-E coating', 'warm-edge spacer',
      'Passive House windows', 'IECC climate zone',
      '\u4e09\u5c42\u4e2d\u7a7a\u73bb\u7483', '\u4e09\u5c42\u73bb\u7483 \u53cc\u5c42\u73bb\u7483', '\u4e09\u5c42\u4e2d\u7a7a \u53cc\u5c42\u4e2d\u7a7a'
    ],
    publishDate: '2026-11-09',
    category: 'Buyer Guide' as const,
    tags: ['insulated glass', 'IGU', 'triple pane', 'double pane', 'U-factor', 'glass comparison', 'Passive House'],
    heroImage: '/images/blog/double-pane-vs-triple-pane-hero.webp',
    heroImageAlt: "Cross-section comparison of a double-pane IGU and a triple-pane IGU on polished dark concrete, showing spacers, Low-E coatings, and argon-filled cavities",
    heroImagePrompt: "Studio product photography: two architectural glass IGU cross-sections side by side on polished dark concrete. Left: double pane IGU (two 4mm clear glass lites separated by one 12mm aluminum spacer bar with visible desiccant, argon-filled cavity, subtle gold Low-E coating on surface 3). Right: triple pane IGU (three 4mm clear glass lites separated by two 12mm aluminum spacer bars, two argon cavities, subtle Low-E coatings on surfaces 2 and 5 giving double gold-tinted sheen). Both samples lit from above-left with warm amber accent lighting raking across the glass edges highlighting the spacer bars. 25-degree slightly-elevated camera angle. Shallow depth of field focused on both cross-sections simultaneously. Clean dark grey background, no humans, no text, no brand logos. 16:9 cinematic composition. 4K photorealistic, museum-exhibit quality, documentary industrial photography style.",
    author: DEFAULT_AUTHOR,
    readingTime: 13,
    featured: false,
    reviewedBy: { name: 'Albar', title: 'Technical Lead' },
    articleType: 'comparison' as const,
    cluster: 'comparison',
    relatedProductSlugs: ['insulated-glass', 'low-e-glass', 'laminated-glass'],
    tldr: [
      "Triple pane cuts center-of-glass U-factor roughly in half (1.6 to 0.8 W/m2K) vs comparable double pane.",
      "Factory-gate premium 55-70%; installed premium 35-50%. Payback 8-12 years in cold climates, 20+ years in warm ones.",
      "IECC zone 5 and colder: specify triple. Zone 3 and below: stick with premium double pane.",
      "Triple pane is the wrong solution for noise - use laminated glass with dissimilar panes instead.",
      "Retrofit into existing double-pane sashes almost never works - plan for new frames."
    ],
    translations: {},
    changelog: [
      { date: '2026-11-09', note: 'Initial publish - Insulated cluster spoke under Pillar #26' }
    ],
  },
  {
    slug: 'argon-vs-krypton-gas-fill-igu',
    title: 'Argon vs Krypton Gas Fill for IGU: When the Premium Pays Back and When It Does Not',
    excerpt: "Argon wins 95% of IGU gas-fill decisions. Krypton earns its 10x premium only when the cavity must stay below 10mm. A factory breakdown of thermal conductivity, cavity width physics, leak rates, and the 25-year ROI math.",
    targetKeyword: 'argon gas windows',
    secondaryKeywords: [
      'krypton gas windows',
      'argon vs krypton',
      'igu gas fill',
      'gas filled windows',
      'argon filled double glazing'
    ],
    searchKeywords: [
      'argon gas windows', 'krypton gas windows', 'argon vs krypton',
      'IGU gas fill', 'gas filled IGU', 'argon filled double glazing',
      'krypton gas fill', 'IGU argon fill rate', 'noble gas fill IGU',
      'IGU', 'U-factor', 'EN 1279-3', 'EN 673', 'Low-E', 'warm edge spacer',
      'Passive House windows', 'thermal conductivity gas fill',
      '\u6c29\u6c14\u4e2d\u7a7a\u73bb\u7483', '\u6c2a\u6c14\u4e2d\u7a7a\u73bb\u7483', '\u60f0\u6027\u6c14\u4f53 \u4e2d\u7a7a'
    ],
    publishDate: '2026-11-11',
    category: 'Technical Guide' as const,
    tags: ['insulated glass', 'IGU', 'argon', 'krypton', 'gas fill', 'U-factor', 'EN 1279'],
    heroImage: '/images/blog/argon-vs-krypton-gas-fill-hero.webp',
    heroImageAlt: "Cutaway view of two IGU cross-sections side by side on dark polished concrete, one labeled with amber argon-fill gas glow and the other with cool emerald krypton-fill gas glow, showing aluminum spacer bars and Low-E coatings on the inner surfaces",
    heroImagePrompt: "Studio product photography: two architectural IGU cross-sections side by side on polished dark concrete. Left sample: a 4mm-12mm-4mm insulated glass unit with argon fill rendered as subtle amber glow inside the cavity, visible aluminum spacer bar with desiccant beads, dual seal black PIB primary and translucent silicone secondary, subtle gold Low-E coating on inner surface. Right sample: a 4mm-8mm-4mm insulated glass unit with krypton fill rendered as subtle emerald glow inside the cavity, narrower cavity width clearly visible, same spacer and seal construction, subtle gold Low-E coating. Both samples lit from above-left with warm amber accent lighting raking across the glass edges highlighting the spacer bars and desiccant beads. 25-degree slightly-elevated camera angle. Shallow depth of field focused precisely on both cross-sections simultaneously. Clean dark #1C1F26 background, no humans, no text, no brand logos. 16:9 cinematic composition. 4K photorealistic, museum-exhibit quality, documentary industrial photography style.",
    author: DEFAULT_AUTHOR,
    readingTime: 13,
    featured: false,
    reviewedBy: { name: 'Albar', title: 'Technical Lead' },
    articleType: 'technical' as const,
    cluster: 'technical',
    relatedProductSlugs: ['insulated-glass', 'low-e-glass', 'laminated-glass'],
    translations: {},
    changelog: [
      { date: '2026-11-11', note: 'Initial publish - W2-#7 Insulated Glass cluster spoke' }
    ],
    tldr: [
      'Argon is the right fill for 95% of IGU orders. Spec 90% minimum at 12-16mm cavity width.',
      'Krypton is only worth the 10x premium when the cavity must stay below 10mm - a Passive House retrofit or slim-profile curtain wall.',
      'Krypton optimizes at 8-10mm; argon optimizes at 14-16mm. At 20mm both give the same U-value.',
      'Every IGU leaks. Dual-seal with PIB primary and silicone secondary hits 0.3-0.7% argon loss per year under EN 1279-3.',
      'Xenon is thermally superior and commercially irrelevant - price it against a better Low-E coating or an extra pane instead.'
    ],
    buyerFaq: [
      { q: 'What is your MOQ for krypton-filled IGU?', a: 'Minimum 50 m2 per spec per order for krypton fill, due to batch economics of noble gas handling. Argon has no krypton-related MOQ - it runs on our standard IGU line.' },
      { q: 'Do you provide EN 1279-3 test certificates?', a: 'Yes. Every IGU production lot at our Wuhan facility is tested per EN 1279-3 accelerated protocol; certificates travel with the shipment paperwork.' },
      { q: 'Lead time for argon vs krypton IGU?', a: 'Argon: 10-15 working days from order confirmation. Krypton: 15-20 working days, since we batch krypton runs once per week to minimize gas waste.' }
    ],
  },
  {
    slug: 'u-factor-and-shgc-explained',
    title: "U-Factor vs. SHGC (G-Value): Window Glass Climate Guide",
    excerpt: "What is SHGC vs. U-factor (U-value) and European g-value? Learn target glazing numbers by climate zone and how Low-E coatings tune solar heat gain.",
    targetKeyword: 'u factor windows',
    secondaryKeywords: [
      'shgc',
      'solar heat gain coefficient',
      'u factor vs shgc',
      'what is shgc',
      'u value windows'
    ],
    searchKeywords: [
      'u factor windows', 'what is u factor', 'u-factor', 'u factor vs shgc',
      'shgc', 'solar heat gain coefficient', 'what is shgc', 'u value windows',
      'r value windows', 'nfrc label', 'nfrc ratings', 'visible transmittance', 'VT',
      'Low-E', 'IECC climate zone', 'window energy rating',
      '\u7A97\u6237U\u503C', '\u592A\u9633\u5F97\u70ED\u7CFB\u6570', 'SHGC \u662F\u4EC0\u4E48', 'U\u503C \u7A97\u6237'
    ],
    publishDate: '2026-11-12',
    updatedDate: "2026-11-24", // SG-GSC-OPT-202611-V1:u-factor-and-shgc-explained
    category: 'Technical Guide' as const,
    tags: ['insulated glass', 'U-factor', 'SHGC', 'Low-E', 'window performance', 'energy code'],
    heroImage: '/images/blog/u-factor-and-shgc-explained-hero.webp',
    heroImageAlt: "A single architectural glass pane on dark polished concrete, left half raked by warm low sun to suggest solar heat gain, right half cool with a faint Low-E gold sheen to suggest heat retention",
    heroImagePrompt: "Studio product photography: a single large architectural insulated glass pane standing upright on polished dark concrete, lit so that the left half is raked by warm amber low-angle sunlight suggesting solar heat gain through the glass, while the right half sits in cool blue shadow with a faint breath of condensation fog near the base suggesting heat held inside. A subtle gold Low-E coating sheen runs across the whole pane. Visible slim aluminum spacer bar and dual seal at the bottom edge showing it is an insulated glass unit. 25-degree slightly elevated camera angle, shallow depth of field on the glass surface, dramatic split warm and cool lighting. Clean dark #1C1F26 background, no humans, no text, no brand logos, no label graphics. 16:9 cinematic composition. 4K photorealistic, museum-exhibit quality, documentary industrial photography style.",
    author: DEFAULT_AUTHOR,
    readingTime: 12,
    featured: false,
    reviewedBy: { name: 'Albar', title: 'Technical Lead' },
    articleType: 'technical' as const,
    cluster: 'technical',
    relatedProductSlugs: ['insulated-glass', 'low-e-glass', 'laminated-glass'],
    translations: {},
    changelog: [
      { date: '2026-11-12', note: 'Initial publish - Insulated cluster technical spoke (W2-8): U-factor + SHGC' }
    ],
  },
  {
    slug: 'insulated-glass-spacer-warm-edge-vs-aluminum',
    title: "Insulated Glass Spacer: Warm Edge vs Aluminum, and When the Upgrade Pays",
    excerpt: "The spacer sets how cold the glass edge gets. Warm edge lifts the edge a few degrees Celsius, cutting condensation and improving the whole-window U-factor. A factory guide to psi-values, the four warm edge families, and which to specify by climate.",
    targetKeyword: 'insulated glass spacer',
    secondaryKeywords: [
      'warm edge spacer',
      'aluminum spacer bar',
      'warm edge vs aluminum',
      'igu spacer bar',
      'spacer bar conductivity'
    ],
    searchKeywords: [
      'insulated glass spacer', 'warm edge spacer', 'aluminum spacer bar',
      'warm edge vs aluminum', 'igu spacer', 'spacer bar',
      'TGI spacer', 'TPS spacer', 'foam spacer', 'stainless steel spacer',
      'psi value spacer', 'edge of glass temperature', 'warm edge condensation',
      '\u4e2d\u7a7a\u73bb\u7483\u95f4\u9694\u6761', '\u6696\u8fb9\u95f4\u9694\u6761', '\u94dd\u95f4\u9694\u6761'
    ],
    publishDate: '2026-11-14',
    category: 'Technical Guide' as const,
    tags: ['insulated glass', 'IGU', 'spacer', 'warm edge', 'condensation', 'thermal bridge'],
    heroImage: '/images/blog/insulated-glass-spacer-warm-edge-vs-aluminum-hero.webp',
    heroImageAlt: "Macro cross-section of an insulated glass unit edge showing the spacer bar, desiccant and dual seal between two glass panes on a dark background",
    author: DEFAULT_AUTHOR,
    cluster: 'technical' as const,
    articleType: 'technical' as const,
    readingTime: 11,
    reviewedBy: { name: 'Albar', title: 'Technical Lead' },
  },
  {
    slug: 'low-iron-tempered-glass',
    title: "Low Iron Tempered Glass: Specification Guide",
    excerpt: "Low iron tempered glass is ultra-clear glass that has been toughened - same strength as standard tempered, far better clarity and no green tint. A factory guide to thickness, heat soak, clarity gains, cost premium and how to spec it.",
    targetKeyword: 'low iron tempered glass',
    secondaryKeywords: [
      'low iron toughened glass',
      'ultra clear tempered glass',
      'starphire tempered glass',
      'low iron safety glass',
      'tempered low iron glass'
    ],
    // SHOWER-PURGE-V1:a32-shower-31: scanned, nothing to purge
    searchKeywords: [
      'low iron tempered glass', 'low iron toughened glass', 'ultra clear tempered glass',
      'starphire tempered glass', 'optiwhite tempered', 'low iron safety glass',
      'tempered low iron glass', 'ultra clear toughened glass', 'low iron glass',
      'tempered glass', 'EN 12150', 'EN 14179', 'ASTM C1048', 'heat soak test',
      '\u8d85\u767d\u94a2\u5316\u73bb\u7483', '\u4f4e\u94c1\u94a2\u5316\u73bb\u7483', '\u8d85\u767d\u73bb\u7483'
    ],
    publishDate: '2026-11-17',
    category: 'Product Knowledge' as const,
    tags: ['low iron glass', 'tempered glass', 'ultra clear', 'safety glass', 'specification'],
    heroImage: '/images/blog/low-iron-tempered-glass-hero.webp',
    heroImageAlt: "A thick low iron tempered glass fin standing upright on dark polished concrete beside a standard clear pane, the clear pane showing a green edge while the low iron pane stays colorless, raked warm side lighting across both edges",
    heroImagePrompt: "Studio product photography: two upright architectural glass fins side by side on polished dark concrete. Left fin is standard clear tempered glass showing a distinct green edge and faint green body tint. Right fin is low iron tempered glass, completely colorless with a near-clear edge. Both are thick 15mm panes with crisp polished edges, lit from above-left with warm amber raking light that catches the edges and reveals the color difference. 25-degree slightly elevated camera angle, shallow depth of field on the two edges. Clean dark #1C1F26 background, no humans, no text, no brand logos. 16:9 cinematic composition. 4K photorealistic, museum-exhibit quality, documentary industrial photography. Matches the #26/#27/#28/#29/#30 dark-concrete series.",
    author: DEFAULT_AUTHOR,
    readingTime: 11,
    featured: false,
    reviewedBy: { name: 'Albar', title: 'Technical Lead' },
    articleType: 'technical' as const,
    cluster: 'product',
    relatedProductSlugs: ['tempered-glass', 'laminated-glass', 'insulated-glass'],
    translations: {},
    changelog: [
      { date: '2026-11-17', note: "Initial publish - W3-#11 Low Iron cluster product spoke" }
    ],
    tldr: [
      "Low iron tempered glass is ultra-clear glass that has been toughened. Same strength as standard tempered, far better clarity and no green tint.",
      "The iron content has no effect on tempering. Any thickness from 4 to 19 mm that we temper in clear, we temper in low iron.",
      "The clarity gap grows with thickness - obvious on thick railings, floors and fins; optional on thin framed glass.",
      "Heat soak is driven by the application (railings, overhead, floors), not by choosing low iron.",
      "Budget about 20 to 25 percent over standard clear tempered for the glass, a smaller share once the whole job is priced."
    ],
    buyerFaq: [
      { q: "Can you temper low iron at the thickness and size I need?", a: "We temper low iron from 4 to 19 mm on the same line as clear glass. Send the panel sizes and we will confirm oven capacity and practical limits before quoting." },
      { q: "Do you heat soak low iron tempered, and can you certify it?", a: "Yes. We heat soak to EN 14179 on request and it is standard on railings, overhead and floors. Certificates travel with the shipment." },
      { q: "What is the lead time on low iron tempered?", a: "Typically 10 to 15 working days for tempered-only, 15 to 20 with heat soak, from order confirmation at our Wuhan facility." }
    ],
  },
  {
    slug: 'low-iron-glass-shower-door',
    title: "Low Iron Glass for Shower Doors: Is It Worth It?",
    excerpt: "A shower door is tempered safety glass either way - low iron just removes the green tint at the edge. A factory buyer guide to when it is worth the premium, which thickness, heat soak, coatings and the real cost on a shower job.",
    targetKeyword: 'low iron glass shower door',
    secondaryKeywords: [
      'low iron shower glass',
      'ultra clear shower door',
      'starphire shower glass',
      'frameless low iron shower',
      'low iron shower screen'
    ],
    searchKeywords: [
      'low iron glass shower door', 'low iron shower glass', 'ultra clear shower door',
      'starphire shower glass', 'frameless low iron shower', 'low iron shower screen',
      'low iron glass', 'frameless shower glass', 'shower glass green tint',
      'tempered shower glass', 'EN 12150', 'EN 14179', 'ASTM C1048',
      '\u6dcb\u6d74\u623f\u8d85\u767d\u73bb\u7483', '\u4f4e\u94c1\u6dcb\u6d74\u95e8', '\u8d85\u767d\u6dcb\u6d74\u73bb\u7483'
    ],
    publishDate: '2026-11-18',
    category: 'Buyer Guide' as const,
    tags: ['low iron glass', 'shower door', 'frameless shower', 'ultra clear', 'tempered glass'],
    heroImage: '/images/blog/low-iron-glass-shower-door-hero.webp',
    heroImageAlt: "A frameless walk-in shower with thick low iron glass panels showing a colorless polished edge, beside a standard clear glass panel with a visible green edge, warm bathroom lighting on dark stone tile",
    heroImagePrompt: "Interior architectural photography: a modern frameless walk-in shower enclosure built from thick 12mm glass panels on dark natural stone tile. The main panel is low iron glass with a completely colorless, crisp polished edge. A second panel at the left edge of frame is standard clear glass showing a distinct green edge for contrast. Warm diffused bathroom lighting rakes across the polished glass edges to reveal the color difference. Clean minimalist spa bathroom, no humans, no text, no brand logos, no visible fixtures clutter. 16:9 cinematic composition, 4K photorealistic, architectural digest quality. Matches the #26/#27/#28/#29/#30/#31 dark-material series.",
    author: DEFAULT_AUTHOR,
    readingTime: 10,
    featured: false,
    reviewedBy: { name: 'Albar', title: 'Technical Lead' },
    articleType: 'buyer-guide' as const,
    cluster: 'application',
    relatedProductSlugs: ['tempered-glass', 'laminated-glass'],
    translations: {},
    changelog: [
      { date: '2026-11-18', note: "Initial publish - W3-#12 Low Iron cluster application spoke" }
    ],
    tldr: [
      "Low iron shower glass is the ultra-clear version of a normal tempered shower panel - same strength, no green tint.",
      "Worth the premium on frameless 8-12 mm enclosures where the edge is exposed; optional on thin framed screens.",
      "The green of standard glass compounds with thickness, so thicker and more exposed panels make the strongest case.",
      "Heat soak is advised for frameless panels and is an application decision, not a low iron one.",
      "Budget about 20 to 25 percent over standard clear on the glass, a smaller share once hardware and install are counted."
    ],
    buyerFaq: [
      { q: "Can you cut low iron shower panels to my hinge and handle cut-outs?", a: "Yes. Send the panel sizes with hinge and handle cut-out positions and we confirm temperability and edgework before quoting." },
      { q: "Do you heat soak and certify frameless shower panels?", a: "Yes, to EN 14179 on request, which we advise for frameless panels. Certificates travel with the shipment." },
      { q: "What is the lead time on low iron shower glass?", a: "Typically 10 to 15 working days tempered-only, 15 to 20 with heat soak or an easy-clean coating, from order confirmation at our Wuhan facility." }
    ],
  },
  {
    slug: 'starphire-vs-low-iron',
    title: 'Starphire vs Low Iron Glass: Is the Brand Worth It?',
    excerpt:
      'Starphire is a brand of low iron glass, not a clearer material. See how it compares with Optiwhite, Diamant and generic low-iron, what the brand premium costs, and when it is actually worth paying for.',
    targetKeyword: 'starphire vs low iron',
    secondaryKeywords: [
      'starphire glass',
      'starphire vs optiwhite',
      'low iron glass brands',
      'ppg starphire glass',
      'is starphire glass worth it'
    ],
    searchKeywords: [
      
      'starphire glass',
      'starphire vs optiwhite',
      'starphire vs diamant',
      'low iron glass brands',
      'ultra clear glass brands',
      'ppg starphire',
      'vitro starphire',
      'is starphire worth it',
      'starphire glass price',
      'low iron glass vs starphire',
      'best low iron glass'
    ],
    publishDate: '2026-11-19',
    category: 'Buyer Guide',
    cluster: 'comparison',
    articleType: 'comparison',
    tags: ['low iron glass', 'starphire', 'ultra clear glass', 'glass comparison', 'buyer guide'],
    heroImage: '/images/blog/starphire-vs-low-iron-hero.webp',
    heroImageAlt:
      'Two low iron glass panels edge-on next to a standard clear panel with a visible green edge, comparing brand clarity.',
    heroImagePrompt:
      'Studio product photography: three thick glass panels standing edge-on in a row on a dark matte surface, lit to reveal edge color. Two left panels are low iron with near-colorless polished edges; the right panel is standard clear float with a distinct green edge. Soft raking light, dark background, no text, no logos, no humans. 16:9 cinematic, 4K photorealistic, architectural digest quality. Matches the dark-material blog hero series.',
    author: DEFAULT_AUTHOR,
    reviewedBy: { name: 'Albar', title: 'Technical Reviewer' },
    readingTime: 9,
    tldr: [
      'Starphire is Vitro (ex-PPG) brand low-iron glass, not a separate glass type.',
      'Starphire, Optiwhite and Diamant share one optical class: ~0.01% Fe2O3, ~91% light transmittance.',
      'The brand premium is roughly 20-30% over generic low-iron, for consistency and paperwork, not clarity.',
      'The comparison that matters for most buyers is low-iron vs standard clear, not brand vs brand.'
    ],
    featured: false,
  },
  {
    slug: "low-iron-glass-cost",
    title: "Low Iron Glass Cost Breakdown (2026): Factory Pricing, Dilution Math & Budget Rules",
    excerpt: "2026 FOB Wuhan pricing for low iron vs. standard clear glass (6-19 mm). See how tempering, lamination, cutting yield, and ocean freight compress the real premium - plus a 1,200 m2 BOQ value-engineering model.",
    targetKeyword: "low iron glass cost",
    secondaryKeywords: [
      "low iron glass price per m2",
      "is low iron glass worth it",
      "ultra clear glass cost china",
      "low iron vs clear glass price difference",
    ],
    searchKeywords: [
      "low iron glass cost",
      "low iron glass price",
      "ultra clear glass price per sqm",
      "is low iron glass worth it",
      "low iron vs clear cost",
      "Fe2O3",
      "VLT",
      "IGU",
      "FOB",
      "HST",
      "\u8d85\u767d\u73bb\u7483\u4ef7\u683c",
      "\u4f4e\u94c1\u73bb\u7483\u6210\u672c",
    ],
    publishDate: "2026-11-22",
    updatedDate: "2026-11-22",
    category: "Buyer Guide" as const,
    tags: ["low iron glass", "pricing", "FOB China", "value engineering", "BOQ", "buyer guide"],
    heroImage: "/images/blog/low-iron-glass-cost-hero.webp",
    heroImageAlt: "Stepped cross-section comparison of standard clear float, low iron tempered, low iron laminated, and low iron insulated glass samples on a dark slate workbench",
    heroImagePrompt: "Macro architectural studio photograph showing a stepped comparison of four vertical glass cross-section samples standing upright on a dark matte slate workbench: 6mm clear float on the far left showing a subtle green edge, followed by 10mm low-iron tempered glass, 10+1.52+10 low-iron laminated glass, and a 6+12Ar+6 low-iron insulated glass unit with a grey warm-edge spacer. Raking warm amber rim light (#DAA745) illuminates the crisp, colorless polished edges of the low-iron samples. Muted dark navy-charcoal industrial workshop background (#1C1F26), shallow depth of field, 85mm macro lens, documentary engineering catalog aesthetic, 16:9 composition. No text, no numbers, no watermarks, no logos, no human hands or faces.",
    author: DEFAULT_AUTHOR,
    readingTime: 15,
    featured: false,
    reviewedBy: { name: "Albar", title: "Technical Lead" },
    articleType: "buyer-guide" as const,
    cluster: "buyer-guide",
    relatedProductSlugs: ["tempered-glass", "laminated-glass", "insulated-glass", "low-e-glass"],
    translations: {},
    changelog: [
      { date: "2026-11-22", note: "Initial publish - W3-#14 Low Iron Glass Cost Breakdown (SOP v2.3)" },
    ],
  },
  {
    slug: "low-iron-glass-suppliers",
    // SG-GSC-TECH-CANNIB-202612-V1: reposition #35 to Factory Audit intent to avoid /products/low-iron-glass cannibalization
    title: "How to Vet a Low Iron Glass Factory: Fe2O3 Audit & Checklist",
    excerpt: "Audit checklist for sourcing ultra-clear low iron glass from China: verify Fe2O3 <= 0.010% mill certificates, spot trading brokers, and lock single-lot color.",
    targetKeyword: "how to vet low iron glass factory",
    secondaryKeywords: [
      "low iron glass factory audit",
      "low iron float vs fabricator",
      "verify Fe2O3 mill certificate",
      "ultra clear glass sourcing checklist",
    ],
    searchKeywords: [
      "low iron glass suppliers",
      "low iron glass manufacturers",
      "ultra clear glass supplier china",
      "low iron glass factory checklist",
      "buy low iron glass wholesale",
      "architectural low iron fabricator",
      "Fe2O3",
      "VLT",
      "HST",
      "ISPM-15",
      "\u8d85\u767d\u73bb\u7483\u4f9b\u5e94\u5546",
      "\u4f4e\u94c1\u73bb\u7483\u5382\u5bb6",
    ],
    publishDate: "2026-11-23",
    updatedDate: "2026-12-28",
    category: "Buyer Guide",
    articleType: "buyer-guide",
    cluster: "buyer-guide",
    readingTime: 13,
    tags: ["Low Iron Glass", "Supplier Vetting", "Buyer Guide", "Quality Control", "Export"],
    heroImage: "/images/blog/low-iron-glass-suppliers-hero.webp",
    heroImageAlt: "Jumbo ultra-clear low iron glass sheets on steel A-frame racks inside a modern architectural glass fabrication facility",
    heroImagePrompt: "Photorealistic documentary industrial photograph inside a modern architectural glass fabrication facility: jumbo sheets of ultra-clear low-iron architectural glass standing upright on heavy dark steel A-frame racks, with warm amber rim light illuminating their crisp colorless polished edges, alongside a dark matte steel inspection workbench holding stainless calipers and laminated low-iron glass corner samples. Muted dark navy-charcoal factory workshop background, shallow depth of field, 35mm architectural documentary lens. No text, no logos, no human faces.",
    author: DEFAULT_AUTHOR,
    reviewedBy: { name: "Albar", title: "Technical Lead" },
    relatedProductSlugs: ["tempered-glass", "laminated-glass", "insulated-glass"],
    changelog: [
      { date: "2026-11-23", note: "Initial publication under Blog SOP v3.0 with 100-point supplier scorecard and QuoteModal spec prefill." },
    ],
  },
  {
    slug: "low-iron-glass-thickness",
    title: "4mm, 5mm, 6mm, 10mm & 12mm Low Iron Glass: Complete Thickness Guide",
    excerpt: "How to choose the right low iron glass thickness from 4mm to 19mm. Compare Beer-Lambert VLT gains, panel weights, ASTM/EN tolerances, Wuhan floor-stock MOQs, and laminated equivalents.",
    targetKeyword: "low iron glass thickness",
    secondaryKeywords: [
      "4mm low iron glass",
      "5mm low iron glass",
      "6mm low iron glass",
      "10mm low iron glass",
      "12mm low iron glass",
      "ultra clear glass thicknesses",
    ],
    searchKeywords: [
      "low iron glass thickness",
      "4mm low iron glass",
      "5mm low iron glass",
      "6mm low iron glass",
      "10mm low iron glass",
      "12mm low iron glass",
      "19mm ultra clear glass",
      "Fe2O3",
      "VLT",
      "IGU",
      "SGP",
      "HST",
      "\u8d85\u767d\u73bb\u7483\u539a\u5ea6",
      "\u4f4e\u94c1\u73bb\u7483\u89c4\u683c",
    ],
    publishDate: "2026-11-25",
    updatedDate: "2026-11-25",
    category: "Product Knowledge" as const,
    tags: ["low iron glass", "thickness", "specifications", "VLT", "tempered", "laminated"],
    heroImage: "/images/blog/low-iron-glass-thickness-hero.webp",
    heroImageAlt: "Ascending lineup of seven ultra-clear low iron glass thickness samples from 4mm to 19mm showing colorless polished edges on dark slate",
    heroImagePrompt: "Macro architectural studio photograph of seven vertical ultra-clear low-iron glass thickness samples arranged in an ascending staircase lineup from left to right (4mm, 5mm, 6mm, 8mm, 10mm, 12mm, 19mm) standing upright on a dark matte charcoal slate workbench, showcasing crystal-clear colorless polished glass edges catching warm amber rim lighting against a sleek dark navy-charcoal industrial workshop background, shallow depth of field, 85mm macro lens, crisp specular reflections, documentary engineering catalog aesthetic, 16:9, no text, no numbers, no watermarks, no logos, no hands.",
    author: DEFAULT_AUTHOR,
    readingTime: 13,
    featured: false,
    reviewedBy: { name: "Albar", title: "Technical Lead" },
    articleType: "technical" as const,
    cluster: "product",
    relatedProductSlugs: ["low-iron-glass", "tempered-glass", "laminated-glass", "insulated-glass"],
    translations: {},
    changelog: [
      { date: "2026-11-25", note: "Initial publish - W4-#17 Low Iron Glass Thickness Guide (SOP v3.0, Low Iron Cluster 8/8 complete)" },
    ],
  },
  {
    slug: "fritted-glass-complete-guide",
    title: "Fritted Glass (Ceramic Frit) Guide: Coverage, Solar Control & Specs",
    excerpt: "How ceramic frit fuses permanently into architectural glass at 650-680 deg C. Compare silk-screen vs. digital printing, model VLT/SHGC by coverage %, and lock surface #2/#3 and low-iron color specs.",
    targetKeyword: "fritted glass",
    secondaryKeywords: ["ceramic frit glass", "silk screen glass", "ceramic frit coverage", "bird safe fritted glass"],
    searchKeywords: [
      "fritted glass",
      "ceramic frit glass",
      "silk screen glass",
      "enameled glass",
      "ceramic frit pattern",
      "bird safe glass",
      "VLT",
      "SHGC",
      "RAL",
      "ASTM C1048",
      "EN 12150",
      "\u5f69\u91c9\u73bb\u7483",
      "\u4e1d\u5370\u73bb\u7483",
    ],
    publishDate: "2026-12-02",
    updatedDate: "2026-12-02",
    category: "Product Knowledge" as const,
    tags: ["fritted glass", "ceramic frit", "silk screen", "solar control", "bird safe", "curtain wall"],
    heroImage: "/images/blog/fritted-glass-complete-guide-hero.webp",
    heroImageAlt: "Architectural curtain wall featuring silk-screen ceramic fritted glass dot pattern in sunlight",
    heroImagePrompt: "Architectural photography of a modern commercial glass curtain wall facade with crisp white silk-screen ceramic frit dot matrix pattern graduating across ultra-clear glass panels, warm golden hour sunlight casting subtle geometric dot shadows across a minimalist concrete atrium interior, sharp architectural detail, realistic photography, no text, no watermark",
    author: DEFAULT_AUTHOR,
    reviewedBy: { name: "Albar", title: "Technical Lead" },
    relatedProductSlugs: ["enameled-glass", "low-iron-glass", "tempered-glass"],
    articleType: "technical" as const,
    cluster: "product" as const,
    readingTime: 11,
    featured: true,
  },
  {
    slug: "acoustic-laminated-glass-guide",
    title: "Acoustic Laminated Glass: STC, OITC, Interlayers & Facade Spec Guide",
    excerpt: "How acoustic laminated glass eliminates the 1,000-2,500 Hz coincidence dip. Compare STC vs. OITC vs. Rw, acoustic PVB vs. SGP, asymmetric acoustic IGUs, and Wuhan autoclave tolerances.",
    targetKeyword: "acoustic laminated glass",
    secondaryKeywords: [
      "acoustic glass STC rating",
      "acoustic PVB interlayer",
      "acoustic laminated IGU",
      "sound reduction laminated glass",
      "OITC vs STC glass",
    ],
    searchKeywords: [
      "acoustic laminated glass",
      "soundproof glass",
      "noise reduction glass",
      "acoustic PVB glass",
      "soundproof laminated IGU",
      "STC",
      "OITC",
      "Rw",
      "PVB",
      "SGP",
      "IGU",
      "ASTM E90",
      "\u9694\u97f3\u5939\u80f6\u73bb\u7483",
      "\u58f0\u5b66\u5939\u5c42\u73bb\u7483",
    ],
    publishDate: "2026-12-06",
    updatedDate: "2026-12-06",
    category: "Product Knowledge" as const,
    tags: ["laminated glass", "acoustic glass", "STC", "OITC", "PVB", "IGU"],
    heroImage: "/images/blog/acoustic-laminated-glass-guide-hero.webp",
    heroImageAlt: "Cross-section sample of acoustic laminated insulated glass showing translucent acoustic PVB interlayer, warm-edge spacer cavity, and asymmetric inner pane on dark slate",
    heroImagePrompt: "Macro architectural engineering studio photograph of a cross-section sample of acoustic laminated insulated glass standing upright on a dark matte charcoal slate workbench, clearly showing two outer glass panes bonded with a translucent acoustic PVB interlayer, a black warm-edge spacer cavity, and a thicker asymmetric inner glass pane, crisp polished edges illuminated by warm amber rim lighting and cool blue-slate architectural highlights against a dark navy-charcoal industrial workshop background, shallow depth of field, 85mm macro lens, clean documentary catalog aesthetic, 16:9, no text, no numbers, no labels, no watermarks, no logos, no hands.",
    author: DEFAULT_AUTHOR,
    reviewedBy: { name: "Albar", title: "Technical Lead" },
    articleType: "technical" as const,
    cluster: "product" as const,
    relatedProductSlugs: ["laminated-glass", "insulated-glass", "tempered-glass"],
    readingTime: 13,
    changelog: [
      { date: "2026-12-06", note: "Initial publication with STC/OITC estimator, coincidence-dip SVG curve, and field ASTC diagnostic." },
    ],
  },
  {
    slug: "laminated-glass-thickness",
    title: "Laminated Glass Thickness Guide (6.38mm-21.52mm+): PVB vs EVA & Structural Sizing",
    excerpt: "How to specify laminated safety glass thickness from 6.38mm to 33.04mm. Compare standard build-ups, PVB vs. EVA vs. SGP interlayers, ASTM E1300 effective thickness, and Wuhan 3.3m x 15m autoclave limits.",
    targetKeyword: "laminated glass thickness",
    secondaryKeywords: [
      "pvb vs eva laminated glass",
      "6.38mm laminated glass",
      "10.76mm laminated glass",
      "13.52mm laminated glass",
      "17.52mm laminated glass",
      "21.52mm laminated glass",
      "laminated safety glass thickness chart",
    ],
    searchKeywords: [
      "laminated glass thickness",
      "pvb vs eva laminated glass",
      "6.38mm",
      "8.76mm",
      "10.76mm",
      "13.52mm",
      "17.52mm",
      "21.52mm",
      "PVB",
      "EVA",
      "SGP",
      "ASTM C1172",
      "ASTM E1300",
      "EN 14449",
      "\u5939\u80f6\u73bb\u7483\u539a\u5ea6",
      "\u5939\u5c42\u73bb\u7483\u89c4\u683c",
    ],
    publishDate: "2026-12-09",
    updatedDate: "2026-12-09",
    category: "Product Knowledge" as const,
    tags: ["laminated glass", "thickness", "PVB", "EVA", "SGP", "specifications"],
    heroImage: "/images/blog/laminated-glass-thickness-hero.webp",
    heroImageAlt: "Five laminated safety glass thickness samples standing in an ascending staircase lineup showing polished multi-ply edges and clear interlayers on dark slate",
    heroImagePrompt: "Macro architectural studio photograph of five laminated safety glass thickness samples standing upright in an ascending diagonal staircase lineup from left to right on a dark matte charcoal slate workbench, progressing from thin double-pane laminated glass to thick structural multi-ply laminated glass, polished vertical edges clearly revealing two and three glass plies bonded by crystal-clear optical polymer interlayers catching warm amber-gold rim lighting against a dark navy-charcoal industrial workshop background, shallow depth of field, 85mm macro lens, crisp specular refractions, documentary engineering catalog aesthetic, 16:9, no text, no numbers, no rulers, no watermarks, no logos, no hands.",
    author: DEFAULT_AUTHOR,
    reviewedBy: { name: "Albar", title: "Technical Lead" },
    articleType: "technical" as const,
    cluster: "product" as const,
    relatedProductSlugs: ["laminated-glass", "tempered-glass", "low-iron-glass", "insulated-glass"],
    readingTime: 14,
    changelog: [
      { date: "2026-12-09", note: "Initial publication with laminated thickness calculator, PVB vs EVA vs SGP matrix, and ASTM E1300 effective-thickness SVG chart." },
    ],
  },
  {
    slug: "laminated-glass-cost",
    title: "Laminated Glass Cost in 2026: FOB Wuhan & Landed Price Guide",
    excerpt: "2026 factory-direct laminated glass cost per m2 from Wuhan, China (6.38mm-21.52mm, PVB vs. SGP). Estimate landed pricing to Jebel Ali, Dammam, Singapore (FORM E), Manila, and Manzanillo.",
    targetKeyword: "laminated glass cost",
    secondaryKeywords: [
      "laminated glass price per square meter",
      "laminated safety glass cost",
      "6.38mm laminated glass price",
      "10.76mm laminated glass cost",
      "PVB vs SGP laminated glass price",
    ],
    searchKeywords: [
      "laminated glass cost",
      "laminated glass price",
      "laminated safety glass price per m2",
      "PVB laminated glass price",
      "SGP laminated glass cost",
      "laminated glass FOB China",
      "6.38mm laminated glass",
      "10.76mm laminated glass",
      "13.52mm laminated glass",
      "ASEAN FORM E glass",
      "Jebel Ali glass freight",
      "\u5939\u80f6\u73bb\u7483\u4ef7\u683c",
      "\u5939\u5c42\u73bb\u7483\u6210\u672c",
    ],
    publishDate: "2026-12-10",
    updatedDate: "2026-12-10",
    category: "Buyer Guide" as const,
    tags: ["laminated glass", "cost", "pricing", "PVB", "SGP", "export"],
    heroImage: "/images/blog/laminated-glass-cost-hero.webp",
    heroImageAlt: "Three stepped laminated safety glass cross-section samples (clear PVB, bronze solar-control PVB, and structural SGP) beside a steel caliper on dark charcoal slate",
    heroImagePrompt: "Macro architectural engineering studio photograph of three stepped laminated safety glass cross-section samples standing upright on a dark matte charcoal slate workbench, showing clear architectural PVB interlayer, bronze solar-control PVB interlayer, and thicker structural ionoplast SGP laminated glass with crisp diamond-polished edges, a brushed steel vernier caliper resting beside the glass on the slate, warm amber rim lighting highlighting the multi-layer glass edges against a softly blurred dark navy-charcoal industrial glass factory and timber export crates in the background, shallow depth of field, 85mm macro lens, clean documentary catalog aesthetic, 16:9, no text, no numbers, no labels, no watermarks, no logos, no hands.",
    author: DEFAULT_AUTHOR,
    reviewedBy: { name: "Albar", title: "Technical Lead" },
    articleType: "buyer-guide" as const,
    cluster: "buyer-guide" as const,
    relatedProductSlugs: ["laminated-glass", "insulated-glass", "tempered-glass"],
    readingTime: 12,
    changelog: [
      { date: "2026-12-10", note: "Initial publication with 2026 FOB Wuhan & Middle East/ASEAN/LATAM landed cost estimator, SVG cost waterfall, and value-engineering simulator." },
    ],
  },
  {
    slug: "curved-laminated-glass-guide",
    title: "Curved Laminated Glass Guide: Bent vs. Curved, Min Radius & Interlayers",
    excerpt: "Engineering guide to curved laminated safety glass: bent vs. curved tempered processes, Wuhan Rmin 500mm envelope, nested outer-radius math, PVB vs. SGP vs. EVA selection, and commercial specs.",
    targetKeyword: "curved laminated glass",
    secondaryKeywords: [
      "bent glass vs curved glass",
      "bent laminated glass",
      "curved safety glass",
      "curved PVB laminated glass",
      "curved SGP laminated glass",
    ],
    searchKeywords: [
      "curved laminated glass",
      "bent laminated glass",
      "bent glass vs curved glass",
      "curved tempered laminated",
      "hot bent laminated glass",
      "cold bent laminated glass",
      "minimum bend radius",
      "nested radius",
      "curved PVB",
      "curved SGP",
      "curved balustrade glass",
      "curved facade glass",
      "\u5f2f\u5939\u80f6\u73bb\u7483",
      "\u5f2f\u94a2\u5939\u80f6",
      "\u70ed\u5f2f\u5939\u80f6",
    ],
    publishDate: "2026-12-14",
    updatedDate: "2026-12-14",
    category: "Product Knowledge" as const,
    tags: ["curved glass", "laminated glass", "PVB", "SGP", "bent glass", "facade"],
    heroImage: "/images/blog/curved-laminated-glass-guide-hero.webp",
    heroImageAlt: "Curved laminated safety glass sample standing upright on dark slate showing two bent glass plies bonded with a clear PVB interlayer",
    heroImagePrompt: "Architectural studio macro photograph of a curved laminated safety glass panel standing upright on a dark matte charcoal slate surface, clearly showing two bent glass plies bonded by a translucent clear PVB interlayer along the smooth cylindrical curve, crisp polished edges catching warm golden amber rim lighting and cool steel-blue reflections against a dark navy-charcoal industrial workshop background, shallow depth of field, 85mm architectural lens, clean documentary catalog style, 16:9, no text, no labels, no numbers, no logos, no watermarks, no hands.",
    author: DEFAULT_AUTHOR,
    reviewedBy: { name: "Albar", title: "Technical Lead" },
    articleType: "technical" as const,
    cluster: "product" as const,
    relatedProductSlugs: ["curved-tempered-glass", "laminated-glass", "insulated-glass"],
    readingTime: 12,
    changelog: [
      {
        date: "2026-12-14",
        note: "Initial publication with curved laminated feasibility & nested-radius calculator, 3-route SVG anatomy, and commercial spec matcher.",
      },
    ],
  },
  {
    slug: "curved-glass-cost",
    title: "Curved Glass Cost (2026): FOB Pricing, Mold Fees & Sea Freight",
    excerpt: "2026 factory pricing guide to curved glass cost per m2: monolithic curved tempered, curved laminated, Low-E IGU, hot-bent steel mold fees, tight-radius surcharges, and 20ft container landed rates to Middle East, ASEAN & LATAM.",
    targetKeyword: "curved glass cost",
    secondaryKeywords: [
      "bent glass cost",
      "curved tempered glass price",
      "curved glass mold cost",
      "curved laminated glass cost",
      "bent glass price per square meter",
    ],
    searchKeywords: [
      "curved glass cost",
      "curved glass price",
      "bent glass cost",
      "curved tempered glass price",
      "curved laminated glass price",
      "curved glass mold fee",
      "hot bent glass cost",
      "curved glass container shipping",
      "FOB curved glass China",
      "\u5f2f\u94a2\u73bb\u7483\u4ef7\u683c",
      "\u5f2f\u66f2\u73bb\u7483\u6210\u672c",
      "\u70ed\u5f2f\u73bb\u7483\u6a21\u5177\u8d39",
    ],
    publishDate: "2026-12-16",
    updatedDate: "2026-12-16",
    category: "Buyer Guide" as const,
    tags: ["curved glass", "cost", "pricing", "mold fees", "FOB China", "export"],
    heroImage: "/images/blog/curved-glass-cost-hero.webp",
    heroImageAlt: "Three single-axis curved tempered safety glass panels nested inside a reinforced custom wooden export crate with cork pads inside a Wuhan glass factory",
    heroImagePrompt: "Editorial architectural factory documentary photograph of three large single-axis curved tempered safety glass panels neatly nested inside a reinforced wooden export crate with protective cork pads and timber curved supports inside a modern industrial glass workshop, warm golden amber rim lighting catching the crisp polished curved glass edges and cool steel-blue reflections against a softly blurred dark charcoal-navy factory floor with a steel bending furnace in the background, 50mm architectural lens, shallow depth of field, ultra-sharp glass edges, no text, no labels, no numbers, no logos, no watermarks, no people.",
    author: DEFAULT_AUTHOR,
    reviewedBy: { name: "Albar", title: "Technical Lead" },
    articleType: "buyer-guide" as const,
    cluster: "buyer-guide" as const,
    relatedProductSlugs: ["curved-tempered-glass", "laminated-glass", "tempered-glass"],
    readingTime: 13,
    changelog: [
      {
        date: "2026-12-16",
        note: "Initial publication with 2026 FOB Wuhan curved glass pricing matrix, mold amortization SVG, interactive landed-cost calculator (Middle East/ASEAN/LATAM), and value-engineering checklist.",
      },
    ],
  },
  {
    slug: "hard-coat-vs-soft-coat-low-e-glass",
    title: "Hard-Coat vs. Soft-Coat Low-E Glass: Solar Control, Edge Deletion & Spec Guide",
    excerpt: "Compare pyrolytic hard-coat vs. sputtered soft-coat Low-E glass (single, double & triple silver). Solar control SHGC for hot climates, 10-15mm edge deletion, FOB Wuhan pricing & spec rules.",
    targetKeyword: "hard coat vs soft coat low-e glass",
    secondaryKeywords: [
      "hard coat low e",
      "soft coat low e glass",
      "solar control low e glass",
      "hard coat vs soft coat",
      "pyrolytic vs sputtered low e glass",
      "low e coating edge deletion",
    ],
    searchKeywords: [
      "hard coat vs soft coat low e",
      "hard coat low e glass",
      "soft coat low e glass",
      "pyrolytic low e",
      "sputtered low e",
      "solar control low e glass",
      "single silver vs double silver low e",
      "triple silver low e glass",
      "edge deletion low e",
      "SHGC",
      "VLT",
      "LSG",
      "IGU",
      "\u786c\u9540Low-E",
      "\u8f6f\u9540Low-E",
      "\u79bb\u7ebfLow-E\u9664\u819c",
    ],
    publishDate: "2026-12-17",
    updatedDate: "2026-12-17",
    category: "Product Knowledge" as const,
    tags: ["low-e glass", "solar control", "hard coat", "soft coat", "edge deletion", "IGU", "SHGC"],
    heroImage: "/images/blog/hard-coat-vs-soft-coat-low-e-glass-hero.webp",
    heroImageAlt: "Side-by-side macro comparison of monolithic 6mm pyrolytic hard-coat Low-E glass and double-glazed sputtered soft-coat solar control Low-E IGU with dark warm-edge spacer",
    heroImagePrompt: "Macro architectural engineering studio photograph of two vertical glass cross-section samples standing side by side on a dark matte charcoal slate workbench: on the left, a single monolithic 6mm pyrolytic hard-coat Low-E glass panel; on the right, a double-glazed 6+12+6 sputtered soft-coat solar control Low-E IGU with dark grey warm-edge spacer and black dual-seal silicone perimeter. Raking warm amber rim light, 85mm macro lens, 16:9, no text, no logos.",
    author: DEFAULT_AUTHOR,
    reviewedBy: { name: "Albar", title: "Technical Lead" },
    tldr: [
      "Hard-coat pyrolytic Low-E resists open-air humidity for monolithic glazing (SHGC 0.56-0.72), while soft-coat Double/Triple-Silver achieves SHGC 0.20-0.32 for hot-climate facades.",
      "Soft-coat silver stacks must be sealed inside a dual-seal argon IGU with 10-15 mm CNC perimeter edge deletion to prevent tropical humidity oxidation.",
      "Place soft-coat Low-E on Surface #2 for Middle East, ASEAN, and LATAM cooling-dominated projects; FOB Wuhan runs $48-$78/m2 for soft-coat IGUs vs. $28-$36/m2 monolithic hard-coat.",
    ],
    relatedProductSlugs: ["low-e-glass", "insulated-glass", "tempered-glass"],
    articleType: "comparison" as const,
    cluster: "comparison" as const,
    changelog: [
      { date: "2026-12-17", note: "Initial publication with Q4 2026 FOB Wuhan pricing, climate Low-E selector, and edge-deletion failure audit." },
    ],
    readingTime: 14,
  },
  {
    slug: "tempered-low-e-glass",
    title: "Tempered Low-E Glass: Forced-Convection Processing, HST & Spec Guide",
    excerpt: "How temperable soft-coat and hard-coat Low-E glass are processed in forced-convection furnaces. Learn Delta-E color control, 10-15mm edge deletion, thermal breakage prevention, and 2026 FOB Wuhan pricing.",
    targetKeyword: "tempered low e glass",
    secondaryKeywords: [
      "low-e tempered glass",
      "low-e glass tempering",
      "can low-e glass be tempered",
      "temperable low-e glass",
      "forced convection tempering low-e"
    ],
    searchKeywords: [
      "tempered low e glass",
      "low-e tempered glass",
      "low-e glass tempering",
      "temperable low-e",
      "forced convection furnace",
      "heat soak test low-e",
      "edge deletion",
      "Delta-E",
      "ASTM C1048",
      "EN 14179",
      "\u94a2\u5316Low-E\u73bb\u7483",
      "\u53ef\u94a2\u5316\u4f4e\u8f90\u5c04\u73bb\u7483"
    ],
    publishDate: "2026-12-21",
    updatedDate: "2026-12-21",
    category: "Product Knowledge" as const,
    tags: ["low-e glass", "tempered glass", "convection furnace", "heat soak test", "thermal stress", "IGU"],
    heroImage: "/images/blog/tempered-low-e-glass-hero.webp",
    heroImageAlt: "Large Low-E coated architectural glass sheet emerging on ceramic rollers from a horizontal forced-convection glass tempering furnace",
    heroImagePrompt: "Wide-angle industrial documentary photograph inside a modern architectural glass factory showing a large flat sheet of Low-E coated architectural glass with a subtle cool silver-blue metallic sheen emerging on white ceramic rollers from a horizontal forced-convection glass tempering furnace, warm amber furnace glow inside the dark steel heating chamber contrasting with cool blue-slate overhead factory lighting, 16:9, no text, no logos, no watermarks.",
    author: DEFAULT_AUTHOR,
    reviewedBy: { name: "Albar", title: "Technical Lead" },
    articleType: "technical" as const,
    cluster: "product" as const,
    relatedProductSlugs: ["low-e-glass", "tempered-glass", "insulated-glass"],
    readingTime: 12,
    changelog: [
      { date: "2026-12-21", note: "Initial publication with Temperable Low-E Spec Calculator, Forced-Convection SVG diagram, and 5-Stage QC Matrix." },
    ],
  },
  {
    slug: "laminated-glass-complete-guide",
    title: "Laminated Glass Complete Guide: Interlayers, Standards & 2026 Specs",
    excerpt: "Complete architectural guide to laminated safety glass: PVB vs. Acoustic PVB vs. SGP vs. EVA interlayers, post-breakage codes, 3.3 m x 15 m Wuhan autoclave limits, and 2026 FOB pricing.",
    targetKeyword: "laminated glass",
    secondaryKeywords: ["architectural laminated glass", "laminated safety glass guide", "pvb vs sgp laminated glass", "laminated glass specifications"],
    searchKeywords: [
      "laminated glass",
      "laminated safety glass",
      "architectural laminated glass",
      "PVB laminated glass",
      "SGP structural glass",
      "acoustic laminated glass",
      "PVB",
      "SGP",
      "EVA",
      "EN 14449",
      "GB 15763.3",
      "\u5939\u80f6\u73bb\u7483",
      "\u5939\u5c42\u5b89\u5168\u73bb\u7483",
    ],
    publishDate: "2026-12-22",
    updatedDate: "2026-12-22",
    category: "Product Knowledge" as const,
    tags: ["laminated glass", "PVB", "SGP", "safety glass", "curtain wall", "jumbo glass"],
    heroImage: "/images/blog/laminated-glass-complete-guide-hero.jpg",
    heroImageAlt: "Cross-section samples of architectural laminated safety glass showing clear PVB and structural SGP interlayers with polished edges",
    heroImagePrompt: "Macro architectural engineering photograph of three thick laminated safety glass cross-section samples standing vertically on a dark matte charcoal slate table, clearly showing multi-ply glass sheets bonded by transparent PVB and crystal-clear structural SGP interlayers with precision polished edges, warm amber rim lighting against a dark industrial workshop background, shallow depth of field, photorealistic documentary catalog style, no text, no numbers, no watermarks",
    author: DEFAULT_AUTHOR,
    reviewedBy: { name: "Albar", title: "Technical Lead" },
    relatedProductSlugs: ["laminated-glass", "jumbo-glass", "insulated-glass"],
    articleType: "technical" as const,
    cluster: "product" as const,
    isPillar: true,
    readingTime: 14,
    featured: true,
  },
  {
    slug: "importing-architectural-glass-from-china-to-middle-east",
    title: "Importing Architectural Glass from China to the Middle East (2026 GCC Guide)",
    excerpt: "Complete B2B guide to importing architectural glass from China to UAE, Saudi Arabia, Qatar, and Oman: SABER/SASO clearance, 5% GCC duty & VAT, Jebel Ali/Dammam landed costs, and 50 C Gulf glass specs.",
    targetKeyword: "import architectural glass from china to middle east",
    secondaryKeywords: ["import glass from china to uae", "import glass from china to saudi arabia", "saber saso architectural glass china", "jebel ali glass shipping"],
    searchKeywords: [
      "import architectural glass from china to middle east",
      "import glass from china to uae",
      "import glass from china to saudi arabia",
      "SABER",
      "SASO",
      "Jebel Ali glass shipping",
      "Dammam glass import",
      "GCC architectural glass",
      "Dubai glass supplier China",
      "Middle East Low-E glass",
      "\u4e2d\u4e1c\u73bb\u7483\u8fdb\u53e3",
      "\u6c99\u7279SABER\u73bb\u7483",
    ],
    publishDate: "2026-12-24",
    updatedDate: "2026-12-24",
    category: "Buyer Guide" as const,
    tags: ["Middle East", "UAE", "Saudi Arabia", "SABER", "GCC import", "Low-E glass", "container shipping"],
    heroImage: "/images/blog/importing-architectural-glass-from-china-to-middle-east-hero.jpg",
    heroImageAlt: "Export plywood crates and steel A-frames packed with architectural solar-control Low-E and laminated safety glass by Sincere Glass Wuhan ready for shipping to Middle East GCC ports",
    heroImagePrompt: "Editorial industrial photograph of architectural solar-control Low-E and laminated safety glass panels securely packed in heavy-duty export plywood crates and steel A-frames ready for maritime container loading at golden hour, warm desert-gold sunlight reflecting off polished glass edges, sleek modern Middle Eastern glass tower skyline softly out of focus in the background, photorealistic B2B documentary style, crisp depth of field, no text, no logos, no numbers, no watermarks",
    author: DEFAULT_AUTHOR,
    reviewedBy: { name: "Albar", title: "Technical Lead" },
    relatedProductSlugs: ["low-e-glass", "insulated-glass", "laminated-glass", "jumbo-glass"],
    articleType: "buyer-guide" as const,
    cluster: "buyer-guide" as const,
    readingTime: 13,
    featured: true,
  },
  // SG-ART47-SEA-IMPORT-V1
  {
    slug: "importing-architectural-glass-from-china-to-southeast-asia",
    title: "Importing Architectural Glass from China to Southeast Asia (2026 FORM E & Landed Cost Guide)",
    excerpt: "Cut ASEAN glass import tariffs to 0% with China-ASEAN FORM E. 2026 FOB/CIF landed cost calculator for Singapore, Manila, Bangkok, Ho Chi Minh City & Jakarta, plus tropical Low-E and anti-mold crating specs from Wuhan, China.",
    targetKeyword: "import architectural glass from china to southeast asia",
    secondaryKeywords: ["import glass from china to singapore", "import glass from china to philippines", "asean form e glass tariff china", "southeast asia glass shipping"],
    searchKeywords: [
      "import architectural glass from china to southeast asia", "import glass to singapore", "import glass to philippines",
      "import glass to thailand", "import glass to vietnam", "import glass to indonesia",
      "ASEAN FORM E", "ACFTA 0% tariff", "HS 7007", "HS 7008", "tropical Low-E IGU", "anti-mold glass crating",
      "中国出口东南亚玻璃", "东盟FORM E 玻璃关税", "新加坡 菲律宾 建筑玻璃采购"
    ],
    publishDate: "2026-12-28",
    updatedDate: "2026-12-28",
    category: "Buyer Guide" as const,
    tags: ["southeast asia", "ASEAN FORM E", "import glass", "landed cost", "tropical Low-E", "export crating"],
    heroImage: "/images/blog/importing-architectural-glass-from-china-to-southeast-asia-hero.jpg",
    heroImageAlt: "Export-grade architectural glass panels in fumigation-free plywood crates with desiccant packs being loaded into a 20ft container for Southeast Asia shipment from Wuhan, China",
    author: DEFAULT_AUTHOR,
    reviewedBy: { name: "Albar", title: "Technical Lead" },
    articleType: "buyer-guide" as const,
    cluster: "buyer-guide" as const,
    relatedProductSlugs: ["low-e-glass", "laminated-glass", "jumbo-glass"],
    readingTime: 14,
    featured: true,
  },
  // SG-ART48-LOWE-PILLAR-V1
  {
    slug: "low-e-glass-complete-guide",
    title: "Low-E Glass Guide: Single, Double & Triple Silver Specs (2026)",
    excerpt: "Engineering guide to architectural Low-E glass: single vs. double vs. triple silver coatings, Surface #2 vs. #3 placement, edge deletion, and 2026 FOB Wuhan pricing.",
    targetKeyword: "architectural low-e glass",
    secondaryKeywords: [
      "low-e glass complete guide",
      "double silver vs triple silver low-e",
      "solar control low-e glass",
      "low-e surface 2 vs 3",
      "commercial low-e glazing specification",
    ],
    searchKeywords: [
      "architectural low-e glass",
      "low-e glass guide",
      "single double triple silver low-e",
      "solar control low-e glass",
      "low-e surface 2 vs 3",
      "low-e edge deletion",
      "VLT",
      "SHGC",
      "Ug",
      "LSG",
      "IGU",
      "HST",
      "MTC",
      "\u4f4e\u8f90\u5c04\u73bb\u7483",
      "\u53cc\u94f6Low-E",
      "\u4e09\u94f6Low-E",
    ],
    publishDate: "2026-12-29",
    updatedDate: "2026-12-29",
    category: "Product Knowledge" as const,
    tags: ["low-e glass", "solar control", "double silver", "triple silver", "IGU", "curtain wall"],
    heroImage: "/images/blog/low-e-glass-complete-guide-hero.webp",
    heroImageAlt: "Cross-section sample of commercial double-silver solar-control Low-E insulated glass unit manufactured by Sincere Glass Wuhan showing metallic coating sheen, perimeter edge deletion, and warm-edge spacer",
    heroImagePrompt: "Photorealistic architectural engineering photograph of a commercial solar-control Low-E insulated glass unit cross-section sample standing upright on a dark matte charcoal slate surface, showing subtle metallic blue-silver Low-E coating sheen on the inner cavity surface, clean perimeter edge deletion along the black warm-edge spacer and dual silicone seal, warm amber-gold raking rim light highlighting the crisp glass edges, soft-focus background of a sunlit modern commercial high-rise glass curtain wall facade under bright sky, 85mm macro lens, shallow depth of field, industrial catalog aesthetic, 16:9, no text, no numbers, no watermarks, no logos, no hands.",
    author: DEFAULT_AUTHOR,
    reviewedBy: { name: "Albar", title: "Technical Lead" },
    relatedProductSlugs: ["low-e-glass", "insulated-glass", "jumbo-glass"],
    articleType: "technical" as const,
    cluster: "product" as const,
    readingTime: 14,
    featured: true,
    isPillar: true,
  },
];

// ---- Utility functions ----

export function getAllArticles(): BlogArticle[] {
  return [...blogArticles].sort(
    (a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime()
  );
}

export function getFeaturedArticle(): BlogArticle | undefined {
  return blogArticles.find((a) => a.featured) || blogArticles[0];
}

export function getArticlesByCategory(category: BlogCategory): BlogArticle[] {
  return getAllArticles().filter((a) => a.category === category);
}

export function getRelatedArticles(currentSlug: string, limit = 3): BlogArticle[] {
  const current = blogArticles.find((a) => a.slug === currentSlug);
  if (!current) return getAllArticles().slice(0, limit);

  return getAllArticles()
    .filter((a) => a.slug !== currentSlug)
    .sort((a, b) => {
      // Prioritize same category, then shared tags
      const aScore =
        (a.category === current.category ? 10 : 0) +
        a.tags.filter((t) => current.tags.includes(t)).length;
      const bScore =
        (b.category === current.category ? 10 : 0) +
        b.tags.filter((t) => current.tags.includes(t)).length;
      return bScore - aScore;
    })
    .slice(0, limit);
}

/**
 * Keyword Cannibalization Audit
 * Call before writing a new article to check for conflicts.
 */
export function auditKeyword(newKeyword: string): {
  conflict: boolean;
  conflictingArticles: BlogArticle[];
} {
  const normalized = newKeyword.toLowerCase().trim();
  const conflicting = blogArticles.filter((a) => {
    const target = a.targetKeyword.toLowerCase();
    const secondaries = (a.secondaryKeywords || []).map((k) => k.toLowerCase());
    return (
      target === normalized ||
      target.includes(normalized) ||
      normalized.includes(target) ||
      secondaries.some((s) => s === normalized || s.includes(normalized) || normalized.includes(s))
    );
  });
  return { conflict: conflicting.length > 0, conflictingArticles: conflicting };
}
