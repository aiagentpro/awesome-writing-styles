// Builds the Hugging Face dataset into a folder. CI runs it in .github/workflows/huggingface.yml and
// uploads the folder; nothing it writes is committed.
// Usage: npm run dataset -- --out ../_dataset --repo <owner>/<name>

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { buildDatasetFiles } from "../lib/distribution.js";
import { loadGalleryInput } from "../lib/gallery.js";
import { findRepoRoot } from "../lib/paths.js";

const arg = (name: string) => {
  const i = process.argv.indexOf(name);
  return i === -1 ? undefined : process.argv[i + 1];
};
const out = arg("--out");
const repo = arg("--repo");
if (!out || !repo || !/^[\w.-]+\/[\w.-]+$/.test(repo)) {
  console.error("Usage: npm run dataset -- --out <folder> --repo <owner>/<name>");
  process.exit(1);
}

const root = findRepoRoot();
const files = buildDatasetFiles(loadGalleryInput(root), readFileSync(path.join(root, "data", "benchmark.json"), "utf8"), repo);
mkdirSync(out, { recursive: true });
for (const [name, text] of files) writeFileSync(path.join(out, name), text);
console.log(`Wrote ${[...files.keys()].join(", ")} to ${out}.`);
