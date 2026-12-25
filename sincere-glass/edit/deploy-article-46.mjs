import fs from "fs";
import path from "path";

const ROOT = process.cwd();
const EDIT_DIR = path.join(ROOT, "edit");
const DRY_RUN = process.argv.includes("--dry-run");
const MARKER = "SG-ART46-MIDDLE-EAST-IMPORT-V1";
const SLUG = "importing-architectural-glass-from-china-to-middle-east";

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
  const dest = path.join(ROOT, "public/images/blog/" + SLUG + "-hero.jpg");
  const candidates = [
    path.join(EDIT_DIR, SLUG + "-hero.jpg"),
    path.join(EDIT_DIR, SLUG + "-hero.jpeg"),
    path.join(EDIT_DIR, SLUG + "-hero.png"),
  ];
  const found = candidates.find((p) => fs.existsSync(p));
  if (found) {
    if (DRY_RUN) {
      log("[WOULD COPY] " + path.relative(ROOT, found) + " -> public/images/blog/" + SLUG + "-hero.jpg");
    } else {
      ensureDir(path.dirname(dest));
      fs.copyFileSync(found, dest);
      log("[COPIED]  " + path.relative(ROOT, found) + " -> public/images/blog/" + SLUG + "-hero.jpg");
    }
  } else if (fs.existsSync(dest)) {
    log("[SKIP]    public/images/blog/" + SLUG + "-hero.jpg (already exists)");
  } else {
    log("[WARN]    edit/" + SLUG + "-hero.jpg not found! Save the generated 16:9 hero image into edit/ before pushing.");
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
    '    slug: "' + SLUG + '",',
    '    title: "Importing Architectural Glass from China to the Middle East (2026 GCC Guide)",',
    '    excerpt: "Complete B2B guide to importing architectural glass from China to UAE, Saudi Arabia, Qatar, and Oman: SABER/SASO clearance, 5% GCC duty & VAT, Jebel Ali/Dammam landed costs, and 50 C Gulf glass specs.",',
    '    targetKeyword: "import architectural glass from china to middle east",',
    '    secondaryKeywords: ["import glass from china to uae", "import glass from china to saudi arabia", "saber saso architectural glass china", "jebel ali glass shipping"],',
    "    searchKeywords: [",
    '      "import architectural glass from china to middle east",',
    '      "import glass from china to uae",',
    '      "import glass from china to saudi arabia",',
    '      "SABER",',
    '      "SASO",',
    '      "Jebel Ali glass shipping",',
    '      "Dammam glass import",',
    '      "GCC architectural glass",',
    '      "Dubai glass supplier China",',
    '      "Middle East Low-E glass",',
    '      "\\u4e2d\\u4e1c\\u73bb\\u7483\\u8fdb\\u53e3",',
    '      "\\u6c99\\u7279SABER\\u73bb\\u7483",',
    "    ],",
    '    publishDate: "2026-12-24",',
    '    updatedDate: "2026-12-24",',
    '    category: "Sourcing & Procurement" as const,',
    '    tags: ["Middle East", "UAE", "Saudi Arabia", "SABER", "GCC import", "Low-E glass", "container shipping"],',
    '    heroImage: "/images/blog/' + SLUG + '-hero.jpg",',
    '    heroImageAlt: "Export plywood crates and steel A-frames packed with architectural solar-control Low-E and laminated safety glass by Sincere Glass Wuhan ready for shipping to Middle East GCC ports",',
    '    heroImagePrompt: "Editorial industrial photograph of architectural solar-control Low-E and laminated safety glass panels securely packed in heavy-duty export plywood crates and steel A-frames ready for maritime container loading at golden hour, warm desert-gold sunlight reflecting off polished glass edges, sleek modern Middle Eastern glass tower skyline softly out of focus in the background, photorealistic B2B documentary style, crisp depth of field, no text, no logos, no numbers, no watermarks",',
    "    author: DEFAULT_AUTHOR,",
    '    reviewedBy: { name: "Albar", title: "Technical Lead" },',
    '    relatedProductSlugs: ["low-e-glass", "insulated-glass", "laminated-glass", "jumbo-glass"],',
    '    articleType: "buyer-guide" as const,',
    '    cluster: "buyer-guide" as const,',
    "    readingTime: 13,",
    "    featured: true,",
    "  },",
  ].join(eol);

  const patched = src.replace(closeRe, "$1" + entry + "$1];$2");
  writeWithBackup(full, patched);
}

function patchRecipLinks() {
  const targets = [
    {
      slug: "how-to-import-glass-from-china",
      anchorText: "Importing Architectural Glass from China to the Middle East (2026 GCC Guide)",
      lead: "Shipping specifically to Dubai (Jebel Ali), Saudi Arabia (Dammam/Jeddah), Qatar, or Oman? Use our regional playbook:",
    },
    {
      slug: "glass-shipping-container-loading-guide",
      anchorText: "Middle East GCC Glass Import, SABER & Landed Cost Guide",
      lead: "Planning 20'GP or 40' Open-Top glass shipments to Jebel Ali, Dammam, Doha, or Muscat? Check our",
    },
    {
      slug: "architectural-glass-supplier-china-vetting",
      anchorText: "China-to-Middle East Architectural Glass Import & SABER Compliance Guide",
      lead: "Evaluating Wuhan factories for UAE, Saudi, Qatar, or Oman commercial tenders? Read our",
    },
    {
      slug: "laminated-glass-cost",
      anchorText: "2026 Middle East GCC Glass Import & Jebel Ali / Dammam Landed Cost Guide",
      lead: "Need GCC customs duty (5%), Saudi VAT/SABER fees, and Gulf port freight added to your laminated glass budget? See our",
    },
    {
      slug: "tempered-low-e-glass",
      anchorText: "Importing Architectural Glass from China to the Middle East (Low-SHGC, HST & SABER Guide)",
      lead: "Sourcing tempered solar-control Low-E glass for 50 C Gulf facades in UAE, Saudi Arabia, Qatar, or Oman? Explore our",
    },
  ];

  for (const t of targets) {
    const rel = "src/app/blog/" + t.slug + "/page.tsx";
    const full = path.join(ROOT, rel);
    if (!fs.existsSync(full)) {
      log("[WARN]    Missing target: " + rel);
      continue;
    }
    const src = fs.readFileSync(full, "utf8");
    if (src.includes(MARKER) || src.includes("/blog/" + SLUG)) {
      log("[SKIP]    " + rel + " (already links to article #46)");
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
      ind + '  <div className="text-xs font-semibold uppercase tracking-wider text-[#DAA745]">Middle East GCC Buyer Guide</div>',
      ind + '  <p className="mt-1.5 text-sm text-[#CBD5E1] m-0">',
      ind + "    " + t.lead + '{" "}',
      ind + '    <Link href="/blog/' + SLUG + '" className="font-semibold text-[#DAA745] underline hover:text-[#e5b85c]">',
      ind + "      " + t.anchorText,
      ind + '    </Link>{" "}',
      ind + "    for port-by-port landed cost math, SABER/SASO workflows, and Gulf heat specs.",
      ind + "  </p>",
      ind + "</div>",
      "",
    ].join(eol);

    const patched = src.slice(0, faqMatch.index) + callout + src.slice(faqMatch.index);
    writeWithBackup(full, patched);
  }
}

function main() {
  log("=== Deploying Article #46: " + SLUG + " (" + MARKER + ") ===");
  copyHeroImage();
  copyTemplate("MiddleEastLandedCostCalculator.tsx.txt", "src/components/blog/article-46/MiddleEastLandedCostCalculator.tsx");
  copyTemplate("GccCustomsFlowSVG.tsx.txt", "src/components/blog/article-46/GccCustomsFlowSVG.tsx");
  copyTemplate("GulfClimateSpecMatrix.tsx.txt", "src/components/blog/article-46/GulfClimateSpecMatrix.tsx");
  copyTemplate(
    "page-article-46-importing-architectural-glass-from-china-to-middle-east.tsx.txt",
    "src/app/blog/" + SLUG + "/page.tsx"
  );
  patchBlogRegistry();
  patchRecipLinks();
  log("=== Done! Run `npm run build` next to verify clean build. ===");
}

main();
