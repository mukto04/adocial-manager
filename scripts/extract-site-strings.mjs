// Extracts translatable string leaves from src/data/siteData.ts into messages/en.json (namespace "data").
// Usage: node scripts/extract-site-strings.mjs   (re-run after editing siteData copy)
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.resolve(import.meta.dirname, "..");
const site = await import(pathToFileURL(path.join(root, "src/data/siteData.ts")).href);

// Keys whose values are identifiers, URLs, assets or lookup keys: never translated.
export const SKIP_KEYS = new Set([
  "id", "icon", "image", "imageInset", "imageBg", "href", "src", "webm", "poster", "url", "email",
  "whatsappNumber", "whatsappLink", "whatsappDisplay", "tone", "fit", "legalName", "category", "stage",
  "initials", "platform", "images",
]);

function pick(v) {
  if (typeof v === "string") return /[A-Za-z]/.test(v) ? v : undefined;
  if (Array.isArray(v)) {
    const arr = v.map(pick);
    return arr.some((x) => x !== undefined) ? arr.map((x) => (x === undefined ? null : x)) : undefined;
  }
  if (v && typeof v === "object") {
    const out = {};
    for (const [k, val] of Object.entries(v)) {
      if (SKIP_KEYS.has(k)) continue;
      const p = pick(val);
      if (p !== undefined) out[k] = p;
    }
    return Object.keys(out).length ? out : undefined;
  }
  return undefined;
}

const data = {};
for (const [name, value] of Object.entries(site)) {
  const p = pick(value);
  if (p !== undefined) data[name] = p;
}

const file = path.join(root, "messages/en.json");
const existing = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : {};
fs.writeFileSync(file, JSON.stringify({ ...existing, data }, null, 2) + "\n");
const count = JSON.stringify(data).match(/":"|","|\["/g)?.length;
console.log("exports:", Object.keys(data).length, "approx strings:", count);
