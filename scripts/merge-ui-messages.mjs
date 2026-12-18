// Merges messages/ui/*.json fragments into messages/en.json under "ui".
// Usage: node scripts/merge-ui-messages.mjs
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const enFile = path.join(root, "messages/en.json");
const en = JSON.parse(fs.readFileSync(enFile, "utf8"));
const ui = { ...(en.ui ?? {}) };
const dir = path.join(root, "messages/ui");
for (const f of fs.readdirSync(dir).filter((f) => f.endsWith(".json")).sort()) {
  const frag = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
  for (const [k, v] of Object.entries(frag)) {
    if (ui[k] && JSON.stringify(ui[k]) !== JSON.stringify(v)) console.warn(`! ${f}: overriding ui.${k}`);
    ui[k] = v;
  }
  console.log(f, Object.keys(frag).length, "components");
}
const { meta, data, ...rest } = en;
delete rest.ui; // replaced by the merged ui
fs.writeFileSync(enFile, JSON.stringify({ meta, ui, data, ...rest }, null, 2) + "\n");
