// Writes data/styles.json, data/benchmark.json, llms.txt, GALLERY.md and BENCHMARK.md from the style
// folders, and refreshes the gallery and benchmark blocks between their markers in README.md and its
// translations. Nothing else in a README is touched.
// Usage: npm run build-data        (write the files)
//        npm run check-data        (fail if the committed files are out of date; used in CI)

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { loadPatterns } from "../lib/antislop.js";
import { BENCHMARK_END, BENCHMARK_START, buildBenchmarkJson, renderBenchmarkPage, renderReadmeBenchmark, runBenchmark } from "../lib/benchmark.js";
import { buildLlmsTxt, buildStylesJson } from "../lib/build.js";
import { README_LANGUAGES, renderGalleryPage, renderReadmeGallery, replaceGalleryBlock, replaceMarkedBlock } from "../lib/gallery.js";
import { findRepoRoot } from "../lib/paths.js";
import { loadStandardPrompts } from "../lib/prompts.js";
import { loadAllStyles } from "../lib/styles.js";

const root = findRepoRoot();
const styles = loadAllStyles(root);
const examples = new Map(
  styles.filter((s) => s.hasExamples).map((s) => [s.slug, readFileSync(path.join(s.dir, "examples.md"), "utf8")] as const),
);
const gallery = { styles, prompts: loadStandardPrompts(root).prompts, examples };
const benchmark = runBenchmark(gallery, loadPatterns(root));

const outputs: [string, string][] = [
  [path.join("data", "styles.json"), buildStylesJson(styles)],
  [path.join("data", "benchmark.json"), buildBenchmarkJson(benchmark)],
  ["llms.txt", buildLlmsTxt(styles)],
  ["GALLERY.md", renderGalleryPage(gallery)],
  ["BENCHMARK.md", renderBenchmarkPage(benchmark)],
];
const errors: string[] = [];
for (const [file, lang] of README_LANGUAGES) {
  const full = path.join(root, file);
  if (!existsSync(full)) continue;
  const withGallery = replaceGalleryBlock(readFileSync(full, "utf8"), renderReadmeGallery(gallery, lang));
  if (withGallery === undefined) {
    errors.push(`${file} has no gallery markers.`);
    continue;
  }
  const updated = replaceMarkedBlock(withGallery, BENCHMARK_START, BENCHMARK_END, renderReadmeBenchmark(benchmark, lang));
  if (updated === undefined) errors.push(`${file} has no benchmark markers.`);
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
