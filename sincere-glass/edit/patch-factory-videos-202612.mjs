#!/usr/bin/env node
/**
 * Sincere Glass - Batch Factory YouTube Videos & VideoSchema Patch
 * Marker: SG-FACTORY-VIDEOS-202612
 *
 * Embeds 5 new Wuhan factory YouTube clips (YouTubeEmbed + VideoSchema JSON-LD)
 * across 13 high-impact pages:
 *   - 2 Core pages: /about, Homepage CompanySnapshot
 *   - 4 Product pages: curved-tempered-glass, insulated-glass, low-e-glass, low-iron-glass
 *   - 1 Tool page: /tools/glass-container-load-calculator
 *   - 6 High-impression blog articles (SOP C16 real factory anchors)
 *
 * Usage:
 *   node edit\patch-factory-videos-202612.mjs --dry-run
 *   node edit\patch-factory-videos-202612.mjs
 *   npm run build
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DRY_RUN = process.argv.includes("--dry-run");
const MARKER = "SG-FACTORY-VIDEOS-202612";
const UPLOAD_DATE = "2026-12-01";

const VIDEOS = {
  gate: {
    id: "HIUzIrgjsyk",
    title: "Sincere Glass Wuhan factory entrance",
    name: "Sincere Glass Wuhan factory entrance",
    description:
      "Exterior entrance of the Sincere Glass (Wuhan Xincheng Glass Co., Ltd.) architectural glass manufacturing facility in Wuhan, Hubei, China.",
    duration: "PT8S",
    caption:
      "Exterior gate of our Wuhan architectural glass manufacturing facility in Hannan District, Hubei.",
  },
  storage: {
    id: "ISj_xLTZYEc",
    title: "Finished architectural glass A-frame rack storage",
    name: "Finished architectural glass A-frame rack storage",
    description:
      "Finished architectural safety glass panels organized on heavy-duty steel A-frame racks inside the Sincere Glass Wuhan warehouse before dispatch.",
    duration: "PT10S",
    caption:
      "Finished safety glass panels staged on steel A-frame racks in our Wuhan finished-goods warehouse.",
  },
  dispatch: {
    id: "7jN6dhjsXls",
    title: "Loaded glass transport truck departing Wuhan factory gate",
    name: "Loaded glass transport truck departing Wuhan factory gate",
    description:
      "Finished architectural glass order loaded onto a transport truck and departing the Sincere Glass factory gate in Wuhan, China.",
    duration: null,
    caption:
      "Loaded architectural glass shipment departing directly from our Wuhan factory gate.",
  },
  curvedSeal: {
    id: "_e_i5xgG_8g",
    title: "Curved insulated glass secondary silicone edge sealing",
    name: "Curved insulated glass secondary silicone edge sealing",
    description:
      "Pneumatic secondary structural silicone edge sealing on curved tempered insulated glass units at the Sincere Glass Wuhan production floor.",
    duration: "PT28S",
    caption:
      "Secondary structural silicone edge sealing applied to curved tempered insulated glass units on our Wuhan floor.",
  },
  vacuumLift: {
    id: "aKs0cPhugtk",
    title: "Vacuum lifter handling insulated glass onto transport A-frame",
    name: "Vacuum lifter handling insulated glass onto transport A-frame",
    description:
      "Overhead vacuum lifter transferring finished large-format insulated glass units onto steel A-frame transport racks at Sincere Glass Wuhan.",
    duration: "PT22S",
    caption:
      "Overhead vacuum lifter transferring finished insulated glass units onto steel A-frame transport racks.",
  },
};

function log(msg) {
  console.log((DRY_RUN ? "[DRY-RUN] " : "") + msg);
}

function schemaTag(v) {
  const dur = v.duration ? ' duration="' + v.duration + '"' : "";
  return (
    '<VideoSchema videoId="' +
    v.id +
    '" name="' +
    v.name +
    '" description="' +
    v.description +
    '" uploadDate="' +
    UPLOAD_DATE +
    '"' +
    dur +
    " />"
  );
}

function embedTag(v) {
  return (
    '<YouTubeEmbed videoId="' +
    v.id +
    '" title="' +
    v.title +
    '" aspectRatio="16/9" />'
  );
}

function ensureImports(src, eol) {
  let out = src;
  const needYT = !/import\s+YouTubeEmbed\s+from\s+["']@\/components\/YouTubeEmbed["']/.test(out);
  const needVS = !/import\s+VideoSchema\s+from\s+["']@\/components\/VideoSchema["']/.test(out);
  if (!needYT && !needVS) return out;

  const lines = [];
  if (needYT) lines.push('import YouTubeEmbed from "@/components/YouTubeEmbed";');
  if (needVS) lines.push('import VideoSchema from "@/components/VideoSchema";');

  const firstImportRe = /^(import\s+[^\r\n]+;)(\r?\n)/m;
  if (!firstImportRe.test(out)) {
    throw new Error("Could not find import statement anchor");
  }
  return out.replace(firstImportRe, "$1$2" + lines.join(eol) + eol);
}

function writeWithBackup(absPath, raw, updated) {
  if (DRY_RUN) return;
  const bak = absPath + ".bak";
  if (!fs.existsSync(bak)) {
    fs.writeFileSync(bak, raw, "utf8");
  }
  fs.writeFileSync(absPath, updated, "utf8");
}

function applyFilePatch(relPath, transformFn, summaryLabel) {
  const absPath = path.join(ROOT, relPath);
  if (!fs.existsSync(absPath)) {
    throw new Error("Missing file: " + relPath);
  }
  const raw = fs.readFileSync(absPath, "utf8");
  if (raw.includes(MARKER)) {
    log("[SKIP]  " + relPath + " (already patched)");
    return "skipped";
  }
  const eol = raw.includes("\r\n") ? "\r\n" : "\n";
  const updated = transformFn(raw, eol);
  if (updated === raw) {
    throw new Error("No changes applied to: " + relPath);
  }
  writeWithBackup(absPath, raw, updated);
  log("[PATCH] " + relPath + " -> " + summaryLabel);
  return "patched";
}

function patchAboutPage(raw, eol) {
  let src = ensureImports(raw, eol);
  const anchorRe = /(<FactoryBrollLoop[\s\S]*?\/>)/;
  if (!anchorRe.test(src)) {
    throw new Error("About page: <FactoryBrollLoop ... /> anchor not found");
  }
  const block = [
    "",
    "            {/* " + MARKER + " */}",
    '            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">',
    "              <div>",
    '                <div className="rounded-xl overflow-hidden">',
    "                  " + embedTag(VIDEOS.gate),
    "                  " + schemaTag(VIDEOS.gate),
    "                </div>",
    '                <p className="mt-2.5 text-xs font-semibold text-[#F2F0ED]">1. Wuhan Factory Gate</p>',
    '                <p className="mt-1 text-xs text-[#8B95A5]">' + VIDEOS.gate.caption + "</p>",
    "              </div>",
    "              <div>",
    '                <div className="rounded-xl overflow-hidden">',
    "                  " + embedTag(VIDEOS.storage),
    "                  " + schemaTag(VIDEOS.storage),
    "                </div>",
    '                <p className="mt-2.5 text-xs font-semibold text-[#F2F0ED]">2. Finished-Goods A-Frame Storage</p>',
    '                <p className="mt-1 text-xs text-[#8B95A5]">' + VIDEOS.storage.caption + "</p>",
    "              </div>",
    "              <div>",
    '                <div className="rounded-xl overflow-hidden">',
    "                  " + embedTag(VIDEOS.dispatch),
    "                  " + schemaTag(VIDEOS.dispatch),
    "                </div>",
    '                <p className="mt-2.5 text-xs font-semibold text-[#F2F0ED]">3. Direct Factory Dispatch</p>',
    '                <p className="mt-1 text-xs text-[#8B95A5]">' + VIDEOS.dispatch.caption + "</p>",
    "              </div>",
    "            </div>",
  ].join(eol);

  return src.replace(anchorRe, "$1" + block);
}

function patchCompanySnapshot(raw, eol) {
  let src = ensureImports(raw, eol);
  const anchorRe = /(<div className="text-xs md:text-sm text-\[#F2F0ED\]\/80">years in production<\/div>\r?\n\s*<\/div>\r?\n\s*<\/div>)/;
  if (!anchorRe.test(src)) {
    throw new Error("CompanySnapshot: stats grid closing anchor not found");
  }
  const block = [
    "",
    "        {/* " + MARKER + " */}",
    '        <div className="mt-10 max-w-2xl">',
    '          <p className="text-xs uppercase tracking-wider text-[#DAA745] font-semibold mb-2">Factory entrance footage</p>',
    '          <div className="rounded-xl overflow-hidden border border-white/10">',
    "            " + embedTag(VIDEOS.gate),
    "            " + schemaTag(VIDEOS.gate),
    "          </div>",
    '          <p className="mt-2 text-xs text-[#F2F0ED]/70">' + VIDEOS.gate.caption + "</p>",
    "        </div>",
  ].join(eol);

  return src.replace(anchorRe, "$1" + block);
}

function patchCurvedTemperedProduct(raw, eol) {
  let src = ensureImports(raw, eol);
  const anchorRe = /(<p className="mt-3 text-xs text-\[#8B95A5\]">Float glass loaded, heated past softening, bent to the target radius, and air-quenched on our curved tempering furnace\.<\/p>\r?\n\s*<\/div>)/;
  if (!anchorRe.test(src)) {
    throw new Error("curved-tempered-glass: furnace video caption anchor not found");
  }
  const block = [
    "",
    "          {/* " + MARKER + " */}",
    '          <div className="mt-10">',
    '            <div className="rounded-xl overflow-hidden">',
    "              " + embedTag(VIDEOS.curvedSeal),
    "              " + schemaTag(VIDEOS.curvedSeal),
    "            </div>",
    '            <p className="mt-3 text-xs text-[#8B95A5]">' + VIDEOS.curvedSeal.caption + "</p>",
    "          </div>",
  ].join(eol);

  return src.replace(anchorRe, "$1" + block);
}

function patchInsulatedProduct(raw, eol) {
  let src = ensureImports(raw, eol);
  const anchorRe = /(<VideoSchema videoId="qcSV4WG8nL0"[^\r\n]*\/>\s*(?:\{\/\*[^*]*\*\/\})?\r?\n\s*<\/div>)/;
  if (!anchorRe.test(src)) {
    throw new Error("insulated-glass: qcSV4WG8nL0 VideoSchema anchor not found");
  }
  const block = [
    "",
    "            {/* " + MARKER + " */}",
    '            <div className="mt-10">',
    '              <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-2">Finished IGU handling</p>',
    '              <h3 className="font-display text-xl md:text-2xl font-bold text-white mb-2">Vacuum lifter loading onto A-frame racks</h3>',
    '              <p className="mb-4 text-sm text-white/60">' + VIDEOS.vacuumLift.caption + "</p>",
    '              <div className="rounded-xl overflow-hidden">',
    "                " + embedTag(VIDEOS.vacuumLift),
    "                " + schemaTag(VIDEOS.vacuumLift),
    "              </div>",
    "            </div>",
  ].join(eol);

  return src.replace(anchorRe, "$1" + block);
}

function patchLowEProduct(raw, eol) {
  let src = ensureImports(raw, eol);
  const anchorRe = /^([ \t]*)(<SocialProof\s*\/>)/m;
  if (!anchorRe.test(src)) {
    throw new Error("low-e-glass: <SocialProof /> anchor not found");
  }
  const block = [
    "        {/* " + MARKER + " */}",
    '        <section className="py-16 md:py-20 bg-brand-dark border-t border-white/10">',
    '          <div className="max-w-5xl mx-auto px-6 md:px-12">',
    '            <div className="mb-8">',
    '              <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-2">Warehouse &amp; dispatch</p>',
    '              <h2 className="font-display text-2xl md:text-3xl font-bold text-white">Finished glass storage and factory dispatch</h2>',
    '              <p className="mt-2 text-sm text-white/60">Every Low-E order is staged on steel A-frame racks in our 20,000 m2 Wuhan facility and dispatched directly from the factory gate.</p>',
    "            </div>",
    '            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">',
    "              <div>",
    '                <div className="rounded-xl overflow-hidden">',
    "                  " + embedTag(VIDEOS.storage),
    "                  " + schemaTag(VIDEOS.storage),
    "                </div>",
    '                <p className="mt-3 text-xs text-white/60">' + VIDEOS.storage.caption + "</p>",
    "              </div>",
    "              <div>",
    '                <div className="rounded-xl overflow-hidden">',
    "                  " + embedTag(VIDEOS.dispatch),
    "                  " + schemaTag(VIDEOS.dispatch),
    "                </div>",
    '                <p className="mt-3 text-xs text-white/60">' + VIDEOS.dispatch.caption + "</p>",
    "              </div>",
    "            </div>",
    "          </div>",
    "        </section>",
    "",
  ].join(eol);

  return src.replace(anchorRe, block + "$1$2");
}

function patchLowIronProduct(raw, eol) {
  let src = ensureImports(raw, eol);
  const anchorRe = /^([ \t]*)(\{\/\*\s*6\.\s*Low Iron Technical Library)/m;
  if (!anchorRe.test(src)) {
    throw new Error("low-iron-glass: Section 6 comment anchor not found");
  }
  const block = [
    "      {/* " + MARKER + " */}",
    '      <section className="border-t border-slate-200 bg-slate-950 py-16 text-white">',
    '        <div className="mx-auto max-w-7xl px-6">',
    '          <div className="mb-8 max-w-3xl">',
    '            <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">Wuhan Factory Footage</p>',
    '            <h2 className="mt-2 text-3xl font-bold text-white">Finished-Goods Staging &amp; Direct Factory Dispatch</h2>',
    '            <p className="mt-3 text-sm leading-relaxed text-slate-300">After cutting, edging, and tempering on our Wuhan lines, finished architectural glass panels are staged on steel A-frame racks and loaded directly at our factory gate.</p>',
    "          </div>",
    '          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">',
    "            <div>",
    '              <div className="overflow-hidden rounded-xl">',
    "                " + embedTag(VIDEOS.storage),
    "                " + schemaTag(VIDEOS.storage),
    "              </div>",
    '              <p className="mt-3 text-xs text-slate-400">' + VIDEOS.storage.caption + "</p>",
    "            </div>",
    "            <div>",
    '              <div className="overflow-hidden rounded-xl">',
    "                " + embedTag(VIDEOS.dispatch),
    "                " + schemaTag(VIDEOS.dispatch),
    "              </div>",
    '              <p className="mt-3 text-xs text-slate-400">' + VIDEOS.dispatch.caption + "</p>",
    "            </div>",
    "          </div>",
    "        </div>",
    "      </section>",
    "",
  ].join(eol);

  return src.replace(anchorRe, block + "$1$2");
}

function patchContainerToolPage(raw, eol) {
  let src = ensureImports(raw, eol);
  const anchorRe = /(<section className="py-10 px-4 sm:px-6 lg:px-8 border-t border-\[#3A4250\]\/40">\r?\n\s*<div className="max-w-3xl mx-auto">\r?\n\s*<h2 className="text-xl md:text-2xl font-bold text-\[#F2F0ED\] mb-6">\r?\n\s*Frequently asked questions)/;
  if (!anchorRe.test(src)) {
    throw new Error("glass-container-load-calculator: FAQ section anchor not found");
  }
  const block = [
    "      {/* " + MARKER + " */}",
    '      <section className="py-10 px-4 sm:px-6 lg:px-8 border-t border-[#3A4250]/40">',
    '        <div className="max-w-3xl mx-auto">',
    '          <p className="text-xs uppercase tracking-wider text-[#DAA745] font-semibold mb-2">Factory loading &amp; dispatch</p>',
    '          <h2 className="text-xl md:text-2xl font-bold text-[#F2F0ED] mb-6">',
    "            Real rack loading and dispatch at our Wuhan plant",
    "          </h2>",
    '          <div className="grid md:grid-cols-2 gap-6">',
    "            <div>",
    '              <div className="rounded-xl overflow-hidden">',
    "                " + embedTag(VIDEOS.vacuumLift),
    "                " + schemaTag(VIDEOS.vacuumLift),
    "              </div>",
    '              <p className="mt-2.5 text-xs text-[#8B95A5]">' + VIDEOS.vacuumLift.caption + "</p>",
    "            </div>",
    "            <div>",
    '              <div className="rounded-xl overflow-hidden">',
    "                " + embedTag(VIDEOS.dispatch),
    "                " + schemaTag(VIDEOS.dispatch),
    "              </div>",
    '              <p className="mt-2.5 text-xs text-[#8B95A5]">' + VIDEOS.dispatch.caption + "</p>",
    "            </div>",
    "          </div>",
    "        </div>",
    "      </section>",
    "",
  ].join(eol);

  return src.replace(anchorRe, block + "$1");
}

const BLOG_VIDEO_PLAN = [
  {
    slug: "curved-glass-vs-flat-glass",
    video: VIDEOS.curvedSeal,
    heading: "Factory Footage: Curved Insulated Glass Edge Sealing",
  },
  {
    slug: "how-is-insulated-glass-made",
    video: VIDEOS.vacuumLift,
    heading: "Factory Footage: Vacuum Lifter Handling Finished IGUs",
  },
  {
    slug: "glass-shipping-container-loading-guide",
    video: VIDEOS.vacuumLift,
    heading: "Factory Footage: Loading Finished Panels onto Steel A-Frames",
  },
  {
    slug: "architectural-glass-supplier-china-vetting",
    video: VIDEOS.gate,
    heading: "Factory Verification: Sincere Glass Wuhan Plant Entrance",
  },
  {
    slug: "low-iron-glass-suppliers",
    video: VIDEOS.storage,
    heading: "Factory Footage: Finished Glass A-Frame Warehouse Staging",
  },
  {
    slug: "how-to-import-glass-from-china",
    video: VIDEOS.dispatch,
    heading: "Factory Footage: Direct Truck Dispatch from Our Wuhan Gate",
  },
];

function makeBlogPatcher(item) {
  return function patchBlog(raw, eol) {
    let src = ensureImports(raw, eol);
    const faqRe = /^([ \t]*)(<FAQ\b[^\r\n]*\/>)/m;
    const match = src.match(faqRe);
    if (!match) {
      throw new Error("Blog " + item.slug + ": <FAQ ... /> anchor not found");
    }
    const indent = match[1];
    const v = item.video;
    const block = [
      indent + "{/* " + MARKER + " */}",
      indent + '<div className="not-prose my-10 rounded-xl border border-slate-700/60 bg-[#1C1F26] p-6 text-[#F2F0ED]">',
      indent + '  <p className="text-xs font-semibold uppercase tracking-wider text-[#DAA745] mb-1">Wuhan Factory Footage</p>',
      indent + '  <h3 className="text-lg font-bold text-[#F2F0ED] mb-2">' + item.heading + "</h3>",
      indent + '  <p className="text-sm text-[#8B95A5] mb-4">' + v.caption + "</p>",
      indent + '  <div className="rounded-lg overflow-hidden">',
      indent + "    " + embedTag(v),
      indent + "    " + schemaTag(v),
      indent + "  </div>",
      indent + "</div>",
      "",
    ].join(eol);

    return src.replace(faqRe, block + "$1$2");
  };
}

function main() {
  log("=== Running " + MARKER + " ===");

  let patched = 0;
  let skipped = 0;

  const jobs = [
    ["src/app/about/page.tsx", patchAboutPage, "+3 videos (HIUzIrgjsyk, ISj_xLTZYEc, 7jN6dhjsXls)"],
    ["src/components/home/CompanySnapshot.tsx", patchCompanySnapshot, "+1 video (HIUzIrgjsyk)"],
    ["src/app/products/curved-tempered-glass/page.tsx", patchCurvedTemperedProduct, "+1 video (_e_i5xgG_8g)"],
    ["src/app/products/insulated-glass/page.tsx", patchInsulatedProduct, "+1 video (aKs0cPhugtk)"],
    ["src/app/products/low-e-glass/page.tsx", patchLowEProduct, "+2 videos (ISj_xLTZYEc, 7jN6dhjsXls)"],
    ["src/app/products/low-iron-glass/page.tsx", patchLowIronProduct, "+2 videos (ISj_xLTZYEc, 7jN6dhjsXls)"],
    ["src/app/tools/glass-container-load-calculator/page.tsx", patchContainerToolPage, "+2 videos (aKs0cPhugtk, 7jN6dhjsXls)"],
  ];

  for (const item of BLOG_VIDEO_PLAN) {
    jobs.push([
      "src/app/blog/" + item.slug + "/page.tsx",
      makeBlogPatcher(item),
      "+1 video (" + item.video.id + ")",
    ]);
  }

  for (const [relPath, fn, label] of jobs) {
    const res = applyFilePatch(relPath, fn, label);
    if (res === "patched") patched++;
    else skipped++;
  }

  console.log("");
  console.log("=== Summary (" + MARKER + ") ===");
  console.log("Total targets : " + jobs.length);
  console.log("Patched       : " + patched);
  console.log("Skipped       : " + skipped);
}

main();
