// Finds the content root: the folder that holds styles/, anti-slop/ and WRITING.template.md.
// In the repository that is the repo root. In the published npm package it is tools/content/,
// filled by scripts/bundle.ts at pack time.

import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));

function isContentRoot(dir: string): boolean {
  return existsSync(path.join(dir, "styles")) && existsSync(path.join(dir, "anti-slop", "BASELINE.md"));
}

export function findContentRoot(start: string = here): string {
  const override = process.env.WRITING_STYLES_CONTENT_ROOT;
  if (override && isContentRoot(override)) return path.resolve(override);
  let dir = start;
  for (;;) {
    const bundled = path.join(dir, "content");
    if (isContentRoot(bundled)) return bundled;
    if (isContentRoot(dir)) return dir;
    const parent = path.dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }
  throw new Error("Could not find the styles folder. Reinstall the package, or run from the repository.");
}

/** The folder that holds the tools package (package.json, prompts/). */
export function findToolsRoot(start: string = here): string {
  let dir = start;
  for (;;) {
    if (existsSync(path.join(dir, "package.json")) && existsSync(path.join(dir, "prompts"))) return dir;
    const parent = path.dirname(dir);
    if (parent === dir) throw new Error("Could not find the tools package root.");
    dir = parent;
  }
}

export const STYLES_DIR = "styles";
export const BASELINE_FILE = path.join("anti-slop", "BASELINE.md");
export const PATTERNS_FILE = path.join("anti-slop", "patterns.yaml");
export const TEMPLATE_FILE = "WRITING.template.md";

/** The repository root, for scripts that only run from a clone (validate, build, examples). */
export function findRepoRoot(): string {
  const root = path.resolve(findToolsRoot(), "..");
  if (!existsSync(path.join(root, "anti-slop", "BASELINE.md"))) throw new Error("Run this script from a clone of the repository.");
  return root;
}
