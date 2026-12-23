/**
 * Build-time placeholder check (17 December 2026). Bracketed ALL CAPS placeholders such as
 * [REFUND POLICY] or [TO BE CONFIRMED] were live on the site and indexed by Google.
 * Runs after `next build` (npm run build) over every pre rendered HTML page, and fails
 * the build if any page still contains one.
 *
 * Matches "[" + capitals, digits, spaces and light punctuation + "]", at least 3 capitals.
 * Mixed case template fields like [Student Name] on the sample certificate do not match.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../.next/server/app", import.meta.url));
const PATTERN = /\[(?=[^\]]*[A-Z]{3})[A-Z0-9][A-Z0-9 ,.:;'&/()+]*\]/g;

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (name.endsWith(".html") || name.endsWith(".body") || name.endsWith(".txt")) out.push(p);
  }
  return out;
}

/** Visible text only: drop scripts, styles and tags, so JSON or class names never trip the check. */
function visibleText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&");
}

let files;
try {
  files = walk(ROOT).filter((f) => f.endsWith(".html") || f.endsWith(".body") || /llms(-full)?\.txt/.test(f));
} catch {
  console.error(`placeholder-check: no build output at ${ROOT}. Run next build first.`);
  process.exit(1);
}

const hits = [];
for (const f of files) {
  const text = visibleText(readFileSync(f, "utf8"));
  for (const m of text.matchAll(PATTERN)) hits.push(`${relative(ROOT, f)}: ${m[0]}`);
}

if (hits.length) {
  console.error(`placeholder-check: ${hits.length} placeholder(s) would go live:\n  ${[...new Set(hits)].join("\n  ")}`);
  process.exit(1);
}
console.log(`placeholder-check: ${files.length} pages, no bracketed placeholders.`);
