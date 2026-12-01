// Writes data/styles.json and llms.txt from the style folders. Never touches README.md.
// Usage: npm run build-data        (write the files)
//        npm run check-data        (fail if the committed files are out of date; used in CI)

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { buildLlmsTxt, buildStylesJson } from "../lib/build.js";
import { findRepoRoot } from "../lib/paths.js";
import { loadAllStyles } from "../lib/styles.js";

const root = findRepoRoot();
const styles = loadAllStyles(root);
const outputs: [string, string][] = [
  [path.join("data", "styles.json"), buildStylesJson(styles)],
  ["llms.txt", buildLlmsTxt(styles)],
];

if (process.argv.includes("--check")) {
  const stale = outputs.filter(([file, text]) => {
    const full = path.join(root, file);
    return !existsSync(full) || readFileSync(full, "utf8") !== text;
  });
  if (stale.length > 0) {
    console.error(`Out of date: ${stale.map(([f]) => f).join(", ")}. Run npm run build-data and commit the result.`);
    process.exit(1);
  }
  console.log("Generated files are up to date.");
} else {
  mkdirSync(path.join(root, "data"), { recursive: true });
  for (const [file, text] of outputs) writeFileSync(path.join(root, file), text);
  console.log(`Wrote ${outputs.map(([f]) => f).join(" and ")} for ${styles.length} styles.`);
}
