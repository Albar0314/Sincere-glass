import fs from "fs";
import path from "path";

const ROOT = process.cwd();
const EDIT_DIR = path.join(ROOT, "edit");
const DRY_RUN = process.argv.includes("--dry-run");
const MARKER = "SG-JUMBO-GLASS-V1";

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
  const content = fs.readFileSync(srcPath, "utf8");
  writeWithBackup(path.join(ROOT, destRelPath), content);
}

function copyHeroImage() {
  const dest = path.join(ROOT, "public/images/products/jumbo.jpg");
  const candidates = [
    path.join(EDIT_DIR, "jumbo.jpg"),
    path.join(EDIT_DIR, "jumbo-glass-hero.jpg"),
    path.join(EDIT_DIR, "jumbo.png"),
  ];
  const found = candidates.find((p) => fs.existsSync(p));
  if (found) {
    if (DRY_RUN) {
      log("[WOULD COPY] " + path.relative(ROOT, found) + " -> public/images/products/jumbo.jpg");
    } else {
      ensureDir(path.dirname(dest));
      fs.copyFileSync(found, dest);
      log("[COPIED]  " + path.relative(ROOT, found) + " -> public/images/products/jumbo.jpg");
    }
  } else if (fs.existsSync(dest)) {
    log("[SKIP]    public/images/products/jumbo.jpg (already exists)");
  } else {
    log("[WARN]    edit/jumbo.jpg not found! Save the generated 16:9 hero image as public/images/products/jumbo.jpg before pushing.");
  }
}

function patchProductsTs() {
  const rel = "src/lib/products.ts";
  const full = path.join(ROOT, rel);
  const src = fs.readFileSync(full, "utf8");
  if (src.includes('slug: "jumbo-glass"') || src.includes("slug: 'jumbo-glass'")) {
    log("[SKIP]    " + rel + " (jumbo-glass already registered)");
    return;
  }
  const eol = src.includes("\r\n") ? "\r\n" : "\n";
  const entry = [
    "  {",
    '    slug: "jumbo-glass",',
    '    name: "Jumbo Glass",',
    '    tagline: "Oversized tempered, SGP laminated & Low-E panels up to 3.3 m x 15 m",',
    "    description: [",
    '      "Factory-direct oversized architectural glass up to 3,300 x 15,000 mm manufactured in-house at our Wuhan and Honghu plants.",',
    '      "Engineered for commercial lobbies, airports, and flagship curtain walls with EN 14179 Heat Soak Testing and Open-Top welded steel A-frame export crating."',
    "    ],",
    '    image: "/images/products/jumbo.jpg",',
    "    specs: [",
    '      { label: "Max Panel Size", value: "3,300 x 15,000 mm" },',
    '      { label: "Thickness Range", value: "8-19 mm monolithic; 13.52-60+ mm laminated" },',
    '      { label: "Interlayer", value: "PVB, Acoustic PVB, SGP Structural" },',
    '      { label: "Export Crating", value: "40\'HQ or 40\' Open-Top welded steel A-frames" }',
    "    ],",
    "    features: [",
    '      { title: "3.3 m x 15 m In-House Envelope", desc: "Forced-convection tempering furnaces and jumbo autoclave eliminate extra facade mullions." },',
    '      { title: "EN 14179 Heat Soak Tested", desc: "Minimizes spontaneous NiS breakage risk on high-cost oversized lobby and facade panels." },',
    '      { title: "Heavy Steel A-Frame Crating", desc: "Floor-mapped export racks built for Open-Top and Flat-Rack ocean transit." },',
    '      { title: "Transparent Export Compliance", desc: "China 3C, Tier-1 float MTC, optional SGS/Intertek/TUV witness inspection, SABER & FORM E." }',
    "    ],",
    "    applications: [",
    '      "Double-height commercial mall storefronts and lobbies",',
    '      "Airport concourses and transit hubs",',
    '      "Structural glass fins and spider-fitted curtain walls",',
    '      "Oversized solar Low-E IGUs for GCC & Southeast Asia towers"',
    "    ],",
    '    standard: "GB 15763 / ASTM C1048 / EN 12150 / EN 14179 - Oversized Safety Glass",',
    "    searchKeywords: [",
    '      "jumbo glass",',
    '      "oversized glass",',
    '      "jumbo tempered glass",',
    '      "jumbo laminated glass",',
    '      "3.3m x 15m glass",',
    '      "structural glass fin",',
    '      "super jumbo glass china",',
    '      "\\u8d85\\u5927\\u677f\\u73bb\\u7483",',
    '      "\\u8d85\\u5927\\u73bb\\u7483"',
    "    ]",
    "  },",
  ].join(eol);

  const re = /(\r?\n)\];(\r?\n+export function getProduct)/;
  if (!re.test(src)) {
    throw new Error("Could not find products array closing anchor in " + rel);
  }
  const patched = src.replace(re, "$1" + entry + "$1];$2");
  writeWithBackup(full, patched);
}

function patchRelatedProductsCards() {
  const rel = "src/components/blog/RelatedProductsCards.tsx";
  const full = path.join(ROOT, rel);
  const src = fs.readFileSync(full, "utf8");
  if (src.includes("jumbo-glass")) {
    log("[SKIP]    " + rel + " (jumbo-glass already in PRODUCT_MAP)");
    return;
  }
  const eol = src.includes("\r\n") ? "\r\n" : "\n";
  const entry = [
    '  "jumbo-glass": {',
    '    title: "Jumbo Glass (Up to 3.3m x 15m)",',
    '    tagline: "Oversized tempered, SGP laminated & Low-E panels in steel A-frames.",',
    '    image: "/images/products/jumbo.jpg",',
    "  },",
  ].join(eol);
  const re = /(\r?\n\};)(\r?\n+interface Props)/;
  if (!re.test(src)) {
    throw new Error("Could not find PRODUCT_MAP closing anchor in " + rel);
  }
  const patched = src.replace(re, eol + entry + "$1$2");
  writeWithBackup(full, patched);
}

function patchSitemap() {
  const rel = "src/app/sitemap.ts";
  const full = path.join(ROOT, rel);
  const src = fs.readFileSync(full, "utf8");
  if (src.includes("jumbo-glass")) {
    log("[SKIP]    " + rel + " (jumbo-glass already in sitemap)");
    return;
  }
  const eol = src.includes("\r\n") ? "\r\n" : "\n";
  // Insert as EN-only entry before return entries; to prevent /es/products/jumbo-glass 404 prior to translation
  const addition = [
    "  // " + MARKER + ": EN-only until /es/products/jumbo-glass is generated via translate-all.mjs es",
    '  entries.push({ url: SITE + "/products/jumbo-glass", lastModified: now, changeFrequency: "monthly", priority: 0.85 });',
    "",
  ].join(eol);
  const re = /([ \t]*return entries;)/;
  if (!re.test(src)) {
    throw new Error("Could not find return entries; anchor in " + rel);
  }
  const patched = src.replace(re, addition + "$1");
  writeWithBackup(full, patched);
}

function patchQuoteModal() {
  const rel = "src/components/QuoteModal.tsx";
  const full = path.join(ROOT, rel);
  let src = fs.readFileSync(full, "utf8");
  if (src.includes("Jumbo Glass")) {
    log("[SKIP]    " + rel + " (Jumbo Glass already present)");
    return;
  }
  const eol = src.includes("\r\n") ? "\r\n" : "\n";
  const mapAnchor = '"curved-tempered": "Curved Tempered Glass",';
  if (src.includes(mapAnchor)) {
    src = src.replace(
      mapAnchor,
      mapAnchor + eol + '  "jumbo": "Jumbo Glass",' + eol + '  "jumbo-glass": "Jumbo Glass",'
    );
  }
  const optAnchor = '<option value="Curved Tempered Glass">{t("product.curvedTempered.name")}</option>';
  if (!src.includes(optAnchor)) {
    throw new Error("Could not find Curved Tempered Glass option anchor in " + rel);
  }
  src = src.replace(
    optAnchor,
    optAnchor + eol + '                  <option value="Jumbo Glass">Jumbo Glass (Up to 3.3m x 15m)</option>'
  );
  writeWithBackup(full, src);
}

function patchInternalLinks() {
  // 1. tempered-glass/page.tsx -> link to /products/jumbo-glass above calculator card
  {
    const rel = "src/app/products/tempered-glass/page.tsx";
    const full = path.join(ROOT, rel);
    if (fs.existsSync(full)) {
      const src = fs.readFileSync(full, "utf8");
      if (!src.includes("/products/jumbo-glass")) {
        const eol = src.includes("\r\n") ? "\r\n" : "\n";
        const anchor = '<Link href="/tools/glass-max-panel-size-calculator"';
        if (src.includes(anchor)) {
          const card = [
            "              {/* " + MARKER + " */}",
            '              <Link href="/products/jumbo-glass" className="group rounded-xl border border-brand-accent/30 bg-brand-accent/5 p-5 hover:border-brand-accent transition-colors">',
            '                <p className="text-xs font-semibold uppercase tracking-wider text-brand-accent mb-1">Oversized Capability</p>',
            '                <h3 className="font-display font-bold text-brand-dark group-hover:text-brand-accent transition-colors">Jumbo Glass up to 3.3 m x 15 m</h3>',
            '                <p className="mt-1 text-xs text-brand-muted">Explore oversized tempered, SGP laminated &amp; Open-Top steel rack export specs.</p>',
            "              </Link>",
            "              ",
          ].join(eol);
          writeWithBackup(full, src.replace(anchor, card + anchor));
        } else {
          log("[WARN]    Anchor not found in " + rel + " (skipped internal link)");
        }
      } else {
        log("[SKIP]    " + rel + " (already links to /products/jumbo-glass)");
      }
    }
  }

  // 2. laminated-glass/page.tsx -> link to /products/jumbo-glass in jumbo capability mention
  {
    const rel = "src/app/products/laminated-glass/page.tsx";
    const full = path.join(ROOT, rel);
    if (fs.existsSync(full)) {
      const src = fs.readFileSync(full, "utf8");
      if (!src.includes("/products/jumbo-glass")) {
        const eol = src.includes("\r\n") ? "\r\n" : "\n";
        const anchor = "Verify laminated panel size against our 3.3m x 15m autoclave.";
        if (src.includes(anchor)) {
          const replacement =
            anchor +
            " Need oversized panels over 2.4m x 3.6m? See our dedicated " +
            '<Link href="/products/jumbo-glass" className="text-brand-accent underline hover:opacity-80">Jumbo Glass (3.3 m x 15 m)</Link> page.';
          writeWithBackup(full, src.replace(anchor, replacement));
        } else {
          log("[WARN]    Anchor not found in " + rel + " (skipped internal link)");
        }
      } else {
        log("[SKIP]    " + rel + " (already links to /products/jumbo-glass)");
      }
    }
  }

  // 3. tools/glass-max-panel-size-calculator/page.tsx -> link to /products/jumbo-glass
  {
    const rel = "src/app/tools/glass-max-panel-size-calculator/page.tsx";
    const full = path.join(ROOT, rel);
    if (fs.existsSync(full)) {
      const src = fs.readFileSync(full, "utf8");
      if (!src.includes("/products/jumbo-glass")) {
        const anchor = "3,000 x 15,000 mm jumbo production envelope.";
        if (src.includes(anchor)) {
          const replacement =
            '3,000 x 15,000 mm jumbo production envelope (see our dedicated <Link href="/products/jumbo-glass" className="text-brand-accent underline hover:opacity-80">Jumbo Glass up to 3.3 m x 15 m</Link> product page for Open-Top crating &amp; FOB pricing).';
          writeWithBackup(full, src.replace(anchor, replacement));
        } else {
          log("[WARN]    Anchor not found in " + rel + " (skipped internal link)");
        }
      } else {
        log("[SKIP]    " + rel + " (already links to /products/jumbo-glass)");
      }
    }
  }
}

function main() {
  log("=== Deploying /products/jumbo-glass (" + MARKER + ") ===");
  copyHeroImage();
  copyTemplate("JumboHeroV4.tsx.txt", "src/components/products/jumbo/JumboHeroV4.tsx");
  copyTemplate("JumboPriceMatrixV4.tsx.txt", "src/components/products/jumbo/JumboPriceMatrixV4.tsx");
  copyTemplate("JumboComparisonV4.tsx.txt", "src/components/products/jumbo/JumboComparisonV4.tsx");
  copyTemplate("JumboSpecTableV4.tsx.txt", "src/components/products/jumbo/JumboSpecTableV4.tsx");
  copyTemplate("JumboMobileStickyCTA.tsx.txt", "src/components/products/jumbo/JumboMobileStickyCTA.tsx");
  copyTemplate("jumbo-glass-page.tsx.txt", "src/app/products/jumbo-glass/page.tsx");
  patchProductsTs();
  patchRelatedProductsCards();
  patchSitemap();
  patchQuoteModal();
  patchInternalLinks();
  log("=== Done! Run `npm run build` to verify a clean green build. ===");
}

main();
