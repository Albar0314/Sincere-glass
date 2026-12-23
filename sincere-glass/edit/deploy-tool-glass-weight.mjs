import fs from "fs";
import path from "path";

const ROOT = process.cwd();
const EDIT_DIR = path.join(ROOT, "edit");
const DRY_RUN = process.argv.includes("--dry-run");
const MARKER = "SG-TOOL-GLASS-WEIGHT-V1";
const SLUG = "glass-weight-calculator";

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

function patchToolsRegistry() {
  const rel = "src/lib/tools-registry.ts";
  const full = path.join(ROOT, rel);
  let src = fs.readFileSync(full, "utf8");
  const eol = src.includes("\r\n") ? "\r\n" : "\n";

  // 1. Extend ToolComponent union
  if (!src.includes('"GlassWeight"')) {
    const compAnchor = '| "ContainerLoad";';
    if (!src.includes(compAnchor)) {
      throw new Error("Could not find ToolComponent ContainerLoad anchor in " + rel);
    }
    src = src.replace(compAnchor, '| "ContainerLoad"' + eol + '  | "GlassWeight";');
  }

  // 2. Append tool entry if not already present
  if (src.includes('slug: "' + SLUG + '"') || src.includes("slug: '" + SLUG + "'")) {
    log("[SKIP]    " + rel + " (" + SLUG + " already registered)");
    return;
  }

  const entry = [
    "  {",
    '    slug: "glass-weight-calculator",',
    '    title: "Glass Weight Calculator (Monolithic, Laminated & IGU) | Sincere Glass",',
    '    shortTitle: "Glass Weight Calculator",',
    '    description: "Calculate exact architectural glass weight in kg/m2, lb/ft2, single-panel rigging load, and export crate tonnage across monolithic, PVB/SGP laminated, and double/triple IGU builds.",',
    '    metaDescription: "Free architectural glass weight calculator for monolithic, PVB/SGP laminated, and double/triple IGU panels. Get kg/m2, lb/ft2, crane rigging tier, and 20ft/Open-Top container load estimates.",',
    '    targetKeyword: "glass weight calculator",',
    '    secondaryKeywords: ["laminated glass weight per m2", "insulated glass weight calculator", "glass panel weight chart", "tempered glass weight kg m2"],',
    "    searchKeywords: [",
    '      "glass weight calculator",',
    '      "glass weight per m2",',
    '      "laminated glass weight",',
    '      "IGU weight",',
    '      "panel weight",',
    '      "2.5 kg m2 mm",',
    '      "crate gross weight",',
    '      "jumbo glass weight",',
    '      "\\u73bb\\u7483\\u91cd\\u91cf\\u8ba1\\u7b97\\u5668",',
    '      "\\u5939\\u80f6\\u73bb\\u7483\\u91cd\\u91cf",',
    "    ],",
    '    category: "specification",',
    '    component: "GlassWeight",',
    '    howToName: "How to calculate architectural glass panel and crate weight",',
    "    howToSteps: [",
    '      { name: "Choose glass construction", text: "Select monolithic, laminated (PVB or SGP), double/triple IGU, or laminated IGU." },',
    '      { name: "Enter thicknesses and panel size", text: "Pick lite thicknesses in mm, interlayer gauge, panel width, height, and panel count." },',
    '      { name: "Check rigging tier and container limit", text: "Review single-panel kg/lbs for crane planning, plus gross tonnage with export crates against 21t road limits and 40ft HQ vs Open-Top thresholds." },',
    "    ],",
    "    faq: [",
    "      {",
    '        q: "How much does architectural glass weigh per square meter?",',
    '        a: "Standard soda-lime float and tempered glass weighs 2.50 kg/m2 per millimeter of thickness (density 2,500 kg/m3, or ~0.512 lb/ft2 per mm). For example, 10 mm glass weighs 25.0 kg/m2 and 12 mm glass weighs 30.0 kg/m2.",',
    "      },",
    "      {",
    '        q: "Does low-iron or tempered glass weigh differently from standard clear annealed glass?",',
    '        a: "No. Tempering and low-iron chemistry do not change soda-lime glass density. Annealed, heat-strengthened, tempered, and low-iron glass all share the same 2.50 kg/m2/mm baseline.",',
    "      },",
    "      {",
    '        q: "How much extra weight do PVB and SGP interlayers add to laminated glass?",',
    '        a: "Standard PVB has a density of ~1,070 kg/m3 (~1.07 kg/m2 per mm), so a 1.52 mm PVB interlayer adds 1.63 kg/m2. SGP ionoplast (~950 kg/m3) adds ~1.44 kg/m2 at 1.52 mm. Ignoring interlayer and crate weight can underestimate a 3,000 m2 laminated order by over 10 metric tons.",',
    "      },",
    "      {",
    '        q: "When do oversized glass panels require a vacuum crane and Open-Top container?",',
    '        a: "Panels over 100 kg generally require a mechanical vacuum lifter or mini-crane on site. For ocean export, panels exceeding 2,400 mm in width or 3,660 mm in length exceed standard 40ft HQ door height and must ship on welded steel A-frames inside 40ft Open-Top or Flat-Rack containers.",',
    "      },",
    "    ],",
    '    relatedProductSlugs: ["jumbo-glass", "laminated-glass", "insulated-glass", "tempered-glass"],',
    '    relatedArticleSlugs: ["laminated-glass-complete-guide", "glass-shipping-container-loading-guide"],',
    '    publishDate: "2026-12-22",',
    '    updatedDate: "2026-12-22",',
    "    featured: true,",
    "  },",
  ].join(eol);

  const closeRe = /(\r?\n)\];[ \t]*((?:\r?\n)+[ \t]*(?:\/\/|\/\*\*|export\s+function|function))/;
  if (!closeRe.test(src)) {
    throw new Error("Could not locate tools array closing anchor in " + rel);
  }
  src = src.replace(closeRe, "$1" + entry + "$1];$2");
  writeWithBackup(full, src);
}

function patchJumboProductLink() {
  const rel = "src/app/products/jumbo-glass/page.tsx";
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) {
    log("[SKIP]    " + rel + " (not found)");
    return;
  }
  const src = fs.readFileSync(full, "utf8");
  if (src.includes("/tools/" + SLUG)) {
    log("[SKIP]    " + rel + " (already links to " + SLUG + ")");
    return;
  }
  const anchor = 'href="/tools/glass-container-load-calculator"';
  if (!src.includes(anchor)) {
    log("[SKIP]    " + rel + " (anchor not found)");
    return;
  }
  const eol = src.includes("\r\n") ? "\r\n" : "\n";
  const blockStart = '<Link' + eol + '                href="/tools/glass-container-load-calculator"';
  if (!src.includes(blockStart)) {
    log("[SKIP]    " + rel + " (formatted link block not matched)");
    return;
  }
  const newCard = [
    "              {/* " + MARKER + " */}",
    "              <Link",
    '                href="/tools/glass-weight-calculator"',
    '                className="group rounded-xl border border-black/10 bg-brand-lighter p-5 hover:border-brand-accent transition-colors"',
    "              >",
    '                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-accent">',
    "                  Free Tool",
    "                </span>",
    '                <h3 className="font-display font-bold text-brand-dark mt-1 group-hover:text-brand-accent transition-colors">',
    "                  Glass Weight &amp; Rigging Calculator",
    "                </h3>",
    '                <p className="text-xs text-brand-muted mt-1.5">',
    "                  Calculate exact single-panel kg/lbs, crane rigging tier, and Open-Top container tonnage.",
    "                </p>",
    "              </Link>",
    "              ",
  ].join(eol);

  writeWithBackup(full, src.replace(blockStart, newCard + blockStart));
}

function main() {
  log("=== Deploying Tool #4: /tools/" + SLUG + " (" + MARKER + ") ===");
  copyTemplate("GlassWeightTool.tsx.txt", "src/components/tools/GlassWeightTool.tsx");
  copyTemplate("page-glass-weight-calculator.tsx.txt", "src/app/tools/" + SLUG + "/page.tsx");
  patchToolsRegistry();
  patchJumboProductLink();
  log("=== Done! Run `npm run build` next to verify clean build. ===");
}

main();
