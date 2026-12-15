// Fails the build when a "[À COMPLÉTER" placeholder would be published outside the legal pages.
import { readFileSync } from "node:fs";

const found = [];
function walk(value, path) {
  if (typeof value === "string") {
    if (value.includes("[À COMPLÉTER") || value.includes("[TO COMPLETE")) found.push(path);
  } else if (value && typeof value === "object") {
    for (const [key, child] of Object.entries(value)) {
      if (path === "" && key === "legal") continue; // legal pages are noindex and filled by the founder
      walk(child, path ? `${path}.${key}` : key);
    }
  }
}

for (const locale of ["fr", "en"]) {
  const before = found.length;
  walk(JSON.parse(readFileSync(new URL(`../messages/${locale}.json`, import.meta.url), "utf8")), "");
  for (const p of found.slice(before)) console.error(`messages/${locale}.json: placeholder at ${p}`);
}
if (found.length) process.exit(1);
