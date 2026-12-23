import fs from "fs";
import path from "path";

const ROOT = process.cwd();
const EDIT_DIR = path.join(ROOT, "edit");
const DRY_RUN = process.argv.includes("--dry-run");
const MARKER = "SG-ART45-LAMINATED-PILLAR-V1";
const SLUG = "laminated-glass-complete-guide";

function log(msg) {
  console.log((DRY_RUN ? "[DRY-RUN] " : "") + msg);
}

function ensureDir(dirPath) {
  if (!DRY_RUN && !fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

function writeWithBackup(targetPath, content) {
  const rel = path.relative(ROOT, targetPath);
  if (fs.existsSync(targetPath)) {
    const existing = fs.readFileSync(targetPath, "utf8");
    if (existing === content) {
      log("[SKIP]    " + rel + " (already identical)");
      return;
    }
    if (DRY_RUN) {
      log("[WOULD UPDATE] " + rel);
      return;
    }
    const bak = targetPath + ".bak";
    if (!fs.existsSync(bak)) {
      fs.writeFileSync(bak, existing, "utf8");
      log("[BACKUP]  " + path.relative(ROOT, bak));
    }
    fs.writeFileSync(targetPath, content, "utf8");
    log("[UPDATED] " + rel);
  } else {
    if (DRY_RUN) {
      log("[WOULD CREATE] " + rel);
      return;
    }
    ensureDir(path.dirname(targetPath));
    fs.writeFileSync(targetPath, content, "utf8");
    log("[CREATED] " + rel);
  }
}

function copyTemplate(tplName, destRelPath) {
  const srcPath = path.join(EDIT_DIR, tplName);
  if (!fs.existsSync(srcPath)) {
    throw new Error("Missing template in edit/: " + tplName);
  }
  writeWithBackup(path.join(ROOT, destRelPath), fs.readFileSync(srcPath, "utf8"));
}

function copyHeroImage() {
  const dest = path.join(ROOT, "public/images/blog/laminated-glass-complete-guide-hero.jpg");
  const candidates = [
    path.join(EDIT_DIR, "laminated-glass-complete-guide-hero.jpg"),
    path.join(EDIT_DIR, "laminated-glass-complete-guide-hero.jpeg"),
    path.join(EDIT_DIR, "laminated-glass-complete-guide-hero.png"),
  ];
  const found = candidates.find((p) => fs.existsSync(p));
  if (found) {
    if (DRY_RUN) {
      log("[WOULD COPY] " + path.relative(ROOT, found) + " -> public/images/blog/laminated-glass-complete-guide-hero.jpg");
    } else {
      ensureDir(path.dirname(dest));
      fs.copyFileSync(found, dest);
      log("[COPIED]  " + path.relative(ROOT, found) + " -> public/images/blog/laminated-glass-complete-guide-hero.jpg");
    }
  } else if (fs.existsSync(dest)) {
    log("[SKIP]    public/images/blog/laminated-glass-complete-guide-hero.jpg (already exists)");
  } else {
    log("[WARN]    edit/laminated-glass-complete-guide-hero.jpg not found! Save the generated 16:9 hero image before pushing.");
  }
}

function patchBlogRegistry() {
  const rel = "src/lib/blog-registry.ts";
  const full = path.join(ROOT, rel);
  const src = fs.readFileSync(full, "utf8");
  if (src.includes('"' + SLUG + '"') || src.includes("'" + SLUG + "'")) {
    log("[SKIP]    " + rel + " (" + SLUG + " already registered)");
    return;
  }
  const eol = src.includes("\r\n") ? "\r\n" : "\n";
  const closeRe = /(\r?\n)\];[ \t]*((?:\r?\n)+[ \t]*(?:\/\/|\/\*\*|export\s+function|function))/;
  if (!closeRe.test(src)) {
    throw new Error("Could not locate blogArticles array closing anchor in " + rel);
  }

  const entry = [
    "  {",
    '    slug: "laminated-glass-complete-guide",',
    '    title: "Laminated Glass Complete Guide: Interlayers, Standards & 2026 Specs",',
    '    excerpt: "Complete architectural guide to laminated safety glass: PVB vs. Acoustic PVB vs. SGP vs. EVA interlayers, post-breakage codes, 3.3 m x 15 m Wuhan autoclave limits, and 2026 FOB pricing.",',
    '    targetKeyword: "laminated glass",',
    '    secondaryKeywords: ["architectural laminated glass", "laminated safety glass guide", "pvb vs sgp laminated glass", "laminated glass specifications"],',
    "    searchKeywords: [",
    '      "laminated glass",',
    '      "laminated safety glass",',
    '      "architectural laminated glass",',
    '      "PVB laminated glass",',
    '      "SGP structural glass",',
    '      "acoustic laminated glass",',
    '      "PVB",',
    '      "SGP",',
    '      "EVA",',
    '      "EN 14449",',
    '      "GB 15763.3",',
    '      "\\u5939\\u80f6\\u73bb\\u7483",',
    '      "\\u5939\\u5c42\\u5b89\\u5168\\u73bb\\u7483",',
    "    ],",
    '    publishDate: "2026-12-22",',
    '    updatedDate: "2026-12-22",',
    '    category: "Product Knowledge" as const,',
    '    tags: ["laminated glass", "PVB", "SGP", "safety glass", "curtain wall", "jumbo glass"],',
    '    heroImage: "/images/blog/laminated-glass-complete-guide-hero.jpg",',
    '    heroImageAlt: "Cross-section samples of architectural laminated safety glass showing clear PVB and structural SGP interlayers with polished edges",',
    '    heroImagePrompt: "Macro architectural engineering photograph of three thick laminated safety glass cross-section samples standing vertically on a dark matte charcoal slate table, clearly showing multi-ply glass sheets bonded by transparent PVB and crystal-clear structural SGP interlayers with precision polished edges, warm amber rim lighting against a dark industrial workshop background, shallow depth of field, photorealistic documentary catalog style, no text, no numbers, no watermarks",',
    "    author: DEFAULT_AUTHOR,",
    '    reviewedBy: { name: "Albar", title: "Technical Lead" },',
    '    relatedProductSlugs: ["laminated-glass", "jumbo-glass", "insulated-glass"],',
    '    articleType: "technical" as const,',
    '    cluster: "product" as const,',
    "    isPillar: true,",
    "    readingTime: 14,",
    "    featured: true,",
    "  },",
  ].join(eol);

  const patched = src.replace(closeRe, "$1" + entry + "$1];$2");
  writeWithBackup(full, patched);
}

function patchBlogClusters() {
  const rel = "src/lib/blog-clusters.ts";
  const full = path.join(ROOT, rel);
  const src = fs.readFileSync(full, "utf8");
  if (src.includes('"' + SLUG + '"')) {
    log("[SKIP]    " + rel + " (" + SLUG + " cluster already registered)");
    return;
  }
  const eol = src.includes("\r\n") ? "\r\n" : "\n";
  const closeRe = /(\r?\n\};)(\r?\n+\/\*\* Returns the published spoke)/;
  if (!closeRe.test(src)) {
    throw new Error("Could not locate TOPIC_CLUSTERS closing anchor in " + rel);
  }
  const block = [
    "",
    "  // ---- Laminated Glass cluster (Pillar = article #45, " + MARKER + ") ----",
    '  "laminated-glass-complete-guide": [',
    '    "how-is-laminated-glass-made",',
    '    "laminated-glass-thickness",',
    '    "sgp-vs-pvb-interlayer-cost",',
    '    "acoustic-laminated-glass-guide",',
    '    "laminated-glass-cost",',
    '    "curved-laminated-glass-guide",',
    '    "tempered-glass-vs-laminated-glass",',
    '    "insulated-glass-vs-laminated-glass",',
    "  ],",
  ].join(eol);

  const patched = src.replace(closeRe, eol + block + "$1$2");
  writeWithBackup(full, patched);
}

function patchSpokeRecipLinks() {
  const spokes = [
    {
      slug: "how-is-laminated-glass-made",
      anchorText: "Laminated Glass Complete Specification Guide (PVB, SGP, Codes & 2026 Specs)",
      lead: "Planning a full project submittal beyond autoclave manufacturing? Start from our pillar",
    },
    {
      slug: "sgp-vs-pvb-interlayer-cost",
      anchorText: "Complete Architectural Laminated Glass Guide",
      lead: "Need the full engineering picture across interlayers, acoustic ratings, and 3.3 m x 15 m autoclave limits? See our",
    },
    {
      slug: "acoustic-laminated-glass-guide",
      anchorText: "Laminated Glass Complete Guide (Interlayers, Standards & Jumbo Limits)",
      lead: "Specifying laminated glazing across multiple zones beyond acoustic control? Review our",
    },
    {
      slug: "laminated-glass-thickness",
      anchorText: "Laminated Safety Glass Complete Guide",
      lead: "Want to compare interlayer selection, moisture protection, and 2026 FOB pricing side by side? Explore our",
    },
    {
      slug: "laminated-glass-cost",
      anchorText: "Complete Guide to Architectural Laminated Glass",
      lead: "Comparing technical performance, SGP vs. PVB edge durability, and building codes alongside budget? Read our",
    },
    {
      slug: "curved-laminated-glass-guide",
      anchorText: "Architectural Laminated Glass Pillar Guide",
      lead: "Coordinating curved feature glass with flat laminated facades and skylights? Check our",
    },
  ];

  for (const sp of spokes) {
    const rel = "src/app/blog/" + sp.slug + "/page.tsx";
    const full = path.join(ROOT, rel);
    if (!fs.existsSync(full)) {
      log("[WARN]    Missing spoke: " + rel);
      continue;
    }
    const src = fs.readFileSync(full, "utf8");
    if (src.includes(MARKER) || src.includes("/blog/" + SLUG)) {
      log("[SKIP]    " + rel + " (already links to pillar)");
      continue;
    }
    const eol = src.includes("\r\n") ? "\r\n" : "\n";
    const faqMatch = src.match(/^([ \t]*)<FAQ\b/m);
    if (!faqMatch) {
      log("[WARN]    <FAQ anchor not found in " + rel);
      continue;
    }
    const ind = faqMatch[1] || "        ";
    const callout = [
      ind + "{/* " + MARKER + " */}",
      ind + '<div className="not-prose my-8 rounded-xl border border-[#DAA745]/40 bg-[#1B212C] p-5 text-[#F2F0ED]">',
      ind + '  <div className="text-xs font-semibold uppercase tracking-wider text-[#DAA745]">Laminated Glass Topic Pillar</div>',
      ind + '  <p className="mt-1.5 text-sm text-[#CBD5E1] m-0">',
      ind + "    " + sp.lead + '{" "}',
      ind + '    <Link href="/blog/' + SLUG + '" className="font-semibold text-[#DAA745] underline hover:text-[#e5b85c]">',
      ind + "      " + sp.anchorText,
      ind + '    </Link>{" "}',
      ind + "    for interactive interlayer sizing, climate rules, and export compliance.",
      ind + "  </p>",
      ind + "</div>",
      "",
    ].join(eol);

    const patched = src.slice(0, faqMatch.index) + callout + src.slice(faqMatch.index);
    writeWithBackup(full, patched);
  }
}

function main() {
  log("=== Deploying Article #45 Pillar: " + SLUG + " (" + MARKER + ") ===");
  copyHeroImage();
  copyTemplate("LaminatedGlassSelector.tsx.txt", "src/components/blog/article-45/LaminatedGlassSelector.tsx");
  copyTemplate("LaminatedAnatomySVG.tsx.txt", "src/components/blog/article-45/LaminatedAnatomySVG.tsx");
  copyTemplate("LaminatedInterlayerMatrix.tsx.txt", "src/components/blog/article-45/LaminatedInterlayerMatrix.tsx");
  copyTemplate("page-article-45-laminated-glass-complete-guide.tsx.txt", "src/app/blog/" + SLUG + "/page.tsx");
  patchBlogRegistry();
  patchBlogClusters();
  patchSpokeRecipLinks();
  log("=== Done! Run `npm run build` next to verify clean build. ===");
}

main();
