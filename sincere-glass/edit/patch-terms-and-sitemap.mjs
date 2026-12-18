#!/usr/bin/env node
/**
 * Sincere Glass - Add /terms (Terms of Sale & Warranty), wire into Footer & sitemap,
 * and backfill missing "low-iron-glass" into sitemap.ts productSlugs.
 *
 * Marker: SG-TERMS-AND-SITEMAP-V1
 *
 * Actions:
 *   1. Create src/app/terms/page.tsx (SG-TERMS-PAGE-V1, standalone zero external deps)
 *   2. Update src/components/Footer.tsx: add NextLink to /terms next to Privacy Policy
 *      (compatible whether SG-PRIVACY-LINKS-V1 has already run or not)
 *   3. Update src/app/sitemap.ts:
 *      - Insert "low-iron-glass" into productSlugs (both EN & ES /products/low-iron-glass exist)
 *      - Append EN-only /terms entry before `return entries;` (avoids /es/terms 404)
 *
 * Usage:
 *   node edit\patch-terms-and-sitemap.mjs --dry-run
 *   node edit\patch-terms-and-sitemap.mjs
 *   npm run build
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DRY_RUN = process.argv.includes("--dry-run");
const FORCE = process.argv.includes("--force");
const MARKER = "SG-TERMS-AND-SITEMAP-V1";
const PAGE_MARKER = "SG-TERMS-PAGE-V1";

const TERMS_CONTENT = [
  "// SG-TERMS-PAGE-V1",
  "import type { Metadata } from \"next\";",
  "import Link from \"next/link\";",
  "",
  "export const metadata: Metadata = {",
  "  title: \"Terms of Sale & Warranty Policy | Sincere Glass\",",
  "  description:",
  "    \"B2B export terms of sale, Incoterms 2020, payment verification, quality inspection, transit damage claims, and limited product warranty for Sincere Glass (Wuhan, China).\",",
  "  alternates: {",
  "    canonical: \"https://sincereglass.com/terms\",",
  "  },",
  "  robots: {",
  "    index: true,",
  "    follow: true,",
  "  },",
  "};",
  "",
  "export default function TermsOfSalePage() {",
  "  return (",
  "    <main className=\"bg-white text-brand-dark\">",
  "      {/* Header Banner */}",
  "      <section className=\"bg-brand-dark text-white pt-28 pb-14 md:pt-32 md:pb-16\">",
  "        <div className=\"max-w-4xl mx-auto px-6 md:px-12\">",
  "          <p className=\"text-xs uppercase tracking-wider text-brand-accent font-semibold mb-3\">",
  "            Commercial Terms &amp; Warranty",
  "          </p>",
  "          <h1 className=\"font-display text-3xl sm:text-4xl font-bold tracking-tight text-white\">",
  "            Terms of Sale &amp; Export Conditions",
  "          </h1>",
  "          <p className=\"mt-3 text-sm sm:text-base text-white/70 max-w-2xl leading-relaxed\">",
  "            Standard B2B commercial terms, quality inspection procedures, transit claim rules, and",
  "            limited warranty coverage for architectural glass supplied by Sincere Glass (Wuhan",
  "            Xincheng Glass Co., Ltd. / Hubei Xinzhicheng Glass Co., Ltd.).",
  "          </p>",
  "          <p className=\"mt-4 text-xs text-white/50\">",
  "            Effective Date: December 17, 2026 &middot; Last Updated: December 17, 2026",
  "          </p>",
  "        </div>",
  "      </section>",
  "",
  "      {/* Main Content */}",
  "      <section className=\"py-12 md:py-16\">",
  "        <div className=\"max-w-4xl mx-auto px-6 md:px-12 space-y-10 text-sm sm:text-base leading-relaxed text-brand-muted\">",
  "          {/* Quick Commercial Summary Box */}",
  "          <div className=\"grid grid-cols-1 sm:grid-cols-3 gap-4\">",
  "            <div className=\"rounded-xl border border-black/10 bg-brand-lighter p-4\">",
  "              <p className=\"text-xs uppercase tracking-wider text-brand-accent font-semibold\">",
  "                Trade Scope",
  "              </p>",
  "              <p className=\"mt-1 font-display text-base font-bold text-brand-dark\">",
  "                B2B Factory Direct",
  "              </p>",
  "              <p className=\"mt-1 text-xs text-brand-muted\">",
  "                Standard MOQ 100 m&sup2; (project-based for custom curved lots)",
  "              </p>",
  "            </div>",
  "            <div className=\"rounded-xl border border-black/10 bg-brand-lighter p-4\">",
  "              <p className=\"text-xs uppercase tracking-wider text-brand-accent font-semibold\">",
  "                Delivery Terms",
  "              </p>",
  "              <p className=\"mt-1 font-display text-base font-bold text-brand-dark\">",
  "                EXW / FOB / CIF",
  "              </p>",
  "              <p className=\"mt-1 text-xs text-brand-muted\">",
  "                Incoterms 2020 via Wuhan, Shanghai, or Ningbo ports",
  "              </p>",
  "            </div>",
  "            <div className=\"rounded-xl border border-black/10 bg-brand-lighter p-4\">",
  "              <p className=\"text-xs uppercase tracking-wider text-brand-accent font-semibold\">",
  "                Claims Window",
  "              </p>",
  "              <p className=\"mt-1 font-display text-base font-bold text-brand-dark\">",
  "                72-Hour Arrival Notice",
  "              </p>",
  "              <p className=\"mt-1 text-xs text-brand-muted\">",
  "                Photo &amp; video evidence upon container unsealing",
  "              </p>",
  "            </div>",
  "          </div>",
  "",
  "          <div>",
  "            <h2 className=\"font-display text-xl font-bold text-brand-dark mb-3\">",
  "              1. Scope &amp; Contracting Entities",
  "            </h2>",
  "            <p>",
  "              These Terms of Sale govern commercial quotations, purchase orders, and export supply",
  "              agreements between business buyers (contractors, facade engineers, developers, and",
  "              wholesale distributors) and{\" \"}",
  "              <strong className=\"text-brand-dark\">Wuhan Xincheng Glass Co., Ltd.</strong> or its",
  "              affiliated manufacturing entity{\" \"}",
  "              <strong className=\"text-brand-dark\">Hubei Xinzhicheng Glass Co., Ltd.</strong>{\" \"}",
  "              (collectively <strong className=\"text-brand-dark\">&quot;Sincere Glass&quot;</strong>",
  "              ), operating in Wuhan and Honghu, Hubei, China. Where a signed Proforma Invoice (PI)",
  "              or formal Sales Contract specifies project-specific terms, the signed document takes",
  "              precedence over this general summary.",
  "            </p>",
  "          </div>",
  "",
  "          <div>",
  "            <h2 className=\"font-display text-xl font-bold text-brand-dark mb-3\">",
  "              2. Quotations, MOQ &amp; Drawing Approval",
  "            </h2>",
  "            <ul className=\"list-disc pl-5 space-y-2\">",
  "              <li>",
  "                <strong className=\"text-brand-dark\">Quote Validity:</strong> Unless otherwise stated",
  "                on the Proforma Invoice, FOB and CIF quotations remain valid for 15 calendar days",
  "                due to raw float glass and ocean freight rate fluctuations.",
  "              </li>",
  "              <li>",
  "                <strong className=\"text-brand-dark\">Minimum Order Quantity (MOQ):</strong> Standard",
  "                commercial MOQ is 100 m&sup2; per specification for flat tempered, laminated, IGU,",
  "                Low-E, low-iron, and ceramic-frit glass. Custom curved glass or trial lots under",
  "                100 m&sup2; are evaluated per project based on tooling and crate utilization.",
  "              </li>",
  "              <li>",
  "                <strong className=\"text-brand-dark\">Production Sign-Off:</strong> Because tempered",
  "                and laminated glass cannot be re-cut or drilled after processing, production starts",
  "                only after buyer confirmation of the final glazing schedule, CAD shop drawings",
  "                (hole diameters, notches, bend radii, and coating surface), and deposit receipt.",
  "              </li>",
  "            </ul>",
  "          </div>",
  "",
  "          <div>",
  "            <h2 className=\"font-display text-xl font-bold text-brand-dark mb-3\">",
  "              3. Payment Terms &amp; Anti-Fraud Verification",
  "            </h2>",
  "            <ul className=\"list-disc pl-5 space-y-2\">",
  "              <li>",
  "                <strong className=\"text-brand-dark\">Standard T/T:</strong> 30% deposit upon order",
  "                confirmation to lock raw float glass allocation and production scheduling; 70%",
  "                balance prior to shipment (or against copy of Bill of Lading where agreed in the",
  "                Sales Contract).",
  "              </li>",
  "              <li>",
  "                <strong className=\"text-brand-dark\">Letter of Credit (L/C):</strong> Irrevocable",
  "                L/C at sight issued by a first-class international bank may be accepted for",
  "                qualified multi-container contracts.",
  "              </li>",
  "              <li>",
  "                <strong className=\"text-brand-dark\">Wire Security Notice:</strong> Sincere Glass",
  "                never changes beneficiary bank details via unverified third-party email addresses.",
  "                Always confirm remittance instructions directly via{\" \"}",
  "                <strong className=\"text-brand-dark\">inquiry@sincereglass.com</strong> and voice or",
  "                video verification on our official WhatsApp line before wiring funds.",
  "              </li>",
  "            </ul>",
  "          </div>",
  "",
  "          <div>",
  "            <h2 className=\"font-display text-xl font-bold text-brand-dark mb-3\">",
  "              4. Lead Times &amp; Manufacturing Tolerances",
  "            </h2>",
  "            <ul className=\"list-disc pl-5 space-y-2\">",
  "              <li>",
  "                <strong className=\"text-brand-dark\">Typical Lead Times:</strong> 7&ndash;15 working",
  "                days for standard flat tempered or laminated glass; 15&ndash;25 working days for",
  "                insulated glass units (IGU), jumbo panels (up to 3.3 m &times; 15 m), curved",
  "                tempered/laminated glass, or custom ceramic-frit orders, measured from deposit",
  "                receipt and final CAD sign-off.",
  "              </li>",
  "              <li>",
  "                <strong className=\"text-brand-dark\">Dimensional &amp; Visual Standards:</strong>{\" \"}",
  "                Unless a stricter project tolerance is specified in the Sales Contract, fabrication",
  "                tolerances (dimensions, thickness, edge work, overall bow, and roller-wave",
  "                distortion) follow China GB 15763 / GB 11614 and aligned ASTM C1048 / C1172 or EN",
  "                12150 / EN 14449 reference thresholds.",
  "              </li>",
  "            </ul>",
  "          </div>",
  "",
  "          <div>",
  "            <h2 className=\"font-display text-xl font-bold text-brand-dark mb-3\">",
  "              5. Quality Inspection, Compliance &amp; Export Documentation",
  "            </h2>",
  "            <p className=\"mb-3\">",
  "              Every export batch undergoes in-house factory screening (high-intensity edge and",
  "              surface inspection, vernier caliper thickness verification, and furnace fragmentation",
  "              sampling) prior to crating.",
  "            </p>",
  "            <ul className=\"list-disc pl-5 space-y-2\">",
  "              <li>",
  "                <strong className=\"text-brand-dark\">Standard Documentation:</strong> China 3C (CCC)",
  "                safety glass certification, Tier-1 raw float mill test certificates (MTC), in-house",
  "                batch QC report, Commercial Invoice, Packing List, and Bill of Lading.",
  "              </li>",
  "              <li>",
  "                <strong className=\"text-brand-dark\">Third-Party &amp; Regional Clearance:</strong>{\" \"}",
  "                Pre-shipment inspection or project-specific batch testing via CNAS, SGS, Intertek,",
  "                or TUV, as well as ASEAN FORM E certificates of origin and SABER / SASO compliance",
  "                support, can be arranged upon buyer request at order confirmation.",
  "              </li>",
  "            </ul>",
  "          </div>",
  "",
  "          <div>",
  "            <h2 className=\"font-display text-xl font-bold text-brand-dark mb-3\">",
  "              6. Export Packaging, Delivery &amp; Transit Damage Claims",
  "            </h2>",
  "            <ul className=\"list-disc pl-5 space-y-2\">",
  "              <li>",
  "                <strong className=\"text-brand-dark\">Export Crating:</strong> Glass is packed in",
  "                fumigation-free export plywood crates or steel A-frames with anti-mildew interleaving",
  "                paper or cork pads, waterproof wrapping, and container-bracing timber suited for",
  "                high-humidity ocean routes.",
  "              </li>",
  "              <li>",
  "                <strong className=\"text-brand-dark\">Risk Transfer:</strong> Delivery and risk",
  "                transfer follow the Incoterms 2020 rule stated on the Proforma Invoice (EXW Wuhan,",
  "                FOB Wuhan/Shanghai/Ningbo, or CIF destination port).",
  "              </li>",
  "              <li>",
  "                <strong className=\"text-brand-dark\">72-Hour Arrival Claim Procedure:</strong> Buyers",
  "                must inspect crate condition upon container unsealing and notify Sincere Glass in",
  "                writing within 72 hours of delivery with crate serial labels, container seal photos,",
  "                and clear video/photo evidence of any shortage, breakage, or manufacturing defect.",
  "                Verified factory-fault units are replaced at our cost or credited against the order;",
  "                under CIF shipments, we provide full documentation support for marine cargo",
  "                insurance claims.",
  "              </li>",
  "            </ul>",
  "          </div>",
  "",
  "          <div>",
  "            <h2 className=\"font-display text-xl font-bold text-brand-dark mb-3\">",
  "              7. Limited Product Warranty",
  "            </h2>",
  "            <p className=\"mb-3\">",
  "              Subject to proper storage, handling, framing drainage, and glazing installation in",
  "              accordance with recognized architectural glazing guidelines, Sincere Glass warrants",
  "              that products conform to the agreed Proforma Invoice specifications at delivery and",
  "              provides:",
  "            </p>",
  "            <ul className=\"list-disc pl-5 space-y-2\">",
  "              <li>",
  "                <strong className=\"text-brand-dark\">Insulated Glass Units (IGU):</strong> 5-year",
  "                limited warranty from shipment date against material obstruction of vision caused by",
  "                internal dust or moisture condensation resulting from primary/secondary edge-seal",
  "                failure.",
  "              </li>",
  "              <li>",
  "                <strong className=\"text-brand-dark\">Laminated Safety Glass:</strong> 5-year limited",
  "                warranty from shipment date against visible interlayer delamination or edge bubbling",
  "                exceeding applicable architectural glazing allowances (PVB/SGP).",
  "              </li>",
  "              <li>",
  "                <strong className=\"text-brand-dark\">Exclusions:</strong> This warranty does not",
  "                cover breakage after delivery, spontaneous breakage of non-Heat-Soak-Tested (non-HST)",
  "                tempered glass due to nickel sulfide inclusions, glass exposed to standing water or",
  "                incompatible acidic/solvent sealants, post-delivery surface scratches, or damage",
  "                from structural movement or improper installation. Liability is strictly limited to",
  "                replacement glass supply (FOB Wuhan) or pro-rata invoice credit for defective units",
  "                and excludes site labor, craneage, or consequential project damages.",
  "              </li>",
  "            </ul>",
  "          </div>",
  "",
  "          <div>",
  "            <h2 className=\"font-display text-xl font-bold text-brand-dark mb-3\">",
  "              8. Custom Order Changes, Cancellation &amp; Force Majeure",
  "            </h2>",
  "            <p>",
  "              Because architectural glass is fabricated to project-specific dimensions, hole",
  "              patterns, and coating specs, confirmed orders cannot be cancelled or altered free of",
  "              charge once raw float glass cutting has commenced. Any approved revision after cutting",
  "              is billed for completed material and processing costs. Neither party is liable for",
  "              delays caused by force majeure events (including severe weather, port congestion,",
  "              customs holds, or regulatory disruptions beyond reasonable control).",
  "            </p>",
  "          </div>",
  "",
  "          {/* Contact & Legal Cross-Links */}",
  "          <div className=\"rounded-xl border border-black/10 bg-brand-lighter p-6\">",
  "            <h2 className=\"font-display text-lg font-bold text-brand-dark mb-3\">",
  "              9. Contract &amp; Quality Inquiries",
  "            </h2>",
  "            <p className=\"mb-3\">",
  "              Need a customized Sales Contract, sample Proforma Invoice, or pre-shipment inspection",
  "              schedule for your project? Contact our Wuhan export team directly:",
  "            </p>",
  "            <ul className=\"space-y-1.5 text-sm text-brand-dark\">",
  "              <li>",
  "                <strong>Company:</strong> Sincere Glass (Wuhan Xincheng Glass Co., Ltd. / Hubei",
  "                Xinzhicheng Glass Co., Ltd.)",
  "              </li>",
  "              <li>",
  "                <strong>Address:</strong> Wujin Industrial Park, Hannan District, Wuhan, Hubei, China",
  "              </li>",
  "              <li>",
  "                <strong>Email:</strong>{\" \"}",
  "                <a",
  "                  href=\"mailto:inquiry@sincereglass.com\"",
  "                  className=\"underline decoration-brand-accent underline-offset-2 hover:text-brand-accent\"",
  "                >",
  "                  inquiry@sincereglass.com",
  "                </a>",
  "              </li>",
  "              <li>",
  "                <strong>WhatsApp:</strong>{\" \"}",
  "                <a",
  "                  href=\"https://wa.me/8615927343932\"",
  "                  target=\"_blank\"",
  "                  rel=\"noopener noreferrer\"",
  "                  className=\"underline decoration-brand-accent underline-offset-2 hover:text-brand-accent\"",
  "                >",
  "                  +86 159 2734 3932",
  "                </a>",
  "              </li>",
  "            </ul>",
  "            <div className=\"mt-5 flex flex-wrap gap-3\">",
  "              <Link",
  "                href=\"/certifications\"",
  "                className=\"px-4 py-2 rounded-md bg-brand-dark text-white text-xs font-semibold hover:bg-brand-dark/90 transition-colors\"",
  "              >",
  "                View Certifications &amp; QC",
  "              </Link>",
  "              <Link",
  "                href=\"/privacy\"",
  "                className=\"px-4 py-2 rounded-md border border-black/15 text-brand-dark text-xs font-semibold hover:border-brand-dark transition-colors\"",
  "              >",
  "                Privacy Policy",
  "              </Link>",
  "              <Link",
  "                href=\"/contact\"",
  "                className=\"px-4 py-2 rounded-md border border-black/15 text-brand-dark text-xs font-semibold hover:border-brand-dark transition-colors\"",
  "              >",
  "                Contact Export Team",
  "              </Link>",
  "            </div>",
  "          </div>",
  "        </div>",
  "      </section>",
  "    </main>",
  "  );",
  "}"
].join("\n") + "\n";

function log(msg) {
  console.log((DRY_RUN ? "[DRY-RUN] " : "") + msg);
}

function detectEol(text) {
  return text.includes("\r\n") ? "\r\n" : "\n";
}

function backupOnce(absPath, raw) {
  if (DRY_RUN) return;
  const bak = absPath + ".bak";
  if (!fs.existsSync(bak)) {
    fs.writeFileSync(bak, raw, "utf8");
    log("[BAK]     " + path.relative(ROOT, bak));
  }
}

function writeUpdated(absPath, original, updated) {
  if (DRY_RUN) {
    log("[WOULD UPDATE] " + path.relative(ROOT, absPath));
    return;
  }
  backupOnce(absPath, original);
  fs.writeFileSync(absPath, updated, "utf8");
  log("[UPDATED] " + path.relative(ROOT, absPath));
}

function createTermsPage() {
  const rel = path.join("src", "app", "terms", "page.tsx");
  const abs = path.join(ROOT, rel);

  if (fs.existsSync(abs) && !FORCE) {
    const existing = fs.readFileSync(abs, "utf8");
    if (existing.includes(PAGE_MARKER)) {
      log("[SKIP]    " + rel + " already has " + PAGE_MARKER);
      return;
    }
  }

  if (DRY_RUN) {
    log("[WOULD WRITE]  " + rel + " (" + Buffer.byteLength(TERMS_CONTENT, "utf8") + " bytes)");
    return;
  }

  fs.mkdirSync(path.dirname(abs), { recursive: true });
  if (fs.existsSync(abs)) {
    backupOnce(abs, fs.readFileSync(abs, "utf8"));
  }
  fs.writeFileSync(abs, TERMS_CONTENT, "utf8");
  log("[WRITTEN] " + rel);
}

function patchFooter() {
  const rel = path.join("src", "components", "Footer.tsx");
  const abs = path.join(ROOT, rel);
  if (!fs.existsSync(abs)) {
    throw new Error("Missing file: " + rel);
  }
  const raw = fs.readFileSync(abs, "utf8");
  if (raw.includes(MARKER) || raw.includes('href="/terms"') || raw.includes("href='/terms'")) {
    log("[SKIP]    " + rel + " already links to /terms");
    return;
  }

  const eol = detectEol(raw);
  let next = raw;

  // Ensure NextLink is imported without colliding with LocalizedLink
  if (!/import\s+NextLink\s+from\s+["']next\/link["']/.test(next)) {
    const locImportRe = /(import\s+Link\s+from\s+["']@\/components\/LocalizedLink["'];)/;
    if (!locImportRe.test(next)) {
      throw new Error("LocalizedLink import anchor not found in " + rel);
    }
    next = next.replace(locImportRe, "$1" + eol + 'import NextLink from "next/link";');
  }

  // Case A: SG-PRIVACY-LINKS-V1 is already present in Footer.tsx
  const privacyLinkRe =
    /([ \t]*)(<NextLink href="\/privacy" className="hover:text-white transition-colors">\r?\n[ \t]*Privacy Policy\r?\n[ \t]*<\/NextLink>)/;
  const mA = next.match(privacyLinkRe);

  if (mA) {
    const indent = mA[1];
    const addition = [
      mA[1] + mA[2],
      indent + '{/* ' + MARKER + ' */}',
      indent + '<span className="hidden sm:inline text-white/20" aria-hidden="true">&middot;</span>',
      indent + '<NextLink href="/terms" className="hover:text-white transition-colors">',
      indent + "  Terms of Sale",
      indent + "</NextLink>",
    ].join(eol);
    next = next.replace(privacyLinkRe, addition);
    writeUpdated(abs, raw, next);
    return;
  }

  // Case B: fallback if Footer.tsx still has original single-line copyright bar
  const barRe =
    /([ \t]*)<div className="border-t border-white\/10 mt-12 pt-6 text-sm text-center text-white\/40">\r?\n[ \t]*&copy; \{new Date\(\)\.getFullYear\(\)\} Sincere Glass\. \{t\("footer\.allRightsReserved"\)\}\r?\n[ \t]*<\/div>/;
  const mB = next.match(barRe);
  if (!mB) {
    throw new Error("Neither /privacy link anchor nor original copyright bar anchor found in " + rel);
  }
  const indent = mB[1];
  const replacement = [
    indent + "{/* " + MARKER + " */}",
    indent + '<div className="border-t border-white/10 mt-12 pt-6 text-sm text-center text-white/40 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4">',
    indent + '  <span>&copy; {new Date().getFullYear()} Sincere Glass. {t("footer.allRightsReserved")}</span>',
    indent + '  <span className="hidden sm:inline text-white/20" aria-hidden="true">&middot;</span>',
    indent + '  <NextLink href="/privacy" className="hover:text-white transition-colors">',
    indent + "    Privacy Policy",
    indent + "  </NextLink>",
    indent + '  <span className="hidden sm:inline text-white/20" aria-hidden="true">&middot;</span>',
    indent + '  <NextLink href="/terms" className="hover:text-white transition-colors">',
    indent + "    Terms of Sale",
    indent + "  </NextLink>",
    indent + "</div>",
  ].join(eol);
  next = next.replace(barRe, replacement);
  writeUpdated(abs, raw, next);
}

function patchSitemap() {
  const rel = path.join("src", "app", "sitemap.ts");
  const abs = path.join(ROOT, rel);
  if (!fs.existsSync(abs)) {
    throw new Error("Missing file: " + rel);
  }
  const raw = fs.readFileSync(abs, "utf8");
  const eol = detectEol(raw);
  let next = raw;
  let changed = false;

  // 1. Add "low-iron-glass" into productSlugs (both EN & ES product pages are live)
  if (!/["']low-iron-glass["']/.test(next)) {
    const curvedRe = /([ \t]*)("curved-tempered-glass",)/;
    if (!curvedRe.test(next)) {
      throw new Error('"curved-tempered-glass", anchor not found in ' + rel);
    }
    next = next.replace(
      curvedRe,
      '$1$2' + eol + '$1"low-iron-glass", // ' + MARKER
    );
    changed = true;
    log("[PLAN]    sitemap.ts: add low-iron-glass to productSlugs (EN + ES)");
  } else {
    log("[SKIP]    sitemap.ts: low-iron-glass already in productSlugs");
  }

  // 2. Add standalone EN-only /terms entry before `return entries;`
  if (!/["']\/terms["']/.test(next)) {
    const returnRe = /(\r?\n)([ \t]*)(return entries;)/;
    const m = next.match(returnRe);
    if (!m) {
      throw new Error("return entries; anchor not found in " + rel);
    }
    const indent = m[2];
    const injection = [
      "",
      indent + "// " + MARKER + ": EN-only legal page (move to staticPaths once /es/terms is synced)",
      indent + "entries.push({",
      indent + '  url: SITE + "/terms",',
      indent + "  lastModified: now,",
      indent + '  changeFrequency: "yearly",',
      indent + "  priority: 0.3,",
      indent + "});",
      "",
      indent + "return entries;",
    ].join(eol);
    next = next.replace(returnRe, eol + injection);
    changed = true;
    log("[PLAN]    sitemap.ts: add EN-only /terms entry");
  } else {
    log("[SKIP]    sitemap.ts: /terms already present");
  }

  if (!changed) {
    log("[SKIP]    " + rel + " already up to date");
    return;
  }
  writeUpdated(abs, raw, next);
}

log("=== Running " + MARKER + " ===");
createTermsPage();
patchFooter();
patchSitemap();
log("=== Done! Run `npm run build` next to verify. ===");
