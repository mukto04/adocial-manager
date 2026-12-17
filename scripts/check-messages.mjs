// Validates messages/<locale>.json against messages/en.json.
// Usage: node scripts/check-messages.mjs [locale ...]   (no args = every locale file)
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const dir = path.join(root, "messages");
const en = JSON.parse(fs.readFileSync(path.join(dir, "en.json"), "utf8"));
const locales = process.argv.slice(2).length
  ? process.argv.slice(2)
  : fs.readdirSync(dir).filter((f) => /^[a-z]{2}\.json$/.test(f) && f !== "en.json").map((f) => f.slice(0, 2));

const tokens = (s) => [...s.matchAll(/\{\s*([A-Za-z0-9_]+)|<\/?([A-Za-z0-9_]+)>/g)].map((m) => m[1] ?? `<${m[2]}>`).sort().join(",");

let failed = false;
for (const loc of locales) {
  const file = path.join(dir, `${loc}.json`);
  if (!fs.existsSync(file)) { console.log(`${loc}: MISSING FILE`); failed = true; continue; }
  let tr;
  try { tr = JSON.parse(fs.readFileSync(file, "utf8")); } catch (e) { console.log(`${loc}: INVALID JSON ${e.message}`); failed = true; continue; }
  const problems = [];
  let total = 0, untranslated = 0;
  const walk = (a, b, p) => {
    if (typeof a === "string") {
      total++;
      if (typeof b !== "string" || !b.trim()) return problems.push(`missing ${p}`);
      if (tokens(a) !== tokens(b)) problems.push(`placeholders ${p}: en[${tokens(a)}] vs [${tokens(b)}]`);
      if (a === b && /[a-z]{4,}\s+[a-z]{3,}/i.test(a)) untranslated++;
      return;
    }
    if (a === null) return;
    if (Array.isArray(a)) {
      if (!Array.isArray(b) || b.length !== a.length) return problems.push(`array ${p} length ${Array.isArray(b) ? b.length : typeof b} != ${a.length}`);
      return a.forEach((x, i) => walk(x, b[i], `${p}[${i}]`));
    }
    if (typeof b !== "object" || b === null || Array.isArray(b)) return problems.push(`missing object ${p}`);
    for (const k of Object.keys(a)) walk(a[k], b[k], p ? `${p}.${k}` : k);
  };
  walk(en, tr, "");
  const status = problems.length ? "FAIL" : "ok";
  if (problems.length) failed = true;
  console.log(`${loc}: ${status} · ${total} strings · ${untranslated} identical-to-English sentences · ${problems.length} problems`);
  problems.slice(0, 15).forEach((p) => console.log("   ", p));
}
process.exit(failed ? 1 : 0);
