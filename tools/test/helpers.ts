// Test helpers: build a valid WRITING.md and a throwaway content root to mutate in tests.

import { cpSync, mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SURFACES, TONE_SITUATIONS, USE_LINE } from "../lib/format.js";
import { readBaselineBlock } from "../lib/styles.js";

export const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
export const BASELINE = readBaselineBlock(REPO_ROOT);

export function validWriting(opts: { name?: string; brand?: string; archetype?: boolean } = {}): string {
  const brand = opts.brand ?? "Acme";
  const name = opts.name ?? (opts.archetype ? "Plain test" : `${brand}-inspired`);
  const intro = opts.archetype
    ? "> A brand-free archetype for tests. Not based on any single company."
    : `> Inspired by ${brand}'s public product and documentation writing. Not affiliated with or endorsed by ${brand}.`;
  const filler = (n: number, label: string) => Array.from({ length: n }, (_, i) => `- ${label} rule ${i + 1}.`);
  const lines = [
    `# Writing style: ${name}`,
    intro,
    USE_LINE,
    "",
    "## 1. Voice and personality",
    "",
    ...filler(6, "Principle"),
    "",
    "## 2. Tone by situation",
    "",
    ...TONE_SITUATIONS.map((s) => `- **${s}.** Keep it short.`),
    "",
    "## 3. Vocabulary",
    "",
    "### Use",
    "",
    ...filler(8, "Use"),
    "",
    "### Avoid",
    "",
    ...filler(8, "Avoid"),
    "",
    "## 4. Sentences and rhythm",
    "",
    ...filler(10, "Rhythm"),
    "",
    "## 5. Formatting and mechanics",
    "",
    ...filler(20, "Format"),
    "",
    "## 6. Surface guides",
    "",
    ...SURFACES.flatMap((s) => [`### ${s}`, "", ...filler(5, s), ""]),
    "## 7. Do and don't",
    "",
    "| Do | Don't |",
    "| --- | --- |",
    ...Array.from({ length: 10 }, (_, i) => `| Plain version ${i + 1}. | Noisy version ${i + 1}! |`),
    "",
    "## 8. Anti-slop rules",
    "",
    BASELINE,
    "",
    "### Style-specific bans",
    "",
    ...filler(4, "Ban"),
    "",
    "## 9. Agent guide",
    "",
    ...filler(6, "Agent"),
    "",
    "### Self-check before returning text",
    "",
    "1. One.",
    "2. Two.",
    "3. Three.",
    "4. Four.",
    "5. Five.",
  ];
  return lines.join("\n") + "\n";
}

export function validMeta(slug = "acme-inspired", category = "Developer and API"): string {
  const archetype = category === "Brand-Free Archetypes";
  return [
    `slug: ${slug}`,
    `name: ${archetype ? "Plain test" : "Acme-inspired"}`,
    `kind: ${archetype ? "archetype" : "inspired"}`,
    ...(archetype ? [] : ["brand: Acme"]),
    `category: ${category}`,
    "descriptor: Precise and calm, for tests.",
    "references:",
    "  - title: Acme docs",
    "    url: https://example.com/docs",
    "  - title: Acme blog",
    "    url: https://example.com/blog",
    "reviewed: 2026-12-01",
    "owner_reviewed: false",
    "",
  ].join("\n");
}

export function validReadme(entries: string[] = ["- [Acme-inspired](https://github.com/aiagentpro/awesome-writing-styles/blob/main/styles/acme-inspired/WRITING.md) - Precise and calm, for tests."]): string {
  return [
    "# Awesome Writing Styles [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)",
    "",
    "> Drop-in WRITING.md files for tests.",
    "",
    "## Contents",
    "",
    "- [Developer and API](#developer-and-api)",
    "",
    "## Developer and API",
    "",
    ...entries,
    "",
    "## Contributing",
    "",
    "Contributions are welcome.",
    "",
    "## Footnotes",
    "",
    "Disclaimer.",
    "",
  ].join("\n");
}

/** A temporary content root with the real template and baseline and one valid style. */
export function makeRoot(): string {
  const root = mkdtempSync(path.join(tmpdir(), "aws-test-"));
  cpSync(path.join(REPO_ROOT, "anti-slop"), path.join(root, "anti-slop"), { recursive: true });
  cpSync(path.join(REPO_ROOT, "WRITING.template.md"), path.join(root, "WRITING.template.md"));
  const dir = path.join(root, "styles", "acme-inspired");
  mkdirSync(dir, { recursive: true });
  writeFileSync(path.join(dir, "WRITING.md"), validWriting());
  writeFileSync(path.join(dir, "meta.yaml"), validMeta());
  writeFileSync(path.join(root, "README.md"), validReadme());
  return root;
}
