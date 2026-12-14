import fs from "fs";
import path from "path";

const ROOT = process.cwd();
const EDIT_DIR = path.join(ROOT, "edit");
const DRY_RUN = process.argv.includes("--dry-run");
const SLUG = "curved-laminated-glass-guide";
const MARKER = "SG-ART41-RECIP-V1";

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
    log("[NOTE] No Hero image found in edit/ (" + candidates.join(" / ") + "). Drop it in edit/ and re-run to auto-convert/copy.");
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
    log("[SKIP] Article #41 already registered in src/lib/blog-registry.ts");
    return;
  }

  const entryLines = [
    "  {",
    '    slug: "curved-laminated-glass-guide",',
    '    title: "Curved Laminated Glass Guide: Bent vs. Curved, Min Radius & Interlayers",',
    '    excerpt: "Engineering guide to curved laminated safety glass: bent vs. curved tempered processes, Wuhan Rmin 500mm envelope, nested outer-radius math, PVB vs. SGP vs. EVA selection, and commercial specs.",',
    '    targetKeyword: "curved laminated glass",',
    "    secondaryKeywords: [",
    '      "bent glass vs curved glass",',
    '      "bent laminated glass",',
    '      "curved safety glass",',
    '      "curved PVB laminated glass",',
    '      "curved SGP laminated glass",',
    "    ],",
    "    searchKeywords: [",
    '      "curved laminated glass",',
    '      "bent laminated glass",',
    '      "bent glass vs curved glass",',
    '      "curved tempered laminated",',
    '      "hot bent laminated glass",',
    '      "cold bent laminated glass",',
    '      "minimum bend radius",',
    '      "nested radius",',
    '      "curved PVB",',
    '      "curved SGP",',
    '      "curved balustrade glass",',
    '      "curved facade glass",',
    '      "\\u5f2f\\u5939\\u80f6\\u73bb\\u7483",',
    '      "\\u5f2f\\u94a2\\u5939\\u80f6",',
    '      "\\u70ed\\u5f2f\\u5939\\u80f6",',
    "    ],",
    '    publishDate: "2026-12-14",',
    '    updatedDate: "2026-12-14",',
    '    category: "Product Knowledge" as const,',
    '    tags: ["curved glass", "laminated glass", "PVB", "SGP", "bent glass", "facade"],',
    '    heroImage: "/images/blog/curved-laminated-glass-guide-hero.webp",',
    '    heroImageAlt: "Curved laminated safety glass sample standing upright on dark slate showing two bent glass plies bonded with a clear PVB interlayer",',
    '    heroImagePrompt: "Architectural studio macro photograph of a curved laminated safety glass panel standing upright on a dark matte charcoal slate surface, clearly showing two bent glass plies bonded by a translucent clear PVB interlayer along the smooth cylindrical curve, crisp polished edges catching warm golden amber rim lighting and cool steel-blue reflections against a dark navy-charcoal industrial workshop background, shallow depth of field, 85mm architectural lens, clean documentary catalog style, 16:9, no text, no labels, no numbers, no logos, no watermarks, no hands.",',
    "    author: DEFAULT_AUTHOR,",
    '    reviewedBy: { name: "Albar", title: "Technical Lead" },',
    '    articleType: "product" as const,',
    '    cluster: "product" as const,',
    '    relatedProductSlugs: ["curved-tempered-glass", "laminated-glass", "insulated-glass"],',
    "    readingTime: 12,",
    "    changelog: [",
    "      {",
    '        date: "2026-12-14",',
    '        note: "Initial publication with curved laminated feasibility & nested-radius calculator, 3-route SVG anatomy, and commercial spec matcher.",',
    "      },",
    "    ],",
    "  },",
  ];
  const entry = entryLines.join(EOL);

  // CRLF-tolerant anchor right before closing ]; of blogArticles array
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
      slug: "laminated-glass-cost",
      heading: "Planning Curved Laminated Glass?",
      body: "Curved laminated panels add CNC steel mold fees, nested outer-ply cutting, and thicker 1.52-2.28 mm PVB/SGP interlayers on top of flat FOB rates. Check feasibility, minimum bend radius (Rmin 500 mm at 6 mm), and bent vs. curved process trade-offs in our ",
      linkText: "Curved Laminated Glass Engineering & Spec Guide",
    },
    {
      slug: "laminated-glass-thickness",
      heading: "Specifying Curved Laminated Build-Ups?",
      body: "Unlike flat laminates where 0.76 mm PVB is common, curved tempered laminates need 1.52-2.28 mm PVB or 1.52 mm SGP to absorb +/-1.0 to +/-1.5 mm radius variance. Review minimum bend radii and nested outer-ply math in our ",
      linkText: "Curved Laminated Glass Guide",
    },
    {
      slug: "balustrade-glass-specification",
      heading: "Designing Curved Mall or Atrium Balustrades?",
      body: "Curved exposed-edge balustrades require matching-radius tempered plies, SGP moisture stability, and +/-3 mm base-shoe clearance. Verify Rmin limits and build-ups in our ",
      linkText: "Curved Laminated Glass Specification Guide",
    },
    {
      slug: "curtain-wall-glass-specification",
      heading: "Adding Curved Feature Glazing to a Curtain Wall?",
      body: "Compare curved tempered laminated, hot-bent annealed, and cold-bent SGP routes alongside Wuhan bending-tempering arc limits (up to 3,000 mm) in our ",
      linkText: "Curved Laminated Glass Engineering Guide",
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
      "            Related Curved Glazing Guide",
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
  log("=== Deploying Article #41 (" + SLUG + ") ===");
  copyTemplate(
    "CurvedLaminatedFeasibilityCalculator.tsx.txt",
    "src/components/blog/article-41/CurvedLaminatedFeasibilityCalculator.tsx"
  );
  copyTemplate(
    "CurvedBuildUpAnatomySVG.tsx.txt",
    "src/components/blog/article-41/CurvedBuildUpAnatomySVG.tsx"
  );
  copyTemplate(
    "BentVsCurvedDecisionMatrix.tsx.txt",
    "src/components/blog/article-41/BentVsCurvedDecisionMatrix.tsx"
  );
  copyTemplate(
    "page-curved-laminated-glass-guide.tsx.txt",
    "src/app/blog/curved-laminated-glass-guide/page.tsx"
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
