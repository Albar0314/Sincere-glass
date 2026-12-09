#!/usr/bin/env node
/**
 * Sincere Glass - Sitewide Dead Link & Broken Asset Auditor (Read-Only)
 * Usage:
 *   node edit\audit-dead-links.mjs
 *   node edit\audit-dead-links.mjs --external
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const CHECK_EXTERNAL = process.argv.includes("--external");

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.name === "node_modules" || ent.name === ".next" || ent.name === ".git") continue;
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

function toPosix(p) {
  return p.split(path.sep).join("/");
}

// 1. Build valid route set & public asset set
const staticRoutes = new Set(["/"]);
const routeFileMap = new Map(); // route -> page.tsx path
const dynamicPatterns = [];

for (const f of walk(path.join(ROOT, "src", "app"))) {
  const base = path.basename(f);
  if (!/^(page|route)\.(tsx|ts|jsx|js)$/.test(base)) continue;
  const relDir = toPosix(path.relative(path.join(ROOT, "src", "app"), path.dirname(f)));
  const segs = relDir
    .split("/")
    .filter((s) => s && s !== "." && !(s.startsWith("(") && s.endsWith(")")));
  const route = "/" + segs.join("/");

  if (segs.some((s) => s.startsWith("[") && s.endsWith("]"))) {
    // Keep /products/[slug] strict via products.ts if available; allow [locale] = en|es
    const isProductSlug = route === "/products/[slug]";
    if (!isProductSlug) {
      const reStr =
        "^/" +
        segs
          .map((s) => {
            if (s === "[locale]") return "(?:en|es)";
            if (s.startsWith("[...") && s.endsWith("]")) return ".+";
            if (s.startsWith("[") && s.endsWith("]")) return "[^/]+";
            return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
          })
          .join("/") +
        "$";
      dynamicPatterns.push(new RegExp(reStr));
    }
  } else {
    staticRoutes.add(route);
    if (base.startsWith("page.")) routeFileMap.set(route, f);
  }
}

// Add dynamic product slugs from src/lib/products.ts if present
const productsTs = path.join(ROOT, "src", "lib", "products.ts");
if (fs.existsSync(productsTs)) {
  const txt = fs.readFileSync(productsTs, "utf8");
  for (const m of txt.matchAll(/slug\s*:\s*["']([a-z0-9-]+)["']/gi)) {
    staticRoutes.add("/products/" + m[1]);
    staticRoutes.add("/es/products/" + m[1]);
  }
}

// Mirror /es routes if next-intl or src/_i18n/es is used
if (fs.existsSync(path.join(ROOT, "src", "_i18n", "es"))) {
  for (const r of [...staticRoutes]) {
    if (!r.startsWith("/es") && !r.startsWith("/api")) {
      staticRoutes.add(r === "/" ? "/es" : "/es" + r);
    }
  }
}

// Collect public/ static files
const publicFiles = new Set();
const publicDir = path.join(ROOT, "public");
for (const f of walk(publicDir)) {
  publicFiles.add("/" + toPosix(path.relative(publicDir, f)));
}

function isValidRoute(pathname) {
  const clean = pathname.length > 1 && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  if (staticRoutes.has(clean)) return true;
  if (publicFiles.has(clean)) return true;
  if (clean === "/sitemap.xml" || clean === "/robots.txt") return true;
  return dynamicPatterns.some((re) => re.test(clean));
}

// Cache IDs per file for #anchor checks
const fileIdsCache = new Map();
function getIdsInFile(absPath) {
  if (!absPath || !fs.existsSync(absPath)) return null;
  if (fileIdsCache.has(absPath)) return fileIdsCache.get(absPath);
  const txt = fs.readFileSync(absPath, "utf8");
  const ids = new Set();
  for (const m of txt.matchAll(/\bid\s*[:=]\s*["']([^"']+)["']/g)) {
    ids.add(m[1]);
  }
  fileIdsCache.set(absPath, ids);
  return ids;
}

// 2. Scan src/ files
const srcFiles = walk(path.join(ROOT, "src")).filter(
  (f) => /\.(tsx|ts|jsx|js)$/.test(f) && !f.endsWith(".bak")
);

const brokenRoutes = [];
const brokenAssets = [];
const brokenAnchors = [];
const externalUrls = new Map(); // url -> Set(relFile)

const assetExtRe = /\.(?:png|jpe?g|webp|avif|svg|gif|ico|pdf|mp4|webm|docx?|xlsx?|zip)$/i;
const skipExtDomains = new Set([
  "sincereglass.com",
  "www.sincereglass.com",
  "schema.org",
  "www.w3.org",
  "localhost",
  "127.0.0.1",
]);

for (const abs of srcFiles) {
  const rel = toPosix(path.relative(ROOT, abs));
  const lines = fs.readFileSync(abs, "utf8").split(/\r?\n/);

  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("//") || trimmed.startsWith("*")) return;
    if (/^import\s+/.test(trimmed)) return;

    const lineNo = idx + 1;
    const matches = [];

    // JSX href="..." / src="..." / href={"..."}
    for (const m of line.matchAll(/\b(href|src)\s*=\s*(?:["']([^"']+)["']|\{\s*["']([^"']+)["']\s*\})/g)) {
      matches.push({ attr: m[1], val: (m[2] ?? m[3] ?? "").trim() });
    }
    // Object fields href: '/...', heroImage: '/...', image: '/...'
    for (const m of line.matchAll(/\b(href|heroImage|image)\s*:\s*["']([^"']+)["']/g)) {
      matches.push({ attr: m[1], val: m[2].trim() });
    }

    for (const { attr, val } of matches) {
      if (!val || val.includes("${")) continue;
      if (/^(mailto:|tel:|javascript:|data:)/i.test(val)) continue;

      // External URLs
      if (/^https?:\/\//i.test(val)) {
        try {
          const u = new URL(val);
          if (!skipExtDomains.has(u.hostname.toLowerCase())) {
            if (!externalUrls.has(val)) externalUrls.set(val, new Set());
            externalUrls.get(val).add(`${rel}:L${lineNo}`);
          }
        } catch {}
        continue;
      }

      // Same-page hash anchor (#section)
      if (val.startsWith("#")) {
        if (val.length === 1) continue; // href="#"
        const id = val.slice(1);
        const ids = getIdsInFile(abs);
        if (ids && !ids.has(id) && rel.endsWith("page.tsx")) {
          brokenAnchors.push(`${rel}:L${lineNo} -> ${val}`);
        }
        continue;
      }

      // Internal path (/...)
      if (!val.startsWith("/")) continue;
      const [pathNoHash, hash] = val.split("#");
      const [pathname] = pathNoHash.split("?");

      // Static asset check
      if (
        attr === "src" ||
        attr === "heroImage" ||
        attr === "image" ||
        pathname.startsWith("/images/") ||
        pathname.startsWith("/videos/") ||
        assetExtRe.test(pathname)
      ) {
        if (!publicFiles.has(pathname) && !isValidRoute(pathname)) {
          brokenAssets.push(`${rel}:L${lineNo} -> ${val}`);
        }
        continue;
      }

      // Internal route check
      if (!isValidRoute(pathname)) {
        brokenRoutes.push(`${rel}:L${lineNo} -> ${val}`);
      } else if (hash) {
        const cleanRoute = pathname.length > 1 && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
        const targetFile = routeFileMap.get(cleanRoute);
        const ids = getIdsInFile(targetFile);
        if (ids && !ids.has(hash)) {
          brokenAnchors.push(`${rel}:L${lineNo} -> ${val} (missing id="${hash}")`);
        }
      }
    }
  });
}

console.log("=== SINCERE GLASS DEAD-LINK AUDIT ===");
console.log(`Scanned files: ${srcFiles.length} | Valid static routes: ${staticRoutes.size} | Public assets: ${publicFiles.size}`);

console.log(`\n[1] BROKEN INTERNAL ROUTES (${brokenRoutes.length}):`);
if (brokenRoutes.length) brokenRoutes.forEach((x) => console.log("  " + x));
else console.log("  PASS (0)");

console.log(`\n[2] BROKEN LOCAL ASSETS / IMAGES (${brokenAssets.length}):`);
if (brokenAssets.length) brokenAssets.forEach((x) => console.log("  " + x));
else console.log("  PASS (0)");

console.log(`\n[3] BROKEN #ANCHOR LINKS (${brokenAnchors.length}):`);
if (brokenAnchors.length) brokenAnchors.forEach((x) => console.log("  " + x));
else console.log("  PASS (0)");

// 3. Optional External Link Check
async function checkExternal() {
  const urls = [...externalUrls.keys()];
  console.log(`\n[4] EXTERNAL LINK CHECK (${urls.length} unique URLs)...`);
  const broken = [];
  const blocked403 = [];
  let idx = 0;

  async function worker() {
    while (idx < urls.length) {
      const url = urls[idx++];
      try {
        let res = await fetch(url, {
          method: "HEAD",
          redirect: "follow",
          headers: { "User-Agent": "Mozilla/5.0 (compatible; SincereGlassLinkAudit/1.0)" },
          signal: AbortSignal.timeout(8000),
        });
        if (res.status === 405 || res.status === 403 || res.status === 400) {
          res = await fetch(url, {
            method: "GET",
            redirect: "follow",
            headers: { "User-Agent": "Mozilla/5.0 (compatible; SincereGlassLinkAudit/1.0)" },
            signal: AbortSignal.timeout(8000),
          });
        }
        if (res.status === 403 || res.status === 429) {
          blocked403.push(`[${res.status}] ${url} <- ${[...externalUrls.get(url)].slice(0, 2).join(", ")}`);
        } else if (res.status >= 400) {
          broken.push(`[${res.status}] ${url} <- ${[...externalUrls.get(url)].slice(0, 2).join(", ")}`);
        }
      } catch (e) {
        broken.push(`[ERR: ${e.name || "FETCH"}] ${url} <- ${[...externalUrls.get(url)].slice(0, 2).join(", ")}`);
      }
    }
  }

  await Promise.all(Array.from({ length: 6 }, () => worker()));
  console.log(`  Broken / Unreachable (${broken.length}):`);
  broken.forEach((x) => console.log("    " + x));
  console.log(`  Bot-blocked 403/429 - manual spot check (${blocked403.length}):`);
  blocked403.forEach((x) => console.log("    " + x));
}

if (CHECK_EXTERNAL) {
  await checkExternal();
} else {
  console.log(`\n(Tip: run with --external to also verify ${externalUrls.size} external URLs)`);
}