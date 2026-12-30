export interface BlogArticle {
  slug: string;
  title: string;
  excerpt: string;
  targetKeyword: string;
  secondaryKeywords?: string[];
  /** Synonyms, abbreviations, CN translations — powers fuzzy search */
  searchKeywords: string[];
  publishDate: string; // YYYY-MM-DD
  updatedDate?: string;
  category: BlogCategory;
  tags: string[];
  heroImage: string; // path in /public/images/blog/
  heroImageAlt: string;
  heroImagePrompt?: string; // AI image generation prompt
  author: {
    name: string;
    url: string;
    title?: string; // v2: shown in AuthorBioBox
    bio?: string; // v2: short bio paragraph for AuthorBioBox
    image?: string; // v2: path under /public, e.g. /images/author-images.jpg
  };
  // --- SOP v2 fields ---
  /** Technical reviewer, shown as "Reviewed by:" in AuthorBioBox */
  reviewedBy?: {
    name: string;
    title?: string;
  };
  /** 3-5 key takeaways rendered as a TLDRBox at top of article */
  tldr?: string[];
  /** Buyer-intent FAQ (MOQ / shipping / cert); separate from spec FAQ */
  buyerFaq?: Array<{
    q: string;
    a: string;
  }>;
  /** Product slugs to render in RelatedProductsCards at end of article */
  relatedProductSlugs?: string[];
  /** Article type — drives component template selection */
  articleType?: 'comparison' | 'technical' | 'buyer-guide' | 'case-study';
  /** Topic cluster this article belongs to — drives breadcrumb hierarchy + listing filters */
  cluster: BlogCluster;
  /** Translation slug map for hreflang. Add entries when translations publish. */
  translations?: Partial<Record<'es' | 'de' | 'ar' | 'fr' | 'ru', string>>;
  /** Changelog entries, shown at end of article in "Updated on" block */
  changelog?: Array<{
    date: string;
    note: string;
  }>;
  readingTime: number; // minutes
  featured?: boolean;
  /** Pillar Page: hub article linking to all sub-articles in its cluster */
  isPillar?: boolean;
}
export type BlogCategory = 'Technical Guide' | 'Industry News' | 'Product Knowledge' | 'Project Case Study' | 'Buyer Guide' | 'Manufacturing';
export const CATEGORY_LABELS: Record<BlogCategory, string> = {
  'Technical Guide': "Guía Técnica",
  'Industry News': "Noticias del Sector",
  'Product Knowledge': "Conocimiento de Producto",
  'Project Case Study': "Caso de Estudio",
  'Buyer Guide': "Guía del Comprador",
  'Manufacturing': "Fabricación"
};

// ─── Topic Clusters (URL stays flat; hierarchy via breadcrumbs only) ────────
export type BlogCluster = 'comparison' // Glass Comparisons — tempered vs laminated, etc.
| 'technical' // Technical Guides — manufacturing, specs, standards
| 'application' // Applications — curtain wall, shower, skylight
| 'buyer-guide' // Buyer's Guide — sourcing, MOQ, logistics, certs
| 'product'; // Product Deep Dives — long-tail product keywords

export const CLUSTER_LABELS: Record<BlogCluster, string> = {
  comparison: "Comparativas de Vidrio",
  technical: "Guías Técnicas",
  application: "Aplicaciones",
  'buyer-guide': "Guía del Comprador",
  product: "Análisis en Profundidad de Producto"
};

/** Cluster descriptions — used in future Pillar Pages and meta descriptions */
export const CLUSTER_DESCRIPTIONS: Record<BlogCluster, string> = {
  comparison: 'Side-by-side comparisons of architectural glass types to help you choose the right product for your project.',
  technical: 'In-depth technical articles on glass manufacturing processes, standards, and specifications.',
  application: "Cómo se comportan los diferentes tipos de vidrio en aplicaciones arquitectónicas reales.",
  'buyer-guide': 'Practical guides for sourcing, importing, and specifying architectural glass from China.',
  product: 'Detailed product guides covering specifications, pricing, and selection criteria.'
};

// Default author per project preferences
export const DEFAULT_AUTHOR = {
  name: 'Li Cheng',
  url: 'https://sincereglass.com/about',
  title: "CEO en Sincere Glass",
  bio: "CEO en Sincere Glass (欣城玻璃) con más de 10 años en vidrio arquitectónico. Supervisa la producción y la calidad en nuestra instalación de 20,000 m² en Wuhan."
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
  title: "Vidrio Templado vs Vidrio Laminado: 7 Diferencias que los Compradores Deben Conocer",
  excerpt: "Compare patrones de rotura, resistencia, coste, rendimiento UV y acústico en paralelo. Incluye elementos visuales interactivos, una matriz de decisión por aplicación y preguntas frecuentes de compra para constructores, elaboradas desde la perspectiva de un fabricante de vidrio.",
  targetKeyword: 'tempered glass vs laminated glass',
  searchKeywords: ['tempered vs laminated', 'tempered or laminated', 'safety glass comparison', 'laminated vs tempered', 'glass selection', 'glass types', 'PVB vs tempered', 'breakage pattern', 'safety glazing', 'facade glass', '钢化 夹胶', '安全玻璃 对比', '钢化玻璃 夹胶玻璃', '玻璃选型'],
  secondaryKeywords: ['tempered vs laminated glass', 'difference between tempered and laminated glass', 'toughened glass vs laminated glass', 'tempered laminated glass', 'safety glass comparison'],
  publishDate: '2026-10-06',
  updatedDate: '2026-10-07',
  category: 'Buyer Guide' as const,
  tags: ["vidrio templado", "vidrio laminado", "vidrio de seguridad", "comparación de vidrio", "vidrio para construcción", "vidrio arquitectónico"],
  heroImage: '/images/blog/tempered-vs-laminated-hero.jpg',
  heroImageAlt: "Comparación en sección transversal de vidrio templado y vidrio laminado mostrando los patrones de rotura",
  heroImagePrompt: 'Professional product photography: two pieces of safety glass side by side on a clean light grey surface. Left: tempered glass with small cuboid fragments scattered showing breakage pattern. Right: laminated glass with spider-web crack pattern, all fragments bonded by visible PVB interlayer. Soft studio lighting from above-left, shallow depth of field on cross-sections. Neutral greys, warm amber accent light. 30-degree elevated angle. No text, no people. 4K photorealistic.',
  author: DEFAULT_AUTHOR,
  readingTime: 14,
  featured: true,
  // SOP v2 fields
  reviewedBy: {
    name: 'Albar',
    title: "Responsable Técnico"
  },
  articleType: 'comparison' as const,
  cluster: 'comparison',
  relatedProductSlugs: ['tempered-glass', 'laminated-glass', 'insulated-glass'],
  translations: {},
  changelog: [{
    date: '2026-10-06',
    note: "Publicación inicial"
  }, {
    date: '2026-10-07',
    note: "Reescritura SOP v2: perspectiva de fábrica, referencias normativas, preguntas frecuentes de compradores, CTA de lead magnet, productos relacionados"
  }]
}, {
  slug: 'insulated-glass-vs-laminated-glass',
  title: "Vidrio insulado vs. vidrio laminado: valor U, STC y DVH híbridos",
  excerpt: "Comparativa de vidrio insulado y vidrio laminado según valor U, clasificación acústica STC (Clase de Transmisión Sonora), seguridad ante impactos y costo, y cuándo especificar una unidad híbrida de DVH laminado.",
  targetKeyword: 'insulated glass vs laminated glass',
  secondaryKeywords: ['IGU vs laminated glass', 'laminated vs insulated', 'double glazing vs laminated', 'IG vs PVB glass'],
  searchKeywords: ['insulated vs laminated', 'laminated vs insulated', 'IGU vs laminated', 'IG vs laminated', 'double glazing vs laminated', 'thermal vs acoustic glass', 'IGU', 'PVB', 'SGP', 'U-value', 'STC', 'Low-E', 'argon fill', '中空玻璃 夹胶玻璃', '中空 夹胶 对比', '隔音 隔热 玻璃', '玻璃选型 中空 夹胶'],
  publishDate: '2026-10-07',
  updatedDate: "2026-11-24" /* SG-GSC-OPT-202611-V1:insulated-glass-vs-laminated-glass */,
  category: 'Buyer Guide' as const,
  tags: ["vidrio insulado", "vidrio laminado", 'IGU', 'PVB', "vidrio acústico", "rendimiento térmico"],
  heroImage: '/images/blog/insulated-vs-laminated-hero.webp',
  heroImageAlt: "Comparación en sección transversal: unidad de vidrio insulado (DVH) con cámara de argón vs. vidrio laminado con lámina intermedia de PVB (polivinil butiral)",
  heroImagePrompt: 'Studio product photography, two architectural glass samples side by side on polished dark concrete surface. Left: insulated glass unit cross-section showing two glass panes separated by a visible aluminum spacer with argon-gap, Low-E coating gives subtle gold tint to inner surface. Right: laminated glass cross-section showing two glass panes bonded by thin translucent PVB interlayer with one small spider-web crack held in place by the interlayer. 45-degree camera angle, soft daylight from above-left, shallow depth of field. Neutral grey and warm amber accent lighting. No text, no humans, 4K photorealistic, museum-exhibit quality.',
  author: DEFAULT_AUTHOR,
  readingTime: 11,
  featured: false,
  reviewedBy: {
    name: 'Albar',
    title: "Responsable Técnico"
  },
  articleType: 'comparison' as const,
  cluster: 'comparison',
  relatedProductSlugs: ['insulated-glass', 'laminated-glass', 'low-e-glass'],
  translations: {},
  changelog: [{
    date: '2026-10-07',
    note: "Publicación inicial"
  }]
}, {
  slug: 'tempered-glass-vs-annealed-glass',
  title: "Vidrio Recocido vs. Vidrio Templado: Definición, Resistencia y Normativas",
  excerpt: "¿Qué diferencia al vidrio flotado recocido del vidrio de seguridad templado? Compare la resistencia al impacto (4-5 veces superior), los patrones de rotura, las reglas de corte y los requisitos del IBC (Código Internacional de Construcción) y las normas EN, lado a lado.",
  targetKeyword: 'tempered glass vs annealed glass',
  secondaryKeywords: ['annealed vs tempered glass', 'tempered vs regular glass', 'float glass vs tempered', 'what is annealed glass'],
  searchKeywords: ['tempered vs annealed', 'annealed vs tempered', 'tempered vs regular glass', 'tempered vs float glass', 'what is annealed glass', 'is annealed glass safe', 'float glass', 'annealed float', 'surface compressive stress', 'GB 15763', 'ASTM C1048', 'EN 12150', '钢化玻璃 普通玻璃', '退火玻璃 钢化玻璃', '浮法玻璃 钢化', '安全玻璃 普通玻璃'],
  publishDate: '2026-10-07',
  updatedDate: "2026-11-24" /* SG-GSC-OPT-202611-V1:tempered-glass-vs-annealed-glass */,
  category: 'Buyer Guide' as const,
  tags: ["vidrio templado", "vidrio recocido", "vidrio flotado", "acristalamiento de seguridad", "códigos de edificación"],
  heroImage: '/images/blog/tempered-vs-annealed-hero.webp',
  heroImageAlt: "Comparación entre vidrio recocido, que produce fragmentos grandes en forma de daga, y vidrio templado, que se rompe en pequeños gránulos cúbicos",
  heroImagePrompt: 'Studio product photography, two broken architectural glass panels side by side on polished dark concrete surface. Left panel: 6mm annealed glass broken into large jagged dagger-shaped shards radiating from a center impact point, several pieces still standing upright, dangerous-looking sharp edges, muted blue-grey tone. Right panel: 6mm tempered glass broken into thousands of uniform small cuboid granules scattered like coarse salt or diced ice, warm amber under-lighting glowing through granule pile. 30-degree elevated camera angle, soft daylight from above-left, shallow depth of field. Clean neutral grey background, no humans, no text. 4K photorealistic, museum-exhibit quality, dramatic contrast between the two breakage patterns.',
  author: DEFAULT_AUTHOR,
  readingTime: 12,
  featured: false,
  reviewedBy: {
    name: 'Albar',
    title: "Responsable Técnico"
  },
  articleType: 'comparison' as const,
  cluster: 'comparison',
  relatedProductSlugs: ['tempered-glass', 'laminated-glass', 'low-e-glass'],
  translations: {},
  changelog: [{
    date: '2026-10-07',
    note: "Publicación inicial"
  }]
}, {
  slug: 'architectural-glass-types-guide',
  title: "Tipos de Vidrio Arquitectónico: La Guía Completa del Comprador",
  excerpt: "Cinco familias de vidrio arquitectónico, nueve productos, un marco de decisión. El selector interactivo identifica el vidrio adecuado para su proyecto en 3 clics, con enlaces de análisis detallado para cada comparativa.",
  targetKeyword: 'architectural glass types',
  secondaryKeywords: ['types of architectural glass', 'glass selection guide', 'architectural glass buyer guide', 'how to choose architectural glass'],
  searchKeywords: ['architectural glass types', 'types of architectural glass', 'glass selection guide', 'how to choose architectural glass', 'glass buyer guide', 'glass pillar guide', 'architectural glass family', 'glass selection framework', 'IGU', 'PVB', 'SGP', 'Low-E', 'tempered laminated insulated', '建筑玻璃分类', '建筑玻璃选型', '建筑玻璃种类', '玻璃选型指南', '玻璃产品分类'],
  publishDate: '2026-10-07',
  updatedDate: '2026-10-07',
  category: 'Buyer Guide' as const,
  tags: ['pillar', "vidrio arquitectónico", "guía del comprador", "selección de vidrio", 'tempered', 'laminated', 'insulated', 'low-e'],
  heroImage: '/images/blog/architectural-glass-types-hero.webp',
  heroImageAlt: "Cinco muestras de vidrio arquitectónico en disposición vertical — recocido, templado, laminado, aislante y de baja emisividad (Low-E) — que ilustran la jerarquía de familias de productos de vidrio arquitectónico",
  heroImagePrompt: 'Studio product photography, five rectangular architectural glass samples arranged in an elegant vertical stack on polished dark concrete, each sample slightly offset for visibility. Top to bottom: 1) plain clear annealed glass, 2) tempered glass with subtle optical distortion visible at edges, 3) laminated glass with visible PVB interlayer line, 4) insulated glass unit with visible aluminum spacer and dual panes, 5) Low-E coated glass with faint iridescent coating sheen. Each sample has a small warm amber label number (1-5) visible. Soft warm daylight from above-left, deep shadows below each sample, shallow depth of field on the stack. Clean neutral grey background, no humans, no text other than the small numbers. 4K photorealistic, museum-exhibit quality, museum catalog aesthetic.',
  author: DEFAULT_AUTHOR,
  readingTime: 14,
  featured: true,
  isPillar: true,
  reviewedBy: {
    name: 'Albar',
    title: "Responsable Técnico"
  },
  articleType: 'buyer-guide' as const,
  cluster: 'comparison',
  relatedProductSlugs: ['tempered-glass', 'laminated-glass', 'insulated-glass', 'low-e-glass', 'enameled-glass'],
  translations: {},
  changelog: [{
    date: '2026-10-07',
    note: "Publicación inicial del pilar"
  }]
}, {
  slug: 'how-is-tempered-glass-made',
  title: "¿Cómo se fabrica el vidrio templado? Un recorrido por las 7 fases de la línea de producción en planta",
  excerpt: "No es una explicación de manual. Es un recorrido por la línea de producción: tolerancias de corte, microfisuras en los bordes, horno a 620 °C, el enfriamiento rápido de 15 segundos que fija una resistencia 4-5 veces superior, y el riesgo del sulfuro de níquel (NiS) del que nadie habla. Escrito desde una línea de templado en funcionamiento en Wuhan.",
  targetKeyword: 'how is tempered glass made',
  secondaryKeywords: ['tempered glass manufacturing process', 'how tempered glass is made', 'tempered glass production', 'glass tempering process'],
  searchKeywords: ['how is tempered glass made', 'tempered glass manufacturing', 'glass tempering process', 'how to temper glass', 'tempered glass production line', 'glass quenching process', 'glass heat treatment', 'glass furnace tempering', 'tempering furnace', 'quench', 'surface compressive stress', 'NiS inclusion', '钢化玻璃生产', '钢化玻璃工艺', '玻璃钢化流程', '玻璃淬火'],
  publishDate: '2026-10-07',
  updatedDate: '2026-10-07',
  category: 'Technical Guide' as const,
  tags: ["vidrio templado", 'manufacturing', "templado de vidrio", "proceso de producción", "control de calidad"],
  heroImage: '/images/blog/how-tempered-glass-made-hero.webp',
  heroImageAlt: "Horno industrial de templado de vidrio con paneles de vidrio de color naranja incandescente pasando sobre rodillos cerámicos, visto desde el lado del operario",
  heroImagePrompt: 'Industrial photography inside a modern glass tempering furnace. A large architectural glass panel (approximately 2m x 3m) glowing orange-red at ~620°C passing through a horizontal roller-hearth furnace on ceramic rollers, captured mid-production. Furnace interior with visible heating elements glowing deep red above and below the glass. Industrial lighting with warm amber glow from the furnace heat spilling onto adjacent dark machinery and concrete floor. 25-degree camera angle from the operator viewing window, shallow depth of field focused on the glowing glass panel. Realistic factory environment, visible safety barriers, no humans in frame. Dramatic contrast between the molten-looking orange glass and the surrounding dark industrial machinery. 4K photorealistic, documentary-style, no text or watermarks.',
  author: DEFAULT_AUTHOR,
  readingTime: 14,
  featured: false,
  reviewedBy: {
    name: 'Albar',
    title: "Responsable Técnico"
  },
  articleType: 'technical' as const,
  cluster: 'technical',
  relatedProductSlugs: ['tempered-glass', 'laminated-glass', 'low-e-glass'],
  translations: {},
  changelog: [{
    date: '2026-10-07',
    note: "Publicación inicial — primer artículo del clúster de Guías Técnicas"
  }]
}, {
  slug: 'how-is-laminated-glass-made',
  title: "¿Cómo se fabrica el vidrio laminado? Dentro del autoclave que fusiona químicamente el vidrio con el PVB (polivinil butiral)",
  excerpt: "No es simplemente \"dos hojas con plástico entre medias\". Un recorrido por el ciclo de autoclave de laminado en fábrica: 140 °C, 12 bar, 2,5 horas — más la decisión entre PVB (polivinil butiral) y SGP (SentryGlas Plus), el ensamblaje en sala libre de polvo, y los defectos sobre los que nadie escribe.",
  targetKeyword: 'how is laminated glass made',
  secondaryKeywords: ['laminated glass manufacturing process', 'how laminated glass is made', 'laminated glass production', 'glass lamination process'],
  searchKeywords: ['how is laminated glass made', 'laminated glass manufacturing', 'glass lamination process', 'how to laminate glass', 'laminated glass production line', 'autoclave lamination', 'PVB lamination', 'SGP lamination', 'autoclave', 'PVB', 'SGP', 'SentryGlas', 'EVA interlayer', 'acoustic PVB', '夹胶玻璃生产', '夹胶玻璃工艺', '玻璃夹胶流程', 'PVB夹胶'],
  publishDate: '2026-10-07',
  updatedDate: '2026-10-07',
  category: 'Technical Guide' as const,
  tags: ["vidrio laminado", 'manufacturing', 'autoclave', 'PVB', 'SGP', "proceso de producción"],
  heroImage: '/images/blog/how-laminated-glass-made-hero.webp',
  heroImageAlt: "Autoclave industrial de laminado de vidrio con grandes paneles de vidrio laminado siendo cargados en el recipiente a presión cilíndrico, visto desde el extremo de carga",
  heroImagePrompt: 'Industrial photography of a glass lamination autoclave facility. A large cylindrical autoclave (approximately 3m diameter, 15m long) in a modern factory, cylindrical door open at the loading end revealing a stack of multi-layer architectural glass panels on a loading rack ready to enter. The glass panels show the characteristic translucent PVB interlayer sandwich (3 layers: glass + PVB + glass) with slight blue-green tint. Industrial lighting from overhead fluorescents mixing with warm amber accent lighting on the autoclave shell. Visible pressure gauges, control panel, and safety barriers in the frame. 20-degree camera angle from the operator viewing position, shallow depth of field focused on the open autoclave door and loaded panels. Clean industrial environment, no humans in frame. 4K photorealistic, documentary-style, no text or watermarks.',
  author: DEFAULT_AUTHOR,
  readingTime: 15,
  featured: false,
  reviewedBy: {
    name: 'Albar',
    title: "Responsable Técnico"
  },
  articleType: 'technical' as const,
  cluster: 'technical',
  relatedProductSlugs: ['laminated-glass', 'tempered-glass', 'insulated-glass'],
  translations: {},
  changelog: [{
    date: '2026-10-07',
    note: "Publicación inicial — segundo artículo del clúster de Guías Técnicas"
  }]
}, {
  slug: 'how-is-insulated-glass-made',
  title: "¿Cómo se fabrica el vidrio insulado? Proceso de acristalamiento (DVH)",
  /* SG-INSULATED-GLAZING-ROUTING-V1 */
  excerpt: "Dentro de una línea de fábrica de acristalamiento (DVH) en Wuhan: 5 componentes, química de doble sello, mecánica de relleno de argón y ensayos de control de calidad para una vida útil del sello de más de 25 años.",
  targetKeyword: 'how is insulated glass made',
  secondaryKeywords: ['insulated glass manufacturing', 'IGU production process', 'how insulated glass is made', 'double glazing production', 'insulated glass assembly'],
  searchKeywords: ['how is insulated glass made', 'insulated glass manufacturing', 'IGU production', 'double glazing production', 'IGU assembly', 'insulated glass unit production', 'how to make IGU', 'argon fill IGU', 'warm edge spacer', 'IGU dual seal', 'IGU', 'DGU', 'spacer bar', 'desiccant', 'PIB', 'silicone secondary seal', '中空玻璃生产', '中空玻璃工艺', '中空玻璃组装', '氩气填充'],
  publishDate: '2026-10-07',
  updatedDate: '2026-12-24',
  category: 'Technical Guide' as const,
  tags: ["vidrio insulado", 'IGU', 'manufacturing', "relleno de argón", "perfil separador de borde cálido", "proceso de producción"],
  heroImage: '/images/blog/how-insulated-glass-made-hero.webp',
  heroImageAlt: "Línea industrial de ensamblaje de unidades de vidrio insulado (DVH) que muestra un DVH de gran tamaño siendo sellado con inyección de gas argón y aplicación de doble sello",
  heroImagePrompt: 'Industrial photography of a modern automated insulated glass unit (IGU) production line. Center frame: a large architectural glass panel (approximately 2m x 3m) with visible aluminum spacer bar being assembled into a sealed IGU. Fine jets of argon gas filling the cavity between two glass lites, with black butyl primary seal visible along the edges and silicone secondary seal being applied by robotic arm. Background: continuous production line with multiple IGU panels at various stations. Industrial lighting from overhead with warm amber accent lighting on the glass creating subtle reflections. 25-degree camera angle from the operator viewing position, shallow depth of field focused on the central panel. Clean modern factory environment, visible safety barriers, pressure gauges, and gas supply lines. No humans in frame. 4K photorealistic, documentary-style, no text or watermarks.',
  author: DEFAULT_AUTHOR,
  readingTime: 16,
  featured: false,
  reviewedBy: {
    name: 'Albar',
    title: "Responsable Técnico"
  },
  articleType: 'technical' as const,
  cluster: 'technical',
  relatedProductSlugs: ['insulated-glass', 'low-e-glass', 'laminated-glass'],
  translations: {},
  changelog: [{
    date: '2026-10-07',
    note: "Publicación inicial — tercer artículo del clúster de Guías Técnicas (desbloquea el Pilar)"
  }]
}, {
  slug: 'architectural-glass-manufacturing-guide',
  title: "Fabricación de Vidrio Arquitectónico: Guía Completa del Proceso de Compra",
  excerpt: "Tres procesos de fabricación (templado, laminado y ensamblaje de DVH) convierten el vidrio recocido en bruto en todos los productos de vidrio arquitectónico. Un mapa para el comprador: qué proceso genera cada producto, qué capacidades del proveedor son relevantes y cómo auditar una fábrica correctamente.",
  targetKeyword: 'architectural glass manufacturing process',
  secondaryKeywords: ['glass manufacturing process', 'how is architectural glass made', 'glass fabrication process', 'glass production processes', 'architectural glass fabrication'],
  searchKeywords: ['architectural glass manufacturing', 'glass manufacturing process', 'glass fabrication', 'glass production processes', 'how is glass made', 'tempering lamination IGU', 'glass processing', 'glass factory process', 'tempering', 'lamination', 'IGU assembly', 'autoclave', 'glass furnace', 'glass pillar guide', 'glass manufacturing hub', '建筑玻璃生产', '建筑玻璃工艺', '玻璃深加工', '玻璃制造流程'],
  publishDate: '2026-10-07',
  updatedDate: '2026-10-07',
  category: 'Technical Guide' as const,
  tags: ["vidrio arquitectónico", 'manufacturing', 'tempering', 'lamination', 'IGU', "página pilar", "auditoría de proveedores"],
  heroImage: '/images/blog/architectural-glass-manufacturing-hero.webp',
  heroImageAlt: "Interior de una fábrica moderna de vidrio arquitectónico con tres líneas de producción paralelas: horno de templado, autoclave de laminado y línea de ensamblaje de DVH, con grandes paneles de vidrio en distintas etapas de producción",
  heroImagePrompt: 'Wide-angle industrial photography of a modern architectural glass factory interior. Three distinct production lines visible in parallel: left side a horizontal tempering furnace with a glowing orange glass panel inside visible through the operator window, center a large cylindrical lamination autoclave (door open, racked laminated panels inside with visible translucent PVB interlayer), right side an IGU assembly station with a technician robot arm applying silicone secondary seal to an insulated glass unit. High ceiling with industrial lighting, polished concrete floor, visible safety barriers and overhead crane rails. Warm amber accent lighting from the tempering furnace glow pooling on nearby surfaces. 20-degree camera angle from a mezzanine viewing position, deep depth of field showing all three lines in focus. Clean modern factory environment, no humans in frame. 4K photorealistic, documentary-style, no text or watermarks.',
  author: DEFAULT_AUTHOR,
  readingTime: 17,
  featured: true,
  reviewedBy: {
    name: 'Albar',
    title: "Responsable Técnico"
  },
  articleType: 'buyer-guide' as const,
  cluster: 'technical',
  isPillar: true,
  relatedProductSlugs: ['tempered-glass', 'laminated-glass', 'insulated-glass', 'low-e-glass', 'enameled-glass'],
  translations: {},
  changelog: [{
    date: '2026-10-07',
    note: "Publicación inicial — Página Pilar para el clúster de Guías Técnicas"
  }]
}, {
  slug: 'curtain-wall-glass-specification',
  title: "Especificación de Vidrio para Muro Cortina: Composiciones, Normativas y los 4 Objetivos que Toda Especificación Debe Satisfacer",
  excerpt: "Los 4 objetivos del vidrio para muro cortina (seguridad, térmica, carga de viento y acústica), 4 composiciones típicas desde básica hasta resistente a huracanes, requisitos normativos regionales según IBC/EN/GB/AS, y los errores de compra que generan costosos problemas a posteriori.",
  targetKeyword: 'curtain wall glass specification',
  secondaryKeywords: ['curtain wall glass', 'glass for curtain wall', 'curtain wall glazing', 'facade glass specification', 'curtain wall glass types'],
  searchKeywords: ['curtain wall glass', 'curtain wall glass specification', 'glass for curtain wall', 'curtain wall glazing', 'facade glass', 'curtain wall glass types', 'facade glass specification', 'curtain wall IGU', 'curtain wall laminated glass', 'high-rise glass spec', 'curtain wall', 'facade', 'Low-E IGU', 'laminated IGU', 'SGP curtain wall', '幕墙玻璃', '幕墙玻璃规格', '建筑幕墙玻璃', '幕墙玻璃选型', '幕墙中空玻璃'],
  publishDate: '2026-10-07',
  updatedDate: '2026-10-07',
  category: 'Buyer Guide' as const,
  tags: ["muro cortina", "vidrio de fachada", 'specification', 'IGU', "vidrio laminado", "códigos de edificación"],
  heroImage: '/images/blog/curtain-wall-glass-hero.webp',
  heroImageAlt: "Fachada de edificio comercial de gran altura con sistema de muro cortina que muestra paneles de vidrio reflectante uniforme y estructura de aluminio sobre fondo de cielo azul",
  heroImagePrompt: 'Professional architectural photography of a modern commercial high-rise building facade featuring a glass curtain wall system. Clean geometric pattern of large rectangular glass panels (approximately 1.5m x 3m each) held in slim aluminum framing. The glass has a subtle blue-green reflective tint from Low-E coating, reflecting partial sky and adjacent buildings. 25-degree upward camera angle capturing the facade from street level, with the building extending beyond the frame upward. Clear blue sky background with soft afternoon sunlight creating warm reflections on the glass. Clean modern architecture, no cluttered background elements, no visible humans or vehicles. Shallow depth of field focused on the mid-facade panels. 4K photorealistic, documentary architectural photography style, no text or watermarks.',
  author: DEFAULT_AUTHOR,
  readingTime: 16,
  featured: false,
  reviewedBy: {
    name: 'Albar',
    title: "Responsable Técnico"
  },
  articleType: 'buyer-guide' as const,
  cluster: 'application',
  relatedProductSlugs: ['insulated-glass', 'laminated-glass', 'tempered-glass', 'low-e-glass', 'enameled-glass'],
  translations: {},
  changelog: [{
    date: '2026-10-07',
    note: "Publicación inicial — primer artículo del clúster de Aplicaciones"
  }]
}, {
  slug: 'shower-glass-thickness-guide',
  title: "Guía de Espesor para Vidrio de Mampara de Ducha: 5, 8, 10 o 12 mm — ¿Cuál es el Adecuado para su Mampara?",
  excerpt: "Cuatro variables determinan el espesor del vidrio para mampara de ducha: tipo de soporte, uso previsto, geometría del panel y normativa local. Selector interactivo, cálculo de carga sobre herrajes y mapa normativo global (CPSC / EN / GB / AS) en una sola guía de planta de producción.",
  targetKeyword: 'shower glass thickness guide',
  secondaryKeywords: ['shower door glass thickness', 'frameless shower glass thickness', '10mm vs 12mm shower glass', 'shower enclosure glass thickness', 'how thick should shower glass be'],
  searchKeywords: ['shower glass thickness', 'shower door thickness', 'frameless shower glass thickness', '10mm vs 12mm shower glass', 'how thick should shower glass be', 'shower enclosure glass', 'walk-in shower glass thickness', 'tempered shower door glass', 'CPSC 1201', 'EN 14428', 'GB 15763.2', 'AS 1288', 'tempered glass', 'safety glazing', '淋浴房玻璃厚度', '淋浴玻璃', '钢化淋浴房', '无框淋浴房 厚度'],
  publishDate: '2026-10-12',
  updatedDate: '2026-10-12',
  category: 'Buyer Guide' as const,
  tags: ["vidrio para mampara de ducha", "vidrio templado", "vidrio de seguridad", "mampara de ducha sin marco", "vidrio para baño", "especificación de vidrio"],
  heroImage: '/images/blog/shower-glass-thickness-hero.webp',
  heroImageAlt: "Mampara de ducha sin marco de vidrio templado transparente de 10 mm con bisagras de latón e iluminación cálida, que muestra la geometría típica de panel de una ducha walk-in residencial",
  heroImagePrompt: 'Professional architectural interior photography of a modern luxury bathroom featuring a frameless walk-in shower enclosure. 10 mm clear tempered glass panels, approximately 2000 mm tall × 900 mm wide, held by brushed brass wall-mounted clamps and a single pivot hinge on the door. Edge of the glass visible showing the characteristic clean polished arris. Warm bathroom lighting from a wall sconce creates soft reflections and highlights the glass thickness at the edge. Background: matte beige large-format porcelain tile walls, polished brass fixtures, a floor-standing rainfall shower head. 30-degree camera angle from the bathroom entrance, shallow depth of field focused on the glass edge and hinge detail. No humans in frame. Clean neutral palette with warm amber accent lighting matching Sincere Glass brand (dark #1C1F26, amber #DAA745 undertones). 4K photorealistic, architectural digest style, no text or watermarks.',
  author: DEFAULT_AUTHOR,
  readingTime: 15,
  featured: false,
  reviewedBy: {
    name: 'Albar',
    title: "Responsable Técnico"
  },
  articleType: 'buyer-guide' as const,
  cluster: 'application',
  relatedProductSlugs: ['tempered-glass', 'laminated-glass', 'low-e-glass'],
  translations: {},
  changelog: [{
    date: '2026-10-12',
    note: "Publicación inicial — segundo artículo del clúster de Aplicaciones"
  }]
}, {
  slug: 'balustrade-glass-specification',
  title: "Especificación de Vidrio para Barandillas: Cargas, Composiciones y el Ensayo de Péndulo que Define la Especificación",
  excerpt: "El vidrio para barandillas de vidrio no se especifica por espesor, sino por caso de carga y comportamiento frente a rotura. Los 4 parámetros de carga, 3 composiciones reales (monolítico / PVB / SGP), las clases de impacto EN 12600, y las decisiones de herraje que condicionan silenciosamente la composición del vidrio. Guía desde la perspectiva de fábrica, elaborada desde una línea de laminado en Wuhan.",
  targetKeyword: 'balustrade glass specification',
  secondaryKeywords: ['glass balustrade specification', 'glass balustrade thickness', 'glass railing specification', 'balcony glass specification', 'frameless glass balustrade', 'laminated glass balustrade'],
  searchKeywords: ['balustrade glass', 'balustrade glass specification', 'glass balustrade', 'glass railing specification', 'glass guard specification', 'frameless glass balustrade', 'laminated glass balustrade', 'balcony glass thickness', 'glass railing thickness', 'EN 12600', 'EN 1991-1-1', 'ASCE 7', 'IBC 2407', 'AS 1288', 'GB 50210', 'SGP SentryGlas', 'PVB laminated', 'pendulum impact test', '栏杆玻璃', '玻璃栏杆', '阳台玻璃栏杆', '夹胶玻璃栏板', '栏板玻璃'],
  publishDate: '2026-10-12',
  updatedDate: '2026-10-12',
  category: 'Buyer Guide' as const,
  tags: ['balustrade', "barandilla de vidrio", "vidrio laminado", "vidrio templado", 'SGP', 'EN 12600', "códigos de edificación", 'application'],
  heroImage: '/images/blog/balustrade-glass-hero.webp',
  heroImageAlt: "Barandilla de vidrio sin marco en un entresuelo comercial moderno, con montaje en zapata de base estrecha y paneles continuos de vidrio laminado",
  heroImagePrompt: 'Professional architectural photography of a modern commercial mezzanine with a frameless glass balustrade. Four large laminated glass panels (approximately 1.5m wide by 1.1m high each) mounted in a continuous slim stainless-steel base shoe, no top-rail, creating an uninterrupted glass guard along the mezzanine edge. The glass has a subtle greenish tint from the SGP interlayer visible at the laminated edge seam. Polished concrete floor on the mezzanine side, visible atrium drop beyond the glass showing a clean modern commercial interior with warm wood accents. 25-degree camera angle looking along the balustrade run with shallow depth of field focused on the mid-panel, mounting hardware visible but understated. Soft daylight from an atrium skylight above casting cool natural light on the glass with warm amber accent lighting on nearby surfaces. Clean modern architecture, no humans in frame, no cluttered background elements, no text or watermarks. 4K photorealistic, architectural documentary style.',
  author: DEFAULT_AUTHOR,
  readingTime: 15,
  featured: false,
  reviewedBy: {
    name: 'Albar',
    title: "Responsable Técnico"
  },
  articleType: 'buyer-guide' as const,
  cluster: 'application' as const,
  relatedProductSlugs: ['laminated-glass', 'tempered-glass', 'insulated-glass'],
  tldr: ["El vidrio para barandillas de vidrio se especifica por caso de carga, no por espesor. Los cuatro parámetros son: carga lineal horizontal (kN/m), carga puntual concentrada, carga de superficie de relleno y clase de impacto de cuerpo blando (EN 12600).", "Las barandillas de vidrio con marco y sin marco plantean problemas estructurales distintos. La versión sin marco convierte el vidrio en un voladizo y aproximadamente duplica el espesor requerido.", "El vidrio templado monolítico está ahora restringido en la mayoría de las normativas para uso como protección perimetral. La composición comercial estándar es 8+1.52+8 PVB (con marco) o 10+1.52+10 SGP (sin marco).", "La clase EN 12600 1(B)1 — caída de péndulo a 1200 mm — es obligatoria para barandillas sin marco o de acceso público. La clase 2(B)2 (450 mm) es el mínimo en aplicaciones residenciales.", "La herraje de montaje condiciona la especificación del vidrio. La zapata de base permite la composición viable más delgada; los fijadores de punto y los espigos incrementan el vidrio un nivel.", "El vidrio templado con HST (EN 14179) no es opcional en trabajos de barandilla de vidrio. El sobrecoste de ~15 % elimina el riesgo de rotura espontánea por sulfuro de níquel (NiS) tras la instalación."],
  buyerFaq: [{
    q: "What's the typical MOQ for custom balustrade glass orders?",
    a: 'Our standard MOQ for laminated tempered balustrade glass is 100 m² per order, or roughly 60 panels at typical 1.5 m × 1.1 m dimensions. For specialty build-ups (SGP interlayer, jumbo sizes above 3 m, custom coloured interlayer) MOQ steps up to 200 m². We quote smaller runs case-by-case, especially for repeat projects.'
  }, {
    q: 'How long does a balustrade glass order take from PO to shipment?',
    a: 'Standard build-ups ship in 25–35 days from PO. Heat-soaked tempered laminated with PVB: 30 days. SGP laminated: 35–40 days (SGP interlayer has a slightly longer autoclave cycle and is sometimes stock-limited). Jumbo sizes above 3 m: add 7–10 days for scheduling the jumbo line. Sea freight to EU/US/AU adds 25–40 days depending on route.'
  }, {
    q: 'What test certificates do you provide with balustrade glass shipments?',
    a: 'Every shipment includes mill test certificates for the base glass, EN 12150 or ASTM C1048 tempering certificates with surface compressive stress values, EN 12600 or equivalent pendulum impact test reports for the specific build-up, EN 14179 heat-soak test certificates when specified, and SGP/PVB interlayer MSDS and performance datasheets. For EU shipments we provide CE marking documentation per EN 14449.'
  }],
  translations: {},
  changelog: [{
    date: '2026-10-12',
    note: "Publicación inicial — tercer artículo del clúster de Aplicaciones, habilita la elegibilidad para Pilar"
  }]
}, {
  slug: 'architectural-glass-applications-guide',
  title: "Aplicaciones del Vidrio Arquitectónico: La Guía Completa por Zonas para Compradores",
  excerpt: "Seis zonas de aplicación cubren el 95% del acristalamiento comercial — fachada, interior, barandilla de vidrio, mampara de ducha, claraboya y suelo. Cada una tiene su propia normativa, sus propias cargas y su configuración estándar. Explorador interactivo de edificios, lectura del programa de acristalamiento y matriz de decisión por zona y producto.",
  targetKeyword: 'architectural glass applications',
  secondaryKeywords: ['glass by application', 'glass selection by application', 'architectural glazing applications', 'glass application guide', 'glazing applications guide'],
  searchKeywords: ['architectural glass applications', 'glass applications', 'glazing applications', 'glass by application', 'glass selection by application', 'application pillar guide', 'glass zone guide', 'glazing schedule', 'glass spec sheet', 'glass application matrix', 'facade glass', 'balustrade glass', 'shower glass', 'skylight glass', 'interior glass', 'glass floor', 'glass stair', 'IGU facade', 'laminated balustrade', '建筑玻璃应用', '建筑玻璃选型', '幕墙 栏杆 淋浴 天窗', '玻璃应用场景', '按应用选玻璃'],
  publishDate: '2026-10-12',
  updatedDate: '2026-10-12',
  category: 'Buyer Guide' as const,
  tags: ['pillar', "vidrio arquitectónico", 'applications', 'facade', 'balustrade', 'shower', 'skylight', "programa de acristalamiento", 'specification'],
  heroImage: '/images/blog/architectural-glass-applications-hero.webp',
  heroImageAlt: "Corte interior de un edificio comercial de uso mixto moderno que muestra seis zonas diferenciadas de aplicación del vidrio arquitectónico — fachada de muro cortina, partición interior de vidrio, barandilla de vidrio en atrio, mampara de ducha, claraboya cenital y suelo de vidrio — en una escena arquitectónica unificada",
  heroImagePrompt: 'Wide-angle architectural illustration photograph of a modern mixed-use commercial building interior, cutaway cross-section view showing six distinct glass application zones in one scene: a floor-to-ceiling curtain wall facade on the far left reflecting cool daylight, an interior glass office partition center-left with subtle acoustic laminated edge visible, a frameless glass atrium balustrade with slim stainless base shoe center-right overlooking a lower atrium level, a frameless shower enclosure visible through an open bathroom door on the right, a geometric glass skylight overhead casting patterned light, and a small structural glass stair tread visible in the lower right. Clean modern architecture with polished concrete floors, warm wood accents, exposed structural steel. Each glass zone has subtle warm amber highlight showing its position. 25-degree camera angle with deep depth of field, cinematic daylight from the skylight above mixing with warm interior lighting. No humans in frame, no cluttered details, no text or watermarks. 4K photorealistic, museum-exhibit quality, documentary architectural style.',
  author: DEFAULT_AUTHOR,
  readingTime: 16,
  featured: true,
  isPillar: true,
  reviewedBy: {
    name: 'Albar',
    title: "Responsable Técnico"
  },
  articleType: 'buyer-guide' as const,
  cluster: 'application' as const,
  relatedProductSlugs: ['tempered-glass', 'laminated-glass', 'insulated-glass', 'low-e-glass', 'enameled-glass'],
  tldr: ["Especifique el vidrio por zona de aplicación, no por producto. Cada una de las seis zonas (fachada / interior / barandilla de vidrio / mampara de ducha / claraboya / suelo) tiene su propia normativa, cargas y configuración estándar.", "Un programa de acristalamiento condensa toda una especificación en una sola línea de notación. Interpretarlo correctamente —especialmente el número de superficie (#2 vs #3) y el tipo de lámina intermedia (PVB (polivinil butiral) vs SGP (SentryGlas Plus))— es donde se concentra la mayoría de los errores de especificación.", "El flujo de decisión sigue una única dirección: aplicación → cargas → modo de fallo requerido → configuración → certificación. Partir de un producto y trabajar en sentido inverso produce fachadas sobrespecificadas y barandillas de vidrio infraespecificadas.", "El vidrio templado monolítico está restringido o prohibido en la mayoría de las aplicaciones de seguridad vital (barandilla de vidrio, claraboya, suelo) porque no ofrece retención alguna tras la rotura. La mampara de ducha es la única zona donde predomina.", "El DVH (Vidrio Insulado) y el DVH de baja emisividad (Low-E) predominan en zonas de fachada y de cubierta, pero son explícitamente inadecuados para barandillas de vidrio, mamparas de ducha y aplicaciones de piso. Cualquier \"DVH\" fuera de fachada o cubierta es probablemente un error de especificación.", "Un proyecto típico contempla entre 3 y 5 referencias de vidrio diferenciadas. Un \"vidrio único de proyecto\" es casi siempre incorrecto: o sobrespecifica las particiones o infraespecifica las zonas críticas de seguridad."],
  buyerFaq: [{
    q: 'Can one factory supply all glass marks on a project, or do I need multiple vendors?',
    a: 'We can supply all five families (tempered, laminated, IGU, Low-E IGU, enameled) from the Wuhan plant for any project where the dimensions and quantities meet MOQ. The advantage of single-source is consistent certification paperwork, matched glass tint across marks (small colour differences between batches become visible when panels are adjacent), and consolidated shipping. For projects below 300 m² total, single-source is almost always more economical than multi-vendor.'
  }, {
    q: 'What is the fastest turnaround for a mixed-mark project?',
    a: 'A typical project with 4-5 marks totalling 500–1500 m² ships 35–45 days from PO with full certification paperwork. Facade IGU and balustrade laminated are the critical-path items because they require the IGU line and the autoclave respectively — both operate on scheduled cycles. Shower and partition tempered run on the tempering line directly and are rarely the bottleneck. Sea freight to EU/US/AU adds 25–40 days.'
  }, {
    q: "Can you work from an architect's drawing set directly, or do you need a glass schedule?",
    a: 'Both. Our estimating team routinely reads full drawing sets (plans, sections, elevations) and extracts a glass schedule when the architect has not provided one — this is included in the quote process for projects over 500 m². For smaller projects we ask for the schedule or a filled-in RFQ template; working from scratch for small volumes delays the quote by 2-3 days.'
  }],
  translations: {},
  changelog: [{
    date: '2026-10-12',
    note: "Publicación inicial del pilar — Página Pilar del clúster de Aplicaciones, que completa la arquitectura de tres pilares (Tipos / Fabricación / Aplicaciones)"
  }]
}, {
  slug: "how-to-import-glass-from-china",
  title: "Cómo Importar Vidrio Arquitectónico desde China: La Guía Práctica de 5 Etapas para Compradores",
  excerpt: "Las 5 etapas del proceso de importación que arquitectos y contratistas de acristalamiento realmente recorren — ficha de evaluación de proveedores, explorador de Incoterms, calculadora de carga por contenedor y un desglose detallado del coste de destino basado en una fábrica operativa en Wuhan.",
  targetKeyword: "how to import glass from China",
  secondaryKeywords: ["import glass from China", "China glass supplier verification", "architectural glass sourcing China", "China glass FOB CIF", "import tempered glass from China", "import laminated glass from China to US"],
  searchKeywords: ["import glass from China", "how to import glass", "China glass supplier", "sourcing glass from China", "China glass factory", "glass procurement China", "import laminated glass from China to US", "import tempered glass from China", "FOB glass China", "CIF glass China", "DDP glass", "Incoterms 2020 glass", "VGM SOLAS glass", "glass container loading", "architectural glass import", "China glass MOQ", "China glass CCC verification", "进口中国玻璃", "中国玻璃供应商", "玻璃出口", "玻璃外贸", "幕墙玻璃采购"],
  publishDate: "2026-10-13",
  updatedDate: "2026-10-13",
  category: "Buyer Guide",
  tags: ["guía del comprador", "sourcing", "import", "Incoterms", "freight", "verificación de proveedores", "Fabricación en China"],
  heroImage: "/images/blog/how-to-import-glass-from-china-hero.webp",
  heroImageAlt: "Muelle de carga de una fábrica de vidrio en China con un contenedor de 20 pies siendo cargado con paneles de vidrio arquitectónico embalados en cajas, listos para exportación",
  heroImagePrompt: "Industrial documentary photography of a modern Chinese architectural glass factory loading dock. Foreground: a 20-foot steel shipping container with its doors open, revealing standing A-frame crates holding large laminated and tempered glass panels (approximately 1.5m x 2.5m) carefully loaded with wooden dunnage and corner protectors visible, the glass showing subtle blue-green Low-E tint. A forklift with soft forks is positioned mid-loading, lifting an A-frame crate toward the container. Background: clean modern factory loading bay, polished concrete floor, 'EXPORT' zone markings, overhead gantry crane rails, late-afternoon warm amber sunlight pouring in from an open bay door creating long shadows. Visible shipping documents on a clipboard on a nearby pallet. 25-degree camera angle from behind the loading forklift. Shallow depth of field focused on the container doorway and crated glass inside. No humans in frame, no visible brand logos, no text or watermarks. 4K photorealistic, documentary industrial photography style, warm late-afternoon lighting with warm amber accents on the dark steel container.",
  author: DEFAULT_AUTHOR,
  readingTime: 18,
  featured: false,
  reviewedBy: {
    name: "Albar",
    title: "Responsable Técnico"
  },
  articleType: "buyer-guide" as const,
  cluster: "buyer-guide",
  relatedProductSlugs: ["tempered-glass", "laminated-glass", "insulated-glass", "low-e-glass"],
  translations: {},
  tldr: ["Una compra directa en China ahorra entre un 30 y un 50 % respecto al suministro local en pedidos superiores a aproximadamente 200 m² — por debajo de ese umbral, los costes fijos de flete y despacho aduanero absorben el margen.", "El proceso en 5 etapas: preselección (3–5 fábricas verificadas) → verificación (credenciales + muestra + auditoría) → especificación (RFQ sin ambigüedades) → logística (Incoterms + VGM) → control de calidad (inspección previa al envío + carga del contenedor).", "FOB es el Incoterm de referencia adecuado para la mayoría de los compradores de vidrio; CIF oculta el flete en cifras que no se pueden verificar; DDP parece atractivo pero rara vez se ejecuta bien.", "Un contenedor de 20 pies es la opción correcta para vidrio arquitectónico: el límite es el peso (~24 toneladas), no el volumen (33 m³) — un 40' HQ solo se justifica cuando los paneles superan aproximadamente 2,6 m de altura.", "Ejemplo práctico: 100 paneles de laminado 6-1,52-6 (375 m²) llegan a Los Ángeles a ~34 USD/m² todo incluido, frente a ~55–80 USD/m² desde un distribuidor local."],
  buyerFaq: [{
    q: "What does it typically cost to import laminated glass from China to the United States?",
    a: "A worked example: one 20-foot container of 6-1.52-6 clear laminated glass from Shanghai (approximately 375 m², or 100 panels of 1500×2500 mm) lands in Los Angeles at roughly USD 12,500–13,500 total — about USD 33–36 per m² delivered. The build-up: glass FOB (~USD 22/m²), ocean freight (~USD 2,400 per 20'), 4.9% MFN duty under HTSUS 7007, 0.3% marine insurance, customs broker and port fees, plus ~50-mile inland drayage. The same specification sourced from a US distributor typically runs USD 55–80 per m² delivered — a 40–55% delta that only scales above roughly 200 m² where freight and clearance fixed costs are absorbed. Verify current duty rates at hts.usitc.gov and get a live ocean freight quote before committing to a budget."
  }, {
    q: "What is the MOQ for architectural glass export orders from China?",
    a: "Most Chinese glass factories, Sincere Glass included, accept orders starting at one 20-foot container (approximately 200–400 m² depending on glass thickness and panel size). Below that volume, per-m² freight and clearance costs climb sharply and local supply usually wins. For specialty or small-batch orders, a trading company can consolidate but at a markup."
  }, {
    q: "What certifications do I need from a Chinese glass supplier for export shipments?",
    a: "The baseline is ISO 9001:2015 and the China 3C (CCC) certificate under GB 15763.2-2005 (tempered) or GB 15763.3-2009 (laminated). For Europe, you additionally need EN 12150-1:2015 and EN 14449:2005 test reports to support CE marking. For North America, ANSI Z97.1-2015 or CPSC 16 CFR 1201 test reports where safety-glazing categories apply. Always verify the certificate number on the issuing body's website rather than trusting a PDF."
  }, {
    q: "What is the typical lead time for a custom glass order from China?",
    a: "From our Wuhan plant, standard tempered glass runs 25–35 days from PO to ex-works ready. Laminated and Low-E coated glass runs 30–45 days because the coating lead time and interlayer cure window stack sequentially. Insulated glass units with Low-E are similar. Add 1–2 weeks for pre-shipment inspection and container loading, then transit time (18–35 days by sea depending on destination)."
  }, {
    q: "What's the difference between FOB and CIF when quoting glass from China?",
    a: "FOB (Free On Board) means the seller gets the goods onto the vessel at a Chinese port; the buyer handles ocean freight, insurance, destination clearance and delivery. CIF (Cost, Insurance, Freight) adds ocean freight and minimum marine insurance to the seller's scope, through arrival at the destination port. Risk still transfers to the buyer at the Chinese port of loading under both — a common misunderstanding. FOB is the default for buyers with their own forwarder; CIF simplifies budgeting but can be more expensive than FOB plus independent freight."
  }, {
    q: "Can Sincere Glass ship DDP (duty paid) to my country?",
    a: "DDP service for architectural glass is possible for specific destinations but introduces significant risk the seller cannot always manage well — local permits, customs classification disputes, destination trucking variability. For most buyers we recommend FOB Shanghai or Ningbo with your preferred forwarder, or CIF to a named port if you want a landed-at-port number. We're happy to quote DDP for established destinations; email the contact page to request a specific lane."
  }, {
    q: "What payment terms should I expect from a Chinese glass factory?",
    a: "Industry norm for first orders is 30% T/T deposit on PO confirmation, 70% T/T balance against a copy of the bill of lading (or against pre-shipment inspection report, if third-party inspection is used). L/C at sight is accepted for larger orders. 100% advance payment is a red flag — a serious factory should not need it. For repeat business some suppliers extend to 20/80 or offer OA (open account) terms after 2–3 successful shipments."
  }],
  changelog: [{
    date: "2026-10-13",
    note: "Publicación inicial — primer artículo del clúster de Guía del Comprador. v1.1: shadow de metodología SSR + pie de tabla + preguntas frecuentes para EE. UU."
  }]
}, {
  slug: 'glass-shipping-container-loading-guide',
  title: "Envío de Vidrio en Contenedor: El Manual de Fábrica para Embalaje, Carga y Entrega sin Daños",
  excerpt: "La guía operativa detrás de cada contenedor de vidrio arquitectónico que precintamos: 4 tipos de caja, cálculo peso/volumen, el protocolo de carga en 7 pasos, las 6 zonas de daño a contemplar en el diseño, FCL (Contenedor Completo) vs LCL (Carga Consolidada), seguro marítimo ICC, códigos HS y las 5 fotografías previas al precinto que todo comprador debería exigir.",
  targetKeyword: 'glass container shipping',
  secondaryKeywords: ['shipping glass in containers', 'glass container loading', 'glass container packaging', 'glass FCL vs LCL', 'how to ship glass from china', 'glass sea freight packaging'],
  searchKeywords: ['glass container shipping', 'shipping glass in containers', 'glass container loading', 'glass FCL', 'glass LCL', 'how to ship glass from china', 'glass sea freight', 'glass packaging export', 'glass crate types', 'A-frame glass crate', 'L-type glass crate', 'glass container weight', '20DC glass', '40HQ glass', 'ISPM-15', 'ICC A clause', 'marine insurance glass', 'HS code 7007', 'HS code 7008', '玻璃海运', '玻璃集装箱', '玻璃出口装柜', '玻璃海运包装'],
  publishDate: '2026-10-14',
  updatedDate: '2026-10-14',
  category: 'Buyer Guide',
  tags: ['logistics', "embalaje para exportación", "envío en contenedor", "seguro marítimo", "códigos HS", "guía del comprador"],
  heroImage: '/images/blog/glass-shipping-container-loading-hero.webp',
  heroImageAlt: "Contenedor marítimo de 40 pies high-cube abierto en un muelle, mostrando paneles de vidrio arquitectónico embalados en cajas verticales y sujetos con correas de trinquete; bolsas absorbentes de humedad visibles cerca del techo",
  heroImagePrompt: "Industrial dock photography, late afternoon: a 40-foot high-cube shipping container with its rear doors fully open, revealing custom-built wooden A-frame crates stacked vertically against both side walls, each crate holding large architectural glass panels wrapped in foam padding and translucent plastic sheeting. Yellow ratchet straps clearly visible securing crates to interior tie-down rails. White moisture-absorber bags hanging from ceiling tie-down loops near the top of the container. Warm amber-golden sunlight streaming in through the open doors, casting long directional light across the glass stack and polished concrete dock floor. Weathered concrete port apron, forklift tines partially visible on the lower-left edge, container number stencilled on door panel. 25-degree camera angle slightly below the container doorway looking in, deep depth of field showing crates in the front and the rear door frame simultaneously. Clean industrial dock environment, no humans in frame. 4K photorealistic, documentary logistics-photography style, no text on crates or overlays.",
  author: DEFAULT_AUTHOR,
  readingTime: 17,
  featured: false,
  reviewedBy: {
    name: 'Albar',
    title: "Responsable Técnico"
  },
  articleType: 'buyer-guide' as const,
  cluster: 'buyer-guide',
  relatedProductSlugs: ['tempered-glass', 'laminated-glass', 'insulated-glass'],
  translations: {},
  changelog: [{
    date: '2026-10-14',
    note: "Publicación inicial — artículo 2 de 3 del clúster Buyer-Guide (el Pilar se activa al llegar a 3)"
  }]
}, {
  slug: "architectural-glass-supplier-china-vetting",
  title: "Cómo evaluar un proveedor de vidrio en China: un modelo de 5 riesgos desde la fábrica",
  excerpt: "La guía exhaustiva para la evaluación de proveedores: cinco riesgos independientes, las verificaciones documentales gratuitas que no cuestan nada, el guion de auditoría por videoconferencia de 90 minutos estación por estación, las ocho certificaciones desglosadas frente a sus registros públicos, y las señales negociables frente a las que justifican retirarse.",
  targetKeyword: "how to vet a china glass supplier",
  secondaryKeywords: ["china glass supplier audit", "vet glass manufacturer china", "glass factory audit checklist", "verify china glass factory", "chinese glass supplier verification"],
  searchKeywords: ["how to vet a china glass supplier", "china glass supplier audit", "glass factory audit checklist", "verify china glass factory", "vet glass manufacturer china", "chinese glass supplier verification", "glass supplier vetting", "glass supplier due diligence", "pre-shipment inspection glass", "SGCC verification", "CNAS", "GSXT", "SGS CCIC BV", "DoP CE marking", "NANDO", "工厂审核", "玻璃厂验厂", "供应商审核清单", "营业执照查询", "企查查 天眼查"],
  publishDate: "2026-10-15",
  updatedDate: "2026-10-15",
  category: "Buyer Guide",
  tags: ["evaluación de proveedores", "abastecimiento en China", "auditoría de fábrica", "inspección previa al embarque", "verificación de certificaciones", "GB 15763", "EN 12150", "marcado CE", "ANSI Z97.1", "guía del comprador"],
  heroImage: "/images/blog/supplier-vetting-hero.webp",
  heroImageAlt: "Un comprador en videollamada realizando una auditoría de fábrica en directo, con el portátil mostrando una vista dividida de una línea de horno de templado de vidrio en China junto a una lista de verificación de evaluación, y un documento de licencia comercial sobre el escritorio",
  heroImagePrompt: "Documentary photography, over-the-shoulder shot of a business buyer at a wooden office desk conducting a live video audit of a Chinese glass factory. Laptop screen fills the center of the frame showing a split view: left side a live video feed of a glass tempering furnace with glowing orange glass panels inside and a factory operator holding a smartphone camera, right side a digital checklist with checkboxes next to station names like 'cutting', 'tempering', 'IGU assembly'. On the desk next to the laptop: a printed business licence document, a notepad with handwritten notes, a coffee cup, and a smartphone showing a WhatsApp video call interface. Warm afternoon window light from the left casting soft shadows. Shallow depth of field focused on the laptop screen. Clean modern office setting, no identifying brand marks or logos. No humans in frame beyond the buyer's hands on the keyboard at the lower edge. 4K photorealistic, documentary journalism style, no text or watermarks beyond what appears naturally in the on-screen interfaces.",
  author: DEFAULT_AUTHOR,
  readingTime: 18,
  featured: false,
  reviewedBy: {
    name: "Albar",
    title: "Responsable Técnico"
  },
  articleType: "buyer-guide" as const,
  cluster: "buyer-guide",
  relatedProductSlugs: ["tempered-glass", "laminated-glass", "insulated-glass"],
  translations: {},
  changelog: [{
    date: "2026-10-15",
    note: "Publicación inicial — tercer artículo del clúster Buyer-Guide (activa el Pilar)"
  }]
}, {
  slug: 'architectural-glass-china-buyer-guide',
  title: "La Guía del Comprador de Vidrio Arquitectónico de China: quién, por qué y cómo abastecerse correctamente",
  excerpt: "Centro de abastecimiento de vidrio arquitectónico en China 2026: ciclo de vida de 6 fases, cálculo de costo total puesto en destino, y enlaces a guías de verificación de proveedores, envío, SABER de Oriente Medio y FORM E de la ASEAN.",
  targetKeyword: 'architectural glass china buyer guide',
  secondaryKeywords: ['buying architectural glass from china', 'china glass sourcing guide', 'how to buy glass from china manufacturer', 'architectural glass procurement china', 'china architectural glass sourcing'],
  searchKeywords: ['architectural glass china buyer guide', 'china glass sourcing', 'buying glass from china', 'how to source glass china', 'china architectural glass procurement', 'buyer guide glass china', 'china glass factory buyer', 'importing glass china guide', 'china glass supplier guide', 'glass sourcing hub china', '中国建筑玻璃采购', '从中国采购玻璃', '中国玻璃厂采购指南', '中国建筑玻璃供应商选择', 'FOB', 'IGU', 'landed cost', 'HS code glass'],
  publishDate: '2026-10-19',
  updatedDate: '2026-12-28',
  category: 'Buyer Guide',
  tags: ['pillar', "guía del comprador", "abastecimiento en China", "vidrio arquitectónico", "ciclo de abastecimiento", "costo de destino", "evaluación de proveedores"],
  heroImage: '/images/blog/architectural-glass-china-buyer-guide-hero.webp',
  heroImageAlt: "Escritorio de comprador con una muestra de vidrio arquitectónico, un esquema de contenedor de carga, un documento de solicitud de cotización y un bolígrafo — panorama general del proceso de abastecimiento desde China",
  heroImagePrompt: "Professional editorial photography, overhead flat-lay on a dark wood desk. Composition includes: (1) a small rectangular architectural glass sample with visible Low-E coating sheen in the top-left, (2) a half-unfolded technical drawing of a 40-foot shipping container with glass crates stacked inside in the top-right, (3) a RFQ specification document with legible headings like 'Make-up', 'Standards', 'Lead time' in the center, (4) a dark fountain pen diagonally resting across the RFQ, (5) a small Chinese business card with a factory logo partially tucked under the drawing in the bottom-right. Warm amber desk lamp light from above-left casting soft long shadows. Rich dark wood texture with subtle grain. Shallow depth of field focused on the center RFQ document. Muted palette with warm amber accents. Documentary editorial aesthetic. No visible text other than the generic specification headings. 4K photorealistic.",
  author: DEFAULT_AUTHOR,
  readingTime: 20,
  featured: true,
  isPillar: true,
  reviewedBy: {
    name: 'Albar',
    title: "Responsable Técnico"
  },
  articleType: 'buyer-guide',
  cluster: 'buyer-guide',
  relatedProductSlugs: ['tempered-glass', 'laminated-glass', 'insulated-glass', 'low-e-glass', 'enameled-glass'],
  translations: {},
  changelog: [{
    date: '2026-10-19',
    note: "Publicación inicial — Página Pilar del clúster Guía del Comprador (hub para #13 importación, #14 logística, #15 evaluación de proveedores)"
  }]
}, {
  slug: '12mm-tempered-glass-specifications',
  title: "Vidrio templado de 12mm: peso, tamaño máximo, especificaciones y precio",
  excerpt: "Especificaciones del vidrio templado de 12mm: peso de 30 kg/m2, tamaño jumbo máximo de 3.3x15m, límites de carga para barandilla de vidrio y escaparate, más precios FOB Wuhan 2026 y plazo de entrega de 10-15 días.",
  targetKeyword: '12mm tempered glass',
  secondaryKeywords: ['12mm toughened glass', '12mm tempered glass specifications', '12mm tempered glass max size', '12mm tempered glass price', '12mm safety glass'],
  searchKeywords: ['12mm tempered', '12mm tempered glass', '12mm toughened glass', '1/2 inch tempered glass', '12mm safety glass', '12 mm tempered', 'half inch tempered', 'tempered glass thickness', 'tempered glass panel size', 'tempered balustrade glass', 'GB 15763.2', 'ASTM C1048', 'EN 12150', 'ANSI Z97.1', '12\u6beb\u7c73\u94a2\u5316\u73bb\u7483', '12mm\u94a2\u5316\u73bb\u7483', '12\u539a\u94a2\u5316', '\u680f\u6746\u94a2\u5316\u73bb\u7483', '\u94a2\u5316\u539a\u5ea6'],
  publishDate: '2026-10-20',
  updatedDate: "2026-11-24" /* SG-GSC-OPT-202611-V1:12mm-tempered-glass-specifications */,
  category: 'Product Knowledge' as const,
  tags: ["vidrio templado", '12mm', 'specifications', 'balustrade', 'storefront', "análisis técnico de producto"],
  heroImage: '/images/blog/12mm-tempered-glass-hero.webp',
  heroImageAlt: "Pila de paneles de vidrio templado de 12 mm sobre un bastidor de manipulación de fábrica, con los bordes cortados claramente visibles que muestran el espesor exacto",
  heroImagePrompt: "Industrial photography of a vertical stack of 12mm tempered architectural glass panels mounted on a steel handling frame inside a modern glass factory. Panels are approximately 2m x 3m, visibly 12mm thick on the exposed edges, with clear factory-fresh float-glass tint. Soft overhead industrial lighting with warm amber accent light pooling on the top edges revealing the exact thickness. Shallow depth of field focused on the exposed stack edges where thickness is visible. Clean neutral grey concrete floor, a dark painted steel A-frame holding the panels upright. 25-degree camera angle from the handling bay. No humans in frame, no visible text or branding. 4K photorealistic, documentary industrial style.",
  author: DEFAULT_AUTHOR,
  readingTime: 14,
  featured: false,
  reviewedBy: {
    name: 'Albar',
    title: "Responsable Técnico"
  },
  articleType: 'buyer-guide' as const,
  cluster: 'product',
  relatedProductSlugs: ['tempered-glass', 'laminated-glass', 'low-e-glass'],
  translations: {},
  changelog: [{
    date: '2026-10-20',
    note: "Publicación inicial — primer artículo del clúster Análisis Técnico de Producto"
  }]
}, {
  slug: 'sgp-vs-pvb-interlayer-cost',
  title: "Costo de lámina intermedia SGP vs PVB: cuándo se recupera la prima del ionoplast (y cuándo no)",
  excerpt: "La lámina intermedia representa entre el 15 y el 40 por ciento de la factura de un vidrio laminado. Guía desde la perspectiva de fábrica sobre la diferencia de costo real entre SGP (SentryGlas Plus) y PVB (polivinil butiral), el rendimiento que realmente aporta el SGP (SentryGlas Plus), los seis escenarios de especificación más habituales y un marco de ROI por ciclo de vida elaborado desde una línea de laminado en Wuhan.",
  targetKeyword: 'sgp vs pvb interlayer cost',
  secondaryKeywords: ['sgp vs pvb cost', 'sgp interlayer price', 'pvb vs sgp price difference', 'ionoplast vs pvb cost', 'sentryglas vs pvb cost', 'when to use sgp instead of pvb'],
  searchKeywords: ['sgp vs pvb cost', 'sgp interlayer price', 'pvb vs sgp price difference', 'ionoplast vs pvb cost', 'sentryglas pvb comparison cost', 'when to use sgp interlayer', 'sgp premium laminated glass', 'SGP', 'PVB', 'SG', 'ionoplast', 'SentryGlas', 'SGP\u5939\u5c42\u4ef7\u683c', 'PVB\u4e0eSGP\u6210\u672c'],
  publishDate: '2026-10-21',
  updatedDate: '2026-10-21',
  category: 'Product Knowledge' as const,
  tags: ["vidrio laminado", 'SGP', 'PVB', 'interlayer', "análisis de costos", "análisis técnico de producto", "guía del comprador"],
  heroImage: '/images/blog/sgp-vs-pvb-interlayer-cost-hero.webp',
  heroImageAlt: "Comparativa en pantalla dividida de los cantos de vidrio laminado con PVB (polivinil butiral) y SGP (SentryGlas Plus): la lámina intermedia PVB (polivinil butiral) de tono ámbar cálido a la izquierda y la lámina intermedia de ionoplast SGP (SentryGlas Plus) cristalino a la derecha",
  heroImagePrompt: "Macro split-screen studio photography of two laminated glass edge samples standing on polished dark concrete surface. Left sample: 10mm+PVB+10mm laminated glass, edge-on view showing the characteristic warm-amber translucent PVB interlayer (0.76mm thick band) sandwiched between two clear glass panes, subtle optical warmth and slight visible flex at the interlayer line. Right sample: 10mm+SGP+10mm laminated glass, edge-on view showing the crystal-clear SGP ionoplast interlayer (1.52mm thick band), visually rigid structural lattice appearance, no amber tint. Both samples labelled with small discreet brass tag at the base reading just 'PVB' and 'SGP' in minimal serif font. Dark #1C1F26 background with warm #DAA745 amber rim lighting raking across the glass edges from the left, highlighting the interlayer bands. Shallow depth of field focused precisely on both interlayer bands simultaneously. 16:9 cinematic composition, 25-degree slight-above camera angle. No humans, no additional text, no brand logos. 4K photorealistic, museum-exhibit quality, documentary industrial photography style.",
  author: DEFAULT_AUTHOR,
  readingTime: 15,
  featured: false,
  reviewedBy: {
    name: 'Albar',
    title: "Responsable Técnico"
  },
  articleType: 'buyer-guide' as const,
  cluster: 'product',
  relatedProductSlugs: ['laminated-glass', 'tempered-glass', 'insulated-glass'],
  tldr: ["En un laminado transparente 6-0,76-6, el PVB (polivinil butiral) representa aproximadamente el 15 por ciento del costo FOB. Al cambiar a SGP (SentryGlas Plus) de 1,52 mm, la lámina intermedia sube al 35-40 por ciento del laminado terminado.", "SGP aporta tres ventajas que el PVB (polivinil butiral) no puede ofrecer a ningún espesor: 100 veces el módulo cortante (acción compuesta), horas de retención tras la rotura y durabilidad en bordes expuestos en climas húmedos.", "SGP (SentryGlas Plus) no es una mejora acústica. El PVB (polivinil butiral) estándar supera al SGP en STC (Clase de Transmisión Sonora) con la misma composición; el PVB acústico supera a ambos.", "Combine PVB (polivinil butiral) y SGP (SentryGlas Plus) en el mismo proyecto. DVH de fachada y particiones interiores: PVB. Barandilla de vidrio, cubiertas y detalles de borde abierto: SGP.", "El sellado de bordes, la corrección de delaminaciones y la ventaja en herrajes que ofrecen las composiciones más delgadas con SGP (SentryGlas Plus) son líneas de coste ocultas que alteran silenciosamente el cálculo del ciclo de vida.", "Criterio de decisión: si la aplicación es estructural o crítica para la seguridad, si el borde queda expuesto o si la garantía es de 10 años o más, SGP (SentryGlas Plus) gana en coste de ciclo de vida aunque el PVB (polivinil butiral) gane en el día 0."],
  buyerFaq: [{
    q: "What is the MOQ for SGP vs PVB laminated glass export orders?",
    a: "Standard PVB laminated runs at 100 m2 MOQ. SGP is 200 m2 because the material is often stock-limited and the autoclave cycle is longer. Below those thresholds the per-m2 price steps up for both."
  }, {
    q: "How much longer is the lead time for an SGP order?",
    a: "Standard PVB ships 25-35 days from PO. SGP typically ships 35-45 days. The delta is driven by SGP material lead time at Kuraray or Trosifol plus the longer autoclave cycle. For time-critical orders we reserve the SGP material at PO signing."
  }, {
    q: "Can you supply both PVB and SGP marks under one PO?",
    a: "Yes. Most projects we ship include a mix. Consolidating under one supplier gets you matched glass tint across marks, consistent certification paperwork, and a single bill of lading. Mixing cost delta is marginal — the SGP marks carry their own cost; the PVB marks keep theirs."
  }, {
    q: "What certifications do you supply with SGP laminated glass?",
    a: "Mill test certificates for the base glass, EN 12150 or ASTM C1048 tempering reports with surface compressive stress values, EN 12600 pendulum impact test reports for the specific build-up, EN 14449 CE marking documentation for EU shipments, and the Kuraray or Trosifol interlayer certificate of analysis with batch traceability. Heat-soak (EN 14179) certificates when specified."
  }, {
    q: "How do I RFQ an SGP vs PVB cost comparison from your plant?",
    a: "Send the glass schedule with each mark's build-up (e.g. '10-1.52-10 tempered SGP') plus the quantities per mark. We return a line-by-line PVB and SGP comparison for marks where both are credible, so you see the real delta for your specific project rather than a generic index."
  }],
  translations: {},
  changelog: [{
    date: '2026-10-21',
    note: "Publicación inicial — segundo artículo del clúster Análisis en Profundidad de Producto"
  }]
}, {
  slug: 'jumbo-architectural-glass-panels',
  title: "Paneles de Vidrio Arquitectónico Jumbo: Capacidad, Especificaciones y Aprovisionamiento para Construcciones de 3 m x 15 m",
  excerpt: "El vidrio jumbo comienza donde la mayoría de las fábricas no pueden producir. Una guía basada en capacidades sobre los límites físicos de los paneles grandes de vidrio templado, laminado e insulado, las cuatro barreras críticas que filtran el conjunto global de proveedores, la realidad del transporte desde el puerto hasta la grúa y la solicitud de cotización de 10 campos que evita que una fachada emblemática se desvíe del presupuesto. Escrito desde una línea en Wuhan que opera a diario con templado y laminado en seco de 3 m x 15 m.",
  targetKeyword: 'jumbo architectural glass panels',
  secondaryKeywords: ['oversized tempered glass', 'large format glass panels', 'jumbo tempered glass size', 'maximum glass panel size', '3.3.3m x 15m glass', 'oversized architectural glass'],
  searchKeywords: ['jumbo glass', 'jumbo architectural glass', 'oversized glass panels', 'oversized tempered glass', 'large format glass', 'maximum tempered glass size', 'jumbo laminated glass', 'jumbo IGU', 'oversized IG unit', 'jumbo furnace', 'large architectural glass panels', '3.3.3m x 15m glass', '3000 x 15000 mm glass', 'ultra-jumbo glass', '\u8d85\u5927\u73bb\u7483', '\u8d85\u5927\u5c3a\u5bf8\u94a2\u5316\u73bb\u7483', '\u5de8\u578b\u73bb\u7483\u5e55\u5899', '\u5f02\u578b\u8d85\u5927\u5939\u80f6\u73bb\u7483'],
  publishDate: '2026-10-22',
  updatedDate: '2026-10-22',
  category: 'Product Knowledge' as const,
  tags: ["vidrio templado", "vidrio laminado", "vidrio insulado", "vidrio jumbo", "vidrio sobredimensionado", 'procurement', "análisis técnico de producto"],
  heroImage: '/images/blog/jumbo-architectural-glass-panels-hero.webp',
  heroImageAlt: "Fotografía industrial de un panel de vidrio arquitectónico jumbo templado de 3 m por 15 m siendo izado verticalmente por un equipo de grúa de techo desde un horno de templado jumbo en una fábrica moderna",
  heroImagePrompt: "Wide-angle industrial photography inside a modern jumbo glass tempering plant. Centerpiece: a single 3 m x 15 m ultra-large tempered architectural glass panel suspended vertically by an overhead gantry crane with specialized vacuum-cup lifting rig gripping the top edge. Panel appears pristine with a subtle warm reflection catching rim-light from the still-visible furnace glow in the background. Scale is emphasized by a human-less environment with proportional industrial elements: the panel visibly reaches from near the polished concrete floor to several meters below the high factory ceiling. Behind the panel, the open end of a horizontal roller-hearth jumbo tempering furnace is visible, interior still radiating warm orange glow from heating elements. Overhead ceiling-mounted crane rail runs the full length of the frame. Industrial lighting with warm amber accent from the furnace creating subtle highlights across the glass surface and polished concrete floor. 25-degree camera angle from mezzanine viewing position, deep depth of field keeping both the panel and the furnace in focus. Clean modern factory environment, no humans in frame, no visible text or watermarks. 4K photorealistic, documentary industrial photography style, museum-exhibit quality lighting.",
  author: DEFAULT_AUTHOR,
  readingTime: 17,
  featured: false,
  reviewedBy: {
    name: 'Albar',
    title: "Responsable Técnico"
  },
  articleType: 'buyer-guide' as const,
  cluster: 'product',
  relatedProductSlugs: ['tempered-glass', 'laminated-glass', 'insulated-glass'],
  tldr: ["Jumbo no es un solo umbral. El vidrio templado monolítico pasa a jumbo por encima de 2.6 x 5 m, el laminado por encima de 2.5 x 6 m, y la unidad de vidrio insulado (DVH) sellada por encima de 2.5 x 4 m. Mézclelos en una cotización y obtendrá tres respuestas negativas distintas.", "Cuatro filtros críticos determinan la capacidad jumbo a nivel global: la envolvente del horno de templado, el autoclave de laminado, la línea de ensamblaje de DVH y el transporte. Si falla uno solo, el panel queda bloqueado.", "La envolvente de Sincere Wuhan es de 3 x 15 m para templado, 3 x 15 m para el autoclave de laminado en seco y 3 x 6 m para DVH sellado. Más allá de 3 x 15 m, el número de proveedores a nivel global se reduce a unos pocos cientos.", "El transporte raramente representa un cuello de botella para el vidrio jumbo. El contenedor high-cube de 40 pies admite hasta 11,8 m en el lado más largo; el flat rack cubre 12 m; el transporte a granel gestiona el resto. Los proyectos se bloquean primero por la manipulación en puerto y el acceso de la grúa en obra.", "Tres modos de fallo se vuelven críticos a escala jumbo: rotura térmica por enfriamiento rápido desigual, distorsión por onda de rodillo y fluencia de bordes en el laminado. Los sistemas de calidad del proveedor que detectan estos problemas son los que superan el período de garantía.", "En una RFQ, las cinco preguntas de confirmación explícita que una fábrica con capacidad jumbo debe responder en su primera respuesta constituyen el filtro de preselección. Un proveedor que esquiva la primera pregunta no está preparado para vidrio jumbo."],
  buyerFaq: [{
    q: "What is the MOQ for jumbo architectural glass export orders?",
    a: "Standard jumbo tempered monolithic MOQ is 50 m2 at our Wuhan plant. Jumbo laminated runs 100 m2 MOQ. Jumbo sealed IGU is 150 m2. Below those thresholds the per-m2 price steps up because jumbo-line setup and furnace-fill-factor costs cannot be amortized across the order."
  }, {
    q: "How long is lead time for jumbo tempered glass vs standard sizes?",
    a: "Standard-size tempered ships 25 to 35 days from PO. Jumbo tempered monolithic ships 8 to 10 weeks because jumbo furnace slot allocation is scheduled 4 to 6 weeks out. Jumbo laminated adds 2 to 3 weeks for the autoclave cycle and interlayer lead time. Jumbo IGU adds 1 to 2 weeks beyond that. For time-critical orders we reserve the jumbo-line slot at PO signing."
  }, {
    q: "Can you supply jumbo and standard-size panels under one PO?",
    a: "Yes, and we recommend it on mixed-bay projects. Jumbo panels for the landmark bays, standard-size panels for the regular bays, consolidated under one PO. You get matched glass tint across all marks, consistent certification paperwork, a single bill of lading, and often a materially lower blended per-m2 price than quoting the jumbo and standard panels to separate suppliers."
  }, {
    q: "What certifications do you supply with jumbo architectural glass?",
    a: "Mill test certificate for the base float glass, EN 12150 or ASTM C1048 tempering report with surface compressive stress values, EN 14179 heat-soak certificate (included by default on all jumbo tempered), EN 12543 or ASTM C1172 lamination certificate with Kuraray or Trosifol or Eastman interlayer batch traceability, EN 1279 IGU durability report with argon fill rate measurement, EN 14449 CE marking documentation for EU shipments. SGCC certification for US bid work on request."
  }, {
    q: "How do I RFQ jumbo glass from your plant?",
    a: "Use the RFQ builder in this article to generate a 10-field RFQ block, then send it to our export team at the address on our contact page. The 10 fields are the minimum we need to quote accurately; the five confirm-explicitly questions in the generated RFQ are the ones we answer in our first reply so you can shortlist us against other suppliers on equal information."
  }],
  translations: {},
  changelog: [{
    date: '2026-10-22',
    note: "Publicación inicial — tercer artículo del clúster Product Deep Dives (activa el umbral del Pilar)"
  }]
}, {
  slug: "architectural-glass-specification-guide",
  title: "Especificaciones de vidrio arquitectónico para arquitectos (2026)",
  excerpt: "Especificaciones de acristalamiento para arquitectos e ingenieros de fachadas: tolerancias ASTM/EN, límites de 4-19mm hasta 3.3x15m, códigos de composición y plantillas de solicitud de cotización para fábricas en Wuhan.",
  targetKeyword: "architectural glass specification",
  secondaryKeywords: ["how to specify architectural glass", "architectural glass spec sheet", "glass specification guide", "architectural glass specifications", "custom architectural glass specification"],
  searchKeywords: ["architectural glass specification", "architectural glass spec", "how to specify glass", "glass spec sheet", "glass specification template", "architectural glass RFQ", "glass code", "glass makeup code", "glass stackup", "specification pillar", "6T+12A+6T Low-E", "SGP PVB IGU specification", "architectural glass tolerance", "glass surface position", "Low-E#2 Low-E#3", "GB 15763 EN 12150 ASTM E1300", "glass specification jurisdiction", "glass specification capability envelope", "custom architectural glass", "architectural glass procurement", "jumbo panel specification", "glass specification pitfalls", "glass specification checklist", "glass takeoff schedule", "glazing schedule", "\u5efa\u7b51\u73bb\u7483 \u89c4\u683c\u4e66", "\u73bb\u7483 \u89c4\u683c \u6307\u5357", "\u73bb\u7483 \u89c4\u683c \u6a21\u677f", "\u73bb\u7483 \u914d\u7f6e \u7f16\u7801", "\u73bb\u7483 \u89c4\u683c \u8bbe\u8ba1"],
  publishDate: "2026-10-23",
  updatedDate: "2026-12-28" /* SG-GSC-OPT-202611-V1:architectural-glass-specification-guide */,
  category: "Product Knowledge",
  tags: ["pillar", "vidrio arquitectónico", "specification", "códigos de vidrio", "envolvente de capacidad", "análisis detallados de producto", "procurement"],
  heroImage: "/images/blog/architectural-glass-specification-hero.webp",
  heroImageAlt: "Vista cenital de un documento de programa de especificación de vidrio con planos de taller en formato DWG y seis muestras físicas de vidrio dispuestas en un esquema de árbol de decisión, que representa el marco de especificación de vidrio arquitectónico de seis atributos",
  heroImagePrompt: "Overhead flat-lay professional architectural photography on a polished dark concrete surface. Center: an open specification schedule document with a visible glass takeoff table showing codes like 6T+12A(Ar)+6T Low-E#2 printed in clean serif typography, partially covered by a translucent architect trace with handwritten revision marks in warm amber ink. Around the document, six physical architectural glass samples (approximately 100 x 150 mm each) arranged in a loose semicircle: clear annealed float, tempered with subtle optical distortion, laminated with visible PVB interlayer line, insulated glass unit cross-section with aluminum spacer visible, Low-E coated with faint iridescent sheen, ceramic frit enameled in warm bronze. Supporting props: a rolled DWG drawing, a wooden folding ruler extended to 1200 mm, a pair of brass drafting compasses, a cup of black coffee. Soft diffuse daylight from the top-left casting long gentle shadows at a 20-degree angle. Shallow depth of field focused on the central specification document. Neutral grey and dark concrete palette with the warm amber ink and the amber Low-E sheen as the only chromatic accents. No humans, no text other than the specification document itself. 4K photorealistic, museum catalog aesthetic, documentary architectural photography style.",
  author: DEFAULT_AUTHOR,
  readingTime: 17,
  featured: true,
  isPillar: true,
  reviewedBy: {
    name: "Albar",
    title: "Responsable Técnico"
  },
  articleType: "buyer-guide",
  cluster: "product",
  relatedProductSlugs: ["tempered-glass", "laminated-glass", "insulated-glass", "low-e-glass", "enameled-glass"],
  translations: {},
  changelog: [{
    date: "2026-10-23",
    note: "Publicación inicial — Página Pilar del clúster Product Deep Dives (activada al alcanzar el umbral de 3 artículos con los artículos 16, 17 y 18)."
  }]
}, {
  slug: 'curved-glass-vs-flat-glass',
  title: "Vidrio Curvado vs Vidrio Plano: Cuándo Vale la Pena la Prima por Forma (y Cuándo No)",
  excerpt: "El vidrio templado plano es la opción estándar; el curvado es al que se recurre cuando una restricción específica lo exige. Una guía desde la perspectiva de fábrica sobre el diferencial de coste real, las decisiones geométricas que realmente requieren una curva, y seis escenarios de proyecto con composiciones específicas y recomendaciones de coste de una línea en Wuhan que produce ambos tipos.",
  targetKeyword: 'curved glass vs flat glass',
  secondaryKeywords: ['curved vs flat glass', 'curved vs flat tempered', 'bent glass vs flat glass', 'when to use curved glass', 'curved vs flat facade', 'curved glass cost comparison'],
  searchKeywords: ['curved glass vs flat glass', 'curved vs flat tempered', 'bent glass vs flat', 'curved vs flat facade', 'when to use curved glass', 'curved glass comparison', 'curved glass cost', 'curved tempered price', 'flat vs bent glass', 'curved', 'bent', 'flat', 'cylindrical', 'spherical', 'free-form', '\u5f2f\u94a2\u73bb\u7483 \u5e73\u73bb\u7483', '\u5f2f\u73bb\u7483\u5bf9\u6bd4', '\u70ed\u5f2f\u5e73\u73bb\u7483'],
  publishDate: '2026-10-26',
  updatedDate: '2026-10-26',
  category: 'Buyer Guide' as const,
  tags: ["vidrio curvado", "vidrio plano", "vidrio templado", 'comparison', 'facade', "análisis de costos"],
  heroImage: '/images/blog/curved-vs-flat-glass-hero.webp',
  heroImageAlt: "Comparación en paralelo de un panel de vidrio templado curvado a la izquierda y un panel de vidrio templado plano a la derecha, ambos en posición vertical sobre hormigón oscuro pulido bajo iluminación industrial de tono ámbar cálido",
  heroImagePrompt: "Studio product photography, two architectural tempered glass panels standing vertically side by side on polished dark concrete surface. Left panel: curved tempered glass, approximately 2 m tall, single-axis cylindrical curve at roughly 1,500 mm radius, warm amber reflections subtly flowing across the curved surface. Right panel: flat tempered glass of identical height, same thickness, same dark concrete reflection at the base. Both panels edge-lit from above-left with warm amber accent lighting creating subtle golden rim highlights. Dark industrial backdrop (#1C1F26) with amber accent (#DAA745) rim lighting raking from the left. 25-degree slight-above camera angle, shallow depth of field focused on both panels simultaneously. Visible depth and transparency through both panels. 16:9 cinematic composition. No humans, no additional props, no text, no watermarks. 4K photorealistic, museum-exhibit quality, documentary industrial photography style.",
  author: DEFAULT_AUTHOR,
  readingTime: 14,
  featured: false,
  reviewedBy: {
    name: 'Albar',
    title: "Responsable Técnico"
  },
  articleType: 'comparison' as const,
  cluster: 'comparison',
  relatedProductSlugs: ['curved-tempered-glass', 'tempered-glass', 'laminated-glass'],
  tldr: ["El vidrio templado plano es el estándar arquitectónico. El curvado se elige cuando una restricción geométrica o visual específica lo exige, no como equivalente estilístico.", "Sobrecosto del curvado: 70-110 por ciento sobre el plano para radios cilíndricos estándar, 120-200 por ciento para radios reducidos inferiores a 800 mm, con formas esféricas y de forma libre que añaden un 50 y un 95 por ciento adicional, respectivamente.", "El plano sigue siendo superior en coste por metro cuadrado, envolvente de tamaño de panel, disponibilidad de reposición, uniformidad normativa y eficiencia de envío en contenedor (650-800 m² por 40ft frente a 350-550 m² en curvado).", "El curvado justifica el sobrecosto cuando: (1) la geometría lo exige físicamente, (2) la continuidad visual es relevante a la distancia de observación, (3) los paneles son suficientemente grandes para que las juntas de faceta resulten visibles, (4) el presupuesto absorbe el incremento. Con menos de cuatro factores de presión, la solución híbrida suele ser la respuesta correcta.", "La estrategia híbrida mantiene el sobrecosto de vidrio por debajo del 25 por ciento del presupuesto de curvado puro: curvado en las zonas focales de planta baja, plano facetado en pisos superiores y áreas de servicio.", "Diferencia en plazo de entrega: 25-35 días para curvado cilíndrico, 35-55 días para esférico, 45-70 días para forma libre (frente a 20-30 días en plano). Presupuestar el archivo de moldes y 1-2 paneles de repuesto en instalaciones de curvado en planta baja de alto riesgo."],
  buyerFaq: [{
    q: "Can you quote both curved and flat options line-by-line for one project?",
    a: "Yes, and we recommend it. Send the glass schedule with each mark's intended spec. We return a comparison showing curved price, flat price, and the delta for every mark where both are credible. The decision then belongs to the design team with real numbers rather than a generic index."
  }, {
    q: "What is the smallest project you will quote curved tempered on?",
    a: "No hard minimum for cylindrical panels — single-panel orders are possible using our reusable steel molds. For spherical and free-form, 4 panels per unique profile is typical to keep per-unit mold cost reasonable. For projects under 10 m2 of curved glass, discuss directly — we may suggest a slightly adjusted radius that matches an existing archived mold to avoid new tooling cost."
  }, {
    q: "Do you ship curved and flat orders in the same container?",
    a: "Yes, routinely. Curved panels ship in custom nested cradles that occupy more volume per m2 than flat A-frame crates, so mixed-load container efficiency depends on the ratio. We provide a loading diagram at RFQ showing exact m2 per container for your specific order mix so you can model freight accurately before PO."
  }, {
    q: "Will your curved tempered glass meet US and EU safety standards?",
    a: "Yes. Our curved tempered is produced to GB 15763.2 (China safety glass) and EN 12150 (European tempered glass standard). It carries China 3C (CCC) certification. For export orders we provide EN 12150 test reports as standard and ANSI Z97.1 test reports on request. For Australian projects, AS 1288 compliance documentation is also available."
  }, {
    q: "How do I lock down a quote for a project that is still in design development?",
    a: "Send what you have — even a schematic layout and target radius range is enough for a planning-grade quote. We mark it clearly as planning estimate on the RFQ response and lock it only when the drawings are at construction-document stage. This lets your design team budget the glass line without waiting for final drawings."
  }],
  translations: {},
  changelog: [{
    date: '2026-10-26',
    note: "Publicación inicial — cuarto artículo del clúster de Comparativas, primer artículo sobre vidrio curvado en el blog"
  }]
}, {
  slug: "heat-soaked-tempered-glass-guide",
  title: "Vidrio Templado con Ensayo Heat Soak: Qué es, Cuándo se Necesita, Cómo Especificarlo",
  excerpt: "Un recorrido por fábrica del ensayo HST (ensayo Heat Soak) según EN 14179-1: el mecanismo del sulfuro de níquel (NiS) detrás de la rotura espontánea, el ciclo de 290°C/2h en el horno, cuándo el HST es obligatorio frente a recomendado u opcional, y cómo incluirlo en una orden de compra sin generar correos de aclaración.",
  targetKeyword: "heat soaked tempered glass",
  secondaryKeywords: ["heat soak test tempered glass", "heat soak testing EN 14179", "nickel sulfide tempered glass", "spontaneous breakage tempered glass", "HST tempered glass certificate"],
  searchKeywords: ["heat soaked tempered glass", "heat soak testing", "heat soak test tempered", "HST tempered glass", "EN 14179-1 heat soak", "nickel sulfide inclusion", "NiS inclusion", "spontaneous breakage tempered glass", "tempered glass self-destruct", "tempered glass exploding", "safety glass heat soak", "jumbo tempered HST", "overhead glazing HST", "facade HST", "heat soak oven cycle", "alpha beta phase NiS", "热浸处理", "钢化玻璃自爆", "硫化镂 钢化玻璃"],
  publishDate: "2026-10-28",
  updatedDate: "2026-10-28",
  category: "Technical Guide" as const,
  tags: ["vidrio templado", "ensayo heat soak", "HST", "EN 14179", "control de calidad", "vidrio de fachada", "rotura espontánea"],
  heroImage: "/images/blog/heat-soaked-tempered-glass-hero.webp",
  heroImageAlt: "Interior de un horno industrial moderno de ensayo heat soak con grandes paneles de vidrio templado colocados verticalmente en bastidores de acero a 290 grados Celsius, con manómetros de temperatura visibles y el brillo cálido y ámbar de los elementos calefactores",
  heroImagePrompt: "Interior view of a modern industrial heat soak oven. Large tempered glass panels (approximately 3m x 2m) racked vertically on steel frames inside the chamber, visible through the open loading door. Visible temperature gauges in the foreground reading 290 degrees Celsius. Warm orange-amber ambient lighting from heating elements along the chamber walls, slight thermal haze visible around the panels. Single large glass panel in sharp focus mid-frame catching the amber light with subtle refraction, surrounding panels in shallow depth of field. Cinematic photo, 16:9 aspect ratio. No people, no logos, no text overlay. Industrial realism with muted color grading aligned to the Sincere Glass brand palette (dark navy backdrop with amber accent lighting). Documentary architectural photography style, 4K photorealistic, museum-exhibit cleanliness.",
  author: DEFAULT_AUTHOR,
  readingTime: 15,
  featured: false,
  reviewedBy: {
    name: "Albar",
    title: "Responsable Técnico"
  },
  articleType: "technical" as const,
  cluster: "technical",
  tldr: ["El HST (ensayo Heat Soak) es un ciclo de horno a 290 ± 10°C durante 2 horas, posterior al templado, conforme a EN 14179-1, que fuerza a las inclusiones críticas de sulfuro de níquel (NiS) a fracturar sus paneles en fábrica, en lugar de hacerlo en la obra entre 1 y 7 años después.", "El HST es obligatorio para el acristalamiento en overhead casi en cualquier lugar, y para fachadas en altura con acceso público inferior bajo la mayoría de los códigos europeos. Se recomienda firmemente para fachadas de altura media y barandillas de vidrio elevadas, y es opcional para particiones interiores y paneles pequeños en edificios de poca altura.", "El costo adicional es de +15–25% sobre el vidrio templado estándar en el precio EXW por m²; el plazo de entrega se amplía 3–5 días hábiles. Un ciclo de horno completo dura 7–8 horas de principio a fin.", "El HST (ensayo Heat Soak) reduce la tasa de rotura espontánea de ~1 por cada 400 toneladas enviadas a ~1 por cada 2.000–4.000 toneladas, aproximadamente un orden de magnitud. El riesgo residual no es nulo, pero es asegurable a tarifas estándar.", "Especifique EN 14179-1:2016 como método de ensayo incluso en proyectos de EE. UU. y Australia, ya que no existe ningún equivalente en ASTM C1048 ni en AS 1288. Solicite siempre certificados de conformidad por lote en la cotización."],
  buyerFaq: [{
    q: "Does Sincere Glass issue EN 14179-1 compliance certificates per batch?",
    a: "Yes, on request at RFQ. Default delivery includes a batch-level test report with time-temperature log; the formal EN 14179-1:2016 compliance certificate is issued on request and adds about one working day for paperwork."
  }, {
    q: "Can HST be scheduled on the same lead time as standard tempered?",
    a: "Add 3–5 working days to standard tempered lead time. For orders under 20 m² we batch with other projects on the same cycle; expect a 2–4 day scheduling window on top."
  }],
  relatedProductSlugs: ["tempered-glass", "laminated-glass", "insulated-glass"],
  translations: {},
  changelog: [{
    date: "2026-10-28",
    note: "Publicación inicial — cuarto artículo del clúster de Guías Técnicas"
  }]
}, {
  slug: "spandrel-glass-guide",
  title: "Vidrio Spandrel: Frita Cerámica, Estrés Térmico y Especificaciones de Fachada",
  excerpt: "Evite la rotura térmica y el desajuste de color en el vidrio spandrel de fachada. Comparamos frita cerámica frente a película opacificante, especificaciones de vidrio termofortalecido frente a vidrio templado, y cajas de sombra.",
  targetKeyword: "spandrel glass",
  secondaryKeywords: ["spandrel glass thickness", "spandrel vs vision glass", "shadow box vs spandrel", "ceramic frit spandrel", "spandrel panel construction"],
  searchKeywords: ["spandrel glass", "spandrel glass thickness", "spandrel vs vision glass", "shadow box vs spandrel", "ceramic frit spandrel", "opacifier spandrel glass", "spandrel glass heat soak", "spandrel panel construction", "spandrel color matching", "spandrel facade", "幕墙非视觉区玻璃", "彩釉背衬玻璃", "层间玻璃"],
  publishDate: "2026-10-29",
  updatedDate: "2026-11-24" /* SG-GSC-OPT-202611-V1:spandrel-glass-guide */,
  category: "Technical Guide" as const,
  tags: ["vidrio spandrel", "frita cerámica", "muro cortina", "tensión térmica", "facade", "heat-strengthened"],
  heroImage: "/images/blog/spandrel-glass-hero.webp",
  heroImageAlt: "Fachada de muro cortina comercial en altura mostrando paneles de vidrio spandrel con frita cerámica en bronce oscuro alternados con vidrio de visión transparente a la hora dorada",
  heroImagePrompt: "Architectural photography, exterior facade of a modern 12-story commercial curtain wall building shot from street level at golden hour. Clear vision glass on floors with warm interior lighting visible; opaque dark-bronze ceramic frit spandrel panels concealing floor slabs — spandrel and vision glass visually distinct but tonally harmonized. Shallow depth of field on upper floors, crisp detail on mid-building spandrel/vision transition. No people, no logos, no text. Cinematic muted color grade, slight teal-orange split-tone. 16:9, photorealistic, shot on Phase One, f/5.6, ISO 100.",
  author: DEFAULT_AUTHOR,
  reviewedBy: {
    name: "Albar",
    title: "Responsable Técnico"
  },
  articleType: "technical" as const,
  cluster: "application",
  relatedProductSlugs: ["enameled-glass", "tempered-glass", "insulated-glass"],
  translations: {},
  changelog: [{
    date: "2026-10-29",
    note: "Publicación inicial — clúster de Aplicaciones, 4.º artículo"
  }],
  readingTime: 15,
  featured: false
},
// GROK-INSERT-V1:article-24-low-iron-pillar
{
  slug: "low-iron-glass-complete-guide",
  title: "Vidrio Extraclaro: La Guía Completa del Especificador (2026)",
  excerpt: "Qué hace que el vidrio sea extraclaro, cuándo vale la prima del 30 al 100 por ciento, y cómo especificarlo y adquirirlo desde China. Comparador interactivo, matriz de decisión y calculadora de presupuesto.",
  targetKeyword: "low iron glass",
  secondaryKeywords: ["ultra clear glass", "extra clear glass"],
  // SHOWER-PURGE-V1:a32-shower-24: scanned, nothing to purge
  // LIT-PURGE-V1:a31-litempered-24: purged low-iron-tempered terms (ownership -> low-iron-tempered-glass)
  searchKeywords: ["low iron glass", "ultra clear glass", "extra clear glass", "starphire", "optiwhite", "pilkington optiwhite", "guardian ultraclear", "saint gobain diamant", "low iron tempered glass", "low iron laminated glass", "high transparency glass", "iron free glass", "超白玻璃", "低铁玻璃"],
  publishDate: "2026-11-03",
  updatedDate: "2026-11-03",
  category: "Product Knowledge" as const,
  tags: ["pillar", "vidrio extraclaro", "vidrio extraclaro", "análisis técnico de producto", "guía del comprador", "specifier"],
  heroImage: "/images/blog/low-iron-glass-complete-guide-hero.webp",
  heroImageAlt: "Dos paneles de vidrio arquitectónico colocados uno al lado del otro sobre hormigón pulido: el panel izquierdo es vidrio flotado transparente estándar con un canto verde visible, el panel derecho es vidrio extraclaro de baja emisividad con un canto casi incoloro, con una vívida rosa roja detrás de cada panel para demostrar la diferencia en fidelidad cromática",
  heroImagePrompt: "Studio product photography, two architectural glass panels standing vertically side by side on a polished dark grey concrete surface. Left panel: standard clear float glass, 15mm thick, showing a distinctly visible green tint along its exposed edge and a greenish cast through its body, small tag at base reads Standard Float. Right panel: low iron ultra clear glass, same 15mm thickness, with a near colorless water clear edge and crystal transparency showing a vivid red rose on a white background placed behind it, small tag at base reads Low Iron. Behind both panels: a subtle colored test chart with red yellow and blue bars demonstrating color fidelity difference. 30 degree elevated camera angle, soft daylight from above left, shallow depth of field focused on the edges. Clean neutral grey background, no humans, no text other than the two small tags. 4K photorealistic, museum exhibit comparison quality, dramatic clarity contrast.",
  author: DEFAULT_AUTHOR,
  readingTime: 18,
  featured: true,
  isPillar: true,
  reviewedBy: {
    name: "Albar",
    title: "Responsable Técnico"
  },
  tldr: ["El vidrio extraclaro reduce el contenido de óxido de hierro del 0,10–0,15 % a menos del 0,01 %, lo que elimina el tinte verdoso y eleva la transmisión luminosa de aproximadamente el 83 al 91 %.", "La regla de decisión es sencilla: un espesor superior a 10 mm, cantos expuestos sin marco o la necesidad de fidelidad cromática detrás del vidrio justifican el uso de vidrio extraclaro. El vidrio de visión de fachada delgado visto desde lejos generalmente no lo justifica.", "Prevea una prima de precio del 30 al 100 % sobre el vidrio flotado transparente estándar, que se amplía en espesores menores y se reduce en tamaños vidrio jumbo. Un pedido de 500 m² de fachada en vidrio templado supone un incremento del coste total de aproximadamente el 40 al 60 %.", "El vidrio extraclaro se comercializa bajo marcas como Starphire, Optiwhite, UltraClear y Diamant, pero el producto genérico de fabricantes reconocidos ofrece un rendimiento óptico esencialmente idéntico a menor coste.", "Nuestra fábrica de 20,000 m2 en Wuhan procesa sustrato de vidrio extraclaro en las mismas líneas de templado, laminado y DVH (Vidrio Insulado) que el vidrio transparente estándar, incluidos paneles de vidrio jumbo de hasta 3.3 por 15 metros."],
  buyerFaq: [{
    q: "What is the typical MOQ for low iron glass from a Chinese manufacturer?",
    a: "Export MOQ for low iron glass is usually higher than standard clear because of smaller production batches. Expect 100 m2 minimum for stock thicknesses and 200 to 500 m2 for non-stock thicknesses or jumbo sizes. Our Wuhan facility can run low iron on standard tempering lines, so MOQ is 100 m2 for processed low iron tempered or laminated."
  }, {
    q: "What is the lead time for low iron glass orders from China?",
    a: "Add 5 to 10 working days to standard glass lead times because low iron substrate often needs to be ordered from a float glass supplier rather than taken from stock. Typical cycle: low iron tempered 15 to 20 working days, low iron laminated 20 to 25 working days, low iron IGU 20 to 25 working days. Ocean freight transit is additional."
  }, {
    q: "Can you supply low iron glass with ASTM C1036 certification?",
    a: "Yes. Our low iron substrate meets ASTM C1036 clear glass requirements and can be supplied with mill test reports. We also provide EN 572 compliance documentation for EU buyers and GB 11614 ultra clear float documentation for mixed-market projects. Specify your required standard in the inquiry."
  }],
  relatedProductSlugs: ["tempered-glass", "laminated-glass", "enameled-glass"],
  articleType: "buyer-guide" as const,
  cluster: "product",
  translations: {},
  changelog: [{
    date: "2026-11-03",
    note: "Publicación inicial del pilar"
  }]
}, {
  slug: "low-iron-glass-vs-clear-glass",
  title: "Vidrio Extraclaro vs Vidrio Flotado Transparente: La Prueba del Canto, los Números y Cuándo Vale la Pena el Sobreprecio",
  excerpt: "El vidrio flotado transparente no es realmente transparente. Conozca la prueba del canto verde, la diferencia de VLT (Transmitancia de Luz Visible) del 91% frente al 83%, el sobreprecio del 15 al 40%, y los cuatro escenarios en que el vidrio extraclaro lo justifica, desde una fábrica de vidrio en Wuhan.",
  targetKeyword: "low iron glass vs clear glass",
  secondaryKeywords: ["low iron vs clear glass", "ultra clear glass vs clear glass", "starphire vs clear glass", "low iron glass premium", "when to use low iron glass"],
  // SHOWER-PURGE-V1:a32-shower-25: scanned, nothing to purge
  // LIT-PURGE-V1:a31-litempered-25: scanned, nothing to purge
  searchKeywords: ["low iron glass vs clear glass", "low iron vs clear", "ultra clear vs clear", "starphire vs standard clear", "optiwhite vs clear", "when to use low iron", "low iron glass premium cost", "iron oxide glass green edge", "VLT low iron vs clear", "CRI low iron", "architectural glass selection", "low iron glass", "ultra clear glass", "clear float glass", "Fe2O3 glass", "超白玻璃 对比", "超白 普白", "低铁玻璃 普通玻璃", "玻璃选型 超白"],
  publishDate: "2026-11-03",
  updatedDate: "2026-11-03",
  category: "Buyer Guide",
  tags: ["vidrio extraclaro", "vidrio transparente", "extraclaro", "comparación de vidrio", "vidrio arquitectónico", "selección de vidrio"],
  heroImage: "/images/blog/low-iron-vs-clear-hero.webp",
  heroImageAlt: "Dos muestras de vidrio arquitectónico colocadas de canto una al lado de la otra sobre una superficie blanca: vidrio flotado transparente estándar con un canto verde visible a 10 mm de espesor, y vidrio extraclaro con un canto casi incoloro al mismo espesor",
  heroImagePrompt: "Studio product photography, two 10 mm architectural glass samples standing vertically on edge side by side on a clean white matte surface, viewed from a 20-degree elevated angle. Left sample: standard clear float glass showing a distinct bottle-green edge color visible through the full 10 mm thickness. Right sample: low iron glass showing a near-colorless edge with only a very faint cool white tint, visibly more transparent than the left sample. Both samples the same height (300 mm) and width (200 mm) with crisp polished edges. Soft diffused daylight from above-left, shallow depth of field focused on the edges. Small typed white labels at the base reading Clear and Low Iron. Clean neutral grey background. No humans, no props. 4K photorealistic, museum catalog aesthetic.",
  author: {
    name: "Li Cheng",
    url: "https://sincereglass.com/about",
    title: "CEO en Sincere Glass",
    bio: "Director General de Sincere Glass con más de 10 años en vidrio arquitectónico. Supervisa la producción y la calidad en nuestra instalación de 20,000 m² en Wuhan."
  },
  readingTime: 13,
  featured: false,
  reviewedBy: {
    name: "Albar",
    title: "Responsable Técnico"
  },
  articleType: "comparison",
  cluster: "comparison",
  relatedProductSlugs: ["laminated-glass", "tempered-glass", "insulated-glass"],
  translations: {},
  changelog: [{
    date: "2026-11-03",
    note: "Publicación inicial — Artículo #1 del clúster de vidrio extraclaro bajo el pilar /blog/low-iron-glass-complete-guide"
  }]
}, {
  slug: 'insulated-glass-complete-guide',
  title: "Guía de Vidrio Insulado (DVH): FS, Especificaciones y 25 Años de Vida Útil",
  excerpt: "Guía completa de especificaciones de vidrio insulado (DVH) de nuestra fábrica de Wuhan: configuraciones doble vs. triple, control solar con FS bajo, relleno de argón, límites de 3.3x15m y control de calidad 3C.",
  targetKeyword: 'insulated glass complete guide',
  secondaryKeywords: ["insulated glazing", 'insulated glass unit guide', 'igu specification', 'double glazing complete guide', 'insulated glass performance'],
  searchKeywords: ['insulated glass', 'insulated glass unit', 'IGU', 'double glazed unit', 'DGU', 'insulated glazing guide', 'igu specification guide', 'double pane glass guide', 'triple pane igu', 'argon filled igu', 'low-e igu', 'igu u-value', 'igu shgc', 'warm edge spacer', 'dual seal igu', 'IGU', 'DGU', 'U-value', 'SHGC', 'STC', '中空玻璃', '中空玻璃规格', '中空玻璃完整指南'],
  publishDate: '2026-11-04',
  updatedDate: '2026-11-04',
  category: 'Product Knowledge' as const,
  tags: ["vidrio insulado", 'IGU', 'specifications', 'performance', "guía completa", "análisis técnico de producto"],
  heroImage: '/images/blog/insulated-glass-complete-guide-hero.webp',
  heroImageAlt: "Vista en corte de una unidad de vidrio insulado (DVH) con doble sello, perfil separador de borde cálido y recubrimiento Low-E visible en la superficie interior de la hoja exterior",
  heroImagePrompt: "Macro architectural photography of a vertical cross-section sample of a dual-sealed insulated glass unit mounted on a dark polished concrete plinth. Build-up visible edge-on: 6mm clear tempered outer lite, 12mm argon-filled cavity with grey warm-edge spacer bar, 6mm tempered inner lite with faint bluish Low-E coating sheen on surface 3. Dual seal clearly visible: inner PIB primary seal (thin black band) and outer silicone secondary seal (wider grey band). Soft overhead studio lighting with warm amber #DAA745 rim light raking across the top edge revealing the coating sheen. Dark #1C1F26 background, shallow depth of field focused on the seal zone. 16:9 cinematic composition, 20-degree slight-above camera angle. No humans, no text, no logos. 4K photorealistic, museum-exhibit quality, documentary industrial style.",
  author: DEFAULT_AUTHOR,
  readingTime: 18,
  featured: false,
  reviewedBy: {
    name: 'Albar',
    title: "Responsable Técnico"
  },
  articleType: 'buyer-guide' as const,
  cluster: 'product',
  relatedProductSlugs: ['insulated-glass', 'low-e-glass', 'laminated-glass'],
  translations: {},
  changelog: [{
    date: '2026-11-04',
    note: "Publicación inicial — guía completa de Vidrio Insulado en el clúster de Análisis Profundo de Productos"
  }]
}, {
  slug: 'double-pane-vs-triple-pane-glass',
  title: "Vidrio de Doble Hoja vs Triple Hoja: ¿Realmente Vale la Pena el Cambio?",
  excerpt: "Factor U un 50% más bajo, costo un 65% más alto, peso un 50% mayor. Cuándo el triple acristalamiento se amortiza, cuándo no, y las 7 contrapartidas que ningún folleto menciona. Matriz de decisión por zona climática desde una línea de DVH en Wuhan.",
  targetKeyword: 'triple pane windows',
  secondaryKeywords: ['double pane vs triple pane', 'triple pane glass', 'triple glazing vs double glazing', 'triple glazed windows', 'is triple pane worth it'],
  searchKeywords: ['double pane vs triple pane', 'triple pane windows', 'triple glazing', 'triple pane glass', 'triple glazed windows', 'triple pane IGU', 'is triple pane worth it', 'triple pane cost', 'IGU', 'U-factor', 'argon fill', 'Low-E coating', 'warm-edge spacer', 'Passive House windows', 'IECC climate zone', '\u4e09\u5c42\u4e2d\u7a7a\u73bb\u7483', '\u4e09\u5c42\u73bb\u7483 \u53cc\u5c42\u73bb\u7483', '\u4e09\u5c42\u4e2d\u7a7a \u53cc\u5c42\u4e2d\u7a7a'],
  publishDate: '2026-11-09',
  category: 'Buyer Guide' as const,
  tags: ["vidrio insulado", 'IGU', "triple hoja", "doble hoja", 'U-factor', "comparación de vidrio", "Casa pasiva"],
  heroImage: '/images/blog/double-pane-vs-triple-pane-hero.webp',
  heroImageAlt: "Comparación en corte transversal de una DVH de doble hoja y una de triple hoja sobre concreto pulido oscuro, mostrando perfiles separadores, recubrimientos Low-E y cavidades rellenas de argón",
  heroImagePrompt: "Studio product photography: two architectural glass IGU cross-sections side by side on polished dark concrete. Left: double pane IGU (two 4mm clear glass lites separated by one 12mm aluminum spacer bar with visible desiccant, argon-filled cavity, subtle gold Low-E coating on surface 3). Right: triple pane IGU (three 4mm clear glass lites separated by two 12mm aluminum spacer bars, two argon cavities, subtle Low-E coatings on surfaces 2 and 5 giving double gold-tinted sheen). Both samples lit from above-left with warm amber accent lighting raking across the glass edges highlighting the spacer bars. 25-degree slightly-elevated camera angle. Shallow depth of field focused on both cross-sections simultaneously. Clean dark grey background, no humans, no text, no brand logos. 16:9 cinematic composition. 4K photorealistic, museum-exhibit quality, documentary industrial photography style.",
  author: DEFAULT_AUTHOR,
  readingTime: 13,
  featured: false,
  reviewedBy: {
    name: 'Albar',
    title: "Responsable Técnico"
  },
  articleType: 'comparison' as const,
  cluster: 'comparison',
  relatedProductSlugs: ['insulated-glass', 'low-e-glass', 'laminated-glass'],
  tldr: ["El triple hoja reduce el factor U de centro de vidrio aproximadamente a la mitad (de 1,6 a 0,8 W/m²K) frente a un doble hoja comparable.", "Sobreprecio en fábrica del 55–70 %; sobreprecio instalado del 35–50 %. Período de amortización de 8–12 años en climas fríos, 20+ años en climas cálidos.", "Zona IECC 5 y más fría: especifique triple hoja. Zona 3 e inferior: manténgase con doble acristalamiento premium.", "El triple hoja no es la solución correcta para el ruido; utilice en su lugar vidrio laminado con hojas de distinto espesor.", "La adaptación a marcos de doble hoja existentes casi nunca funciona; prevea marcos nuevos."],
  translations: {},
  changelog: [{
    date: '2026-11-09',
    note: "Publicación inicial - artículo del clúster de Vidrio Insulado bajo el Pilar #26"
  }]
}, {
  slug: 'argon-vs-krypton-gas-fill-igu',
  title: "Relleno de Gas Argón vs. Criptón para DVH: Cuándo se Amortiza el Costo Adicional y Cuándo No",
  excerpt: "El argón gana el 95% de las decisiones de relleno de gas en DVH. El criptón justifica su sobreprecio de 10x solo cuando la cavidad debe mantenerse por debajo de 10mm. Un desglose de fábrica sobre conductividad térmica, física del ancho de cavidad, tasas de fuga y el cálculo de ROI a 25 años.",
  targetKeyword: 'argon gas windows',
  secondaryKeywords: ['krypton gas windows', 'argon vs krypton', 'igu gas fill', 'gas filled windows', 'argon filled double glazing'],
  searchKeywords: ['argon gas windows', 'krypton gas windows', 'argon vs krypton', 'IGU gas fill', 'gas filled IGU', 'argon filled double glazing', 'krypton gas fill', 'IGU argon fill rate', 'noble gas fill IGU', 'IGU', 'U-factor', 'EN 1279-3', 'EN 673', 'Low-E', 'warm edge spacer', 'Passive House windows', 'thermal conductivity gas fill', '\u6c29\u6c14\u4e2d\u7a7a\u73bb\u7483', '\u6c2a\u6c14\u4e2d\u7a7a\u73bb\u7483', '\u60f0\u6027\u6c14\u4f53 \u4e2d\u7a7a'],
  publishDate: '2026-11-11',
  category: 'Technical Guide' as const,
  tags: ["vidrio insulado", 'IGU', 'argon', 'krypton', "relleno de gas", 'U-factor', 'EN 1279'],
  heroImage: '/images/blog/argon-vs-krypton-gas-fill-hero.webp',
  heroImageAlt: "Vista en corte de dos secciones transversales de DVH lado a lado sobre concreto pulido oscuro, una etiquetada con el resplandor ámbar del relleno de argón y la otra con el resplandor verde esmeralda del relleno de criptón, mostrando perfiles separadores de aluminio y recubrimientos Low-E en las superficies internas",
  heroImagePrompt: "Studio product photography: two architectural IGU cross-sections side by side on polished dark concrete. Left sample: a 4mm-12mm-4mm insulated glass unit with argon fill rendered as subtle amber glow inside the cavity, visible aluminum spacer bar with desiccant beads, dual seal black PIB primary and translucent silicone secondary, subtle gold Low-E coating on inner surface. Right sample: a 4mm-8mm-4mm insulated glass unit with krypton fill rendered as subtle emerald glow inside the cavity, narrower cavity width clearly visible, same spacer and seal construction, subtle gold Low-E coating. Both samples lit from above-left with warm amber accent lighting raking across the glass edges highlighting the spacer bars and desiccant beads. 25-degree slightly-elevated camera angle. Shallow depth of field focused precisely on both cross-sections simultaneously. Clean dark #1C1F26 background, no humans, no text, no brand logos. 16:9 cinematic composition. 4K photorealistic, museum-exhibit quality, documentary industrial photography style.",
  author: DEFAULT_AUTHOR,
  readingTime: 13,
  featured: false,
  reviewedBy: {
    name: 'Albar',
    title: "Responsable Técnico"
  },
  articleType: 'technical' as const,
  cluster: 'technical',
  relatedProductSlugs: ['insulated-glass', 'low-e-glass', 'laminated-glass'],
  translations: {},
  changelog: [{
    date: '2026-11-11',
    note: "Publicación inicial - clúster W2-#7 sobre Vidrio Insulado (artículo satélite)"
  }],
  tldr: ["El argón es el relleno adecuado para el 95% de los pedidos de DVH (Vidrio Insulado). Especifique un mínimo del 90% con una cámara de 12-16mm de ancho.", "El relleno de criptón solo justifica la prima de 10x cuando la cámara debe mantenerse por debajo de 10mm — como en una rehabilitación Passive House o un muro cortina de perfil delgado.", "El criptón se optimiza a 8-10mm; el argón se optimiza a 14-16mm. A 20mm ambos ofrecen el mismo valor U.", "Todo DVH (Vidrio Insulado) presenta fugas. Un doble sello con sello primario de PIB y sello secundario de silicona logra una pérdida de argón de 0.3-0.7% anual según EN 1279-3.", "El xenón es térmicamente superior y comercialmente irrelevante — su coste se justifica mejor frente a un recubrimiento de baja emisividad (Low-E) mejorado o una hoja adicional."],
  buyerFaq: [{
    q: 'What is your MOQ for krypton-filled IGU?',
    a: 'Minimum 50 m2 per spec per order for krypton fill, due to batch economics of noble gas handling. Argon has no krypton-related MOQ - it runs on our standard IGU line.'
  }, {
    q: 'Do you provide EN 1279-3 test certificates?',
    a: 'Yes. Every IGU production lot at our Wuhan facility is tested per EN 1279-3 accelerated protocol; certificates travel with the shipment paperwork.'
  }, {
    q: 'Lead time for argon vs krypton IGU?',
    a: 'Argon: 10-15 working days from order confirmation. Krypton: 15-20 working days, since we batch krypton runs once per week to minimize gas waste.'
  }]
}, {
  slug: 'u-factor-and-shgc-explained',
  title: "Factor U vs. FS (Factor Solar) (valor g): Guía de acristalamiento por clima",
  excerpt: "¿Qué es el FS (Factor Solar) frente al factor U (valor U) y el valor g europeo? Conozca los valores de acristalamiento objetivo por zona climática y cómo los recubrimientos de baja emisividad (Low-E) regulan la ganancia de calor solar.",
  targetKeyword: 'u factor windows',
  secondaryKeywords: ['shgc', 'solar heat gain coefficient', 'u factor vs shgc', 'what is shgc', 'u value windows'],
  searchKeywords: ['u factor windows', 'what is u factor', 'u-factor', 'u factor vs shgc', 'shgc', 'solar heat gain coefficient', 'what is shgc', 'u value windows', 'r value windows', 'nfrc label', 'nfrc ratings', 'visible transmittance', 'VT', 'Low-E', 'IECC climate zone', 'window energy rating', '\u7A97\u6237U\u503C', '\u592A\u9633\u5F97\u70ED\u7CFB\u6570', 'SHGC \u662F\u4EC0\u4E48', 'U\u503C \u7A97\u6237'],
  publishDate: '2026-11-12',
  updatedDate: "2026-11-24",
  // SG-GSC-OPT-202611-V1:u-factor-and-shgc-explained
  category: 'Technical Guide' as const,
  tags: ["vidrio insulado", 'U-factor', 'SHGC', 'Low-E', "rendimiento de la ventana", "código de eficiencia energética"],
  heroImage: '/images/blog/u-factor-and-shgc-explained-hero.webp',
  heroImageAlt: "Una hoja de vidrio arquitectónico sobre hormigón pulido oscuro, la mitad izquierda bañada por un sol cálido y bajo que sugiere ganancia de calor solar, la mitad derecha fría con un leve brillo dorado de vidrio de baja emisividad (Low-E) que sugiere retención de calor",
  heroImagePrompt: "Studio product photography: a single large architectural insulated glass pane standing upright on polished dark concrete, lit so that the left half is raked by warm amber low-angle sunlight suggesting solar heat gain through the glass, while the right half sits in cool blue shadow with a faint breath of condensation fog near the base suggesting heat held inside. A subtle gold Low-E coating sheen runs across the whole pane. Visible slim aluminum spacer bar and dual seal at the bottom edge showing it is an insulated glass unit. 25-degree slightly elevated camera angle, shallow depth of field on the glass surface, dramatic split warm and cool lighting. Clean dark #1C1F26 background, no humans, no text, no brand logos, no label graphics. 16:9 cinematic composition. 4K photorealistic, museum-exhibit quality, documentary industrial photography style.",
  author: DEFAULT_AUTHOR,
  readingTime: 12,
  featured: false,
  reviewedBy: {
    name: 'Albar',
    title: "Responsable Técnico"
  },
  articleType: 'technical' as const,
  cluster: 'technical',
  relatedProductSlugs: ['insulated-glass', 'low-e-glass', 'laminated-glass'],
  translations: {},
  changelog: [{
    date: '2026-11-12',
    note: "Publicación inicial - artículo técnico satélite del clúster de vidrio insulado (W2-8): factor U + FS"
  }]
}, {
  slug: 'insulated-glass-spacer-warm-edge-vs-aluminum',
  title: "Perfil Separador de Vidrio Insulado: Borde Cálido vs. Aluminio, y Cuándo Conviene la Mejora",
  excerpt: "El perfil separador determina qué tan frío se pone el borde del vidrio. El borde cálido eleva el borde unos pocos grados Celsius, reduciendo la condensación y mejorando el valor U de la ventana completa. Una guía de fábrica sobre valores psi, las cuatro familias de borde cálido y cuál especificar según el clima.",
  targetKeyword: 'insulated glass spacer',
  secondaryKeywords: ['warm edge spacer', 'aluminum spacer bar', 'warm edge vs aluminum', 'igu spacer bar', 'spacer bar conductivity'],
  searchKeywords: ['insulated glass spacer', 'warm edge spacer', 'aluminum spacer bar', 'warm edge vs aluminum', 'igu spacer', 'spacer bar', 'TGI spacer', 'TPS spacer', 'foam spacer', 'stainless steel spacer', 'psi value spacer', 'edge of glass temperature', 'warm edge condensation', '\u4e2d\u7a7a\u73bb\u7483\u95f4\u9694\u6761', '\u6696\u8fb9\u95f4\u9694\u6761', '\u94dd\u95f4\u9694\u6761'],
  publishDate: '2026-11-14',
  category: 'Technical Guide' as const,
  tags: ["vidrio insulado", 'IGU', 'spacer', "borde cálido", 'condensation', "puente térmico"],
  heroImage: '/images/blog/insulated-glass-spacer-warm-edge-vs-aluminum-hero.webp',
  heroImageAlt: "Macrofotografía de corte transversal del borde de una unidad de vidrio insulado (DVH), mostrando el perfil separador, el desecante y el doble sello entre dos hojas de vidrio sobre fondo oscuro",
  author: DEFAULT_AUTHOR,
  cluster: 'technical' as const,
  articleType: 'technical' as const,
  readingTime: 11,
  reviewedBy: {
    name: 'Albar',
    title: "Responsable Técnico"
  }
}, {
  slug: 'low-iron-tempered-glass',
  title: "Vidrio Extraclaro Templado: Guía de Especificación",
  excerpt: "El vidrio extraclaro templado es un vidrio extraclaro que ha sido sometido a templado: igual resistencia que el vidrio templado estándar, mucha mejor claridad y sin tinte verde. Una guía de fábrica sobre espesor, ensayo de choque térmico, mejoras de claridad, sobrecosto y cómo especificarlo.",
  targetKeyword: 'low iron tempered glass',
  secondaryKeywords: ['low iron toughened glass', 'ultra clear tempered glass', 'starphire tempered glass', 'low iron safety glass', 'tempered low iron glass'],
  // SHOWER-PURGE-V1:a32-shower-31: scanned, nothing to purge
  searchKeywords: ['low iron tempered glass', 'low iron toughened glass', 'ultra clear tempered glass', 'starphire tempered glass', 'optiwhite tempered', 'low iron safety glass', 'tempered low iron glass', 'ultra clear toughened glass', 'low iron glass', 'tempered glass', 'EN 12150', 'EN 14179', 'ASTM C1048', 'heat soak test', '\u8d85\u767d\u94a2\u5316\u73bb\u7483', '\u4f4e\u94c1\u94a2\u5316\u73bb\u7483', '\u8d85\u767d\u73bb\u7483'],
  publishDate: '2026-11-17',
  category: 'Product Knowledge' as const,
  tags: ["vidrio extraclaro", "vidrio templado", "extraclaro", "vidrio de seguridad", 'specification'],
  heroImage: '/images/blog/low-iron-tempered-glass-hero.webp',
  heroImageAlt: "Un grueso nervio de vidrio extraclaro templado en posición vertical sobre hormigón pulido oscuro junto a una hoja de vidrio flotado transparente estándar; la hoja estándar muestra un canto verde mientras que la hoja de vidrio extraclaro permanece incolora, con iluminación cálida y rasante sobre ambos cantos",
  heroImagePrompt: "Studio product photography: two upright architectural glass fins side by side on polished dark concrete. Left fin is standard clear tempered glass showing a distinct green edge and faint green body tint. Right fin is low iron tempered glass, completely colorless with a near-clear edge. Both are thick 15mm panes with crisp polished edges, lit from above-left with warm amber raking light that catches the edges and reveals the color difference. 25-degree slightly elevated camera angle, shallow depth of field on the two edges. Clean dark #1C1F26 background, no humans, no text, no brand logos. 16:9 cinematic composition. 4K photorealistic, museum-exhibit quality, documentary industrial photography. Matches the #26/#27/#28/#29/#30 dark-concrete series.",
  author: DEFAULT_AUTHOR,
  readingTime: 11,
  featured: false,
  reviewedBy: {
    name: 'Albar',
    title: "Responsable Técnico"
  },
  articleType: 'technical' as const,
  cluster: 'product',
  relatedProductSlugs: ['tempered-glass', 'laminated-glass', 'insulated-glass'],
  translations: {},
  changelog: [{
    date: '2026-11-17',
    note: "Publicación inicial - Artículo de producto del clúster de vidrio extraclaro W3-#11"
  }],
  tldr: ["El vidrio templado extraclaro es un vidrio extraclaro que ha sido sometido a templado. Tiene la misma resistencia que el vidrio templado estándar, con una claridad muy superior y sin tinte verdoso.", "El contenido de hierro no tiene efecto sobre el templado. Cualquier espesor de 4 a 19 mm que templamos en vidrio transparente, lo templamos también en vidrio extraclaro.", "La diferencia de claridad aumenta con el espesor: evidente en barandillas, suelos y nervios de gran espesor; opcional en vidrio enmarcado de poco espesor.", "El ensayo de choque térmico está determinado por la aplicación (barandillas de vidrio, instalaciones en altura, suelos), no por la elección del vidrio extraclaro.", "Presupueste entre un 20 y un 25 por ciento adicional sobre el vidrio templado transparente estándar, una proporción menor una vez valorada la obra completa."],
  buyerFaq: [{
    q: "Can you temper low iron at the thickness and size I need?",
    a: "We temper low iron from 4 to 19 mm on the same line as clear glass. Send the panel sizes and we will confirm oven capacity and practical limits before quoting."
  }, {
    q: "Do you heat soak low iron tempered, and can you certify it?",
    a: "Yes. We heat soak to EN 14179 on request and it is standard on railings, overhead and floors. Certificates travel with the shipment."
  }, {
    q: "What is the lead time on low iron tempered?",
    a: "Typically 10 to 15 working days for tempered-only, 15 to 20 with heat soak, from order confirmation at our Wuhan facility."
  }]
}, {
  slug: 'low-iron-glass-shower-door',
  title: "Vidrio Extraclaro para Mamparas de Ducha: ¿Vale la Pena?",
  excerpt: "La puerta de ducha es vidrio de seguridad templado en cualquier caso: el vidrio extraclaro simplemente elimina el tinte verdoso en el canto. Guía de compra para fábricas sobre cuándo vale el sobreprecio, qué espesor elegir, el ensayo de choque térmico, los recubrimientos y el coste real en una obra de mampara de ducha.",
  targetKeyword: 'low iron glass shower door',
  secondaryKeywords: ['low iron shower glass', 'ultra clear shower door', 'starphire shower glass', 'frameless low iron shower', 'low iron shower screen'],
  searchKeywords: ['low iron glass shower door', 'low iron shower glass', 'ultra clear shower door', 'starphire shower glass', 'frameless low iron shower', 'low iron shower screen', 'low iron glass', 'frameless shower glass', 'shower glass green tint', 'tempered shower glass', 'EN 12150', 'EN 14179', 'ASTM C1048', '\u6dcb\u6d74\u623f\u8d85\u767d\u73bb\u7483', '\u4f4e\u94c1\u6dcb\u6d74\u95e8', '\u8d85\u767d\u6dcb\u6d74\u73bb\u7483'],
  publishDate: '2026-11-18',
  category: 'Buyer Guide' as const,
  tags: ["vidrio extraclaro", "puerta de ducha", "mampara de ducha sin marco", "extraclaro", "vidrio templado"],
  heroImage: '/images/blog/low-iron-glass-shower-door-hero.webp',
  heroImageAlt: "Una mampara de ducha sin marco tipo walk-in con paneles gruesos de vidrio extraclaro que muestran un canto pulido incoloro, junto a un panel de vidrio flotado transparente estándar con un canto verde visible, iluminación cálida de baño sobre azulejo de piedra oscura",
  heroImagePrompt: "Interior architectural photography: a modern frameless walk-in shower enclosure built from thick 12mm glass panels on dark natural stone tile. The main panel is low iron glass with a completely colorless, crisp polished edge. A second panel at the left edge of frame is standard clear glass showing a distinct green edge for contrast. Warm diffused bathroom lighting rakes across the polished glass edges to reveal the color difference. Clean minimalist spa bathroom, no humans, no text, no brand logos, no visible fixtures clutter. 16:9 cinematic composition, 4K photorealistic, architectural digest quality. Matches the #26/#27/#28/#29/#30/#31 dark-material series.",
  author: DEFAULT_AUTHOR,
  readingTime: 10,
  featured: false,
  reviewedBy: {
    name: 'Albar',
    title: "Responsable Técnico"
  },
  articleType: 'buyer-guide' as const,
  cluster: 'application',
  relatedProductSlugs: ['tempered-glass', 'laminated-glass'],
  translations: {},
  changelog: [{
    date: '2026-11-18',
    note: "Publicación inicial - W3-#12 Low Iron cluster application spoke"
  }],
  tldr: ["El vidrio extraclaro para mamparas de ducha es la versión de máxima transparencia del panel de vidrio templado estándar para ducha: igual resistencia, sin tinte verdoso.", "Vale el sobreprecio en mamparas sin marco de 8-12 mm donde el canto queda expuesto; opcional en pantallas delgadas con marco.", "El tono verde del vidrio estándar se acentúa con el espesor, por lo que los paneles más gruesos y con mayor exposición del canto justifican mejor el uso de vidrio extraclaro.", "El ensayo HST (ensayo Heat Soak) se recomienda para paneles sin marco y es una decisión de aplicación, no vinculada al uso de vidrio extraclaro.", "Presupueste entre un 20 y un 25 por ciento más sobre el vidrio flotado transparente estándar; una diferencia menor una vez contabilizados herrajes e instalación."],
  buyerFaq: [{
    q: "Can you cut low iron shower panels to my hinge and handle cut-outs?",
    a: "Yes. Send the panel sizes with hinge and handle cut-out positions and we confirm temperability and edgework before quoting."
  }, {
    q: "Do you heat soak and certify frameless shower panels?",
    a: "Yes, to EN 14179 on request, which we advise for frameless panels. Certificates travel with the shipment."
  }, {
    q: "What is the lead time on low iron shower glass?",
    a: "Typically 10 to 15 working days tempered-only, 15 to 20 with heat soak or an easy-clean coating, from order confirmation at our Wuhan facility."
  }]
}, {
  slug: 'starphire-vs-low-iron',
  title: "Starphire vs vidrio extraclaro: ¿Vale la pena pagar por la marca?",
  excerpt: "Starphire es una marca de vidrio extraclaro, no un material más transparente. Vea cómo se compara con Optiwhite, Diamant y el vidrio extraclaro genérico, cuánto cuesta el sobreprecio de marca y cuándo realmente vale la pena pagarlo.",
  targetKeyword: 'starphire vs low iron',
  secondaryKeywords: ['starphire glass', 'starphire vs optiwhite', 'low iron glass brands', 'ppg starphire glass', 'is starphire glass worth it'],
  searchKeywords: ['starphire glass', 'starphire vs optiwhite', 'starphire vs diamant', 'low iron glass brands', 'ultra clear glass brands', 'ppg starphire', 'vitro starphire', 'is starphire worth it', 'starphire glass price', 'low iron glass vs starphire', 'best low iron glass'],
  publishDate: '2026-11-19',
  category: 'Buyer Guide',
  cluster: 'comparison',
  articleType: 'comparison',
  tags: ["vidrio extraclaro", 'starphire', "vidrio extraclaro", "comparación de vidrio", "guía del comprador"],
  heroImage: '/images/blog/starphire-vs-low-iron-hero.webp',
  heroImageAlt: "Dos paneles de vidrio extraclaro vistos de canto junto a un panel de vidrio flotado transparente estándar con un canto verde visible, comparando la claridad óptica de cada marca.",
  heroImagePrompt: 'Studio product photography: three thick glass panels standing edge-on in a row on a dark matte surface, lit to reveal edge color. Two left panels are low iron with near-colorless polished edges; the right panel is standard clear float with a distinct green edge. Soft raking light, dark background, no text, no logos, no humans. 16:9 cinematic, 4K photorealistic, architectural digest quality. Matches the dark-material blog hero series.',
  author: DEFAULT_AUTHOR,
  reviewedBy: {
    name: 'Albar',
    title: "Revisor técnico"
  },
  readingTime: 9,
  tldr: ["Starphire es el vidrio extraclaro de bajo contenido en hierro de la marca Vitro (ex PPG), no un tipo de vidrio independiente.", "Starphire, Optiwhite y Diamant comparten la misma clase óptica: ~0,01 % de Fe2O3, ~91 % de transmisión luminosa.", "El sobreprecio de marca es de aproximadamente un 20-30 % sobre el vidrio extraclaro genérico, por consistencia y documentación, no por mayor claridad.", "La comparación que más importa para la mayoría de los compradores es vidrio extraclaro frente a vidrio flotado transparente estándar, no marca contra marca."],
  featured: false
}, {
  slug: "low-iron-glass-cost",
  title: "Desglose de Costos del Vidrio Extraclaro (2026): Precios de Fábrica, Cálculo de Dilución y Reglas de Presupuesto",
  excerpt: "Precios FOB Wuhan 2026 para vidrio extraclaro frente a vidrio flotado transparente estándar (6-19 mm). Descubra cómo el templado, el laminado, el rendimiento de corte y el flete marítimo comprimen la diferencia de precio real, más un modelo de ingeniería de valor para BOQ de 1.200 m².",
  targetKeyword: "low iron glass cost",
  secondaryKeywords: ["low iron glass price per m2", "is low iron glass worth it", "ultra clear glass cost china", "low iron vs clear glass price difference"],
  searchKeywords: ["low iron glass cost", "low iron glass price", "ultra clear glass price per sqm", "is low iron glass worth it", "low iron vs clear cost", "Fe2O3", "VLT", "IGU", "FOB", "HST", "\u8d85\u767d\u73bb\u7483\u4ef7\u683c", "\u4f4e\u94c1\u73bb\u7483\u6210\u672c"],
  publishDate: "2026-11-22",
  updatedDate: "2026-11-22",
  category: "Buyer Guide" as const,
  tags: ["vidrio extraclaro", "pricing", "FOB China", "ingeniería de valor", "BOQ", "guía del comprador"],
  heroImage: "/images/blog/low-iron-glass-cost-hero.webp",
  heroImageAlt: "Comparación de sección transversal escalonada de muestras de vidrio flotado transparente estándar, vidrio extraclaro templado, vidrio extraclaro laminado y vidrio extraclaro aislante sobre una mesa de trabajo de pizarra oscura",
  heroImagePrompt: "Macro architectural studio photograph showing a stepped comparison of four vertical glass cross-section samples standing upright on a dark matte slate workbench: 6mm clear float on the far left showing a subtle green edge, followed by 10mm low-iron tempered glass, 10+1.52+10 low-iron laminated glass, and a 6+12Ar+6 low-iron insulated glass unit with a grey warm-edge spacer. Raking warm amber rim light (#DAA745) illuminates the crisp, colorless polished edges of the low-iron samples. Muted dark navy-charcoal industrial workshop background (#1C1F26), shallow depth of field, 85mm macro lens, documentary engineering catalog aesthetic, 16:9 composition. No text, no numbers, no watermarks, no logos, no human hands or faces.",
  author: DEFAULT_AUTHOR,
  readingTime: 15,
  featured: false,
  reviewedBy: {
    name: "Albar",
    title: "Responsable Técnico"
  },
  articleType: "buyer-guide" as const,
  cluster: "buyer-guide",
  relatedProductSlugs: ["tempered-glass", "laminated-glass", "insulated-glass", "low-e-glass"],
  translations: {},
  changelog: [{
    date: "2026-11-22",
    note: "Publicación inicial - W3-#14 Desglose de Costos del Vidrio Extraclaro (SOP v2.3)"
  }]
}, {
  slug: "low-iron-glass-suppliers",
  // SG-GSC-TECH-CANNIB-202612-V1: reposition #35 to Factory Audit intent to avoid /products/low-iron-glass cannibalization
  title: "Cómo verificar una fábrica de vidrio extraclaro: auditoría de Fe2O3 y lista de verificación",
  excerpt: "Lista de verificación para el abastecimiento de vidrio extraclaro desde China: comprobar certificados de ensayo de fábrica (MTC) con Fe2O3 <= 0.010%, detectar intermediarios comerciales y fijar el color de un solo lote.",
  targetKeyword: "how to vet low iron glass factory",
  secondaryKeywords: ["low iron glass factory audit", "low iron float vs fabricator", "verify Fe2O3 mill certificate", "ultra clear glass sourcing checklist"],
  searchKeywords: ["low iron glass suppliers", "low iron glass manufacturers", "ultra clear glass supplier china", "low iron glass factory checklist", "buy low iron glass wholesale", "architectural low iron fabricator", "Fe2O3", "VLT", "HST", "ISPM-15", "\u8d85\u767d\u73bb\u7483\u4f9b\u5e94\u5546", "\u4f4e\u94c1\u73bb\u7483\u5382\u5bb6"],
  publishDate: "2026-11-23",
  updatedDate: "2026-12-28",
  category: "Buyer Guide",
  articleType: "buyer-guide",
  cluster: "buyer-guide",
  readingTime: 13,
  tags: ["Vidrio Extraclaro", "Evaluación de Proveedores", "Guía para Compradores", "Control de Calidad", "Export"],
  heroImage: "/images/blog/low-iron-glass-suppliers-hero.webp",
  heroImageAlt: "Láminas de vidrio extraclaro jumbo en bastidores de acero tipo A dentro de una moderna instalación de fabricación de vidrio arquitectónico",
  heroImagePrompt: "Photorealistic documentary industrial photograph inside a modern architectural glass fabrication facility: jumbo sheets of ultra-clear low-iron architectural glass standing upright on heavy dark steel A-frame racks, with warm amber rim light illuminating their crisp colorless polished edges, alongside a dark matte steel inspection workbench holding stainless calipers and laminated low-iron glass corner samples. Muted dark navy-charcoal factory workshop background, shallow depth of field, 35mm architectural documentary lens. No text, no logos, no human faces.",
  author: DEFAULT_AUTHOR,
  reviewedBy: {
    name: "Albar",
    title: "Responsable Técnico"
  },
  relatedProductSlugs: ["tempered-glass", "laminated-glass", "insulated-glass"],
  changelog: [{
    date: "2026-11-23",
    note: "Publicación inicial conforme al Blog SOP v3.0 con ficha de evaluación de proveedores de 100 puntos y prellenado de especificaciones en QuoteModal."
  }]
}, {
  slug: "low-iron-glass-thickness",
  title: "Vidrio Extraclaro de 4 mm, 5 mm, 6 mm, 10 mm y 12 mm: Guía Completa de Espesores",
  excerpt: "Cómo elegir el espesor adecuado de vidrio extraclaro, de 4 mm a 19 mm. Compare las ganancias de VLT (Transmitancia de Luz Visible) según la ley de Beer-Lambert, los pesos de panel, las tolerancias ASTM/EN, los MOQ (Pedido Mínimo) de stock en planta en Wuhan y los equivalentes en vidrio laminado.",
  targetKeyword: "low iron glass thickness",
  secondaryKeywords: ["4mm low iron glass", "5mm low iron glass", "6mm low iron glass", "10mm low iron glass", "12mm low iron glass", "ultra clear glass thicknesses"],
  searchKeywords: ["low iron glass thickness", "4mm low iron glass", "5mm low iron glass", "6mm low iron glass", "10mm low iron glass", "12mm low iron glass", "19mm ultra clear glass", "Fe2O3", "VLT", "IGU", "SGP", "HST", "\u8d85\u767d\u73bb\u7483\u539a\u5ea6", "\u4f4e\u94c1\u73bb\u7483\u89c4\u683c"],
  publishDate: "2026-11-25",
  updatedDate: "2026-11-25",
  category: "Product Knowledge" as const,
  tags: ["vidrio extraclaro", "thickness", "specifications", "VLT", "tempered", "laminated"],
  heroImage: "/images/blog/low-iron-glass-thickness-hero.webp",
  heroImageAlt: "Alineación ascendente de siete muestras de vidrio extraclaro con espesores de 4 mm a 19 mm que muestran bordes pulidos incoloros sobre pizarra oscura",
  heroImagePrompt: "Macro architectural studio photograph of seven vertical ultra-clear low-iron glass thickness samples arranged in an ascending staircase lineup from left to right (4mm, 5mm, 6mm, 8mm, 10mm, 12mm, 19mm) standing upright on a dark matte charcoal slate workbench, showcasing crystal-clear colorless polished glass edges catching warm amber rim lighting against a sleek dark navy-charcoal industrial workshop background, shallow depth of field, 85mm macro lens, crisp specular reflections, documentary engineering catalog aesthetic, 16:9, no text, no numbers, no watermarks, no logos, no hands.",
  author: DEFAULT_AUTHOR,
  readingTime: 13,
  featured: false,
  reviewedBy: {
    name: "Albar",
    title: "Responsable Técnico"
  },
  articleType: "technical" as const,
  cluster: "product",
  relatedProductSlugs: ["low-iron-glass", "tempered-glass", "laminated-glass", "insulated-glass"],
  translations: {},
  changelog: [{
    date: "2026-11-25",
    note: "Publicación inicial - W4-#17 Guía de Espesores de Vidrio Extraclaro (SOP v3.0, Clúster Vidrio Extraclaro 8/8 completo)"
  }]
}, {
  slug: "fritted-glass-complete-guide",
  title: "Guía de Vidrio con Frita Cerámica (Fritado): Cobertura, Control Solar y Especificaciones",
  excerpt: "Cómo la frita cerámica se funde de forma permanente en el vidrio arquitectónico a 650-680 °C. Comparación entre serigrafía e impresión digital, modelado de VLT/FS según el % de cobertura, y definición de especificaciones de color en superficies #2/#3 y vidrio extraclaro.",
  targetKeyword: "fritted glass",
  secondaryKeywords: ["ceramic frit glass", "silk screen glass", "ceramic frit coverage", "bird safe fritted glass"],
  searchKeywords: ["fritted glass", "ceramic frit glass", "silk screen glass", "enameled glass", "ceramic frit pattern", "bird safe glass", "VLT", "SHGC", "RAL", "ASTM C1048", "EN 12150", "\u5f69\u91c9\u73bb\u7483", "\u4e1d\u5370\u73bb\u7483"],
  publishDate: "2026-12-02",
  updatedDate: "2026-12-02",
  category: "Product Knowledge" as const,
  tags: ["el vidrio con frita cerámica", "frita cerámica", "serigrafía", "control solar", "seguro para aves", "muro cortina"],
  heroImage: "/images/blog/fritted-glass-complete-guide-hero.webp",
  heroImageAlt: "Muro cortina arquitectónico con vidrio con frita cerámica serigrafiada en patrón de puntos bajo la luz solar",
  heroImagePrompt: "Architectural photography of a modern commercial glass curtain wall facade with crisp white silk-screen ceramic frit dot matrix pattern graduating across ultra-clear glass panels, warm golden hour sunlight casting subtle geometric dot shadows across a minimalist concrete atrium interior, sharp architectural detail, realistic photography, no text, no watermark",
  author: DEFAULT_AUTHOR,
  reviewedBy: {
    name: "Albar",
    title: "Responsable Técnico"
  },
  relatedProductSlugs: ["enameled-glass", "low-iron-glass", "tempered-glass"],
  articleType: "technical" as const,
  cluster: "product" as const,
  readingTime: 11,
  featured: true
}, {
  slug: "acoustic-laminated-glass-guide",
  title: "Vidrio Laminado Acústico: STC, OITC, Láminas Intermedias y Guía de Especificación para Fachadas",
  excerpt: "Cómo el vidrio laminado acústico elimina la caída de coincidencia entre 1,000-2,500 Hz. Comparación entre STC, OITC y Rw, PVB acústico vs. SGP, DVH acústicos asimétricos y tolerancias de autoclave en Wuhan.",
  targetKeyword: "acoustic laminated glass",
  secondaryKeywords: ["acoustic glass STC rating", "acoustic PVB interlayer", "acoustic laminated IGU", "sound reduction laminated glass", "OITC vs STC glass"],
  searchKeywords: ["acoustic laminated glass", "soundproof glass", "noise reduction glass", "acoustic PVB glass", "soundproof laminated IGU", "STC", "OITC", "Rw", "PVB", "SGP", "IGU", "ASTM E90", "\u9694\u97f3\u5939\u80f6\u73bb\u7483", "\u58f0\u5b66\u5939\u5c42\u73bb\u7483"],
  publishDate: "2026-12-06",
  updatedDate: "2026-12-06",
  category: "Product Knowledge" as const,
  tags: ["vidrio laminado", "vidrio acústico", "STC", "OITC", "PVB", "IGU"],
  heroImage: "/images/blog/acoustic-laminated-glass-guide-hero.webp",
  heroImageAlt: "Muestra en corte transversal de vidrio laminado acústico insulado, mostrando la lámina intermedia de PVB acústico translúcida, la cavidad del perfil separador de borde cálido y la hoja interior asimétrica sobre pizarra oscura",
  heroImagePrompt: "Macro architectural engineering studio photograph of a cross-section sample of acoustic laminated insulated glass standing upright on a dark matte charcoal slate workbench, clearly showing two outer glass panes bonded with a translucent acoustic PVB interlayer, a black warm-edge spacer cavity, and a thicker asymmetric inner glass pane, crisp polished edges illuminated by warm amber rim lighting and cool blue-slate architectural highlights against a dark navy-charcoal industrial workshop background, shallow depth of field, 85mm macro lens, clean documentary catalog aesthetic, 16:9, no text, no numbers, no labels, no watermarks, no logos, no hands.",
  author: DEFAULT_AUTHOR,
  reviewedBy: {
    name: "Albar",
    title: "Responsable Técnico"
  },
  articleType: "technical" as const,
  cluster: "product" as const,
  relatedProductSlugs: ["laminated-glass", "insulated-glass", "tempered-glass"],
  readingTime: 13,
  changelog: [{
    date: "2026-12-06",
    note: "Publicación inicial con estimador STC/OITC, curva SVG de caída por coincidencia y diagnóstico ASTC de campo."
  }]
}, {
  slug: "laminated-glass-thickness",
  title: "Guía de Espesores de Vidrio Laminado (6.38mm-21.52mm+): PVB vs EVA y Dimensionamiento Estructural",
  excerpt: "Cómo especificar el espesor de vidrio laminado de seguridad de 6.38mm a 33.04mm. Compare las configuraciones estándar, las láminas intermedias de PVB (polivinil butiral) vs. EVA (etileno vinil acetato) vs. SGP (SentryGlas Plus), el espesor efectivo según ASTM E1300 y los límites del autoclave de Wuhan de 3.3m x 15m.",
  targetKeyword: "laminated glass thickness",
  secondaryKeywords: ["pvb vs eva laminated glass", "6.38mm laminated glass", "10.76mm laminated glass", "13.52mm laminated glass", "17.52mm laminated glass", "21.52mm laminated glass", "laminated safety glass thickness chart"],
  searchKeywords: ["laminated glass thickness", "pvb vs eva laminated glass", "6.38mm", "8.76mm", "10.76mm", "13.52mm", "17.52mm", "21.52mm", "PVB", "EVA", "SGP", "ASTM C1172", "ASTM E1300", "EN 14449", "\u5939\u80f6\u73bb\u7483\u539a\u5ea6", "\u5939\u5c42\u73bb\u7483\u89c4\u683c"],
  publishDate: "2026-12-09",
  updatedDate: "2026-12-09",
  category: "Product Knowledge" as const,
  tags: ["vidrio laminado", "thickness", "PVB", "EVA", "SGP", "specifications"],
  heroImage: "/images/blog/laminated-glass-thickness-hero.webp",
  heroImageAlt: "Cinco muestras de espesor de vidrio laminado de seguridad dispuestas en escalera ascendente, mostrando bordes multicapa pulidos y láminas intermedias transparentes sobre pizarra oscura",
  heroImagePrompt: "Macro architectural studio photograph of five laminated safety glass thickness samples standing upright in an ascending diagonal staircase lineup from left to right on a dark matte charcoal slate workbench, progressing from thin double-pane laminated glass to thick structural multi-ply laminated glass, polished vertical edges clearly revealing two and three glass plies bonded by crystal-clear optical polymer interlayers catching warm amber-gold rim lighting against a dark navy-charcoal industrial workshop background, shallow depth of field, 85mm macro lens, crisp specular refractions, documentary engineering catalog aesthetic, 16:9, no text, no numbers, no rulers, no watermarks, no logos, no hands.",
  author: DEFAULT_AUTHOR,
  reviewedBy: {
    name: "Albar",
    title: "Responsable Técnico"
  },
  articleType: "technical" as const,
  cluster: "product" as const,
  relatedProductSlugs: ["laminated-glass", "tempered-glass", "low-iron-glass", "insulated-glass"],
  readingTime: 14,
  changelog: [{
    date: "2026-12-09",
    note: "Publicación inicial con calculadora de espesor laminado, matriz comparativa PVB vs EVA vs SGP y gráfico SVG de espesor efectivo según ASTM E1300."
  }]
}, {
  slug: "laminated-glass-cost",
  title: "Costo del Vidrio Laminado en 2026: Guía de Precios FOB Wuhan y Precio Desembarcado",
  excerpt: "Costo de vidrio laminado 2026 directo de fábrica por m2 desde Wuhan, China (6.38mm-21.52mm, PVB vs. SGP). Estime el precio desembarcado hacia Jebel Ali, Dammam, Singapur (FORM E), Manila y Manzanillo.",
  targetKeyword: "laminated glass cost",
  secondaryKeywords: ["laminated glass price per square meter", "laminated safety glass cost", "6.38mm laminated glass price", "10.76mm laminated glass cost", "PVB vs SGP laminated glass price"],
  searchKeywords: ["laminated glass cost", "laminated glass price", "laminated safety glass price per m2", "PVB laminated glass price", "SGP laminated glass cost", "laminated glass FOB China", "6.38mm laminated glass", "10.76mm laminated glass", "13.52mm laminated glass", "ASEAN FORM E glass", "Jebel Ali glass freight", "\u5939\u80f6\u73bb\u7483\u4ef7\u683c", "\u5939\u5c42\u73bb\u7483\u6210\u672c"],
  publishDate: "2026-12-10",
  updatedDate: "2026-12-10",
  category: "Buyer Guide" as const,
  tags: ["vidrio laminado", "cost", "pricing", "PVB", "SGP", "export"],
  heroImage: "/images/blog/laminated-glass-cost-hero.webp",
  heroImageAlt: "Tres muestras escalonadas de sección transversal de vidrio laminado de seguridad (PVB transparente, PVB bronce de control solar y SGP estructural) junto a un calibre de acero sobre pizarra gris oscuro",
  heroImagePrompt: "Macro architectural engineering studio photograph of three stepped laminated safety glass cross-section samples standing upright on a dark matte charcoal slate workbench, showing clear architectural PVB interlayer, bronze solar-control PVB interlayer, and thicker structural ionoplast SGP laminated glass with crisp diamond-polished edges, a brushed steel vernier caliper resting beside the glass on the slate, warm amber rim lighting highlighting the multi-layer glass edges against a softly blurred dark navy-charcoal industrial glass factory and timber export crates in the background, shallow depth of field, 85mm macro lens, clean documentary catalog aesthetic, 16:9, no text, no numbers, no labels, no watermarks, no logos, no hands.",
  author: DEFAULT_AUTHOR,
  reviewedBy: {
    name: "Albar",
    title: "Responsable Técnico"
  },
  articleType: "buyer-guide" as const,
  cluster: "buyer-guide" as const,
  relatedProductSlugs: ["laminated-glass", "insulated-glass", "tempered-glass"],
  readingTime: 12,
  changelog: [{
    date: "2026-12-10",
    note: "Publicación inicial con estimador de costo FOB Wuhan 2026 y precio desembarcado para Medio Oriente/ASEAN/LATAM, cascada de costos en SVG y simulador de ingeniería de valor."
  }]
}, {
  slug: "curved-laminated-glass-guide",
  title: "Guía de Vidrio Laminado Curvado: Curvado en Frío vs. Curvado en Caliente, Radio Mínimo y Láminas Intermedias",
  excerpt: "Guía técnica de vidrio laminado de seguridad curvado: procesos de curvado en frío vs. vidrio templado curvado, envolvente Rmin de 500mm en Wuhan, cálculo de radio exterior anidado, selección entre PVB vs. SGP vs. EVA, y especificaciones comerciales.",
  targetKeyword: "curved laminated glass",
  secondaryKeywords: ["bent glass vs curved glass", "bent laminated glass", "curved safety glass", "curved PVB laminated glass", "curved SGP laminated glass"],
  searchKeywords: ["curved laminated glass", "bent laminated glass", "bent glass vs curved glass", "curved tempered laminated", "hot bent laminated glass", "cold bent laminated glass", "minimum bend radius", "nested radius", "curved PVB", "curved SGP", "curved balustrade glass", "curved facade glass", "\u5f2f\u5939\u80f6\u73bb\u7483", "\u5f2f\u94a2\u5939\u80f6", "\u70ed\u5f2f\u5939\u80f6"],
  publishDate: "2026-12-14",
  updatedDate: "2026-12-14",
  category: "Product Knowledge" as const,
  tags: ["vidrio curvado", "vidrio laminado", "PVB", "SGP", "vidrio curvado", "facade"],
  heroImage: "/images/blog/curved-laminated-glass-guide-hero.webp",
  heroImageAlt: "Muestra de vidrio laminado de seguridad curvado en posición vertical sobre pizarra oscura, mostrando dos hojas de vidrio curvado unidas con una lámina intermedia de PVB transparente",
  heroImagePrompt: "Architectural studio macro photograph of a curved laminated safety glass panel standing upright on a dark matte charcoal slate surface, clearly showing two bent glass plies bonded by a translucent clear PVB interlayer along the smooth cylindrical curve, crisp polished edges catching warm golden amber rim lighting and cool steel-blue reflections against a dark navy-charcoal industrial workshop background, shallow depth of field, 85mm architectural lens, clean documentary catalog style, 16:9, no text, no labels, no numbers, no logos, no watermarks, no hands.",
  author: DEFAULT_AUTHOR,
  reviewedBy: {
    name: "Albar",
    title: "Responsable Técnico"
  },
  articleType: "technical" as const,
  cluster: "product" as const,
  relatedProductSlugs: ["curved-tempered-glass", "laminated-glass", "insulated-glass"],
  readingTime: 12,
  changelog: [{
    date: "2026-12-14",
    note: "Publicación inicial con calculadora de viabilidad de laminado curvado y radio anidado, anatomía SVG de 3 rutas, y comparador de especificaciones comerciales."
  }]
}, {
  slug: "curved-glass-cost",
  title: "Costo del Vidrio Curvado (2026): Precios FOB, Costos de Molde y Flete Marítimo",
  excerpt: "Guía de precios de fábrica 2026 para el costo por m² de vidrio curvado: vidrio templado curvado monolítico, vidrio laminado curvado, DVH con vidrio de baja emisividad (Low-E), costos de moldes de curvado en caliente de acero, recargos por radio ajustado y tarifas de desembarque en contenedor de 20 pies hacia Medio Oriente, ASEAN y LATAM.",
  targetKeyword: "curved glass cost",
  secondaryKeywords: ["bent glass cost", "curved tempered glass price", "curved glass mold cost", "curved laminated glass cost", "bent glass price per square meter"],
  searchKeywords: ["curved glass cost", "curved glass price", "bent glass cost", "curved tempered glass price", "curved laminated glass price", "curved glass mold fee", "hot bent glass cost", "curved glass container shipping", "FOB curved glass China", "\u5f2f\u94a2\u73bb\u7483\u4ef7\u683c", "\u5f2f\u66f2\u73bb\u7483\u6210\u672c", "\u70ed\u5f2f\u73bb\u7483\u6a21\u5177\u8d39"],
  publishDate: "2026-12-16",
  updatedDate: "2026-12-16",
  category: "Buyer Guide" as const,
  tags: ["vidrio curvado", "cost", "pricing", "costos de moldes", "FOB China", "export"],
  heroImage: "/images/blog/curved-glass-cost-hero.webp",
  heroImageAlt: "Tres paneles de vidrio de seguridad templado curvado de eje único anidados dentro de una caja de exportación de madera reforzada con almohadillas de corcho, en una fábrica de vidrio en Wuhan",
  heroImagePrompt: "Editorial architectural factory documentary photograph of three large single-axis curved tempered safety glass panels neatly nested inside a reinforced wooden export crate with protective cork pads and timber curved supports inside a modern industrial glass workshop, warm golden amber rim lighting catching the crisp polished curved glass edges and cool steel-blue reflections against a softly blurred dark charcoal-navy factory floor with a steel bending furnace in the background, 50mm architectural lens, shallow depth of field, ultra-sharp glass edges, no text, no labels, no numbers, no logos, no watermarks, no people.",
  author: DEFAULT_AUTHOR,
  reviewedBy: {
    name: "Albar",
    title: "Responsable Técnico"
  },
  articleType: "buyer-guide" as const,
  cluster: "buyer-guide" as const,
  relatedProductSlugs: ["curved-tempered-glass", "laminated-glass", "tempered-glass"],
  readingTime: 13,
  changelog: [{
    date: "2026-12-16",
    note: "Publicación inicial con la matriz de precios FOB Wuhan 2026 para vidrio curvado, SVG de amortización de moldes, calculadora interactiva de costo de desembarque (Medio Oriente/ASEAN/LATAM) y lista de verificación de ingeniería de valor."
  }]
}, {
  slug: "hard-coat-vs-soft-coat-low-e-glass",
  title: "Vidrio de Baja Emisividad (Low-E) de Capa Dura vs. Capa Blanda: Control Solar, Eliminación de Borde y Guía de Especificación",
  excerpt: "Comparación entre vidrio de baja emisividad (Low-E) de capa dura pirolítica y capa blanda por pulverización catódica (plata simple, doble y triple). Factor Solar (FS) para climas cálidos, eliminación de borde de 10-15 mm, precios FOB Wuhan y reglas de especificación.",
  targetKeyword: "hard coat vs soft coat low-e glass",
  secondaryKeywords: ["hard coat low e", "soft coat low e glass", "solar control low e glass", "hard coat vs soft coat", "pyrolytic vs sputtered low e glass", "low e coating edge deletion"],
  searchKeywords: ["hard coat vs soft coat low e", "hard coat low e glass", "soft coat low e glass", "pyrolytic low e", "sputtered low e", "solar control low e glass", "single silver vs double silver low e", "triple silver low e glass", "edge deletion low e", "SHGC", "VLT", "LSG", "IGU", "\u786c\u9540Low-E", "\u8f6f\u9540Low-E", "\u79bb\u7ebfLow-E\u9664\u819c"],
  publishDate: "2026-12-17",
  updatedDate: "2026-12-17",
  category: "Product Knowledge" as const,
  tags: ["vidrio de baja emisividad (Low-E)", "control solar", "capa dura", "capa blanda", "eliminación de borde", "IGU", "SHGC"],
  heroImage: "/images/blog/hard-coat-vs-soft-coat-low-e-glass-hero.webp",
  heroImageAlt: "Comparación macro lado a lado de vidrio de baja emisividad (Low-E) monolítico de 6mm con capa dura pirolítica y DVH de control solar con capa blanda por pulverización catódica en doble acristalamiento (DVH), con perfil separador de borde cálido oscuro",
  heroImagePrompt: "Macro architectural engineering studio photograph of two vertical glass cross-section samples standing side by side on a dark matte charcoal slate workbench: on the left, a single monolithic 6mm pyrolytic hard-coat Low-E glass panel; on the right, a double-glazed 6+12+6 sputtered soft-coat solar control Low-E IGU with dark grey warm-edge spacer and black dual-seal silicone perimeter. Raking warm amber rim light, 85mm macro lens, 16:9, no text, no logos.",
  author: DEFAULT_AUTHOR,
  reviewedBy: {
    name: "Albar",
    title: "Responsable Técnico"
  },
  tldr: ["El vidrio Low-E de capa dura pirolítica resiste la humedad al aire libre en acristalamiento monolítico (FS 0.56-0.72), mientras que la capa blanda Doble/Triple Plata alcanza un FS de 0.20-0.32 para fachadas en climas cálidos.", "Los recubrimientos de plata de capa blanda deben sellarse dentro de un DVH con doble sello y relleno de argón, con eliminación de borde perimetral CNC de 10-15 mm, para prevenir la oxidación por humedad tropical.", "Coloque el vidrio Low-E de capa blanda en la Superficie N.º 2 para proyectos de climatización dominados por enfriamiento en Medio Oriente, ASEAN y LATAM; el precio FOB Wuhan es de $48-$78/m2 para DVH de capa blanda frente a $28-$36/m2 para capa dura monolítico."],
  relatedProductSlugs: ["low-e-glass", "insulated-glass", "tempered-glass"],
  articleType: "comparison" as const,
  cluster: "comparison" as const,
  changelog: [{
    date: "2026-12-17",
    note: "Publicación inicial con precios FOB Wuhan del Q4 2026, selector de Low-E según clima, y auditoría de fallas por eliminación de borde."
  }],
  readingTime: 14
}, {
  slug: "tempered-low-e-glass",
  title: "Vidrio templado de baja emisividad (Low-E): procesamiento por convección forzada, HST (ensayo Heat Soak) y guía de especificaciones",
  excerpt: "Cómo se procesa el vidrio de baja emisividad (Low-E) templable con capa blanda y capa dura en hornos de convección forzada. Conozca el control de color Delta-E, el borde sin recubrimiento de 10-15mm, la prevención de roturas térmicas y los precios FOB Wuhan 2026.",
  targetKeyword: "tempered low e glass",
  secondaryKeywords: ["low-e tempered glass", "low-e glass tempering", "can low-e glass be tempered", "temperable low-e glass", "forced convection tempering low-e"],
  searchKeywords: ["tempered low e glass", "low-e tempered glass", "low-e glass tempering", "temperable low-e", "forced convection furnace", "heat soak test low-e", "edge deletion", "Delta-E", "ASTM C1048", "EN 14179", "\u94a2\u5316Low-E\u73bb\u7483", "\u53ef\u94a2\u5316\u4f4e\u8f90\u5c04\u73bb\u7483"],
  publishDate: "2026-12-21",
  updatedDate: "2026-12-21",
  category: "Product Knowledge" as const,
  tags: ["vidrio de baja emisividad (Low-E)", "vidrio templado", "horno de convección", "ensayo de choque térmico", "tensión térmica", "IGU"],
  heroImage: "/images/blog/tempered-low-e-glass-hero.webp",
  heroImageAlt: "Lámina grande de vidrio arquitectónico con recubrimiento Low-E saliendo sobre rodillos cerámicos de un horno de templado horizontal de convección forzada",
  heroImagePrompt: "Wide-angle industrial documentary photograph inside a modern architectural glass factory showing a large flat sheet of Low-E coated architectural glass with a subtle cool silver-blue metallic sheen emerging on white ceramic rollers from a horizontal forced-convection glass tempering furnace, warm amber furnace glow inside the dark steel heating chamber contrasting with cool blue-slate overhead factory lighting, 16:9, no text, no logos, no watermarks.",
  author: DEFAULT_AUTHOR,
  reviewedBy: {
    name: "Albar",
    title: "Responsable Técnico"
  },
  articleType: "technical" as const,
  cluster: "product" as const,
  relatedProductSlugs: ["low-e-glass", "tempered-glass", "insulated-glass"],
  readingTime: 12,
  changelog: [{
    date: "2026-12-21",
    note: "Publicación inicial con Calculadora de Especificaciones de Low-E Templable, diagrama SVG de convección forzada y Matriz de Control de Calidad en 5 Etapas."
  }]
}, {
  slug: "laminated-glass-complete-guide",
  title: "Guía Completa de Vidrio Laminado: Láminas Intermedias, Normas y Especificaciones 2026",
  excerpt: "Guía arquitectónica completa sobre vidrio laminado de seguridad: PVB (polivinil butiral) vs. PVB Acústico vs. SGP (SentryGlas Plus) vs. láminas intermedias de EVA (etileno vinil acetato), normas de comportamiento post-rotura, límites de autoclave de 3.3 m x 15 m en Wuhan, y precios FOB 2026.",
  targetKeyword: "laminated glass",
  secondaryKeywords: ["architectural laminated glass", "laminated safety glass guide", "pvb vs sgp laminated glass", "laminated glass specifications"],
  searchKeywords: ["laminated glass", "laminated safety glass", "architectural laminated glass", "PVB laminated glass", "SGP structural glass", "acoustic laminated glass", "PVB", "SGP", "EVA", "EN 14449", "GB 15763.3", "\u5939\u80f6\u73bb\u7483", "\u5939\u5c42\u5b89\u5168\u73bb\u7483"],
  publishDate: "2026-12-22",
  updatedDate: "2026-12-22",
  category: "Product Knowledge" as const,
  tags: ["vidrio laminado", "PVB", "SGP", "vidrio de seguridad", "muro cortina", "vidrio jumbo"],
  heroImage: "/images/blog/laminated-glass-complete-guide-hero.jpg",
  heroImageAlt: "Muestras de sección transversal de vidrio laminado de seguridad arquitectónico que muestran láminas intermedias transparentes de PVB y estructurales de SGP con bordes pulidos",
  heroImagePrompt: "Macro architectural engineering photograph of three thick laminated safety glass cross-section samples standing vertically on a dark matte charcoal slate table, clearly showing multi-ply glass sheets bonded by transparent PVB and crystal-clear structural SGP interlayers with precision polished edges, warm amber rim lighting against a dark industrial workshop background, shallow depth of field, photorealistic documentary catalog style, no text, no numbers, no watermarks",
  author: DEFAULT_AUTHOR,
  reviewedBy: {
    name: "Albar",
    title: "Responsable Técnico"
  },
  relatedProductSlugs: ["laminated-glass", "jumbo-glass", "insulated-glass"],
  articleType: "technical" as const,
  cluster: "product" as const,
  isPillar: true,
  readingTime: 14,
  featured: true
}, {
  slug: "importing-architectural-glass-from-china-to-middle-east",
  title: "Importación de Vidrio Arquitectónico desde China hacia el Medio Oriente (Guía GCC 2026)",
  excerpt: "Guía B2B completa para importar vidrio arquitectónico desde China a los EAU, Arabia Saudita, Catar y Omán: despacho SABER/SASO, arancel del 5% del CCG y IVA, costos puestos en destino en Jebel Ali/Dammam, y especificaciones de vidrio para el Golfo a 50°C.",
  targetKeyword: "import architectural glass from china to middle east",
  secondaryKeywords: ["import glass from china to uae", "import glass from china to saudi arabia", "saber saso architectural glass china", "jebel ali glass shipping"],
  searchKeywords: ["import architectural glass from china to middle east", "import glass from china to uae", "import glass from china to saudi arabia", "SABER", "SASO", "Jebel Ali glass shipping", "Dammam glass import", "GCC architectural glass", "Dubai glass supplier China", "Middle East Low-E glass", "\u4e2d\u4e1c\u73bb\u7483\u8fdb\u53e3", "\u6c99\u7279SABER\u73bb\u7483"],
  publishDate: "2026-12-24",
  updatedDate: "2026-12-24",
  category: "Buyer Guide" as const,
  tags: ["Medio Oriente", "UAE", "Arabia Saudita", "SABER", "Importación al CCG", "vidrio de baja emisividad (Low-E)", "envío en contenedor"],
  heroImage: "/images/blog/importing-architectural-glass-from-china-to-middle-east-hero.jpg",
  heroImageAlt: "Cajas de madera contrachapada para exportación y marcos en A de acero con vidrio arquitectónico de control solar Low-E y vidrio laminado de seguridad de Sincere Glass Wuhan, listos para su envío a los puertos del CCG en Oriente Medio",
  heroImagePrompt: "Editorial industrial photograph of architectural solar-control Low-E and laminated safety glass panels securely packed in heavy-duty export plywood crates and steel A-frames ready for maritime container loading at golden hour, warm desert-gold sunlight reflecting off polished glass edges, sleek modern Middle Eastern glass tower skyline softly out of focus in the background, photorealistic B2B documentary style, crisp depth of field, no text, no logos, no numbers, no watermarks",
  author: DEFAULT_AUTHOR,
  reviewedBy: {
    name: "Albar",
    title: "Responsable Técnico"
  },
  relatedProductSlugs: ["low-e-glass", "insulated-glass", "laminated-glass", "jumbo-glass"],
  articleType: "buyer-guide" as const,
  cluster: "buyer-guide" as const,
  readingTime: 13,
  featured: true
},
// SG-ART47-SEA-IMPORT-V1
{
  slug: "importing-architectural-glass-from-china-to-southeast-asia",
  title: "Importación de Vidrio Arquitectónico desde China a Sudeste Asiático (Guía 2026 de FORM E y Costo de Importación)",
  excerpt: "Reduzca los aranceles de importación de vidrio en ASEAN al 0% con el FORM E China-ASEAN. Calculadora de costo de importación FOB/CIF 2026 para Singapur, Manila, Bangkok, Ciudad Ho Chi Minh y Yakarta, además de especificaciones de vidrio de baja emisividad (Low-E) tropical y embalaje anti-moho desde Wuhan, China.",
  targetKeyword: "import architectural glass from china to southeast asia",
  secondaryKeywords: ["import glass from china to singapore", "import glass from china to philippines", "asean form e glass tariff china", "southeast asia glass shipping"],
  searchKeywords: ["import architectural glass from china to southeast asia", "import glass to singapore", "import glass to philippines", "import glass to thailand", "import glass to vietnam", "import glass to indonesia", "ASEAN FORM E", "ACFTA 0% tariff", "HS 7007", "HS 7008", "tropical Low-E IGU", "anti-mold glass crating", "中国出口东南亚玻璃", "东盟FORM E 玻璃关税", "新加坡 菲律宾 建筑玻璃采购"],
  publishDate: "2026-12-28",
  updatedDate: "2026-12-28",
  category: "Buyer Guide" as const,
  tags: ["sudeste asiático", "ASEAN FORM E", "importar vidrio", "costo de destino", "vidrio de baja emisividad (Low-E) tropical", "embalaje para exportación"],
  heroImage: "/images/blog/importing-architectural-glass-from-china-to-southeast-asia-hero.jpg",
  heroImageAlt: "Paneles de vidrio arquitectónico de grado exportación en cajas de madera contrachapada libres de fumigación con desecante, siendo cargados en un contenedor de 20 pies para envío a Sudeste Asiático desde Wuhan, China",
  author: DEFAULT_AUTHOR,
  reviewedBy: {
    name: "Albar",
    title: "Responsable Técnico"
  },
  articleType: "buyer-guide" as const,
  cluster: "buyer-guide" as const,
  relatedProductSlugs: ["low-e-glass", "laminated-glass", "jumbo-glass"],
  readingTime: 14,
  featured: true
},
// SG-ART48-LOWE-PILLAR-V1
{
  slug: "low-e-glass-complete-guide",
  title: "Guía de Vidrio de Baja Emisividad (Low-E): Especificaciones de Plata Simple, Doble y Triple (2026)",
  excerpt: "Guía técnica de vidrio arquitectónico de baja emisividad (Low-E): recubrimientos de plata simple vs. doble vs. triple, posición en Superficie #2 vs. #3, eliminación de borde (edge deletion) y precios FOB Wuhan 2026.",
  targetKeyword: "architectural low-e glass",
  secondaryKeywords: ["low-e glass complete guide", "double silver vs triple silver low-e", "solar control low-e glass", "low-e surface 2 vs 3", "commercial low-e glazing specification"],
  searchKeywords: ["architectural low-e glass", "low-e glass guide", "single double triple silver low-e", "solar control low-e glass", "low-e surface 2 vs 3", "low-e edge deletion", "VLT", "SHGC", "Ug", "LSG", "IGU", "HST", "MTC", "\u4f4e\u8f90\u5c04\u73bb\u7483", "\u53cc\u94f6Low-E", "\u4e09\u94f6Low-E"],
  publishDate: "2026-12-29",
  updatedDate: "2026-12-29",
  category: "Product Knowledge" as const,
  tags: ["vidrio de baja emisividad (Low-E)", "control solar", "doble plata", "triple plata", "IGU", "muro cortina"],
  heroImage: "/images/blog/low-e-glass-complete-guide-hero.webp",
  heroImageAlt: "Muestra de corte transversal de una unidad de vidrio insulado (DVH) comercial de control solar con doble plata y baja emisividad (Low-E), fabricada por Sincere Glass Wuhan, que muestra el brillo del recubrimiento metálico, la eliminación de borde perimetral y el perfil separador de borde cálido",
  heroImagePrompt: "Photorealistic architectural engineering photograph of a commercial solar-control Low-E insulated glass unit cross-section sample standing upright on a dark matte charcoal slate surface, showing subtle metallic blue-silver Low-E coating sheen on the inner cavity surface, clean perimeter edge deletion along the black warm-edge spacer and dual silicone seal, warm amber-gold raking rim light highlighting the crisp glass edges, soft-focus background of a sunlit modern commercial high-rise glass curtain wall facade under bright sky, 85mm macro lens, shallow depth of field, industrial catalog aesthetic, 16:9, no text, no numbers, no watermarks, no logos, no hands.",
  author: DEFAULT_AUTHOR,
  reviewedBy: {
    name: "Albar",
    title: "Responsable Técnico"
  },
  relatedProductSlugs: ["low-e-glass", "insulated-glass", "jumbo-glass"],
  articleType: "technical" as const,
  cluster: "product" as const,
  readingTime: 14,
  featured: true,
  isPillar: true
}];

// ---- Utility functions ----

export function getAllArticles(): BlogArticle[] {
  return [...blogArticles].sort((a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime());
}
export function getFeaturedArticle(): BlogArticle | undefined {
  return blogArticles.find(a => a.featured) || blogArticles[0];
}
export function getArticlesByCategory(category: BlogCategory): BlogArticle[] {
  return getAllArticles().filter(a => a.category === category);
}
export function getRelatedArticles(currentSlug: string, limit = 3): BlogArticle[] {
  const current = blogArticles.find(a => a.slug === currentSlug);
  if (!current) return getAllArticles().slice(0, limit);
  return getAllArticles().filter(a => a.slug !== currentSlug).sort((a, b) => {
    // Prioritize same category, then shared tags
    const aScore = (a.category === current.category ? 10 : 0) + a.tags.filter(t => current.tags.includes(t)).length;
    const bScore = (b.category === current.category ? 10 : 0) + b.tags.filter(t => current.tags.includes(t)).length;
    return bScore - aScore;
  }).slice(0, limit);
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
  const conflicting = blogArticles.filter(a => {
    const target = a.targetKeyword.toLowerCase();
    const secondaries = (a.secondaryKeywords || []).map(k => k.toLowerCase());
    return target === normalized || target.includes(normalized) || normalized.includes(target) || secondaries.some(s => s === normalized || s.includes(normalized) || normalized.includes(s));
  });
  return {
    conflict: conflicting.length > 0,
    conflictingArticles: conflicting
  };
}