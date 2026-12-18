#!/usr/bin/env node
// edit/patch-translator-resilience.mjs
// Marker: SG-TRANSLATOR-RESILIENCE-V1
// Upgrades scripts/translation-lib.mjs and scripts/translate-all.mjs:
//   1. Adds timeout (120s) + maxRetries: 0 on Anthropic clients
//   2. Adds _callWithResilience(): exponential backoff (5s/10s/20s/30s/30s, 5 rounds)
//      for 429/5xx/Connection errors + Retry-After header support
//   3. Adds primary cooldown (5 min after 2 consecutive failures; 10 min on 401/403/404)
//      so batches route directly to backup while primary is down
//   4. Shadows CHUNK_SIZE = 15 inside translate-all.mjs loop so cache saves every 15 strings
//
// Usage:
//   node edit\patch-translator-resilience.mjs --dry-run
//   node edit\patch-translator-resilience.mjs

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DRY_RUN = process.argv.includes("--dry-run");
const MARKER = "SG-TRANSLATOR-RESILIENCE-V1";

function log(msg) {
  console.log((DRY_RUN ? "[DRY-RUN] " : "") + msg);
}

function normalizeEol(text) {
  const eol = text.includes("\r\n") ? "\r\n" : "\n";
  return { eol, norm: text.replace(/\r\n/g, "\n") };
}

function backupAndWrite(absPath, raw, updatedNorm, eol) {
  if (DRY_RUN) {
    log("[WOULD UPDATE] " + path.relative(ROOT, absPath));
    return;
  }
  const bakPath = absPath + ".resilience.bak";
  if (!fs.existsSync(bakPath)) {
    fs.writeFileSync(bakPath, raw, "utf8");
    log("[BAK]     " + path.relative(ROOT, bakPath));
  }
  const out = eol === "\r\n" ? updatedNorm.replace(/\n/g, "\r\n") : updatedNorm;
  fs.writeFileSync(absPath, out, "utf8");
  log("[UPDATED] " + path.relative(ROOT, absPath));
}

function patchTranslationLib() {
  const rel = path.join("scripts", "translation-lib.mjs");
  const abs = path.join(ROOT, rel);
  if (!fs.existsSync(abs)) {
    throw new Error("Missing file: " + rel);
  }
  const raw = fs.readFileSync(abs, "utf8");
  const { eol, norm } = normalizeEol(raw);

  if (norm.includes(MARKER)) {
    log("[SKIP]    " + rel + " already patched (" + MARKER + ")");
    return;
  }

  let next = norm;

  // 1. Patch Translator constructor: add cooldown state, 120s timeout, maxRetries: 0
  const ctorOld = [
    "  constructor(config, systemPrompt) {",
    "    this.primary = config.primary;",
    "    this.backup = config.backup;",
    "    this.systemPrompt = systemPrompt;",
    "    this.primaryClient = new Anthropic({",
    "      apiKey: this.primary.apiKey,",
    "      baseURL: this.primary.baseURL,",
    "    });",
    "    this.backupClient = this.backup.apiKey && this.backup.baseURL",
    "      ? new Anthropic({ apiKey: this.backup.apiKey, baseURL: this.backup.baseURL })",
    "      : null;",
    "  }",
  ].join("\n");

  const ctorNew = [
    "  constructor(config, systemPrompt) {",
    "    // " + MARKER,
    "    this.primary = config.primary;",
    "    this.backup = config.backup;",
    "    this.systemPrompt = systemPrompt;",
    "    this.primaryFailCount = 0;",
    "    this.primaryCooldownUntil = 0;",
    "    this.primaryClient = new Anthropic({",
    "      apiKey: this.primary.apiKey,",
    "      baseURL: this.primary.baseURL,",
    "      timeout: 120000,",
    "      maxRetries: 0,",
    "    });",
    "    this.backupClient = this.backup.apiKey && this.backup.baseURL",
    "      ? new Anthropic({",
    "          apiKey: this.backup.apiKey,",
    "          baseURL: this.backup.baseURL,",
    "          timeout: 120000,",
    "          maxRetries: 0,",
    "        })",
    "      : null;",
    "  }",
  ].join("\n");

  if (!next.includes(ctorOld)) {
    throw new Error("Constructor anchor not found in " + rel);
  }
  next = next.replace(ctorOld, () => ctorNew);
  log("  [ok] constructor timeout/maxRetries/cooldown state");

  // 2. Insert resilience helpers right after _call(...)
  const callEndOld = [
    "    if (!block) throw new Error('No text block in response');",
    "    return block.text.trim();",
    "  }",
  ].join("\n");

  const helpersNew = [
    callEndOld,
    "",
    "  _isTransientError(err) {",
    "    const status = err && (err.status || err.statusCode);",
    "    if ([408, 429, 500, 502, 503, 504, 529].includes(status)) return true;",
    "    if (status && status >= 400 && status < 500) return false;",
    "    const msg = String((err && err.message) || err || '').toLowerCase();",
    "    return /connection|econnreset|etimedout|enotfound|eai_again|fetch failed|socket|timeout|rate limit|temporarily|overloaded|upstream|network/.test(msg);",
    "  }",
    "",
    "  _getRetryAfterMs(err) {",
    "    const h = err && err.headers;",
    "    const raw = h && (typeof h.get === 'function' ? h.get('retry-after') : h['retry-after']);",
    "    const sec = Number(raw);",
    "    if (Number.isFinite(sec) && sec > 0 && sec <= 60) return Math.round(sec * 1000);",
    "    return 0;",
    "  }",
    "",
    "  _sleep(ms) {",
    "    return new Promise((resolve) => setTimeout(resolve, ms));",
    "  }",
    "",
    "  async _callWithResilience(userMessage, maxTokens, label = 'Batch') {",
    "    const maxRounds = 5;",
    "    const backoffMs = [5000, 10000, 20000, 30000, 30000];",
    "    let lastErr = null;",
    "",
    "    for (let round = 1; round <= maxRounds; round++) {",
    "      const now = Date.now();",
    "      const primaryReady = now >= this.primaryCooldownUntil;",
    "      const tryPrimary = primaryReady || !this.backupClient || round >= 3;",
    "",
    "      if (tryPrimary) {",
    "        try {",
    "          const out = await this._call(this.primaryClient, this.primary.model, userMessage, maxTokens);",
    "          if (this.primaryFailCount > 0) {",
    "            console.log('  [primary] Recovered (' + label + ').');",
    "          }",
    "          this.primaryFailCount = 0;",
    "          this.primaryCooldownUntil = 0;",
    "          return out;",
    "        } catch (err) {",
    "          lastErr = err;",
    "          const shortMsg = String((err && err.message) || err).slice(0, 90);",
    "          const status = err && (err.status || err.statusCode);",
    "          this.primaryFailCount += 1;",
    "",
    "          if (this.backupClient) {",
    "            if ([401, 403, 404].includes(status)) {",
    "              this.primaryCooldownUntil = Date.now() + 600000;",
    "              console.warn('  [warn] ' + label + ' primary (' + shortMsg + '), cooling down 600s -> backup...');",
    "            } else if (this.primaryFailCount >= 2 && now >= this.primaryCooldownUntil) {",
    "              this.primaryCooldownUntil = Date.now() + 300000;",
    "              console.warn('  [warn] ' + label + ' primary (' + shortMsg + '), cooling down 300s -> backup...');",
    "            } else {",
    "              console.warn('  [warn] ' + label + ' failed on primary (' + shortMsg + '), trying backup...');",
    "            }",
    "          } else {",
    "            console.warn('  [warn] ' + label + ' failed on primary (round ' + round + '/' + maxRounds + '): ' + shortMsg);",
    "          }",
    "        }",
    "      }",
    "",
    "      if (this.backupClient) {",
    "        try {",
    "          return await this._call(this.backupClient, this.backup.model, userMessage, maxTokens);",
    "        } catch (err) {",
    "          lastErr = err;",
    "          const shortMsg = String((err && err.message) || err).slice(0, 90);",
    "          console.warn('  [warn] ' + label + ' failed on backup (round ' + round + '/' + maxRounds + '): ' + shortMsg);",
    "          if (!tryPrimary && !this._isTransientError(err) && round < maxRounds) {",
    "            this.primaryCooldownUntil = 0;",
    "            continue;",
    "          }",
    "        }",
    "      }",
    "",
    "      if (!this._isTransientError(lastErr) || round === maxRounds) {",
    "        throw lastErr;",
    "      }",
    "      const wait = Math.max(backoffMs[round - 1] || 30000, this._getRetryAfterMs(lastErr));",
    "      console.log('  [retry] Waiting ' + Math.round(wait / 1000) + 's before round ' + (round + 1) + '/' + maxRounds + '...');",
    "      await this._sleep(wait);",
    "    }",
    "    throw lastErr;",
    "  }",
  ].join("\n");

  if (!next.includes(callEndOld)) {
    throw new Error("_call end anchor not found in " + rel);
  }
  next = next.replace(callEndOld, () => helpersNew);
  log("  [ok] added _callWithResilience(), cooldown & backoff helpers");

  // 3. Replace translateOne body to use _callWithResilience
  const translateOneRe = /  async translateOne\(text\) \{\n    const prompt = `Translate the following text:\\n\\n\$\{text\}`;\n    try \{\n      return await this\._call\(this\.primaryClient, this\.primary\.model, prompt, 2048\);\n    \} catch \(err\) \{[\s\S]*?if \(!this\.backupClient\) throw err;\n      return await this\._call\(this\.backupClient, this\.backup\.model, prompt, 2048\);\n    \}\n  \}/;
  if (!translateOneRe.test(next)) {
    throw new Error("translateOne anchor not found in " + rel);
  }
  next = next.replace(translateOneRe, () =>
    [
      "  async translateOne(text) {",
      "    const prompt = `Translate the following text:\\n\\n${text}`;",
      "    return await this._callWithResilience(prompt, 2048, 'Single');",
      "  }",
    ].join("\n")
  );
  log("  [ok] translateOne -> _callWithResilience");

  // 4. Replace translateBatch primary/backup block to use _callWithResilience
  const batchCallRe = /      let response;\n      try \{\n        response = await this\._call\(this\.primaryClient, this\.primary\.model, prompt, 8192\);\n      \} catch \(err\) \{[\s\S]*?if \(!this\.backupClient\) throw err;\n        response = await this\._call\(this\.backupClient, this\.backup\.model, prompt, 8192\);\n      \}/;
  if (!batchCallRe.test(next)) {
    throw new Error("translateBatch API call anchor not found in " + rel);
  }
  next = next.replace(
    batchCallRe,
    () => "      const response = await this._callWithResilience(prompt, 8192, 'Batch');"
  );
  log("  [ok] translateBatch -> _callWithResilience");

  backupAndWrite(abs, raw, next, eol);
}

function patchTranslateAll() {
  const rel = path.join("scripts", "translate-all.mjs");
  const abs = path.join(ROOT, rel);
  if (!fs.existsSync(abs)) {
    throw new Error("Missing file: " + rel);
  }
  const raw = fs.readFileSync(abs, "utf8");
  const { eol, norm } = normalizeEol(raw);

  if (norm.includes(MARKER)) {
    log("[SKIP]    " + rel + " already patched (" + MARKER + ")");
    return;
  }

  const anchor = [
    "    const translator = new Translator(config, sysPrompt);",
    "    const totalChunks = Math.ceil(toTranslate.length / CHUNK_SIZE);",
  ].join("\n");

  if (!norm.includes(anchor)) {
    throw new Error("CHUNK_SIZE anchor not found in " + rel);
  }

  const replacement = [
    "    const translator = new Translator(config, sysPrompt);",
    "    const CHUNK_SIZE = 15; // " + MARKER + ": save cache every 15 strings",
    "    const totalChunks = Math.ceil(toTranslate.length / CHUNK_SIZE);",
  ].join("\n");

  const next = norm.replace(anchor, () => replacement);
  log("  [ok] CHUNK_SIZE shadowed to 15 (cache saves every batch)");
  backupAndWrite(abs, raw, next, eol);
}

function main() {
  log("=== Running " + MARKER + " ===");
  patchTranslationLib();
  patchTranslateAll();
  log("=== Done ===");
  if (DRY_RUN) {
    log("Dry-run passed. Re-run without --dry-run to apply.");
  } else {
    log("Applied cleanly. Next run: node scripts\\translate-all.mjs es");
  }
}

main();