#!/usr/bin/env node
/**
 * Sincere Glass - Add Standalone /privacy Policy Page (Meta Lead Ads Compliant)
 * Marker: SG-PRIVACY-PAGE-V1
 *
 * Creates:
 *   src/app/privacy/page.tsx
 *
 * Usage:
 *   node edit\patch-privacy-page.mjs --dry-run
 *   node edit\patch-privacy-page.mjs
 *   npm run build
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DRY_RUN = process.argv.includes("--dry-run");
const FORCE = process.argv.includes("--force");
const MARKER = "SG-PRIVACY-PAGE-V1";

const TARGET_REL = path.join("src", "app", "privacy", "page.tsx");
const TARGET_ABS = path.join(ROOT, TARGET_REL);

const CONTENT = [
  "// SG-PRIVACY-PAGE-V1",
  "import type { Metadata } from \"next\";",
  "import Link from \"next/link\";",
  "",
  "export const metadata: Metadata = {",
  "  title: \"Privacy Policy | Sincere Glass\",",
  "  description:",
  "    \"Privacy Policy for Sincere Glass (Wuhan Xincheng Glass Co., Ltd.). Learn how we collect, use, and protect B2B project inquiry data submitted via sincereglass.com, email, WhatsApp, and Meta Lead Ads.\",",
  "  alternates: {",
  "    canonical: \"https://sincereglass.com/privacy\",",
  "  },",
  "  robots: {",
  "    index: true,",
  "    follow: true,",
  "  },",
  "};",
  "",
  "export default function PrivacyPolicyPage() {",
  "  return (",
  "    <main className=\"bg-white text-brand-dark\">",
  "      {/* Header Banner */}",
  "      <section className=\"bg-brand-dark text-white pt-28 pb-14 md:pt-32 md:pb-16\">",
  "        <div className=\"max-w-4xl mx-auto px-6 md:px-12\">",
  "          <p className=\"text-xs uppercase tracking-wider text-brand-accent font-semibold mb-3\">",
  "            Legal &amp; Data Protection",
  "          </p>",
  "          <h1 className=\"font-display text-3xl sm:text-4xl font-bold tracking-tight text-white\">",
  "            Privacy Policy",
  "          </h1>",
  "          <p className=\"mt-3 text-sm sm:text-base text-white/70 max-w-2xl leading-relaxed\">",
  "            How Sincere Glass (Wuhan Xincheng Glass Co., Ltd. / Hubei Xinzhicheng Glass Co., Ltd.)",
  "            collects, uses, and protects business contact and project inquiry information.",
  "          </p>",
  "          <p className=\"mt-4 text-xs text-white/50\">",
  "            Effective Date: December 17, 2026 &middot; Last Updated: December 17, 2026",
  "          </p>",
  "        </div>",
  "      </section>",
  "",
  "      {/* Policy Content */}",
  "      <section className=\"py-12 md:py-16\">",
  "        <div className=\"max-w-4xl mx-auto px-6 md:px-12 space-y-10 text-sm sm:text-base leading-relaxed text-brand-muted\">",
  "          <div>",
  "            <h2 className=\"font-display text-xl font-bold text-brand-dark mb-3\">",
  "              1. Who We Are",
  "            </h2>",
  "            <p>",
  "              This Privacy Policy applies to <strong className=\"text-brand-dark\">sincereglass.com</strong>{\" \"}",
  "              and related business inquiry channels operated by{\" \"}",
  "              <strong className=\"text-brand-dark\">Wuhan Xincheng Glass Co., Ltd.</strong> and{\" \"}",
  "              <strong className=\"text-brand-dark\">Hubei Xinzhicheng Glass Co., Ltd.</strong>{\" \"}",
  "              (collectively referred to as <strong className=\"text-brand-dark\">&quot;Sincere Glass&quot;</strong>,",
  "              &quot;we&quot;, or &quot;us&quot;), an architectural glass manufacturer located in Wuhan, Hubei, China.",
  "            </p>",
  "          </div>",
  "",
  "          <div>",
  "            <h2 className=\"font-display text-xl font-bold text-brand-dark mb-3\">",
  "              2. Information We Collect",
  "            </h2>",
  "            <p className=\"mb-3\">",
  "              We operate strictly as a B2B architectural glass manufacturer serving contractors,",
  "              architects, facade engineers, developers, and wholesale importers. Depending on how",
  "              you interact with us, we may collect:",
  "            </p>",
  "            <ul className=\"list-disc pl-5 space-y-2\">",
  "              <li>",
  "                <strong className=\"text-brand-dark\">Website Inquiry Forms:</strong> Name, work email",
  "                address, phone or WhatsApp number, company name, destination port, and project glass",
  "                specifications submitted via our quote modal, contact form, or technical guide download",
  "                forms.",
  "              </li>",
  "              <li>",
  "                <strong className=\"text-brand-dark\">Meta (Facebook &amp; Instagram) Lead Ads:</strong>{\" \"}",
  "                Information you voluntarily submit through our Instant Forms on Facebook or Instagram,",
  "                including full name, work email, phone/WhatsApp number, company name, required glass",
  "                type, estimated project volume, and target destination region.",
  "              </li>",
  "              <li>",
  "                <strong className=\"text-brand-dark\">Direct Communications:</strong> Glazing",
  "                schedules, CAD drawings, bills of quantities (BOQ), and project correspondence you",
  "                send us via email or WhatsApp.",
  "              </li>",
  "              <li>",
  "                <strong className=\"text-brand-dark\">Technical &amp; Usage Data:</strong> Standard",
  "                server access logs (IP address, browser type, pages visited) and aggregated usability",
  "                analytics used to maintain site reliability and improve our engineering calculators.",
  "              </li>",
  "            </ul>",
  "          </div>",
  "",
  "          <div>",
  "            <h2 className=\"font-display text-xl font-bold text-brand-dark mb-3\">",
  "              3. How We Use Your Information",
  "            </h2>",
  "            <ul className=\"list-disc pl-5 space-y-2\">",
  "              <li>",
  "                To review your architectural glass drawings for manufacturability and prepare itemized",
  "                EXW, FOB Wuhan, or CIF quotations.",
  "              </li>",
  "              <li>",
  "                To communicate directly with you via email or WhatsApp regarding your active quotation,",
  "                sample dispatch, production milestones, or export documentation (such as China 3C",
  "                certificates, mill test certificates, or third-party inspection reports).",
  "              </li>",
  "              <li>",
  "                To operate, secure, and improve sincereglass.com, including preventing spam or",
  "                unauthorized automated submissions.",
  "              </li>",
  "            </ul>",
  "            <p className=\"mt-3 font-medium text-brand-dark\">",
  "              We do not sell, rent, or trade your personal or company contact information to third-party",
  "              data brokers or unrelated marketers.",
  "            </p>",
  "          </div>",
  "",
  "          <div>",
  "            <h2 className=\"font-display text-xl font-bold text-brand-dark mb-3\">",
  "              4. Third-Party Service Providers",
  "            </h2>",
  "            <p className=\"mb-3\">",
  "              We rely on trusted infrastructure providers strictly to deliver our website and process",
  "              your inquiries:",
  "            </p>",
  "            <ul className=\"list-disc pl-5 space-y-2\">",
  "              <li>",
  "                <strong className=\"text-brand-dark\">Vercel &amp; Cloudflare:</strong> Secure HTTPS web",
  "                hosting, content delivery, and network security.",
  "              </li>",
  "              <li>",
  "                <strong className=\"text-brand-dark\">Resend:</strong> Transactional email delivery for",
  "                website quote and contact form submissions.",
  "              </li>",
  "              <li>",
  "                <strong className=\"text-brand-dark\">Microsoft Clarity:</strong> Aggregated user",
  "                experience analytics (such as page scrolling and click behavior) to identify broken",
  "                elements and improve site usability.",
  "              </li>",
  "              <li>",
  "                <strong className=\"text-brand-dark\">Meta Platforms (Facebook / Instagram):</strong>{\" \"}",
  "                Delivery of Instant Form submissions when you respond to our advertisements.",
  "              </li>",
  "              <li>",
  "                <strong className=\"text-brand-dark\">YouTube:</strong> Embedded factory production and",
  "                quality-control videos loaded on user interaction.",
  "              </li>",
  "            </ul>",
  "          </div>",
  "",
  "          <div>",
  "            <h2 className=\"font-display text-xl font-bold text-brand-dark mb-3\">",
  "              5. Data Retention &amp; Security",
  "            </h2>",
  "            <p>",
  "              All information submitted through sincereglass.com is transmitted over encrypted HTTPS",
  "              connections. We retain business inquiry records and project specifications only for as",
  "              long as reasonably necessary to fulfill quotations, manage ongoing orders, support",
  "              warranty or customs records, and comply with applicable legal obligations.",
  "            </p>",
  "          </div>",
  "",
  "          <div>",
  "            <h2 className=\"font-display text-xl font-bold text-brand-dark mb-3\">",
  "              6. Your Rights &amp; Data Deletion Requests",
  "            </h2>",
  "            <p>",
  "              You may request access to, correction of, or deletion of your personal contact",
  "              information held by us, or opt out of further sales follow-up at any time. To make a",
  "              request, email{\" \"}",
  "              <a",
  "                href=\"mailto:inquiry@sincereglass.com?subject=Privacy%20Request\"",
  "                className=\"font-semibold text-brand-dark underline decoration-brand-accent underline-offset-2 hover:text-brand-accent\"",
  "              >",
  "                inquiry@sincereglass.com",
  "              </a>{\" \"}",
  "              with the subject line &quot;Privacy Request&quot;. We will verify and process your",
  "              request within 7 business days.",
  "            </p>",
  "          </div>",
  "",
  "          <div>",
  "            <h2 className=\"font-display text-xl font-bold text-brand-dark mb-3\">",
  "              7. Policy Updates",
  "            </h2>",
  "            <p>",
  "              We may update this Privacy Policy periodically to reflect operational, legal, or",
  "              regulatory changes. The &quot;Last Updated&quot; date at the top of this page indicates",
  "              the latest revision.",
  "            </p>",
  "          </div>",
  "",
  "          <div className=\"rounded-xl border border-black/10 bg-brand-lighter p-6\">",
  "            <h2 className=\"font-display text-lg font-bold text-brand-dark mb-3\">",
  "              8. Contact Information",
  "            </h2>",
  "            <p className=\"mb-3\">",
  "              If you have any questions about this Privacy Policy or how we handle your inquiry data,",
  "              please contact us directly:",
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
  "                href=\"/contact\"",
  "                className=\"px-4 py-2 rounded-md bg-brand-dark text-white text-xs font-semibold hover:bg-brand-dark/90 transition-colors\"",
  "              >",
  "                Go to Contact Page",
  "              </Link>",
  "              <Link",
  "                href=\"/\"",
  "                className=\"px-4 py-2 rounded-md border border-black/15 text-brand-dark text-xs font-semibold hover:border-brand-dark transition-colors\"",
  "              >",
  "                Back to Home",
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

function main() {
  log("=== Running " + MARKER + " ===");

  if (fs.existsSync(TARGET_ABS) && !FORCE) {
    const existing = fs.readFileSync(TARGET_ABS, "utf8");
    if (existing.includes(MARKER)) {
      log("[SKIP] Already exists with marker " + MARKER + ": " + TARGET_REL);
      return;
    }
  }

  if (DRY_RUN) {
    log("[WOULD WRITE] " + TARGET_REL + " (" + Buffer.byteLength(CONTENT, "utf8") + " bytes)");
    return;
  }

  fs.mkdirSync(path.dirname(TARGET_ABS), { recursive: true });

  if (fs.existsSync(TARGET_ABS)) {
    const bak = TARGET_ABS + ".bak";
    if (!fs.existsSync(bak)) {
      fs.copyFileSync(TARGET_ABS, bak);
      log("[BAK] " + TARGET_REL + ".bak");
    }
  }

  fs.writeFileSync(TARGET_ABS, CONTENT, "utf8");
  log("[WRITTEN] " + TARGET_REL);
  log("=== Done! Run `npm run build` and push to deploy https://sincereglass.com/privacy ===");
}

main();
