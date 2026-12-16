import fs from "fs";
import path from "path";

const ROOT = process.cwd();
const EDIT_DIR = path.join(ROOT, "edit");
const DRY_RUN = process.argv.includes("--dry-run");
const SLUG = "curved-glass-cost";
const MARKER = "SG-ART42-RECIP-V1";

function log(msg) {
  console.log((DRY_RUN ? "[DRY-RUN] " : "") + msg);
}

function writeWithBackup(targetPath, content) {
  const rel = path.relative(ROOT, targetPath);
  const exists = fs.existsSync(targetPath);
  if (DRY_RUN) {
    log((exists ? "[WOULD UPDATE] " : "[WOULD CREATE] ") + rel);
    return;
  }
  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  if (exists) {
    const bakPath = targetPath + ".bak";
    if (!fs.existsSync(bakPath)) {
      fs.writeFileSync(bakPath, fs.readFileSync(targetPath));
    }
  }
  fs.writeFileSync(targetPath, content, "utf8");
  log((exists ? "[UPDATED] " : "[CREATED] ") + rel);
}

function copyTemplate(srcName, destRel) {
  const srcPath = path.join(EDIT_DIR, srcName);
  if (!fs.existsSync(srcPath)) {
    throw new Error("Missing template in edit/: " + srcName);
  }
  const destPath = path.join(ROOT, destRel);
  const content = fs.readFileSync(srcPath, "utf8");
  writeWithBackup(destPath, content);
}

async function handleHeroImage() {
  const destPath = path.join(ROOT, "public", "images", "blog", SLUG + "-hero.webp");
  const candidates = [
    SLUG + "-hero.webp",
    SLUG + "-hero.png",
    SLUG + "-hero.jpg",
    SLUG + "-hero.jpeg",
  ];
  let found = null;
  for (const name of candidates) {
    const p = path.join(EDIT_DIR, name);
    if (fs.existsSync(p)) {
      found = p;
      break;
    }
  }
  if (!found) {
    log("[NOTE] No Hero image found in edit/ (" + candidates.join(" / ") + "). Save it in edit/ and re-run to auto-convert/copy.");
    return;
  }
  const ext = path.extname(found).toLowerCase();
  if (DRY_RUN) {
    log("[WOULD PROCESS HERO] " + path.relative(ROOT, found) + " -> " + path.relative(ROOT, destPath));
    return;
  }
  fs.mkdirSync(path.dirname(destPath), { recursive: true });
  if (ext === ".webp") {
    fs.copyFileSync(found, destPath);
    log("[COPIED HERO] " + path.relative(ROOT, found) + " -> " + path.relative(ROOT, destPath));
  } else {
    const sharpMod = await import("sharp");
    const sharp = sharpMod.default || sharpMod;
    await sharp(found)
      .resize(1600, 900, { fit: "cover", position: "center" })
      .webp({ quality: 85 })
      .toFile(destPath);
    const kb = (fs.statSync(destPath).size / 1024).toFixed(1);
    log("[CONVERTED HERO] " + path.relative(ROOT, found) + " -> " + path.relative(ROOT, destPath) + " (" + kb + " KB)");
  }
}

function registerArticle() {
  const regPath = path.join(ROOT, "src", "lib", "blog-registry.ts");
  let reg = fs.readFileSync(regPath, "utf8");
  const EOL = reg.includes("\r\n") ? "\r\n" : "\n";

  if (
    reg.includes('slug: "' + SLUG + '"') ||
    reg.includes("slug: '" + SLUG + "'")
  ) {
    log("[SKIP] Article #42 already registered in src/lib/blog-registry.ts");
    return;
  }

  const entryLines = [
    "  {",
    '    slug: "curved-glass-cost",',
    '    title: "Curved Glass Cost (2026): FOB Pricing, Mold Fees & Sea Freight",',
    '    excerpt: "2026 factory pricing guide to curved glass cost per m2: monolithic curved tempered, curved laminated, Low-E IGU, hot-bent steel mold fees, tight-radius surcharges, and 20ft container landed rates to Middle East, ASEAN & LATAM.",',
    '    targetKeyword: "curved glass cost",',
    "    secondaryKeywords: [",
    '      "bent glass cost",',
    '      "curved tempered glass price",',
    '      "curved glass mold cost",',
    '      "curved laminated glass cost",',
    '      "bent glass price per square meter",',
    "    ],",
    "    searchKeywords: [",
    '      "curved glass cost",',
    '      "curved glass price",',
    '      "bent glass cost",',
    '      "curved tempered glass price",',
    '      "curved laminated glass price",',
    '      "curved glass mold fee",',
    '      "hot bent glass cost",',
    '      "curved glass container shipping",',
    '      "FOB curved glass China",',
    '      "\\u5f2f\\u94a2\\u73bb\\u7483\\u4ef7\\u683c",',
    '      "\\u5f2f\\u66f2\\u73bb\\u7483\\u6210\\u672c",',
    '      "\\u70ed\\u5f2f\\u73bb\\u7483\\u6a21\\u5177\\u8d39",',
    "    ],",
    '    publishDate: "2026-12-16",',
    '    updatedDate: "2026-12-16",',
    '    category: "Buyer Guide" as const,',
    '    tags: ["curved glass", "cost", "pricing", "mold fees", "FOB China", "export"],',
    '    heroImage: "/images/blog/curved-glass-cost-hero.webp",',
    '    heroImageAlt: "Three single-axis curved tempered safety glass panels nested inside a reinforced custom wooden export crate with cork pads inside a Wuhan glass factory",',
    '    heroImagePrompt: "Editorial architectural factory documentary photograph of three large single-axis curved tempered safety glass panels neatly nested inside a reinforced wooden export crate with protective cork pads and timber curved supports inside a modern industrial glass workshop, warm golden amber rim lighting catching the crisp polished curved glass edges and cool steel-blue reflections against a softly blurred dark charcoal-navy factory floor with a steel bending furnace in the background, 50mm architectural lens, shallow depth of field, ultra-sharp glass edges, no text, no labels, no numbers, no logos, no watermarks, no people.",',
    "    author: DEFAULT_AUTHOR,",
    '    reviewedBy: { name: "Albar", title: "Technical Lead" },',
    '    articleType: "buyer-guide" as const,',
    '    cluster: "buyer-guide" as const,',
    '    relatedProductSlugs: ["curved-tempered-glass", "laminated-glass", "tempered-glass"],',
    "    readingTime: 13,",
    "    changelog: [",
    "      {",
    '        date: "2026-12-16",',
    '        note: "Initial publication with 2026 FOB Wuhan curved glass pricing matrix, mold amortization SVG, interactive landed-cost calculator (Middle East/ASEAN/LATAM), and value-engineering checklist.",',
    "      },",
    "    ],",
    "  },",
  ];
  const entry = entryLines.join(EOL);

  const anchorRe = /(\r?\n\];\r?\n\r?\n(?:\/\/ ---- Utility functions|export function|\/\*\*))/;
  if (!anchorRe.test(reg)) {
    console.error("TAIL 400 CHARS:\n" + reg.slice(-400));
    throw new Error("Could not find closing ]; anchor in src/lib/blog-registry.ts");
  }
  reg = reg.replace(anchorRe, EOL + entry + "$1");
  writeWithBackup(regPath, reg);
}

function patchReciprocalLinks() {
  const targets = [
    {
      slug: "curved-laminated-glass-guide",
      heading: "Budgeting a Curved Glass Package?",
      body: "See 2026 FOB Wuhan unit pricing for monolithic curved tempered, curved laminated, and hot-bent glass (including per-radius mold fees, contoured export crating, and Middle East/ASEAN/LATAM landed freight) in our ",
      linkText: "2026 Curved Glass Cost & Mold Fee Guide",
    },
    {
      slug: "curved-glass-vs-flat-glass",
      heading: "Need Exact 2026 Curved Glass Pricing & Container Freight Math?",
      body: "Compare monolithic curved tempered, curved laminated, and hot-bent mold fees alongside real 20-foot container fill loss and landed rates in our ",
      linkText: "Curved Glass Cost Breakdown (FOB Wuhan & Landed)",
    },
    {
      slug: "laminated-glass-cost",
      heading: "Quoting Curved Laminated or Bent Facade Panels?",
      body: "Curved assemblies add per-radius tooling, tight-curve surcharges, and contoured export crates on top of flat FOB rates. Model total landed spend in our ",
      linkText: "2026 Curved Glass Cost & Landed Budget Guide",
    },
    {
      slug: "how-to-import-glass-from-china",
      heading: "Importing Curved Glass? Watch the 20' GP Fill Penalty",
      body: "Curved plywood crates reduce 20-foot container payload from ~19 MT down to 9-13 MT and add per-radius setup fees. Check full FOB and landed numbers in our ",
      linkText: "Curved Glass Cost & Export Shipping Guide",
    },
  ];

  for (const t of targets) {
    const filePath = path.join(ROOT, "src", "app", "blog", t.slug, "page.tsx");
    if (!fs.existsSync(filePath)) {
      log("[WARN] Missing target: " + filePath);
      continue;
    }
    let content = fs.readFileSync(filePath, "utf8");
    const EOL = content.includes("\r\n") ? "\r\n" : "\n";

    if (content.includes(MARKER)) {
      log("[SKIP] " + t.slug + " already has " + MARKER);
      continue;
    }

    // Broad Link import check (compatible with LocalizedLink and next/link)
    if (!/import\s+Link\s+from\s+/.test(content)) {
      content = 'import Link from "next/link";' + EOL + content;
    }

    const block = [
      "        {/* " + MARKER + " */}",
      '        <div className="my-8 rounded-xl border border-[#DAA745]/30 bg-[#1B222C] p-5">',
      '          <p className="text-xs font-semibold uppercase tracking-wider text-[#DAA745] mb-1">',
      "            Related Curved Pricing Guide",
      "          </p>",
      '          <p className="text-sm text-[#F2F0ED] font-semibold mb-1.5">' + t.heading + "</p>",
      '          <p className="text-sm text-[#8B95A5] leading-relaxed m-0">',
      "            " + t.body,
      '            <Link href="/blog/' + SLUG + '" className="text-[#DAA745] underline hover:text-[#e8b95b]">',
      "              " + t.linkText,
      "            </Link>",
      "            .",
      "          </p>",
      "        </div>",
      "",
    ].join(EOL);

    const faqIdx = content.search(/<FAQ\b/);
    if (faqIdx === -1) {
      log("[WARN] No <FAQ anchor found in " + t.slug);
      continue;
    }
    const lineStart = content.lastIndexOf("\n", faqIdx) + 1;
    content = content.slice(0, lineStart) + block + EOL + content.slice(lineStart);
    writeWithBackup(filePath, content);
  }
}

async function main() {
  log("=== Deploying Article #42 (" + SLUG + ") ===");
  copyTemplate(
    "CurvedCostEstimator.tsx.txt",
    "src/components/blog/article-42/CurvedCostEstimator.tsx"
  );
  copyTemplate(
    "MoldAmortizationSVG.tsx.txt",
    "src/components/blog/article-42/MoldAmortizationSVG.tsx"
  );
  copyTemplate(
    "CurvedBudgetOptimizer.tsx.txt",
    "src/components/blog/article-42/CurvedBudgetOptimizer.tsx"
  );
  copyTemplate(
    "page-curved-glass-cost.tsx.txt",
    "src/app/blog/curved-glass-cost/page.tsx"
  );
  await handleHeroImage();
  registerArticle();
  patchReciprocalLinks();
  log("=== Done ===");
}

main().catch((err) => {
  console.error("[ERROR]", err);
  process.exit(1);
});
