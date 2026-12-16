#!/usr/bin/env node
/**
 * Sincere Glass - Embed In-House QC Inspection Video (CyLI0Iascvo)
 * Marker: SG-QC-VIDEO-202612
 *
 * Targets (3 high-trust E-E-A-T pages):
 *   1. src/app/about/page.tsx (between <Certifications /> and <FactoryEntityDossier />)
 *   2. src/app/certifications/page.tsx (before "Why This Matters for Overseas Buyers" section)
 *   3. src/app/blog/architectural-glass-supplier-china-vetting/page.tsx (end of Risk 4, before Risk 5)
 *
 * Usage:
 *   node edit\patch-qc-video-202612.mjs --dry-run
 *   node edit\patch-qc-video-202612.mjs
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DRY_RUN = process.argv.includes("--dry-run");
const MARKER = "SG-QC-VIDEO-202612";
const VIDEO_ID = "CyLI0Iascvo";

function log(msg) {
  console.log((DRY_RUN ? "[DRY-RUN] " : "") + msg);
}

function writeWithBackup(absPath, nextContent) {
  const rel = path.relative(ROOT, absPath).split(path.sep).join("/");
  if (DRY_RUN) {
    log("[WOULD UPDATE] " + rel);
    return;
  }
  const bak = absPath + ".bak";
  if (!fs.existsSync(bak)) {
    fs.writeFileSync(bak, fs.readFileSync(absPath));
  }
  fs.writeFileSync(absPath, nextContent, "utf8");
  log("[UPDATED] " + rel);
}

function ensureImports(content, eol) {
  let out = content;
  const toAdd = [];
  if (!/import\s+YouTubeEmbed\s+from\s+/.test(out)) {
    toAdd.push('import YouTubeEmbed from "@/components/YouTubeEmbed";');
  }
  if (!/import\s+VideoSchema\s+from\s+/.test(out)) {
    toAdd.push('import VideoSchema from "@/components/VideoSchema";');
  }
  if (toAdd.length === 0) return out;

  const lines = out.split(/\r?\n/);
  let lastImportIdx = -1;
  for (let i = 0; i < Math.min(lines.length, 40); i++) {
    if (/^\s*import\s+/.test(lines[i])) {
      lastImportIdx = i;
    }
  }
  if (lastImportIdx >= 0) {
    lines.splice(lastImportIdx + 1, 0, ...toAdd);
  } else {
    lines.unshift(...toAdd);
  }
  return lines.join(eol);
}

function patchAbout() {
  const abs = path.join(ROOT, "src", "app", "about", "page.tsx");
  if (!fs.existsSync(abs)) throw new Error("Missing file: " + abs);
  const raw = fs.readFileSync(abs, "utf8");
  const eol = raw.includes("\r\n") ? "\r\n" : "\n";

  if (raw.includes(MARKER) || raw.includes(VIDEO_ID)) {
    log("[SKIP] src/app/about/page.tsx already includes " + VIDEO_ID);
    return;
  }

  let next = ensureImports(raw, eol);
  const anchorRe = /^([ \t]*)<FactoryEntityDossier\s*\/>/m;
  const m = next.match(anchorRe);
  if (!m) {
    throw new Error("Could not find <FactoryEntityDossier /> anchor in src/app/about/page.tsx");
  }
  const indent = m[1];

  const block = [
    `${indent}{/* ${MARKER} */}`,
    `${indent}<section className="py-16 md:py-20 bg-[#1B222C] border-t border-white/10">`,
    `${indent}  <div className="max-w-5xl mx-auto px-6 md:px-12">`,
    `${indent}    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">`,
    `${indent}      <div className="lg:col-span-5">`,
    `${indent}        <p className="text-xs font-semibold uppercase tracking-wider text-[#DAA745] mb-2">`,
    `${indent}          In-House Quality Control`,
    `${indent}        </p>`,
    `${indent}        <h2 className="font-display text-2xl md:text-3xl font-bold text-[#F2F0ED] mb-4">`,
    `${indent}          Batch QC, Caliper Verification &amp; CMA Lab Reports`,
    `${indent}        </h2>`,
    `${indent}        <p className="text-sm text-[#8B95A5] leading-relaxed mb-4">`,
    `${indent}          Every commercial batch produced at our Wuhan, China facility undergoes gloved`,
    `${indent}          high-intensity flashlight surface and edge-defect screening, furnace parameter`,
    `${indent}          monitoring, and vernier caliper thickness checks before export crating.`,
    `${indent}        </p>`,
    `${indent}        <ul className="space-y-2 text-xs text-[#F2F0ED]/85">`,
    `${indent}          <li>- Edge-chip &amp; scratch rejection under raking inspection light</li>`,
    `${indent}          <li>- Vernier caliper thickness &amp; dimensional tolerance verification</li>`,
    `${indent}          <li>- China 3C (CCC), CMA lab test reports &amp; optional SGS / Intertek / TUV inspection</li>`,
    `${indent}        </ul>`,
    `${indent}      </div>`,
    `${indent}      <div className="lg:col-span-7">`,
    `${indent}        <div className="rounded-xl overflow-hidden border border-white/10 shadow-lg">`,
    `${indent}          <YouTubeEmbed`,
    `${indent}            videoId="${VIDEO_ID}"`,
    `${indent}            title="In-house architectural glass quality inspection and testing at Sincere Glass Wuhan"`,
    `${indent}            aspectRatio="16/9"`,
    `${indent}          />`,
    `${indent}          <VideoSchema`,
    `${indent}            videoId="${VIDEO_ID}"`,
    `${indent}            name="In-House Architectural Glass Quality Inspection and Testing - Sincere Glass Wuhan"`,
    `${indent}            description="Inside our 20,000 m2 Wuhan, China factory: high-intensity flashlight surface and edge-defect screening, tempering furnace monitoring, vernier caliper thickness checks, and CMA-accredited lab test reports."`,
    `${indent}            uploadDate="2026-12-16"`,
    `${indent}            duration="PT27S"`,
    `${indent}          />`,
    `${indent}        </div>`,
    `${indent}        <p className="mt-2.5 text-xs text-[#8B95A5]">`,
    `${indent}          Real 27-second floor walk-through of surface defect screening, furnace QC, CMA reports, and caliper checks in Wuhan, China.`,
    `${indent}        </p>`,
    `${indent}      </div>`,
    `${indent}    </div>`,
    `${indent}  </div>`,
    `${indent}</section>`,
    ``,
  ].join(eol);

  next = next.replace(anchorRe, block + m[0]);
  writeWithBackup(abs, next);
}

function patchCertifications() {
  const abs = path.join(ROOT, "src", "app", "certifications", "page.tsx");
  if (!fs.existsSync(abs)) throw new Error("Missing file: " + abs);
  const raw = fs.readFileSync(abs, "utf8");
  const eol = raw.includes("\r\n") ? "\r\n" : "\n";

  if (raw.includes(MARKER) || raw.includes(VIDEO_ID)) {
    log("[SKIP] src/app/certifications/page.tsx already includes " + VIDEO_ID);
    return;
  }

  let next = ensureImports(raw, eol);
  const lines = next.split(/\r?\n/);

  const headingIdx = lines.findIndex((l) =>
    l.includes("Why This Matters for Overseas Buyers")
  );
  if (headingIdx === -1) {
    throw new Error(
      'Could not find "Why This Matters for Overseas Buyers" in src/app/certifications/page.tsx'
    );
  }

  let sectionIdx = -1;
  for (let i = headingIdx; i >= Math.max(0, headingIdx - 12); i--) {
    if (/^\s*<section\b/.test(lines[i])) {
      sectionIdx = i;
      break;
    }
  }
  if (sectionIdx === -1) {
    console.error(
      "Context around heading:\n" +
        lines
          .slice(Math.max(0, headingIdx - 12), headingIdx + 3)
          .map((x, k) => `${Math.max(0, headingIdx - 12) + k + 1}: ${x}`)
          .join("\n")
    );
    throw new Error(
      "Could not find enclosing <section> before 'Why This Matters for Overseas Buyers'"
    );
  }

  const indentMatch = lines[sectionIdx].match(/^([ \t]*)/);
  const indent = indentMatch ? indentMatch[1] : "      ";

  const blockLines = [
    `${indent}{/* ${MARKER} */}`,
    `${indent}<section className="py-16 md:py-20 bg-[#1C1F26] text-[#F2F0ED] border-t border-white/10">`,
    `${indent}  <div className="max-w-5xl mx-auto px-6 md:px-12">`,
    `${indent}    <div className="mb-8 max-w-3xl">`,
    `${indent}      <p className="text-xs font-semibold uppercase tracking-wider text-[#DAA745] mb-2">`,
    `${indent}        Factory Floor QC Evidence (Wuhan, China)`,
    `${indent}      </p>`,
    `${indent}      <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#F2F0ED] mb-3">`,
    `${indent}        Watch Our In-House Inspection &amp; CMA Lab Documentation`,
    `${indent}      </h2>`,
    `${indent}      <p className="text-sm text-[#8B95A5] leading-relaxed">`,
    `${indent}        Certificates only matter when backed by daily shop-floor discipline. Watch how our`,
    `${indent}        Wuhan QC team screens finished panes under high-intensity light for edge chips and`,
    `${indent}        scratches, verifies furnace settings, logs CMA-accredited test reports, and checks`,
    `${indent}        thickness tolerances with vernier calipers prior to export packing.`,
    `${indent}      </p>`,
    `${indent}    </div>`,
    `${indent}    <div className="rounded-xl overflow-hidden border border-white/10 shadow-xl">`,
    `${indent}      <YouTubeEmbed`,
    `${indent}        videoId="${VIDEO_ID}"`,
    `${indent}        title="In-house architectural glass quality inspection and CMA testing at Sincere Glass Wuhan"`,
    `${indent}        aspectRatio="16/9"`,
    `${indent}      />`,
    `${indent}      <VideoSchema`,
    `${indent}        videoId="${VIDEO_ID}"`,
    `${indent}        name="In-House Architectural Glass Quality Inspection and Testing - Sincere Glass Wuhan"`,
    `${indent}        description="Shop-floor quality control at Sincere Glass in Wuhan, China: flashlight surface and edge-defect screening, furnace parameter monitoring, vernier caliper thickness verification, and CMA-accredited lab test reports."`,
    `${indent}        uploadDate="2026-12-16"`,
    `${indent}        duration="PT27S"`,
    `${indent}      />`,
    `${indent}    </div>`,
    `${indent}    <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-[#8B95A5]">`,
    `${indent}      <div className="rounded-lg border border-white/10 bg-white/5 p-3">`,
    `${indent}        <strong className="text-[#F2F0ED] block mb-0.5">1. Defect Screening</strong>`,
    `${indent}        Gloved flashlight check flagging edge chips, scratches &amp; visual inclusions.`,
    `${indent}      </div>`,
    `${indent}      <div className="rounded-lg border border-white/10 bg-white/5 p-3">`,
    `${indent}        <strong className="text-[#F2F0ED] block mb-0.5">2. Dimensional Accuracy</strong>`,
    `${indent}        Vernier caliper thickness checks &amp; tempering furnace parameter logging.`,
    `${indent}      </div>`,
    `${indent}      <div className="rounded-lg border border-white/10 bg-white/5 p-3">`,
    `${indent}        <strong className="text-[#F2F0ED] block mb-0.5">3. Verified Reports</strong>`,
    `${indent}        China 3C + Tier-1 MTC + CMA lab reports; SGS / Intertek / TUV on request.`,
    `${indent}      </div>`,
    `${indent}    </div>`,
    `${indent}  </div>`,
    `${indent}</section>`,
    ``,
  ];

  lines.splice(sectionIdx, 0, ...blockLines);
  writeWithBackup(abs, lines.join(eol));
}

function patchVettingBlog() {
  const abs = path.join(
    ROOT,
    "src",
    "app",
    "blog",
    "architectural-glass-supplier-china-vetting",
    "page.tsx"
  );
  if (!fs.existsSync(abs)) throw new Error("Missing file: " + abs);
  const raw = fs.readFileSync(abs, "utf8");
  const eol = raw.includes("\r\n") ? "\r\n" : "\n";

  if (raw.includes(MARKER) || raw.includes(VIDEO_ID)) {
    log(
      "[SKIP] src/app/blog/architectural-glass-supplier-china-vetting/page.tsx already includes " +
        VIDEO_ID
    );
    return;
  }

  let next = ensureImports(raw, eol);
  const anchorRe = /^([ \t]*)<h2 id="risk-5-financial">/m;
  const m = next.match(anchorRe);
  if (!m) {
    throw new Error(
      'Could not find <h2 id="risk-5-financial"> anchor in architectural-glass-supplier-china-vetting/page.tsx'
    );
  }
  const indent = m[1];

  const block = [
    `${indent}{/* ${MARKER} */}`,
    `${indent}<div className="my-8 rounded-2xl border border-[#3A4250]/60 bg-[#1B222C] p-5 md:p-6">`,
    `${indent}  <p className="text-xs font-semibold uppercase tracking-wider text-[#DAA745] mb-1.5">`,
    `${indent}    What Real Pre-Shipment QC Looks Like (Wuhan, China)`,
    `${indent}  </p>`,
    `${indent}  <p className="text-sm text-[#F2F0ED] font-semibold mb-3">`,
    `${indent}    Live Floor Inspection: Catching Edge Chips, Checking Caliper Tolerance &amp; CMA Reports`,
    `${indent}  </p>`,
    `${indent}  <div className="rounded-xl overflow-hidden border border-white/10">`,
    `${indent}    <YouTubeEmbed`,
    `${indent}      videoId="${VIDEO_ID}"`,
    `${indent}      title="Real architectural glass quality inspection at Sincere Glass Wuhan factory"`,
    `${indent}      aspectRatio="16/9"`,
    `${indent}    />`,
    `${indent}    <VideoSchema`,
    `${indent}      videoId="${VIDEO_ID}"`,
    `${indent}      name="In-House Architectural Glass Quality Inspection and Testing - Sincere Glass Wuhan"`,
    `${indent}      description="Real factory QC workflow in Wuhan, China: gloved flashlight screening catching edge chips and scratches, furnace control checks, CMA lab test reports, and vernier caliper thickness verification."`,
    `${indent}      uploadDate="2026-12-16"`,
    `${indent}      duration="PT27S"`,
    `${indent}    />`,
    `${indent}  </div>`,
    `${indent}  <p className="mt-3 text-xs text-[#8B95A5] leading-relaxed m-0">`,
    `${indent}    Notice the inspector flagging an edge defect under raking light rather than showing only`,
    `${indent}    staged showroom samples. When vetting any glass factory in China, ask to see rejected`,
    `${indent}    panes, caliper checks on stacked orders, and batch test reports matching the factory&apos;s`,
    `${indent}    legal name.`,
    `${indent}  </p>`,
    `${indent}</div>`,
    ``,
  ].join(eol);

  next = next.replace(anchorRe, block + m[0]);
  writeWithBackup(abs, next);
}

function main() {
  log("=== Embedding QC Inspection Video (" + VIDEO_ID + ") ===");
  patchAbout();
  patchCertifications();
  patchVettingBlog();
  log("=== Done ===");
}

main();
