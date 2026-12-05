// Writes data/styles.json, llms.txt and GALLERY.md from the style folders, and refreshes the gallery
// block between the gallery markers in README.md and its translations. Nothing else in a README is touched.
// Usage: npm run build-data        (write the files)
//        npm run check-data        (fail if the committed files are out of date; used in CI)

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { buildLlmsTxt, buildStylesJson } from "../lib/build.js";
import { README_LANGUAGES, renderGalleryPage, renderReadmeGallery, replaceGalleryBlock } from "../lib/gallery.js";
import { findRepoRoot } from "../lib/paths.js";
import { loadStandardPrompts } from "../lib/prompts.js";
import { loadAllStyles } from "../lib/styles.js";

const root = findRepoRoot();
const styles = loadAllStyles(root);
const examples = new Map(
  styles.filter((s) => s.hasExamples).map((s) => [s.slug, readFileSync(path.join(s.dir, "examples.md"), "utf8")] as const),
);
const gallery = { styles, prompts: loadStandardPrompts(root).prompts, examples };

const outputs: [string, string][] = [
  [path.join("data", "styles.json"), buildStylesJson(styles)],
  ["llms.txt", buildLlmsTxt(styles)],
  ["GALLERY.md", renderGalleryPage(gallery)],
];
const errors: string[] = [];
for (const [file, lang] of README_LANGUAGES) {
  const full = path.join(root, file);
  if (!existsSync(full)) continue;
  const updated = replaceGalleryBlock(readFileSync(full, "utf8"), renderReadmeGallery(gallery, lang));
  if (updated === undefined) errors.push(`${file} has no gallery markers.`);
  else outputs.push([file, updated]);
}
if (errors.length > 0) {
  console.error(errors.join("\n"));
  process.exit(1);
}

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
  console.log(`Wrote ${outputs.map(([f]) => f).join(", ")} for ${styles.length} styles.`);
}
