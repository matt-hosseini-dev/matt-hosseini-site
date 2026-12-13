// Guards for the site copy: EN/DE key parity, no em dashes, no unconfirmed claims.
import { readFileSync } from "node:fs";

const en = JSON.parse(readFileSync(new URL("../content/en.json", import.meta.url)));
const de = JSON.parse(readFileSync(new URL("../content/de.json", import.meta.url)));
const errors = [];

function shape(v, path = "") {
  if (Array.isArray(v)) return [`${path}[${v.length}]`, ...v.flatMap((x, i) => shape(x, `${path}[${i}]`))];
  if (v && typeof v === "object") return Object.keys(v).flatMap((k) => [`${path}.${k}`, ...shape(v[k], `${path}.${k}`)]);
  return [];
}
const a = new Set(shape(en));
const b = new Set(shape(de));
for (const k of a) if (!b.has(k)) errors.push(`de is missing ${k}`);
for (const k of b) if (!a.has(k)) errors.push(`en is missing ${k}`);

const banned = [
  [/—/, "em dash"],
  [/\bpython\b|fastapi|django/i, "Python claim (removed from the German resume)"],
  [/\biran\b|persian|persisch/i, "country/cultural detail the resumes omit"],
];
for (const [lang, obj] of [["en", en], ["de", de]]) {
  const text = JSON.stringify(obj);
  for (const [re, why] of banned) if (re.test(text)) errors.push(`${lang}: ${why}`);
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log("copy ok: EN/DE keys match, no banned patterns");
