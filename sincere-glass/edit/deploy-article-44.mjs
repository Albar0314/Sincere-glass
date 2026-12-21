import fs from "fs";
import path from "path";

const ROOT = process.cwd();
const EDIT_DIR = path.join(ROOT, "edit");
const DRY_RUN = process.argv.includes("--dry-run");
const MARKER = "SG-ARTICLE-44-TEMPERED-LOWE-V1";

function log(msg) {
  console.log((DRY_RUN ? "[DRY-RUN] " : "") + msg);
}

function readTxt(filename) {
  const full = path.join(EDIT_DIR, filename);
  if (!fs.existsSync(full)) {
    throw new Error("Missing template file: " + full);
  }
  return fs.readFileSync(full, "utf8");
}

function writeWithBackup(targetPath, content) {
  if (DRY_RUN) {
    log("Would write: " + path.relative(ROOT, targetPath));
    return;
  }
  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  if (fs.existsSync(targetPath)) {
    const bak = targetPath + ".bak";
    if (!fs.existsSync(bak)) {
      fs.writeFileSync(bak, fs.readFileSync(targetPath, "utf8"), "utf8");
      log("Backup created: " + path.relative(ROOT, bak));
    }
  }
  fs.writeFileSync(targetPath, content, "utf8");
  log("Written: " + path.relative(ROOT, targetPath));
}

function main() {
  log("=== Deploying Article #44 (/blog/tempered-low-e-glass) [" + MARKER + "] ===");

  // 1. Copy 3 interactive components + page.tsx
  const files = [
    ["TemperableLowESpecCalculator.tsx.txt", "src/components/blog/article-44/TemperableLowESpecCalculator.tsx"],
    ["ConvectionFurnaceHeatingSVG.tsx.txt", "src/components/blog/article-44/ConvectionFurnaceHeatingSVG.tsx"],
    ["LowETemperingQCMatrix.tsx.txt", "src/components/blog/article-44/LowETemperingQCMatrix.tsx"],
    ["page-tempered-low-e-glass.tsx.txt", "src/app/blog/tempered-low-e-glass/page.tsx"]
  ];

  for (const [srcName, destRel] of files) {
    const content = readTxt(srcName);
    writeWithBackup(path.join(ROOT, destRel), content);
  }

  // 2. Auto-copy hero image if placed in edit/
  const imgCandidates = [
    "tempered-low-e-glass-hero.webp",
    "tempered-low-e-glass-hero.jpg",
    "tempered-low-e-glass-hero.png"
  ];
  let imgCopied = false;
  for (const cand of imgCandidates) {
    const srcImg = path.join(EDIT_DIR, cand);
    if (fs.existsSync(srcImg)) {
      const destImg = path.join(ROOT, "public/images/blog/tempered-low-e-glass-hero.webp");
      if (!DRY_RUN) {
        fs.mkdirSync(path.dirname(destImg), { recursive: true });
        fs.copyFileSync(srcImg, destImg);
      }
      log("Copied hero image: edit/" + cand + " -> public/images/blog/tempered-low-e-glass-hero.webp");
      imgCopied = true;
      break;
    }
  }
  if (!imgCopied) {
    log("[INFO] Save the generated 16:9 hero image to public/images/blog/tempered-low-e-glass-hero.webp before pushing.");
  }

  // 3. Register Article #44 in src/lib/blog-registry.ts
  const regPath = path.join(ROOT, "src/lib/blog-registry.ts");
  if (fs.existsSync(regPath)) {
    const src = fs.readFileSync(regPath, "utf8");
    const eol = src.includes("\r\n") ? "\r\n" : "\n";
    if (src.includes('slug: "tempered-low-e-glass"') || src.includes("slug: 'tempered-low-e-glass'")) {
      log("[SKIP] src/lib/blog-registry.ts already contains tempered-low-e-glass");
    } else {
      const entry = [
        "  {",
        '    slug: "tempered-low-e-glass",',
        '    title: "Tempered Low-E Glass: Forced-Convection Processing, HST & Spec Guide",',
        '    excerpt: "How temperable soft-coat and hard-coat Low-E glass are processed in forced-convection furnaces. Learn Delta-E color control, 10-15mm edge deletion, thermal breakage prevention, and 2026 FOB Wuhan pricing.",',
        '    targetKeyword: "tempered low e glass",',
        "    secondaryKeywords: [",
        '      "low-e tempered glass",',
        '      "low-e glass tempering",',
        '      "can low-e glass be tempered",',
        '      "temperable low-e glass",',
        '      "forced convection tempering low-e"',
        "    ],",
        "    searchKeywords: [",
        '      "tempered low e glass",',
        '      "low-e tempered glass",',
        '      "low-e glass tempering",',
        '      "temperable low-e",',
        '      "forced convection furnace",',
        '      "heat soak test low-e",',
        '      "edge deletion",',
        '      "Delta-E",',
        '      "ASTM C1048",',
        '      "EN 14179",',
        '      "\\u94a2\\u5316Low-E\\u73bb\\u7483",',
        '      "\\u53ef\\u94a2\\u5316\\u4f4e\\u8f90\\u5c04\\u73bb\\u7483"',
        "    ],",
        '    publishDate: "2026-12-21",',
        '    updatedDate: "2026-12-21",',
        '    category: "Product Knowledge" as const,',
        '    tags: ["low-e glass", "tempered glass", "convection furnace", "heat soak test", "thermal stress", "IGU"],',
        '    heroImage: "/images/blog/tempered-low-e-glass-hero.webp",',
        '    heroImageAlt: "Large Low-E coated architectural glass sheet emerging on ceramic rollers from a horizontal forced-convection glass tempering furnace",',
        '    heroImagePrompt: "Wide-angle industrial documentary photograph inside a modern architectural glass factory showing a large flat sheet of Low-E coated architectural glass with a subtle cool silver-blue metallic sheen emerging on white ceramic rollers from a horizontal forced-convection glass tempering furnace, warm amber furnace glow inside the dark steel heating chamber contrasting with cool blue-slate overhead factory lighting, 16:9, no text, no logos, no watermarks.",',
        "    author: DEFAULT_AUTHOR,",
        '    reviewedBy: { name: "Albar", title: "Technical Lead" },',
        '    articleType: "technical" as const,',
        '    cluster: "product" as const,',
        '    relatedProductSlugs: ["low-e-glass", "tempered-glass", "insulated-glass"],',
        "    readingTime: 12,",
        "    changelog: [",
        '      { date: "2026-12-21", note: "Initial publication with Temperable Low-E Spec Calculator, Forced-Convection SVG diagram, and 5-Stage QC Matrix." },',
        "    ],",
        "  },"
      ].join(eol);

      // Anchor right before the closing "];" of blogArticles array
      const anchorRe = /(\r?\n\];\s*\r?\n\s*export function )/;
      if (anchorRe.test(src)) {
        const patched = src.replace(anchorRe, eol + entry + "$1");
        writeWithBackup(regPath, patched);
      } else {
        const fallbackRe = /(\r?\n\];\s*\r?\n)/;
        if (fallbackRe.test(src)) {
          const patched = src.replace(fallbackRe, eol + entry + "$1");
          writeWithBackup(regPath, patched);
        } else {
          log("[WARN] Could not auto-detect blogArticles end in src/lib/blog-registry.ts. Please add entry manually.");
        }
      }
    }
  }

  // 4. Patch reciprocal internal links into 3 related articles (all verified hasLink=true)
  const recipTargets = [
    {
      relPath: "src/app/blog/hard-coat-vs-soft-coat-low-e-glass/page.tsx",
      note: 'Need to temper soft-coat Low-E for a high-sun curtain wall? Read our engineering breakdown of <Link href="/blog/tempered-low-e-glass" className="text-[#DAA745] underline">tempered Low-E glass forced-convection processing, Delta-E color control, and HST rules</Link>.'
    },
    {
      relPath: "src/app/blog/spandrel-glass-guide/page.tsx",
      note: 'Specifying heat-treated Low-E in high-irradiance spandrel zones? See our factory guide to <Link href="/blog/tempered-low-e-glass" className="text-[#DAA745] underline">tempered Low-E glass thermal stress resistance and EN 14179 heat-soak testing</Link>.'
    },
    {
      relPath: "src/app/blog/u-factor-and-shgc-explained/page.tsx",
      note: 'Combining solar-control Low-E coatings with safety glazing? Review our processing guide on <Link href="/blog/tempered-low-e-glass" className="text-[#DAA745] underline">tempered Low-E glass, edge deletion, and forced-convection furnace tolerances</Link>.'
    }
  ];

  for (const t of recipTargets) {
    const full = path.join(ROOT, t.relPath);
    if (!fs.existsSync(full)) {
      log("[SKIP] Reciprocal target not found: " + t.relPath);
      continue;
    }
    const src = fs.readFileSync(full, "utf8");
    if (src.includes("/blog/tempered-low-e-glass")) {
      log("[SKIP] Already links to /blog/tempered-low-e-glass: " + t.relPath);
      continue;
    }
    const eol = src.includes("\r\n") ? "\r\n" : "\n";
    const block = [
      '        <div className="my-6 rounded-xl border border-[#3A4250]/40 bg-[#1B212C]/70 p-4 text-sm text-[#CBD5E1]">',
      "          " + t.note,
      "        </div>",
      ""
    ].join(eol);

    const faqRe = /([ \t]*<FAQ\b)/;
    if (faqRe.test(src)) {
      const patched = src.replace(faqRe, block + "$1");
      writeWithBackup(full, patched);
    } else {
      log("[WARN] Could not locate <FAQ in " + t.relPath);
    }
  }

  log("=== Done! Run `npm run build` next to verify green build. ===");
}

main();
