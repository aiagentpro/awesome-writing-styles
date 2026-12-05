// Fails unless the git tag, tools/package.json and the Claude Code and Copilot plugin and marketplace
// manifests all carry the same version.
// Usage: node tools/scripts/check-version.mjs v1.0.0
import { readFileSync } from "node:fs";

const tag = (process.argv[2] ?? "").replace(/^v/, "");
const read = (f) => JSON.parse(readFileSync(new URL(`../../${f}`, import.meta.url), "utf8"));
const versions = {
  tag,
  "tools/package.json": read("tools/package.json").version,
  ".claude-plugin/plugin.json": read(".claude-plugin/plugin.json").version,
  "marketplace metadata": read(".claude-plugin/marketplace.json").metadata.version,
  "marketplace plugin": read(".claude-plugin/marketplace.json").plugins[0].version,
  ".github/plugin/plugin.json": read(".github/plugin/plugin.json").version,
  "Copilot marketplace metadata": read(".github/plugin/marketplace.json").metadata.version,
  "Copilot marketplace plugin": read(".github/plugin/marketplace.json").plugins[0].version,
};
const distinct = new Set(Object.values(versions));
if (distinct.size !== 1) {
  console.error("Version mismatch:", versions);
  process.exit(1);
}
console.log(`All versions are ${tag}.`);
