// edit/patch-internal-links-triangle.mjs
// Closes the Blog <-> /tools <-> Product internal-link triangle across 19 pages.
// Idempotent (marker: SG-INTERNAL-LINKS-TRIANGLE-V1), CRLF-tolerant, auto .bak backup.
// Usage:
//   node edit\patch-internal-links-triangle.mjs --dry-run
//   node edit\patch-internal-links-triangle.mjs

import fs from "fs";
import path from "path";

const MARKER = "SG-INTERNAL-LINKS-TRIANGLE-V1";
const DRY_RUN = process.argv.includes("--dry-run");

const BLOG_TOOL_PATCHES = [
  {
    file: "src/app/blog/12mm-tempered-glass-specifications/page.tsx",
    toolHref: "/tools/glass-max-panel-size-calculator",
    eyebrow: "Interactive Engineering Tool",
    title: "Check 12mm Tempered Max Panel Size & Jumbo Feasibility",
    desc: "Test your exact panel width, height, support condition, and wind load against our 3.3m x 15m Wuhan furnace envelope before locking shop drawings.",
    cta: "Open Max Panel Size Calculator",
  },
  {
    file: "src/app/blog/architectural-glass-specification-guide/page.tsx",
    toolHref: "/tools/glass-max-panel-size-calculator",
    eyebrow: "Interactive Engineering Tool",
    title: "Validate Panel Dimensions Against Factory Limits",
    desc: "Enter glass type, thickness, and wind load to check feasibility across standard and 3.3m x 15m jumbo processing lines.",
    cta: "Launch Panel Size Calculator",
  },
  {
    file: "src/app/blog/curtain-wall-glass-specification/page.tsx",
    toolHref: "/tools/glass-max-panel-size-calculator",
    eyebrow: "Interactive Engineering Tool",
    title: "Verify Curtain Wall Unit Size & Aspect Ratio Limits",
    desc: "Model facade panel dimensions, glass build-up, and wind load to confirm jumbo tempering and autoclave feasibility.",
    cta: "Check Curtain Wall Size Limits",
  },
  {
    file: "src/app/blog/low-iron-glass-thickness/page.tsx",
    toolHref: "/tools/glass-max-panel-size-calculator",
    eyebrow: "Interactive Engineering Tool",
    title: "Check Max Span for Your Chosen Low Iron Thickness",
    desc: "Cross-check your 6mm to 19mm low iron panel size against real tempering furnace limits and aspect-ratio rules.",
    cta: "Run Max Panel Size Calculator",
  },
  {
    file: "src/app/blog/double-pane-vs-triple-pane-glass/page.tsx",
    toolHref: "/tools/triple-pane-roi-calculator",
    eyebrow: "Interactive ROI Tool",
    title: "Run the Standalone Triple-Pane ROI & Payback Calculator",
    desc: "Shareable project-level calculator with URL state saving and instant quote pre-fill for IECC climate zones and local utility rates.",
    cta: "Open Triple-Pane ROI Calculator",
  },
  {
    file: "src/app/blog/insulated-glass-complete-guide/page.tsx",
    toolHref: "/tools/triple-pane-roi-calculator",
    eyebrow: "Interactive ROI Tool",
    title: "Estimate Double vs. Triple IGU Energy Payback",
    desc: "Compare annual heating and cooling savings, incremental glazing cost, and payback years across building climate zones.",
    cta: "Calculate IGU Payback",
  },
  {
    file: "src/app/blog/u-factor-and-shgc-explained/page.tsx",
    toolHref: "/tools/triple-pane-roi-calculator",
    eyebrow: "Interactive ROI Tool",
    title: "Translate U-Factor Gains into Real Energy Payback",
    desc: "Turn lower U-factor glazing assemblies into dollar savings per square meter and simple payback periods for your climate zone.",
    cta: "Open Thermal ROI Calculator",
  },
  {
    file: "src/app/blog/argon-vs-krypton-gas-fill-igu/page.tsx",
    toolHref: "/tools/triple-pane-roi-calculator",
    eyebrow: "Interactive ROI Tool",
    title: "Model Multi-Cavity IGU Payback & Energy Savings",
    desc: "Evaluate whether upgrading from double-pane argon to triple-pane high-performance glazing pays back under your local energy costs.",
    cta: "Launch IGU ROI Calculator",
  },
  {
    file: "src/app/blog/glass-shipping-container-loading-guide/page.tsx",
    toolHref: "/tools/glass-container-load-calculator",
    eyebrow: "Interactive Logistics Tool",
    title: "Calculate Exact 20ft / 40ft Container & A-Frame Capacity",
    desc: "Input your panel dimensions, thickness, and crate count to estimate glass weight, crate layout, and container utilization with quote pre-fill.",
    cta: "Open Container Load Calculator",
  },
  {
    file: "src/app/blog/how-to-import-glass-from-china/page.tsx",
    toolHref: "/tools/glass-container-load-calculator",
    eyebrow: "Interactive Logistics Tool",
    title: "Plan Your Container Load Before Requesting FOB / CIF Quotes",
    desc: "Estimate net glass tonnage, wood-crate fitment, and 20ft vs. 40ft Open Top utilization to minimize landed freight cost per square meter.",
    cta: "Estimate Container Load",
  },
  {
    file: "src/app/blog/architectural-glass-supplier-china-vetting/page.tsx",
    toolHref: "/tools/glass-container-load-calculator",
    eyebrow: "Interactive Logistics Tool",
    title: "Verify Packaging Weight & Container Utilization",
    desc: "Cross-check supplier packing lists against realistic 20ft and 40ft container payload limits and crate counts.",
    cta: "Launch Container Load Calculator",
  },
];

const PRODUCT_SECTIONS = [
  {
    file: "src/app/products/tempered-glass/page.tsx",
    theme: "brand-light",
    anchor: "</main>",
    heading: "Engineering Tools & Technical Guides",
    subtitle: "Validate maximum panel dimensions, plan export container loads, or review tempered glass standards.",
    items: [
      { tag: "Calculator", title: "Max Panel Size Calculator", desc: "Check 4mm to 19mm tempered span feasibility up to 3.3m x 15m.", href: "/tools/glass-max-panel-size-calculator" },
      { tag: "Calculator", title: "Container Load Calculator", desc: "Estimate 20ft and 40ft crate layout and glass payload weight.", href: "/tools/glass-container-load-calculator" },
      { tag: "Spec Guide", title: "12mm Tempered Glass Specifications", desc: "Weight, wind load, deflection, and hardware tolerances.", href: "/blog/12mm-tempered-glass-specifications" },
      { tag: "Comparison", title: "Tempered vs. Annealed Glass", desc: "Strength, breakage patterns, and building code requirements.", href: "/blog/tempered-glass-vs-annealed-glass" },
      { tag: "Process", title: "How Is Tempered Glass Made", desc: "Heating, quenching, roller wave control, and heat-soak testing.", href: "/blog/how-is-tempered-glass-made" },
    ],
  },
  {
    file: "src/app/products/laminated-glass/page.tsx",
    theme: "brand-light",
    anchor: "</main>",
    heading: "Engineering Tools & Technical Guides",
    subtitle: "Size jumbo laminated panels, estimate export crating, and compare PVB vs. SGP interlayers.",
    items: [
      { tag: "Calculator", title: "Max Panel Size Calculator", desc: "Verify laminated panel size against our 3.3m x 15m autoclave.", href: "/tools/glass-max-panel-size-calculator" },
      { tag: "Calculator", title: "Container Load Calculator", desc: "Calculate multi-ply laminated tonnage and crate packing.", href: "/tools/glass-container-load-calculator" },
      { tag: "Comparison", title: "Tempered vs. Laminated Glass", desc: "Post-breakage retention, acoustics, and safety glazing rules.", href: "/blog/tempered-glass-vs-laminated-glass" },
      { tag: "Interlayer", title: "SGP vs. PVB Interlayer Cost", desc: "Structural stiffness, exposed-edge durability, and pricing.", href: "/blog/sgp-vs-pvb-interlayer-cost" },
      { tag: "Process", title: "How Is Laminated Glass Made", desc: "Cleanroom assembly, vacuum de-airing, and autoclave bonding.", href: "/blog/how-is-laminated-glass-made" },
    ],
  },
  {
    file: "src/app/products/insulated-glass/page.tsx",
    theme: "brand-light",
    anchor: "</main>",
    heading: "Engineering Tools & Deep-Dive Guides",
    subtitle: "Model energy payback, plan IGU export containers, and explore thermal performance trade-offs.",
    items: [
      { tag: "Calculator", title: "Triple-Pane ROI Calculator", desc: "Compare double vs. triple IGU payback by IECC climate zone.", href: "/tools/triple-pane-roi-calculator" },
      { tag: "Calculator", title: "Container Load Calculator", desc: "Plan IGU thickness, crate spacing, and container utilization.", href: "/tools/glass-container-load-calculator" },
      { tag: "Pillar Guide", title: "Insulated Glass Complete Guide", desc: "Full breakdown of cavity widths, spacers, gas fill, and seals.", href: "/blog/insulated-glass-complete-guide" },
      { tag: "Comparison", title: "Double Pane vs. Triple Pane Glass", desc: "U-factor, weight, framing cost, and when triple glazing pays off.", href: "/blog/double-pane-vs-triple-pane-glass" },
      { tag: "Thermal", title: "U-Factor and SHGC Explained", desc: "How to balance winter heat retention and summer solar control.", href: "/blog/u-factor-and-shgc-explained" },
    ],
  },
  {
    file: "src/app/products/low-e-glass/page.tsx",
    theme: "brand-light",
    anchor: "</main>",
    heading: "Engineering Tools & Technical Guides",
    subtitle: "Quantify Low-E energy savings, calculate container shipments, and optimize facade glazing specs.",
    items: [
      { tag: "Calculator", title: "Triple-Pane & Low-E ROI Calculator", desc: "Estimate annual HVAC savings and glazing payback period.", href: "/tools/triple-pane-roi-calculator" },
      { tag: "Calculator", title: "Container Load Calculator", desc: "Estimate 20ft and 40ft shipment capacity for coated IGU units.", href: "/tools/glass-container-load-calculator" },
      { tag: "Thermal", title: "U-Factor and SHGC Explained", desc: "Selecting surface #2 vs. #3 Low-E coatings by climate.", href: "/blog/u-factor-and-shgc-explained" },
      { tag: "Comparison", title: "Double Pane vs. Triple Pane Glass", desc: "Combining soft-coat Low-E with double or triple cavities.", href: "/blog/double-pane-vs-triple-pane-glass" },
      { tag: "Facade", title: "Curtain Wall Glass Specification", desc: "Thermal stress, optical coatings, and facade code compliance.", href: "/blog/curtain-wall-glass-specification" },
    ],
  },
  {
    file: "src/app/products/enameled-glass/page.tsx",
    theme: "brand-light",
    anchor: "</main>",
    heading: "Engineering Tools & Technical Guides",
    subtitle: "Check ceramic-frit panel size limits, plan export crating, and review spandrel and facade guides.",
    items: [
      { tag: "Calculator", title: "Max Panel Size Calculator", desc: "Check jumbo tempered and ceramic-frit dimensional limits.", href: "/tools/glass-max-panel-size-calculator" },
      { tag: "Calculator", title: "Container Load Calculator", desc: "Estimate crate count and net tonnage for facade orders.", href: "/tools/glass-container-load-calculator" },
      { tag: "Facade", title: "Spandrel Glass Specification Guide", desc: "Opacifier options, thermal shock, and fallout protection.", href: "/blog/spandrel-glass-guide" },
      { tag: "Pillar Guide", title: "Architectural Glass Types Guide", desc: "How enameled glass pairs with tempered, laminated, and IGU.", href: "/blog/architectural-glass-types-guide" },
      { tag: "Applications", title: "Architectural Glass Applications Guide", desc: "Matching decorative frit and safety glass by building zone.", href: "/blog/architectural-glass-applications-guide" },
    ],
  },
  {
    file: "src/app/products/low-iron-glass/page.tsx",
    theme: "slate-light",
    anchor: "</main>",
    heading: "Interactive Engineering Calculators",
    subtitle: "Validate ultra-clear panel dimensions and export container loading before requesting a factory quote.",
    items: [
      { tag: "Calculator", title: "Max Panel Size Calculator", desc: "Verify 6mm to 19mm low iron panel limits up to 3.3m x 15m.", href: "/tools/glass-max-panel-size-calculator" },
      { tag: "Calculator", title: "Container Load Calculator", desc: "Estimate A-frame crate layout and 20ft / 40ft container weight.", href: "/tools/glass-container-load-calculator" },
      { tag: "Tools Hub", title: "All Glass Engineering Tools", desc: "Browse panel sizing, thermal ROI, and logistics calculators.", href: "/tools" },
    ],
  },
  {
    file: "src/app/products/curved-tempered-glass/page.tsx",
    theme: "dark",
    anchor: "</>",
    heading: "Engineering Tools & Technical Guides",
    subtitle: "Check dimensional envelopes, plan export packaging, and compare curved vs. flat facade glazing.",
    items: [
      { tag: "Calculator", title: "Max Panel Size Calculator", desc: "Check curved tempered arc length, thickness, and feasibility.", href: "/tools/glass-max-panel-size-calculator" },
      { tag: "Calculator", title: "Container Load Calculator", desc: "Estimate export crate footprint and container payload weight.", href: "/tools/glass-container-load-calculator" },
      { tag: "Comparison", title: "Curved Glass vs. Flat Glass", desc: "Cost multipliers, minimum bend radius, and faceted trade-offs.", href: "/blog/curved-glass-vs-flat-glass" },
      { tag: "Facade", title: "Curtain Wall Glass Specification", desc: "Structural glazing tolerances and regional facade standards.", href: "/blog/curtain-wall-glass-specification" },
    ],
  },
];

const TOOL_GUIDES_SECTION = {
  file: "src/app/tools/glass-max-panel-size-calculator/page.tsx",
  anchor: "</main>",
  heading: "Related Technical & Specification Guides",
  items: [
    { tag: "Pillar Guide", title: "Architectural Glass Specification Guide", desc: "Complete 6-attribute framework for thickness, coating, and size.", href: "/blog/architectural-glass-specification-guide" },
    { tag: "Spec Guide", title: "12mm Tempered Glass Specifications", desc: "Weight per m2, wind load limits, and framing tolerances.", href: "/blog/12mm-tempered-glass-specifications" },
    { tag: "Thickness", title: "4mm to 19mm Low Iron Glass Thickness", desc: "Optical clarity vs. structural span across ultra-clear panels.", href: "/blog/low-iron-glass-thickness" },
  ],
};

function detectEol(content) {
  return content.includes("\r\n") ? "\r\n" : "\n";
}

function ensureLinkImport(content, eol) {
  if (/import\s+Link\s+from\s+["']/.test(content)) {
    return { content, added: false };
  }
  const m = content.match(/^import\s/m);
  if (!m) {
    return { content: `import Link from "next/link";${eol}${content}`, added: true };
  }
  const idx = m.index;
  const updated = content.slice(0, idx) + `import Link from "next/link";${eol}` + content.slice(idx);
  return { content: updated, added: true };
}

function buildBlogCallout(item, indent, eol) {
  const lines = [
    `${indent}{/* ${MARKER}:blog-to-tool */}`,
    `${indent}<div className="not-prose my-8 rounded-xl border border-[#DAA745]/40 bg-[#1C1F26] p-6 text-[#F2F0ED] shadow-sm">`,
    `${indent}  <div className="text-xs font-semibold uppercase tracking-wider text-[#DAA745] mb-1.5">${item.eyebrow}</div>`,
    `${indent}  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">`,
    `${indent}    <div>`,
    `${indent}      <h3 className="text-lg font-bold text-[#F2F0ED] m-0">${item.title}</h3>`,
    `${indent}      <p className="mt-1.5 text-sm text-[#8B95A5] leading-relaxed m-0">${item.desc}</p>`,
    `${indent}    </div>`,
    `${indent}    <Link href="${item.toolHref}" className="shrink-0 inline-flex items-center justify-center rounded-lg bg-[#DAA745] px-5 py-2.5 text-sm font-semibold text-[#1C1F26] hover:bg-[#e5b85c] transition-colors no-underline">`,
    `${indent}      ${item.cta} &rarr;`,
    `${indent}    </Link>`,
    `${indent}  </div>`,
    `${indent}</div>`,
  ];
  return lines.join(eol) + eol + eol;
}

function buildProductSection(cfg, eol) {
  const isDark = cfg.theme === "dark";
  const isSlate = cfg.theme === "slate-light";

  const secClass = isDark
    ? "border-t border-[#3A4250]/40 bg-[#1C1F26] py-14"
    : isSlate
      ? "border-t border-slate-200 bg-slate-50 py-14"
      : "border-t border-black/5 bg-white py-14";

  const h2Class = isDark
    ? "text-2xl font-bold text-[#F2F0ED] tracking-tight"
    : isSlate
      ? "text-2xl font-bold text-slate-900 tracking-tight"
      : "font-display text-2xl font-bold text-brand-dark tracking-tight";

  const subClass = isDark
    ? "mt-2 text-sm text-[#8B95A5] max-w-2xl"
    : isSlate
      ? "mt-2 text-sm text-slate-600 max-w-2xl"
      : "mt-2 text-sm text-brand-muted max-w-2xl";

  const cardClass = isDark
    ? "group rounded-xl border border-[#3A4250]/50 bg-[#3A4250]/15 p-5 hover:border-[#DAA745]/60 transition-colors"
    : isSlate
      ? "group rounded-xl border border-slate-200 bg-white p-5 hover:border-amber-500/70 hover:shadow-sm transition-all"
      : "group rounded-xl border border-black/10 bg-brand-lighter/60 p-5 hover:border-brand-accent/60 hover:bg-white transition-all";

  const tagClass = isDark
    ? "text-xs font-semibold uppercase tracking-wider text-[#DAA745]"
    : isSlate
      ? "text-xs font-semibold uppercase tracking-wider text-amber-700"
      : "text-xs font-semibold uppercase tracking-wider text-brand-accent";

  const titleClass = isDark
    ? "mt-1.5 text-base font-semibold text-[#F2F0ED] group-hover:text-[#DAA745] transition-colors"
    : isSlate
      ? "mt-1.5 text-base font-semibold text-slate-900 group-hover:text-amber-700 transition-colors"
      : "mt-1.5 font-display text-base font-semibold text-brand-dark group-hover:text-brand-accent transition-colors";

  const descClass = isDark
    ? "mt-1.5 text-xs text-[#8B95A5] leading-relaxed"
    : isSlate
      ? "mt-1.5 text-xs text-slate-600 leading-relaxed"
      : "mt-1.5 text-xs text-brand-muted leading-relaxed";

  const gridCols = cfg.items.length === 3
    ? "grid-cols-1 md:grid-cols-3"
    : cfg.items.length === 4
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";

  const cards = cfg.items.map((it) => [
    `            <Link href="${it.href}" className="${cardClass}">`,
    `              <div className="${tagClass}">${it.tag}</div>`,
    `              <h3 className="${titleClass}">${it.title}</h3>`,
    `              <p className="${descClass}">${it.desc}</p>`,
    `            </Link>`,
  ].join(eol)).join(eol);

  return [
    `        {/* ${MARKER}:product-hub */}`,
    `        <section className="${secClass}">`,
    `          <div className="max-w-7xl mx-auto px-6 md:px-12">`,
    `            <h2 className="${h2Class}">${cfg.heading}</h2>`,
    `            <p className="${subClass}">${cfg.subtitle}</p>`,
    `            <div className="mt-6 grid ${gridCols} gap-4">`,
    cards,
    `            </div>`,
    `          </div>`,
    `        </section>`,
  ].join(eol) + eol;
}

function buildToolGuidesSection(cfg, eol) {
  const cards = cfg.items.map((it) => [
    `            <Link href="${it.href}" className="rounded-lg border border-[#3A4250]/40 bg-[#3A4250]/15 p-4 hover:border-[#DAA745]/60 transition-colors">`,
    `              <div className="text-xs text-[#DAA745] uppercase tracking-wider mb-1">${it.tag}</div>`,
    `              <div className="text-base font-semibold text-[#F2F0ED]">${it.title}</div>`,
    `              <p className="mt-1 text-xs text-[#8B95A5] leading-relaxed">${it.desc}</p>`,
    `            </Link>`,
  ].join(eol)).join(eol);

  return [
    `      {/* ${MARKER}:tool-to-blog */}`,
    `      <section className="border-t border-[#3A4250]/30 py-10">`,
    `        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">`,
    `          <h2 className="text-lg font-bold text-[#F2F0ED] mb-4">${cfg.heading}</h2>`,
    `          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">`,
    cards,
    `          </div>`,
    `        </div>`,
    `      </section>`,
  ].join(eol) + eol;
}

function writeFileSafe(filePath, original, updated) {
  if (DRY_RUN) return;
  const bakPath = `${filePath}.bak`;
  if (!fs.existsSync(bakPath)) {
    fs.writeFileSync(bakPath, original, "utf8");
  }
  fs.writeFileSync(filePath, updated, "utf8");
}

let updatedCount = 0;
let skippedCount = 0;
let errorCount = 0;

console.log(`=== ${MARKER} (${DRY_RUN ? "DRY-RUN" : "LIVE"}) ===`);

// 1. Patch 11 Blog pages
for (const item of BLOG_TOOL_PATCHES) {
  if (!fs.existsSync(item.file)) {
    console.error(`[ERROR] Missing file: ${item.file}`);
    errorCount++;
    continue;
  }
  const original = fs.readFileSync(item.file, "utf8");
  if (original.includes(MARKER)) {
    console.log(`[SKIP] Already patched: ${item.file}`);
    skippedCount++;
    continue;
  }
  const eol = detectEol(original);
  const faqMatch = original.match(/^([ \t]*)<FAQ\b/m);
  if (!faqMatch) {
    console.error(`[ERROR] <FAQ anchor not found in ${item.file}`);
    errorCount++;
    continue;
  }
  const indent = faqMatch[1] || "        ";
  const block = buildBlogCallout(item, indent, eol);
  let next = original.slice(0, faqMatch.index) + block + original.slice(faqMatch.index);
  const linkRes = ensureLinkImport(next, eol);
  next = linkRes.content;
  writeFileSafe(item.file, original, next);
  console.log(`[OK] Blog -> Tool: ${item.file} -> ${item.toolHref}${linkRes.added ? " (+Link import)" : ""}`);
  updatedCount++;
}

// 2. Patch 7 Product pages
for (const cfg of PRODUCT_SECTIONS) {
  if (!fs.existsSync(cfg.file)) {
    console.error(`[ERROR] Missing file: ${cfg.file}`);
    errorCount++;
    continue;
  }
  const original = fs.readFileSync(cfg.file, "utf8");
  if (original.includes(MARKER)) {
    console.log(`[SKIP] Already patched: ${cfg.file}`);
    skippedCount++;
    continue;
  }
  const eol = detectEol(original);
  const idx = original.lastIndexOf(cfg.anchor);
  if (idx < 0) {
    console.error(`[ERROR] Anchor "${cfg.anchor}" not found in ${cfg.file}`);
    errorCount++;
    continue;
  }
  const lineStart = original.lastIndexOf("\n", idx) + 1;
  const block = buildProductSection(cfg, eol);
  let next = original.slice(0, lineStart) + block + original.slice(lineStart);
  const linkRes = ensureLinkImport(next, eol);
  next = linkRes.content;
  writeFileSafe(cfg.file, original, next);
  console.log(`[OK] Product Hub: ${cfg.file} (+${cfg.items.length} links)${linkRes.added ? " (+Link import)" : ""}`);
  updatedCount++;
}

// 3. Patch 1 Tool page
{
  const cfg = TOOL_GUIDES_SECTION;
  if (!fs.existsSync(cfg.file)) {
    console.error(`[ERROR] Missing file: ${cfg.file}`);
    errorCount++;
  } else {
    const original = fs.readFileSync(cfg.file, "utf8");
    if (original.includes(MARKER)) {
      console.log(`[SKIP] Already patched: ${cfg.file}`);
      skippedCount++;
    } else {
      const eol = detectEol(original);
      const idx = original.lastIndexOf(cfg.anchor);
      if (idx < 0) {
        console.error(`[ERROR] Anchor "${cfg.anchor}" not found in ${cfg.file}`);
        errorCount++;
      } else {
        const lineStart = original.lastIndexOf("\n", idx) + 1;
        const block = buildToolGuidesSection(cfg, eol);
        let next = original.slice(0, lineStart) + block + original.slice(lineStart);
        const linkRes = ensureLinkImport(next, eol);
        next = linkRes.content;
        writeFileSafe(cfg.file, original, next);
        console.log(`[OK] Tool -> Blogs: ${cfg.file} (+${cfg.items.length} guides)`);
        updatedCount++;
      }
    }
  }
}

console.log(`\nSummary: updated=${updatedCount}, skipped=${skippedCount}, errors=${errorCount}`);
if (errorCount > 0) process.exit(1);
