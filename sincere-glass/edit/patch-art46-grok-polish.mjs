import fs from "fs";
import path from "path";

const ROOT = process.cwd();
const DRY_RUN = process.argv.includes("--dry-run");
const MARKER = "SG-ART46-GROK-POLISH-V1";

const PAGE_REL = "src/app/blog/importing-architectural-glass-from-china-to-middle-east/page.tsx";
const MATRIX_REL = "src/components/blog/article-46/GulfClimateSpecMatrix.tsx";

function log(msg) {
  console.log((DRY_RUN ? "[DRY-RUN] " : "") + msg);
}

function writeWithBackup(targetPath, content) {
  const rel = path.relative(ROOT, targetPath);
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
}

function patchArticle46Page() {
  const full = path.join(ROOT, PAGE_REL);
  if (!fs.existsSync(full)) {
    throw new Error("Missing target file: " + PAGE_REL);
  }
  let src = fs.readFileSync(full, "utf8");
  if (src.includes(MARKER)) {
    log("[SKIP]    " + PAGE_REL + " (already patched with " + MARKER + ")");
    return;
  }
  const eol = src.includes("\r\n") ? "\r\n" : "\n";

  // Fix #5: Upgrade 4-port landed cost SSR fallback list into a real semantic <table> with visible <caption>
  const oldBlockRe = /[ \t]*\{\/\* SOP v3\.0\.2 Full-Scenario SSR Static Baseline for MiddleEastLandedCostCalculator \*\/\}[\s\S]*?<\/div>(?=\r?\n\r?\n[ \t]*<MiddleEastLandedCostCalculator \/>)/;
  if (!oldBlockRe.test(src)) {
    throw new Error("Could not find MiddleEastLandedCostCalculator SSR baseline block in " + PAGE_REL);
  }

  const newTableBlock = [
    "        {/* " + MARKER + " - Copy-friendly SSR Landed Cost Comparison Table (4 GCC Ports) */}",
    '        <div className="not-prose my-6 overflow-x-auto rounded-xl border border-[#3A4250]/50 bg-[#1B212C] p-4">',
    "          <table",
    '            className="w-full min-w-[680px] text-left text-xs border-collapse text-[#CBD5E1]"',
    '            aria-label="2026 China to Middle East GCC port freight, customs duty, VAT, and indicative landed glass cost comparison"',
    "          >",
    '            <caption className="caption-bottom pt-3 text-left text-[11px] text-[#94A3B8]">',
    "              Table 2: 2026 China-to-GCC ocean freight (20&apos;GP vs. 40&apos; Open-Top), tariff/VAT rates, and indicative landed cost for Double-Silver Solar Low-E IGU (6T+12Ar+6T, FOB Wuhan base $42-$58/m&sup2;). Source: Sincere Glass Wuhan factory data (2026). Data verified: 2026-12-24.",
    "            </caption>",
    "            <thead>",
    '              <tr className="border-b border-white/15 text-[#DAA745] uppercase tracking-wider text-[11px]">',
    '                <th scope="col" className="py-2.5 pr-3">GCC Port</th>',
    '                <th scope="col" className="py-2.5 px-3">Transit</th>',
    '                <th scope="col" className="py-2.5 px-3">20&apos;GP Freight</th>',
    '                <th scope="col" className="py-2.5 px-3">40&apos;OT (Jumbo)</th>',
    '                <th scope="col" className="py-2.5 px-3">Duty + VAT</th>',
    '                <th scope="col" className="py-2.5 pl-3">Est. Landed Low-E IGU</th>',
    "              </tr>",
    "            </thead>",
    '            <tbody className="divide-y divide-white/10">',
    "              <tr>",
    '                <th scope="row" className="py-2.5 pr-3 font-bold text-white whitespace-nowrap">Jebel Ali, UAE</th>',
    '                <td className="py-2.5 px-3 whitespace-nowrap">18-24 days</td>',
    '                <td className="py-2.5 px-3 whitespace-nowrap">$1,650 - $2,450</td>',
    '                <td className="py-2.5 px-3 whitespace-nowrap">$3,600 - $5,200</td>',
    '                <td className="py-2.5 px-3 whitespace-nowrap">5% + 5% VAT*</td>',
    '                <td className="py-2.5 pl-3 font-semibold text-white whitespace-nowrap">~$52 - $72 / m&sup2;</td>',
    "              </tr>",
    "              <tr>",
    '                <th scope="row" className="py-2.5 pr-3 font-bold text-white whitespace-nowrap">Dammam / Jeddah, KSA</th>',
    '                <td className="py-2.5 px-3 whitespace-nowrap">20-26 days</td>',
    '                <td className="py-2.5 px-3 whitespace-nowrap">$1,850 - $2,750</td>',
    '                <td className="py-2.5 px-3 whitespace-nowrap">$3,900 - $5,600</td>',
    '                <td className="py-2.5 px-3 whitespace-nowrap">5% + 15% VAT + SABER</td>',
    '                <td className="py-2.5 pl-3 font-semibold text-white whitespace-nowrap">~$58 - $82 / m&sup2;</td>',
    "              </tr>",
    "              <tr>",
    '                <th scope="row" className="py-2.5 pr-3 font-bold text-white whitespace-nowrap">Hamad Port, Qatar</th>',
    '                <td className="py-2.5 px-3 whitespace-nowrap">20-27 days</td>',
    '                <td className="py-2.5 px-3 whitespace-nowrap">$1,800 - $2,650</td>',
    '                <td className="py-2.5 px-3 whitespace-nowrap">$3,850 - $5,500</td>',
    '                <td className="py-2.5 px-3 whitespace-nowrap">5% + 0% VAT</td>',
    '                <td className="py-2.5 pl-3 font-semibold text-white whitespace-nowrap">~$51 - $70 / m&sup2;</td>',
    "              </tr>",
    "              <tr>",
    '                <th scope="row" className="py-2.5 pr-3 font-bold text-white whitespace-nowrap">Sohar / Muscat, Oman</th>',
    '                <td className="py-2.5 px-3 whitespace-nowrap">18-25 days</td>',
    '                <td className="py-2.5 px-3 whitespace-nowrap">$1,750 - $2,550</td>',
    '                <td className="py-2.5 px-3 whitespace-nowrap">$3,750 - $5,350</td>',
    '                <td className="py-2.5 px-3 whitespace-nowrap">5% + 5% VAT</td>',
    '                <td className="py-2.5 pl-3 font-semibold text-white whitespace-nowrap">~$53 - $73 / m&sup2;</td>',
    "              </tr>",
    "            </tbody>",
    "          </table>",
    '          <p className="mt-3 mb-0 pt-2.5 border-t border-white/10 text-[11px] text-[#94A3B8]">',
    '            <strong className="text-white">Core 2026 FOB Wuhan Baselines:</strong> 12 mm HST Tempered ($26-$35/m&sup2;) | Double-Silver Low-E IGU ($42-$58/m&sup2;) | 10+1.52SGP+10 Laminated ($72-$98/m&sup2;) | Jumbo 3.3 m x 15 m Laminated ($92-$145/m&sup2;). *UAE VAT deferrable in Jebel Ali Free Zone.',
    "          </p>",
    "        </div>",
  ].join(eol);

  src = src.replace(oldBlockRe, newTableBlock);

  // Fix #6: Complete two-way internal link with /blog/laminated-glass-cost
  const linkAnchor = '<Link href="/blog/glass-shipping-container-loading-guide">container loading guide</Link>.';
  if (!src.includes(linkAnchor)) {
    throw new Error("Could not find container loading guide link anchor in " + PAGE_REL);
  }
  if (!src.includes("/blog/laminated-glass-cost")) {
    const linkReplacement =
      '<Link href="/blog/glass-shipping-container-loading-guide">container loading guide</Link>, or compare interlayer and crate pricing in our{" "}' +
      eol +
      '          <Link href="/blog/laminated-glass-cost">2026 laminated glass cost breakdown</Link>.';
    src = src.replace(linkAnchor, linkReplacement);
  }

  writeWithBackup(full, src);
}

function patchMatrixCaptionNumber() {
  const full = path.join(ROOT, MATRIX_REL);
  if (!fs.existsSync(full)) {
    log("[WARN]    Missing " + MATRIX_REL + ", skipping table number bump.");
    return;
  }
  const src = fs.readFileSync(full, "utf8");
  if (src.includes("Table 3: Middle East GCC architectural glass configurations")) {
    log("[SKIP]    " + MATRIX_REL + " (already Table 3)");
    return;
  }
  const patched = src.replace(
    "Table 2: Middle East GCC architectural glass configurations",
    "Table 3: Middle East GCC architectural glass configurations"
  );
  writeWithBackup(full, patched);
}

function main() {
  log("=== Applying Article #46 Grok Polish (" + MARKER + ") ===");
  patchArticle46Page();
  patchMatrixCaptionNumber();
  log("=== Done! Run `npm run build` to verify clean compilation. ===");
}

main();
