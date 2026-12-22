import fs from "fs";
import path from "path";

const ROOT = process.cwd();
const DRY_RUN = process.argv.includes("--dry-run");
const MARKER = "SG-QC-VIDEOS-20261221-V1";

function log(msg) {
  console.log((DRY_RUN ? "[DRY-RUN] " : "") + msg);
}

function writeWithBackup(targetPath, content) {
  if (DRY_RUN) {
    log("[WOULD UPDATE] " + path.relative(ROOT, targetPath));
    return;
  }
  const bak = targetPath + ".bak";
  if (!fs.existsSync(bak)) {
    fs.writeFileSync(bak, fs.readFileSync(targetPath, "utf8"), "utf8");
    log("Backup created: " + path.relative(ROOT, bak));
  }
  fs.writeFileSync(targetPath, content, "utf8");
  log("[UPDATED] " + path.relative(ROOT, targetPath));
}

function patchLowEProductPage() {
  const rel = "src/app/products/low-e-glass/page.tsx";
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) {
    log("[WARN] Missing file: " + rel);
    return;
  }
  const src = fs.readFileSync(full, "utf8");
  if (src.includes(MARKER) || src.includes("qV2tcI5b4EY")) {
    log("[SKIP] Already patched: " + rel);
    return;
  }
  const eol = src.includes("\r\n") ? "\r\n" : "\n";

  const section = [
    "        {/* " + MARKER + " */}",
    '        <section className="py-16 md:py-20 bg-[#12161F] border-t border-white/10">',
    '          <div className="max-w-5xl mx-auto px-6 md:px-12">',
    '            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">',
    '              <div className="lg:col-span-5">',
    '                <p className="text-xs uppercase tracking-wider text-[#DAA745] font-semibold mb-2">Wuhan Factory QC Proof</p>',
    '                <h2 className="font-display text-2xl md:text-3xl font-bold text-[#F2F0ED] tracking-tight">',
    "                  Pre-Shipment Low-E IGU Edge &amp; Seal Inspection",
    "                </h2>",
    '                <p className="mt-3 text-sm text-[#8B95A5] leading-relaxed">',
    "                  Before export crating in Wuhan, China, our QC inspectors scan every soft-coat Low-E insulated unit under high-intensity light to verify clean 10-15 mm edge deletion, uniform dual-seal silicone continuity, and zero surface blemishes.",
    "                </p>",
    '                <ul className="mt-4 space-y-2 text-xs text-[#CBD5E1]">',
    '                  <li><strong className="text-[#DAA745]">1.</strong> White-glove flashlight scan along the full dual-seal perimeter</li>',
    '                  <li><strong className="text-[#DAA745]">2.</strong> Batch traceability tied to Tier-1 float MTC &amp; China 3C records</li>',
    '                  <li><strong className="text-[#DAA745]">3.</strong> Optional CNAS / SGS / Intertek / TUV witness inspection on request</li>',
    "                </ul>",
    "              </div>",
    '              <div className="lg:col-span-7">',
    '                <div className="rounded-xl overflow-hidden border border-[#3A4250]/60 shadow-lg">',
    "                  <YouTubeEmbed",
    '                    videoId="qV2tcI5b4EY"',
    '                    title="Pre-Shipment Tempered and Insulated Glass QC Check - Sincere Glass Wuhan"',
    '                    aspectRatio="16/9"',
    "                  />",
    "                  <VideoSchema",
    '                    videoId="qV2tcI5b4EY"',
    '                    name="Pre-Shipment Tempered & Insulated Glass QC Check - Sincere Glass Wuhan"',
    '                    description="Close-up factory quality control inspection at Sincere Glass in Wuhan, China: white-glove flashlight scan along the dual-seal edge of tempered Low-E insulated glass before export crating."',
    '                    uploadDate="2026-12-22"',
    '                    duration="PT14S"',
    "                  />",
    "                </div>",
    "              </div>",
    "            </div>",
    "          </div>",
    "        </section>",
    ""
  ].join(eol);

  const anchorRe = /([ \t]*<LowEApps\s*\/>)/;
  if (!anchorRe.test(src)) {
    log("[WARN] Could not find <LowEApps /> anchor in " + rel);
    return;
  }
  const patched = src.replace(anchorRe, section + "$1");
  writeWithBackup(full, patched);
}

function patchArticle44Page() {
  const rel = "src/app/blog/tempered-low-e-glass/page.tsx";
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) {
    log("[WARN] Missing file: " + rel);
    return;
  }
  let src = fs.readFileSync(full, "utf8");
  if (src.includes(MARKER) || (src.includes("qV2tcI5b4EY") && src.includes("W48ZuA9k2C8"))) {
    log("[SKIP] Already patched: " + rel);
    return;
  }
  const eol = src.includes("\r\n") ? "\r\n" : "\n";

  // 1. Add imports if missing
  if (!src.includes('from "@/components/YouTubeEmbed"')) {
    const impAnchor = 'import TechNote from "@/components/blog/blocks/TechNote";';
    if (src.includes(impAnchor)) {
      src = src.replace(
        impAnchor,
        [
          impAnchor,
          'import YouTubeEmbed from "@/components/YouTubeEmbed";',
          'import VideoSchema from "@/components/VideoSchema";'
        ].join(eol)
      );
    } else {
      log("[WARN] Could not find TechNote import anchor in " + rel);
      return;
    }
  }

  // 2. Insert 2-column factory QC video proof grid right below <LowETemperingQCMatrix />
  const videoBlock = [
    "",
    "        {/* " + MARKER + " */}",
    '        <div className="not-prose my-8 rounded-2xl border border-[#3A4250]/50 bg-[#1B212C] p-6">',
    '          <div className="mb-5">',
    '            <span className="text-xs font-semibold uppercase tracking-wider text-[#DAA745]">',
    "              Wuhan Inspection Floor Footage",
    "            </span>",
    '            <h3 className="mt-1 text-lg font-bold text-[#F2F0ED]">',
    "              Live Pre-Shipment QC: Dual-Seal Edge Scan &amp; Batch Sheet Audit",
    "            </h3>",
    '            <p className="mt-1 text-xs text-[#8B95A5]">',
    "              Filmed directly on our finished-goods inspection floor in Wuhan, China before export crating.",
    "            </p>",
    "          </div>",
    '          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">',
    "            <div>",
    '              <div className="overflow-hidden rounded-xl border border-[#3A4250]/60">',
    "                <YouTubeEmbed",
    '                  videoId="qV2tcI5b4EY"',
    '                  title="Pre-Shipment Tempered and Insulated Glass QC Check - Sincere Glass Wuhan"',
    '                  aspectRatio="16/9"',
    "                />",
    "                <VideoSchema",
    '                  videoId="qV2tcI5b4EY"',
    '                  name="Pre-Shipment Tempered & Insulated Glass QC Check - Sincere Glass Wuhan"',
    '                  description="White-glove flashlight inspection of dual-seal silicone edges and coated glass surfaces on tempered insulated glass units at Sincere Glass Wuhan."',
    '                  uploadDate="2026-12-22"',
    '                  duration="PT14S"',
    "                />",
    "              </div>",
    '              <p className="mt-2.5 text-xs font-semibold text-[#F2F0ED]">1. Flashlight Dual-Seal &amp; Edge Inspection</p>',
    '              <p className="mt-1 text-xs text-[#8B95A5]">White-glove light scan checking 10-15 mm edge deletion sightlines, secondary silicone continuity, and surface clarity.</p>',
    "            </div>",
    "            <div>",
    '              <div className="overflow-hidden rounded-xl border border-[#3A4250]/60">',
    "                <YouTubeEmbed",
    '                  videoId="W48ZuA9k2C8"',
    '                  title="Architectural Glass Surface and Edge Quality Inspection - Sincere Glass Wuhan"',
    '                  aspectRatio="16/9"',
    "                />",
    "                <VideoSchema",
    '                  videoId="W48ZuA9k2C8"',
    '                  name="Architectural Glass Surface & Edge Quality Inspection - Sincere Glass Wuhan"',
    '                  description="Batch QC sheet audit and panel-by-panel surface and edge verification on A-frame steel racks at Sincere Glass Wuhan before export packing."',
    '                  uploadDate="2026-12-22"',
    '                  duration="PT14S"',
    "                />",
    "              </div>",
    '              <p className="mt-2.5 text-xs font-semibold text-[#F2F0ED]">2. Batch QC Sheet &amp; A-Frame Panel Audit</p>',
    '              <p className="mt-1 text-xs text-[#8B95A5]">Piece-by-piece dimensional, labeling, and batch traceability verification against float MTC and order schedules.</p>',
    "            </div>",
    "          </div>",
    "        </div>"
  ].join(eol);

  const matrixAnchor = "<LowETemperingQCMatrix />";
  if (!src.includes(matrixAnchor)) {
    log("[WARN] Could not find <LowETemperingQCMatrix /> anchor in " + rel);
    return;
  }
  const patched = src.replace(matrixAnchor, matrixAnchor + videoBlock);
  writeWithBackup(full, patched);
}

function main() {
  log("=== Running " + MARKER + " ===");
  patchLowEProductPage();
  patchArticle44Page();
  log("=== Done! Run `npm run build` next to verify green build. ===");
}

main();
