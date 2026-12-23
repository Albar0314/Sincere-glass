import fs from "fs";
import path from "path";

const ROOT = process.cwd();
const DRY_RUN = process.argv.includes("--dry-run");
const MARKER = "SG-ART45-GROK-POLISH-V1";

function log(msg) {
  console.log((DRY_RUN ? "[DRY-RUN] " : "") + msg);
}

function writeWithBackup(targetPath, content) {
  const rel = path.relative(ROOT, targetPath);
  if (DRY_RUN) {
    log("[WOULD UPDATE] " + rel);
    return;
  }
  const bak = targetPath + ".bak";
  if (!fs.existsSync(bak)) {
    fs.writeFileSync(bak, fs.readFileSync(targetPath, "utf8"), "utf8");
    log("[BACKUP]  " + path.relative(ROOT, bak));
  }
  fs.writeFileSync(targetPath, content, "utf8");
  log("[UPDATED] " + rel);
}

function patchArticle45Page() {
  const rel = "src/app/blog/laminated-glass-complete-guide/page.tsx";
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) {
    throw new Error("Missing file: " + rel);
  }
  let src = fs.readFileSync(full, "utf8");
  if (src.includes(MARKER)) {
    log("[SKIP]    " + rel + " (already polished)");
    return;
  }
  const eol = src.includes("\r\n") ? "\r\n" : "\n";

  // 1. Add authoritative external standard links (C4: ICC IBC Chapter 24 & ASTM C1172) in Section 1
  const s1Anchor = "Most commercial glazing failures do not happen because glass lacked static strength";
  if (src.includes(s1Anchor)) {
    const extNote = [
      "{/* " + MARKER + " */}",
      "<p>",
      '  Building codes worldwide&mdash;including the{" "}',
      '  <a href="https://codes.iccsafe.org/content/IBC2024P1/chapter-24-glass-and-glazing" target="_blank" rel="noopener noreferrer">ICC International Building Code (IBC) Chapter 24</a>{" "}',
      '  and{" "}',
      '  <a href="https://www.astm.org/c1172-19.html" target="_blank" rel="noopener noreferrer">ASTM C1172 Standard Specification for Laminated Architectural Flat Glass</a>{" "}',
      "  (alongside EN 14449 and China GB 15763.3)&mdash;define laminated architectural flat glass as two or more lites permanently bonded by a plastic interlayer that passes boil, impact, and edge-stability testing.",
      "</p>",
      "        <p>",
      "          " + s1Anchor,
    ].join(eol);
    src = src.replace("<p>" + eol + "          " + s1Anchor, extNote);
  } else {
    log("[WARN]    Section 1 anchor not found in " + rel);
  }

  // 2. Add static SSR definitions before <LaminatedAnatomySVG /> (C21 + GEO definition sentences)
  const svgAnchor = "<LaminatedAnatomySVG />";
  if (src.includes(svgAnchor)) {
    const svgStatic = [
      '<p className="text-sm text-[#CBD5E1]">',
      "          <strong>Static interlayer definitions (SSR baseline, Sincere Glass Wuhan factory data, 2026):</strong>{' '}",
      "          <strong>PVB (Polyvinyl Butyral)</strong> is defined as a flexible thermoplastic interlayer (0.38-2.28 mm) that blocks 99% UV and delivers baseline 1x stiffness for 4-side framed glazing.{' '}",
      "          <strong>Acoustic PVB</strong> is a 3-layer viscoelastic polymer film engineered to damp 1,600-3,150 Hz noise to STC 39-44.{' '}",
      "          <strong>SGP (SentryGlas-grade structural ionoplast)</strong> is defined as a rigid ionomer interlayer roughly 5x stiffer and 100x harder than PVB, providing moisture resistance for exposed outdoor edges and upright post-breakage retention in canopies, balustrades, and 3.3 m x 15 m structural fins.",
      "        </p>",
      "",
      "        " + svgAnchor,
    ].join(eol);
    src = src.replace(svgAnchor, svgStatic);
  } else {
    log("[WARN]    <LaminatedAnatomySVG /> anchor not found in " + rel);
  }

  // 3. Add full-scenario static SSR fallback table right before <LaminatedGlassSelector /> (C21 upgrade + C24 source stamp)
  const selAnchor = "<LaminatedGlassSelector />";
  if (src.includes(selAnchor)) {
    const selStatic = [
      '<div className="not-prose my-5 rounded-xl border border-[#3A4250]/50 bg-[#151A23] p-4 text-xs text-[#CBD5E1]">',
      '          <p className="font-semibold text-white m-0 mb-2">',
      "            Default 2026 Spec &amp; FOB Wuhan Baseline Across All 5 Zones (Static SSR Summary &mdash; Source: Sincere Glass Wuhan Factory Data, Verified 2026-12-22):",
      "          </p>",
      '          <ul className="m-0 pl-4 space-y-1 list-disc">',
      "            <li><strong>High-Rise Curtain Wall:</strong> Standard PVB (8T + 1.52 PVB + 8T or HS+HS), ~41.6 kg/m2, ref. $40-$54/m2 FOB Wuhan.</li>",
      "            <li><strong>Overhead Skylight / Canopy:</strong> SGP Structural (10T + 1.52 SGP + 10T), ~51.5 kg/m2, ref. $72-$98/m2 FOB Wuhan (mandatory post-breakage retention).</li>",
      "            <li><strong>Frameless Outdoor Balustrade (Exposed Edge):</strong> SGP Structural (8T + 1.52 SGP + 8T), ~41.5 kg/m2, ref. $64-$88/m2 FOB Wuhan (prevents humid-climate edge blistering).</li>",
      "            <li><strong>Airport / Highway Acoustic Facade:</strong> Acoustic PVB (6T + 0.76 Acoustic PVB + 8T asymmetric), ~35.8 kg/m2, STC 39-42, ref. $38-$52/m2 FOB Wuhan.</li>",
      "            <li><strong>Jumbo Commercial Lobby (&gt;3.6 m):</strong> SGP Structural (12T + 1.52 SGP + 12T / 3-ply fins), ~61.5 kg/m2, ref. $88-$145/m2 FOB Wuhan (3.3 m x 15 m autoclave + 40&apos; Open-Top steel A-frame).</li>",
      "          </ul>",
      "        </div>",
      "",
      "        " + selAnchor,
    ].join(eol);
    src = src.replace(selAnchor, selStatic);
  } else {
    log("[WARN]    <LaminatedGlassSelector /> anchor not found in " + rel);
  }

  writeWithBackup(full, src);
}

function patchInterlayerMatrix() {
  const rel = "src/components/blog/article-45/LaminatedInterlayerMatrix.tsx";
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) {
    log("[WARN]    Missing file: " + rel);
    return;
  }
  const src = fs.readFileSync(full, "utf8");
  if (src.includes(MARKER) || src.includes("Data verified: 2026-12-22")) {
    log("[SKIP]    " + rel + " (caption already stamped)");
    return;
  }
  const oldCaption = '<caption className="sr-only">';
  if (!src.includes(oldCaption)) {
    log("[WARN]    Caption anchor not found in " + rel);
    return;
  }
  const eol = src.includes("\r\n") ? "\r\n" : "\n";
  const patched = src.replace(
    /<caption className="sr-only">[\s\S]*?<\/caption>/,
    [
      '<caption className="caption-bottom text-left text-[11px] text-[#8B95A5] pt-3">',
      "            {/* " + MARKER + " */}",
      "            Architectural laminated glass interlayer comparison (Standard PVB, Acoustic PVB, SGP Ionoplast, EVA). Source: Sincere Glass Wuhan factory data (2026). Data verified: 2026-12-22.",
      "          </caption>",
    ].join(eol)
  );
  writeWithBackup(full, patched);
}

function patchRelatedProductsCardsAlt() {
  const rel = "src/components/blog/RelatedProductsCards.tsx";
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) {
    log("[WARN]    Missing file: " + rel);
    return;
  }
  const src = fs.readFileSync(full, "utf8");
  if (src.includes(MARKER) || src.includes("manufactured by Sincere Glass Wuhan")) {
    log("[SKIP]    " + rel + " (alt already upgraded)");
    return;
  }
  const altRe = /alt=\{([a-zA-Z0-9_]+)\.title\}/;
  const m = src.match(altRe);
  if (!m) {
    log("[SKIP]    " + rel + " (alt pattern not matched; skipped safely)");
    return;
  }
  const v = m[1];
  const patched = src.replace(
    altRe,
    'alt={`${' + v + '.title} architectural glass manufactured by Sincere Glass Wuhan - ${' + v + '.tagline}`}'
  );
  writeWithBackup(full, "// " + MARKER + (src.includes("\r\n") ? "\r\n" : "\n") + patched);
}

function main() {
  log("=== Running " + MARKER + " ===");
  patchArticle45Page();
  patchInterlayerMatrix();
  patchRelatedProductsCardsAlt();
  log("=== Done! Run `npm run build` next to verify clean build. ===");
}

main();
