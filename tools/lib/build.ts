// Builds data/styles.json and llms.txt. The gallery and README gallery blocks are built in gallery.ts.
// Output is deterministic: no timestamps, stable ordering, so CI can check it is up to date.

import { CATEGORIES, type Style } from "./styles.js";
import { HF_DATASET_URL, RAW_BASE, REPO_URL, SUMMARY, TAGLINE } from "./project.js";

function ordered(styles: Style[]): Style[] {
  const rank = (s: Style) => CATEGORIES.indexOf(s.meta.category);
  return [...styles].sort((a, b) => rank(a) - rank(b) || a.slug.localeCompare(b.slug));
}

export function buildStylesJson(styles: Style[]): string {
  const data = {
    version: 1,
    source: REPO_URL,
    categories: CATEGORIES.filter((c) => styles.some((s) => s.meta.category === c)),
    styles: ordered(styles).map((s) => ({
      slug: s.slug,
      name: s.meta.name,
      kind: s.meta.kind,
      ...(s.meta.brand ? { brand: s.meta.brand } : {}),
      category: s.meta.category,
      descriptor: s.meta.descriptor,
      path: `styles/${s.slug}/WRITING.md`,
      raw_url: `${RAW_BASE}/styles/${s.slug}/WRITING.md`,
      examples: s.hasExamples ? `styles/${s.slug}/examples.md` : null,
      references: s.meta.references.map((r) => ({ title: r.title, url: r.url })),
      reviewed: s.meta.reviewed,
    })),
  };
  return `${JSON.stringify(data, null, 2)}\n`;
}

export function buildLlmsTxt(styles: Style[]): string {
  const lines = [
    "# Awesome Writing Styles",
    "",
    `> ${SUMMARY} ${TAGLINE}`,
    "",
    'Each style is one WRITING.md file with the same 9 sections: voice, tone by situation, vocabulary, sentences and rhythm, formatting, surface guides, do and don\'t, anti-slop rules, and an agent guide with a self-check. To use one, put it in the project root and add "Follow WRITING.md for all user-facing text" to CLAUDE.md or AGENTS.md, or run `npx awesome-writing-styles add <slug>`.',
    "",
    "Styles named \"-inspired\" describe publicly observable writing patterns and are not affiliated with or endorsed by the companies they name.",
    "",
  ];
  for (const category of CATEGORIES) {
    const inCategory = ordered(styles).filter((s) => s.meta.category === category);
    if (inCategory.length === 0) continue;
    lines.push(`## ${category}`, "");
    for (const s of inCategory) lines.push(`- [${s.meta.name}](${RAW_BASE}/styles/${s.slug}/WRITING.md): ${s.meta.descriptor}`);
    lines.push("");
  }
  lines.push(
    "## Docs",
    "",
    `- [README](${REPO_URL}#readme): The list, with how to use a style.`,
    `- [Gallery](${RAW_BASE}/GALLERY.md): Every style answering the same 6 prompts, for comparing styles.`,
    `- [Benchmark](${RAW_BASE}/BENCHMARK.md): Anti-slop pattern counts for every example, with and without a style.`,
    `- [WRITING.md template](${RAW_BASE}/WRITING.template.md): The 9-section format with guidance for each section.`,
    `- [Anti-slop baseline](${RAW_BASE}/anti-slop/BASELINE.md): Patterns every style bans, with examples.`,
    `- [Contribution guidelines](${RAW_BASE}/contributing.md): How to add or improve a style.`,
    "",
    "## Optional",
    "",
    `- [styles.json](${RAW_BASE}/data/styles.json): Every style as structured data.`,
    `- [Hugging Face dataset](${HF_DATASET_URL}): Every style, every before and after example and the benchmark, as a dataset.`,
    `- [Standard prompts](${RAW_BASE}/prompts/standard-prompts.yaml): The 6 prompts used for every style's before and after examples.`,
    "",
  );
  return lines.join("\n");
}
