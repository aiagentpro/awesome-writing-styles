// Copies the style content into tools/content/ so the published npm package works offline.
// Runs automatically before `npm pack` and `npm publish` (see "prepack" in package.json).

import { cpSync, existsSync, rmSync } from "node:fs";
import path from "node:path";
import { findRepoRoot, findToolsRoot } from "../lib/paths.js";

const root = findRepoRoot();
const out = path.join(findToolsRoot(), "content");
if (existsSync(out)) rmSync(out, { recursive: true });
for (const item of ["styles", "anti-slop", "WRITING.template.md", "LICENSE"]) {
  cpSync(path.join(root, item), path.join(out, item === "LICENSE" ? "LICENSE-CONTENT" : item), { recursive: true });
}
console.log(`Bundled content into ${path.relative(root, out)}`);
