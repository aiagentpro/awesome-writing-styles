// Copies the anti-slop baseline block from anti-slop/BASELINE.md into section 8 of every style.
// Usage: npm run sync-baseline [-- --check]

import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { BASELINE_END, BASELINE_START } from "../lib/format.js";
import { findRepoRoot } from "../lib/paths.js";
import { listStyleSlugs, readBaselineBlock } from "../lib/styles.js";

export function syncBaseline(text: string, block: string): string {
  const start = text.indexOf(BASELINE_START);
  const end = text.indexOf(BASELINE_END);
  if (start === -1 || end === -1 || end < start) throw new Error("baseline markers not found");
  return text.slice(0, start) + block + text.slice(end + BASELINE_END.length);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const root = findRepoRoot();
  const block = readBaselineBlock(root);
  const check = process.argv.includes("--check");
  const stale: string[] = [];
  for (const slug of listStyleSlugs(root)) {
    const file = path.join(root, "styles", slug, "WRITING.md");
    const text = readFileSync(file, "utf8");
    const next = syncBaseline(text, block);
    if (next !== text) {
      stale.push(slug);
      if (!check) writeFileSync(file, next);
    }
  }
  if (check && stale.length > 0) {
    console.error(`Baseline block out of date in: ${stale.join(", ")}. Run npm run sync-baseline.`);
    process.exit(1);
  }
  console.log(stale.length ? `Updated ${stale.length} style(s).` : "All styles already match the baseline.");
}
