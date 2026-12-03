// edit/deploy-article-37.mjs
// Deploys Article #37 (/blog/fritted-glass-complete-guide) - v2 verified against BlogArticle interface.
// Usage:
//   node edit\deploy-article-37.mjs --dry-run
//   node edit\deploy-article-37.mjs

import fs from "fs";
import path from "path";

const ROOT = process.cwd();
const EDIT_DIR = path.join(ROOT, "edit");
const DRY_RUN = process.argv.includes("--dry-run");
const MARKER = "SG-ART37-FRITTED-V1";
const SLUG = "fritted-glass-complete-guide";

function log(msg) {
  console.log((DRY_RUN ? "[DRY-RUN] " : "") + msg);
}

function readTpl(name) {
  const full = path.join(EDIT_DIR, name);
  if (!fs.existsSync(full)) {
    throw new Error("Missing template in edit/: " + name);
  }
  return fs.readFileSync(full, "utf8");
}

function writeSafe(targetPath, content) {
  if (DRY_RUN) {
    log("Would write: " + path.relative(ROOT, targetPath));
    return;
  }
  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  if (fs.existsSync(targetPath)) {
    const bak = targetPath + ".bak";
    if (!fs.existsSync(bak)) {
      fs.writeFileSync(bak, fs.readFileSync(targetPath, "utf8"), "utf8");
    }
  }
  fs.writeFileSync(targetPath, content, "utf8");
  log("Written: " + path.relative(ROOT, targetPath));
}

function main() {
  log("=== Deploying Article #37: " + SLUG + " (" + MARKER + ") ===");

  // 1. Write components & page
  const copies = [
    ["FritSolarSpecBuilder.tsx.txt", "src/components/blog/article-37/FritSolarSpecBuilder.tsx"],
    ["FritSurfacePositionDiagram.tsx.txt", "src/components/blog/article-37/FritSurfacePositionDiagram.tsx"],
    ["SilkScreenVsDigitalMatrix.tsx.txt", "src/components/blog/article-37/SilkScreenVsDigitalMatrix.tsx"],
    ["page-fritted-glass-complete-guide.tsx.txt", "src/app/blog/" + SLUG + "/page.tsx"]
  ];

  for (const [srcName, destRel] of copies) {
    writeSafe(path.join(ROOT, destRel), readTpl(srcName));
  }

  // 2. Auto-copy hero image if present in edit/
  const imgCandidates = [
    "fritted-glass-complete-guide-hero.webp",
    "fritted-glass-complete-guide-hero.png",
    "fritted-glass-complete-guide-hero.jpg",
    "fritted-glass-complete-guide-hero.jpeg"
  ];
  let imgFound = false;
  for (const cand of imgCandidates) {
    const srcImg = path.join(EDIT_DIR, cand);
    if (fs.existsSync(srcImg)) {
      const destImg = path.join(ROOT, "public/images/blog/fritted-glass-complete-guide-hero.webp");
      if (!DRY_RUN) {
        fs.mkdirSync(path.dirname(destImg), { recursive: true });
        fs.copyFileSync(srcImg, destImg);
      }
      log("Copied hero image: edit/" + cand + " -> public/images/blog/fritted-glass-complete-guide-hero.webp");
      imgFound = true;
      break;
    }
  }
  if (!imgFound) {
    log("[INFO] Place fritted-glass-complete-guide-hero.webp in public/images/blog/ (or edit/ and re-run) before pushing.");
  }

  // 3. Patch src/lib/blog-registry.ts
  const regPath = path.join(ROOT, "src/lib/blog-registry.ts");
  const regSrc = fs.readFileSync(regPath, "utf8");
  const regEol = regSrc.includes("\r\n") ? "\r\n" : "\n";
  if (regSrc.includes('"' + SLUG + '"') || regSrc.includes("'" + SLUG + "'")) {
    log("[SKIP] blog-registry.ts already contains " + SLUG);
  } else {
    const anchorIdx = regSrc.indexOf("low-iron-glass-thickness");
    if (anchorIdx < 0) {
      throw new Error("Could not locate low-iron-glass-thickness anchor in src/lib/blog-registry.ts");
    }
    const closeRe = /\r?\n\];/g;
    closeRe.lastIndex = anchorIdx;
    const match = closeRe.exec(regSrc);
    if (!match) {
      throw new Error("Could not locate closing ]; of blogArticles array in src/lib/blog-registry.ts");
    }
    const entry = [
      "  {",
      '    slug: "fritted-glass-complete-guide",',
      '    title: "Fritted Glass (Ceramic Frit) Guide: Coverage, Solar Control & Specs",',
      '    excerpt: "How ceramic frit fuses permanently into architectural glass at 650-680 deg C. Compare silk-screen vs. digital printing, model VLT/SHGC by coverage %, and lock surface #2/#3 and low-iron color specs.",',
      '    targetKeyword: "fritted glass",',
      '    secondaryKeywords: ["ceramic frit glass", "silk screen glass", "ceramic frit coverage", "bird safe fritted glass"],',
      "    searchKeywords: [",
      '      "fritted glass",',
      '      "ceramic frit glass",',
      '      "silk screen glass",',
      '      "enameled glass",',
      '      "ceramic frit pattern",',
      '      "bird safe glass",',
      '      "VLT",',
      '      "SHGC",',
      '      "RAL",',
      '      "ASTM C1048",',
      '      "EN 12150",',
      '      "\\u5f69\\u91c9\\u73bb\\u7483",',
      '      "\\u4e1d\\u5370\\u73bb\\u7483",',
      "    ],",
      '    publishDate: "2026-12-02",',
      '    updatedDate: "2026-12-02",',
      '    category: "Product Knowledge" as const,',
      '    tags: ["fritted glass", "ceramic frit", "silk screen", "solar control", "bird safe", "curtain wall"],',
      '    heroImage: "/images/blog/fritted-glass-complete-guide-hero.webp",',
      '    heroImageAlt: "Architectural curtain wall featuring silk-screen ceramic fritted glass dot pattern in sunlight",',
      '    heroImagePrompt: "Architectural photography of a modern commercial glass curtain wall facade with crisp white silk-screen ceramic frit dot matrix pattern graduating across ultra-clear glass panels, warm golden hour sunlight casting subtle geometric dot shadows across a minimalist concrete atrium interior, sharp architectural detail, realistic photography, no text, no watermark",',
      "    author: DEFAULT_AUTHOR,",
      '    reviewedBy: { name: "Albar", title: "Technical Lead" },',
      '    relatedProductSlugs: ["enameled-glass", "low-iron-glass", "tempered-glass"],',
      '    articleType: "technical" as const,',
      '    cluster: "product" as const,',
      "    readingTime: 11,",
      "    featured: true,",
      "  },"
    ].join(regEol);

    const updatedReg = regSrc.slice(0, match.index) + regEol + entry + regSrc.slice(match.index);
    writeSafe(regPath, updatedReg);
  }

  // 4. Add reciprocal link in src/app/blog/spandrel-glass-guide/page.tsx
  const spPath = path.join(ROOT, "src/app/blog/spandrel-glass-guide/page.tsx");
  if (fs.existsSync(spPath)) {
    const spSrc = fs.readFileSync(spPath, "utf8");
    const spEol = spSrc.includes("\r\n") ? "\r\n" : "\n";
    if (spSrc.includes(MARKER) || spSrc.includes("/blog/" + SLUG)) {
      log("[SKIP] spandrel-glass-guide already links to " + SLUG);
    } else {
      const faqMatch = spSrc.match(/^([ \t]*)<FAQ\b/m);
      if (faqMatch) {
        const ind = faqMatch[1] || "      ";
        const callout = [
          ind + "{/* " + MARKER + " */}",
          ind + '<div className="not-prose my-8 rounded-xl border border-[#DAA745]/40 bg-[#1C1F26] p-5 text-[#F2F0ED]">',
          ind + '  <div className="text-xs font-semibold uppercase tracking-wider text-[#DAA745]">Related Ceramic Frit Guide</div>',
          ind + '  <p className="mt-1.5 text-sm text-[#C5CCD6] m-0">',
          ind + '    Specifying patterned vision glazing alongside opaque spandrels? Read our complete{" "}',
          ind + '    <Link href="/blog/' + SLUG + '" className="font-semibold text-[#DAA745] underline hover:text-[#e5b85c]">',
          ind + "      Fritted Glass (Ceramic Frit) Specification Guide",
          ind + '    </Link>{" "}',
          ind + "    for dot coverage %, VLT/SHGC shading math, surface #2 vs. #3 rules, and bird-safe 2x4 patterns.",
          ind + "  </p>",
          ind + "</div>",
          ""
        ].join(spEol);
        const updatedSp = spSrc.slice(0, faqMatch.index) + callout + spSrc.slice(faqMatch.index);
        writeSafe(spPath, updatedSp);
      } else {
        log("[WARN] <FAQ anchor not found in spandrel-glass-guide/page.tsx");
      }
    }
  }

  log("=== Done! Next: run `npm run build` to verify. ===");
}

main();
