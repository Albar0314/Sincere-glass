#!/usr/bin/env node
/**
 * Sincere Glass - Batch A11y aria-label Patch (SOP C22)
 * Reads edit/a11y-inputs-manifest.json and injects aria-label on all
 * unlabeled <input> and <select> elements across EN + ES components.
 *
 * Features:
 *   - Line-shift resilient JSX opening-tag parser (handles => inside props)
 *   - Explicit label map for all 19 empty-label entries (skips 2 honeypots)
 *   - Idempotent (skips tags that already have aria-label / aria-labelledby)
 *   - Preserves original EOL and writes .bak backup once per file
 *
 * Usage:
 *   node edit\patch-a11y-inputs.mjs --dry-run
 *   node edit\patch-a11y-inputs.mjs
 *   npm run build
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DRY_RUN = process.argv.includes("--dry-run");
const MANIFEST_PATH = path.join(ROOT, "edit", "a11y-inputs-manifest.json");

// Explicit semantic labels for manifest entries whose nearestTextLabel was empty
const EXPLICIT_LABELS = {
  "src/components/blog/article-15/RiskExposureProfiler.tsx::select::deal": "Deal size (USD)",
  "src/components/blog/article-15/RiskExposureProfiler.tsx::select::rel": "Relationship with supplier",
  "src/components/blog/article-15/RiskExposureProfiler.tsx::select::dest": "End-use destination",
  "src/components/blog/article-15/RiskExposureProfiler.tsx::select::cmp": "Product complexity",
  "src/components/blog/article-20/BendFeasibilityCalculator.tsx::input::radius": "Target radius (mm)",
  "src/components/blog/article-20/BendFeasibilityCalculator.tsx::input::arcLength": "Arc length (developed, mm)",
  "src/components/blog/article-20/CurvedCostPremiumCalculator.tsx::input::uniqueRadii": "Unique radii in order",
  "src/components/blog/LeadMagnetCTA.tsx::input::email": "Email address",
  "src/components/blog/pillar-low-iron/CostPremiumCalculator.tsx::input::area": "Project area (m2)",
  "src/components/products/curved-tempered/CurvatureVisualizer.tsx::input::radius": "Bend radius (mm)",
  "src/components/SearchModal.tsx::input::query": "Search articles, products, and calculators",
  "src/_i18n/es/components/blog/article-15/RiskExposureProfiler.tsx::select::deal": "Valor del pedido (USD)",
  "src/_i18n/es/components/blog/article-15/RiskExposureProfiler.tsx::select::rel": "Relaci\u00f3n con el proveedor",
  "src/_i18n/es/components/blog/article-15/RiskExposureProfiler.tsx::select::dest": "Destino de uso final",
  "src/_i18n/es/components/blog/article-15/RiskExposureProfiler.tsx::select::cmp": "Complejidad del producto",
  "src/_i18n/es/components/blog/article-17/InterlayerCostCalculator.tsx::input::area": "\u00c1rea del pedido (m\u00b2)",
  "src/_i18n/es/components/blog/article-20/CurvedPremiumCalculator.tsx::input::area": "\u00c1rea del proyecto (m\u00b2)",
  "src/_i18n/es/components/blog/LeadMagnetCTA.tsx::input::email": "Correo electr\u00f3nico",
  "src/_i18n/es/components/products/curved-tempered/CurvatureVisualizer.tsx::input::radius": "Radio de curvatura (mm)",
};

function log(msg) {
  console.log((DRY_RUN ? "[DRY-RUN] " : "") + msg);
}

function cleanLabel(raw) {
  return String(raw || "")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/[:\uFF1A]+$/, "")
    .trim()
    .replace(/"/g, "&quot;");
}

/**
 * Scan all <input ...> and <select ...> opening tags in TSX source.
 * Properly tracks JSX brace depth and string literals so arrows (=>)
 * inside onChange handlers do not prematurely terminate the tag.
 */
function scanFormTags(src) {
  const tags = [];
  const tagRe = /<(input|select)(?=[\s/>])/g;
  let match;

  while ((match = tagRe.exec(src)) !== null) {
    const startIdx = match.index;
    const tag = match[1];
    let i = startIdx + 1 + tag.length;
    let braceDepth = 0;
    let inSingle = false;
    let inDouble = false;
    let inTemplate = false;
    let escaped = false;
    let endIdx = -1;

    for (; i < src.length; i++) {
      const ch = src[i];
      if (escaped) {
        escaped = false;
        continue;
      }
      if ((inSingle || inDouble || inTemplate) && ch === "\\") {
        escaped = true;
        continue;
      }
      if (inSingle) {
        if (ch === "'") inSingle = false;
        continue;
      }
      if (inDouble) {
        if (ch === '"') inDouble = false;
        continue;
      }
      if (inTemplate) {
        if (ch === "`") inTemplate = false;
        continue;
      }
      if (ch === "'") {
        inSingle = true;
        continue;
      }
      if (ch === '"') {
        inDouble = true;
        continue;
      }
      if (ch === "`") {
        inTemplate = true;
        continue;
      }
      if (ch === "{") {
        braceDepth++;
        continue;
      }
      if (ch === "}") {
        if (braceDepth > 0) braceDepth--;
        continue;
      }
      if (ch === ">" && braceDepth === 0) {
        endIdx = i;
        break;
      }
    }

    if (endIdx === -1) continue;

    // Calculate 1-based line number
    let line = 1;
    for (let k = 0; k < startIdx; k++) {
      if (src.charCodeAt(k) === 10) line++;
    }

    const fullTag = src.slice(startIdx, endIdx + 1);
    const hasAria = /\baria-(?:label|labelledby)\s*=/.test(fullTag);
    const isHoneypot =
      /\bname\s*=\s*["']_hp_url["']/.test(fullTag) ||
      /\baria-hidden\s*=\s*(?:"true"|'true'|\{\s*true\s*\})/.test(fullTag);

    tags.push({
      tag,
      startIdx,
      endIdx,
      insertPos: startIdx + 1 + tag.length,
      line,
      fullTag,
      hasAria,
      isHoneypot,
      used: false,
    });
  }

  return tags;
}

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function pickCandidate(candidates, entry) {
  let best = null;
  let bestScore = -Infinity;

  for (const c of candidates) {
    if (c.used || c.tag !== entry.tag) continue;

    let score = 0;
    const dist = Math.abs(c.line - entry.line);

    if (entry.valueExpr) {
      const valRe = new RegExp("\\bvalue\\s*=\\s*\\{\\s*" + escapeRegExp(entry.valueExpr) + "\\s*\\}");
      if (valRe.test(c.fullTag)) {
        score += 120;
      }
    }

    if (entry.tag === "input" && entry.type) {
      const typeRe = new RegExp("\\btype\\s*=\\s*[\"']" + escapeRegExp(entry.type) + "[\"']");
      if (typeRe.test(c.fullTag)) {
        score += 30;
      }
    }

    if (entry.placeholder) {
      if (c.fullTag.includes(entry.placeholder)) {
        score += 40;
      }
    }

    // Distance penalty; allow up to 60 lines drift if valueExpr matched
    const maxDist = score >= 120 ? 60 : 25;
    if (dist > maxDist) continue;

    score -= dist;

    if (score > bestScore) {
      bestScore = score;
      best = c;
    }
  }

  return best;
}

function main() {
  if (!fs.existsSync(MANIFEST_PATH)) {
    console.error("[fatal] Manifest not found: edit/a11y-inputs-manifest.json");
    process.exit(1);
  }

  const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8"));
  const byFile = new Map();
  for (const entry of manifest) {
    const f = entry.file.replace(/\\/g, "/");
    if (!byFile.has(f)) byFile.set(f, []);
    byFile.get(f).push({ ...entry, file: f });
  }

  let patchedTags = 0;
  let patchedFiles = 0;
  let skippedAria = 0;
  let skippedHoneypot = 0;
  const warnings = [];

  for (const [relFile, entries] of byFile.entries()) {
    const absFile = path.join(ROOT, relFile);
    if (!fs.existsSync(absFile)) {
      warnings.push("Missing file: " + relFile);
      continue;
    }

    const raw = fs.readFileSync(absFile, "utf8");
    const candidates = scanFormTags(raw);
    const edits = [];

    for (const entry of entries) {
      const cand = pickCandidate(candidates, entry);
      if (!cand) {
        warnings.push(
          "No matching <" + entry.tag + "> found in " + relFile + " near L" + entry.line + " (val=" + entry.valueExpr + ")"
        );
        continue;
      }
      cand.used = true;

      if (cand.isHoneypot) {
        skippedHoneypot++;
        log("[skip-hp] " + relFile + ":L" + cand.line + " (honeypot / aria-hidden)");
        continue;
      }

      if (cand.hasAria) {
        skippedAria++;
        log("[skip-ok] " + relFile + ":L" + cand.line + " (already has aria-label)");
        continue;
      }

      const key = relFile + "::" + entry.tag + "::" + (entry.valueExpr || "null");
      const rawLabel = EXPLICIT_LABELS[key] || entry.nearestTextLabel;
      const label = cleanLabel(rawLabel);

      if (!label) {
        warnings.push("Empty resolved label for " + relFile + ":L" + cand.line + " (key=" + key + ")");
        continue;
      }

      edits.push({
        insertPos: cand.insertPos,
        line: cand.line,
        tag: cand.tag,
        label,
      });
    }

    if (edits.length === 0) continue;

    // Apply edits from end to start so offsets stay valid
    edits.sort((a, b) => b.insertPos - a.insertPos);
    let updated = raw;
    for (const e of edits) {
      updated =
        updated.slice(0, e.insertPos) +
        ' aria-label="' + e.label + '"' +
        updated.slice(e.insertPos);
    }

    if (!DRY_RUN) {
      const bak = absFile + ".bak";
      if (!fs.existsSync(bak)) {
        fs.writeFileSync(bak, raw, "utf8");
      }
      fs.writeFileSync(absFile, updated, "utf8");
    }

    patchedFiles++;
    patchedTags += edits.length;
    log("[patch]   " + relFile + " (+" + edits.length + " aria-label)");
    for (const e of edits.slice().reverse()) {
      log("            L" + e.line + " <" + e.tag + '> -> aria-label="' + e.label + '"');
    }
  }

  console.log("");
  console.log("=== A11y Inputs Patch Summary ===");
  console.log("Manifest entries  : " + manifest.length);
  console.log("Files modified    : " + patchedFiles);
  console.log("Controls patched  : " + patchedTags);
  console.log("Skipped (has aria): " + skippedAria);
  console.log("Skipped (honeypot): " + skippedHoneypot);
  console.log("Warnings          : " + warnings.length);
  for (const w of warnings) {
    console.error("  [WARN] " + w);
  }
  if (warnings.length > 0) {
    process.exitCode = 1;
  }
}

main();
