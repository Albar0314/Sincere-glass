#!/usr/bin/env node
/**
 * Sincere Glass - i18n Pipeline V4 Upgrade (Fix ES Blog Titles, Excerpts, Breadcrumbs & TLDR)
 * Marker: SG-I18N-V4-BLOG-FIX
 *
 * Upgrades scripts/translation-lib.mjs so translate-all.mjs properly translates:
 *   1. @/lib/blog-registry & @/lib/blog-clusters -> mirrored to src/_i18n/<locale>/lib/
 *      (translates article.title, excerpt, tldr, heroImageAlt, CLUSTER_LABELS, CATEGORY_LABELS
 *       while preserving BlogCategory / BlogCluster TS union fields so npm run build stays green)
 *   2. JSX Array props such as <TLDRBox takeaways={[...]} /> and <InlineQuoteCTA text="..." />
 *   3. Known single-word UI labels like "Home", "Applications", "Manufacturing"
 *
 * Usage:
 *   node edit\patch-i18n-v4-blog-fix.mjs --dry-run
 *   node edit\patch-i18n-v4-blog-fix.mjs
 *   node scripts\translate-all.mjs es
 *   npm run build
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DRY_RUN = process.argv.includes("--dry-run");
const MARKER = "SG-I18N-V4-BLOG-FIX";
const TARGET = path.join(ROOT, "scripts", "translation-lib.mjs");

function log(msg) {
  console.log((DRY_RUN ? "[DRY-RUN] " : "") + msg);
}

function replaceExact(src, anchor, replacement, label) {
  if (!src.includes(anchor)) {
    throw new Error("Anchor not found for: " + label);
  }
  const firstIdx = src.indexOf(anchor);
  const lastIdx = src.lastIndexOf(anchor);
  if (firstIdx !== lastIdx) {
    throw new Error("Ambiguous anchor (multiple matches) for: " + label);
  }
  log("  + " + label);
  return src.replace(anchor, replacement);
}

function main() {
  if (!fs.existsSync(TARGET)) {
    console.error("[fatal] Missing file: scripts/translation-lib.mjs");
    process.exit(1);
  }

  const raw = fs.readFileSync(TARGET, "utf8");
  if (raw.includes(MARKER)) {
    log("[SKIP] scripts/translation-lib.mjs already contains " + MARKER);
    return;
  }

  const eol = raw.includes("\r\n") ? "\r\n" : "\n";
  let code = raw;

  log("=== Applying " + MARKER + " to scripts/translation-lib.mjs ===");

  // 1. Add KNOWN_SINGLE_WORDS + BLOG_CATEGORY_LITERALS right before shouldTranslate()
  code = replaceExact(
    code,
    "function shouldTranslate(text) {",
    [
      "// " + MARKER + ": single-word UI labels & TS union enum guards",
      "const KNOWN_SINGLE_WORDS = new Set([",
      "  'Home', 'Applications', 'Manufacturing', 'Overview', 'Products',",
      "  'Specifications', 'Comparison', 'Technical', 'Resources',",
      "]);",
      "const BLOG_CATEGORY_LITERALS = new Set([",
      "  'Technical Guide', 'Industry News', 'Product Knowledge',",
      "  'Project Case Study', 'Buyer Guide', 'Manufacturing',",
      "]);",
      "",
      "function shouldTranslate(text) {",
    ].join(eol),
    "Add KNOWN_SINGLE_WORDS & BLOG_CATEGORY_LITERALS guards"
  );

  // 2. Allow KNOWN_SINGLE_WORDS before the short-token filter in shouldTranslate()
  code = replaceExact(
    code,
    "  // CSS/tech token (no spaces, short, no accented chars)",
    [
      "  if (KNOWN_SINGLE_WORDS.has(trimmed)) return true;",
      "  // CSS/tech token (no spaces, short, no accented chars)",
    ].join(eol),
    "Allow known single-word UI labels in shouldTranslate()"
  );

  // 3. Add 'tldr' and 'heroImageAlt' to TRANSLATABLE_KEYS
  code = replaceExact(
    code,
    "  'excerpt', 'answer', 'question', 'paragraph', 'copy', 'snippet',",
    "  'excerpt', 'tldr', 'heroImageAlt', 'answer', 'question', 'paragraph', 'copy', 'snippet',",
    "Add tldr & heroImageAlt to TRANSLATABLE_KEYS"
  );

  // 4. Add 'takeaways', 'bullets', 'points', 'heading', 'subheading', 'text' to TRANSLATABLE_PROPS
  code = replaceExact(
    code,
    "  'caption', 'tooltip',",
    "  'caption', 'tooltip', 'takeaways', 'bullets', 'points', 'heading', 'subheading', 'text',",
    "Add takeaways/heading/text to TRANSLATABLE_PROPS"
  );

  // 5. Protect BlogCategory TS union field in walkDataNode()
  code = replaceExact(
    code,
    [
      "        if (prop.value.type === 'StringLiteral') {",
      "          if (isTranslatableKey(keyName) && shouldTranslate(prop.value.value)) {",
    ].join(eol),
    [
      "        if (prop.value.type === 'StringLiteral') {",
      "          if (keyName === 'category' && BLOG_CATEGORY_LITERALS.has(prop.value.value)) continue;",
      "          if (isTranslatableKey(keyName) && shouldTranslate(prop.value.value)) {",
    ].join(eol),
    "Guard BlogCategory union values in walkDataNode()"
  );

  // 6. Support JSX array props like <TLDRBox takeaways={[...]} />
  code = replaceExact(
    code,
    "      } else if (val.type === 'JSXExpressionContainer' && val.expression.type === 'TemplateLiteral') {",
    [
      "      } else if (val.type === 'JSXExpressionContainer' && val.expression.type === 'ArrayExpression') {",
      "        for (const el of val.expression.elements) {",
      "          if (!el) continue;",
      "          if (el.type === 'StringLiteral' && shouldTranslate(el.value)) {",
      "            items.push({ text: el.value, node: el, type: 'jsx-attr-array-string', meta: { attrName: name } });",
      "          } else if (el.type === 'ObjectExpression' || el.type === 'ArrayExpression') {",
      "            walkDataNode(el, name, 0);",
      "          }",
      "        }",
      "      } else if (val.type === 'JSXExpressionContainer' && val.expression.type === 'TemplateLiteral') {",
    ].join(eol),
    "Support JSX ArrayExpression props (TLDRBox takeaways)"
  );

  // 7. Translate CLUSTER_LABELS and CATEGORY_LABELS values in blog-registry.ts
  code = replaceExact(
    code,
    [
      "      // Metadata object (preserve existing behavior)",
      "      if (varName === 'metadata' && p.node.init?.type === 'ObjectExpression') {",
      "        walkMetadataNode(p.node.init, 'metadata');",
      "        return;",
      "      }",
    ].join(eol),
    [
      "      // Metadata object (preserve existing behavior)",
      "      if (varName === 'metadata' && p.node.init?.type === 'ObjectExpression') {",
      "        walkMetadataNode(p.node.init, 'metadata');",
      "        return;",
      "      }",
      "",
      "      // Translate CLUSTER_LABELS and CATEGORY_LABELS values (keys stay EN union literals)",
      "      if ((varName === 'CLUSTER_LABELS' || varName === 'CATEGORY_LABELS') && p.node.init?.type === 'ObjectExpression') {",
      "        for (const prop of p.node.init.properties) {",
      "          if (prop.type === 'ObjectProperty' && prop.value.type === 'StringLiteral' && shouldTranslate(prop.value.value)) {",
      "            items.push({ text: prop.value.value, node: prop.value, type: 'label-map-string', meta: { varName } });",
      "          }",
      "        }",
      "        return;",
      "      }",
    ].join(eol),
    "Extract CLUSTER_LABELS & CATEGORY_LABELS values"
  );

  // 8. Mirror @/lib/blog-registry and @/lib/blog-clusters
  code = replaceExact(
    code,
    [
      "export function shouldFollowImport(spec) {",
      "  if (spec.startsWith('@/components/')) return true;",
    ].join(eol),
    [
      "export function shouldFollowImport(spec) {",
      "  if (spec.startsWith('@/components/')) return true;",
      "  if (spec === '@/lib/blog-registry' || spec === '@/lib/blog-clusters') return true;",
    ].join(eol),
    "Follow @/lib/blog-registry and @/lib/blog-clusters in shouldFollowImport()"
  );

  code = replaceExact(
    code,
    [
      "  if (rel.startsWith('src/components/')) {",
      "    const sub = rel.slice('src/components/'.length);",
      "    return path.join(projectRoot, 'src', '_i18n', locale, 'components', sub);",
      "  }",
    ].join(eol),
    [
      "  if (rel.startsWith('src/components/')) {",
      "    const sub = rel.slice('src/components/'.length);",
      "    return path.join(projectRoot, 'src', '_i18n', locale, 'components', sub);",
      "  }",
      "  if (rel === 'src/lib/blog-registry.ts' || rel === 'src/lib/blog-clusters.ts') {",
      "    const sub = rel.slice('src/lib/'.length);",
      "    return path.join(projectRoot, 'src', '_i18n', locale, 'lib', sub);",
      "  }",
    ].join(eol),
    "Map blog-registry & blog-clusters mirror paths in getMirrorPath()"
  );

  code = replaceExact(
    code,
    [
      "  if (spec.startsWith('@/components/')) {",
      "    return spec.replace('@/components/', `@/_i18n/${locale}/components/`);",
      "  }",
    ].join(eol),
    [
      "  if (spec.startsWith('@/components/')) {",
      "    return spec.replace('@/components/', `@/_i18n/${locale}/components/`);",
      "  }",
      "  if (spec === '@/lib/blog-registry' || spec === '@/lib/blog-clusters') {",
      "    return spec.replace('@/lib/', `@/_i18n/${locale}/lib/`);",
      "  }",
    ].join(eol),
    "Rewrite @/lib/blog-registry & @/lib/blog-clusters imports in rewriteImportSpec()"
  );

  if (!DRY_RUN) {
    const bak = TARGET + ".bak";
    if (!fs.existsSync(bak)) {
      fs.writeFileSync(bak, raw, "utf8");
      log("[bak]   scripts/translation-lib.mjs.bak");
    }
    fs.writeFileSync(TARGET, code, "utf8");
  }

  log("=== Done! Next run: node scripts\\translate-all.mjs es && npm run build ===");
}

main();
