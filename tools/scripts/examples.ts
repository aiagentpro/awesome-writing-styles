// Writes styles/<slug>/examples.md by running the 6 standard prompts with and without the style.
// Usage: npm run examples -- <slug> [<slug> ...] | --all | --missing
// Uses ANTHROPIC_API_KEY if set, otherwise the Claude Code CLI with your own sign-in (WRITING_STYLES_PROVIDER).
// Model and effort come from WRITING_STYLES_MODEL and WRITING_STYLES_EFFORT.

import { writeFileSync } from "node:fs";
import path from "node:path";
import { loadConfig } from "../lib/config.js";
import { renderExamples, runExamples, type ExamplesFraming } from "../lib/examples.js";
import { createCompleter, modelLabel } from "../lib/llm.js";
import { findRepoRoot } from "../lib/paths.js";
import { loadPromptTemplate, loadStandardPrompts } from "../lib/prompts.js";
import { listStyleSlugs, loadStyle } from "../lib/styles.js";

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  const root = findRepoRoot();
  const all = listStyleSlugs(root);
  let slugs: string[];
  if (args.includes("--all")) slugs = all;
  else if (args.includes("--missing")) slugs = all.filter((s) => !loadStyle(root, s).hasExamples);
  else slugs = args.filter((a) => !a.startsWith("--"));
  if (slugs.length === 0) {
    console.error("Name at least one style slug, or pass --all or --missing.");
    process.exit(2);
  }
  const unknown = slugs.filter((s) => !all.includes(s));
  if (unknown.length) {
    console.error(`Unknown style(s): ${unknown.join(", ")}`);
    process.exit(2);
  }

  const config = loadConfig();
  const complete = createCompleter(config);
  const prompts = loadStandardPrompts(root);
  const framing = loadPromptTemplate<ExamplesFraming & Record<string, string>>("examples");
  const date = new Date().toISOString().slice(0, 10);

  for (const slug of slugs) {
    const style = loadStyle(root, slug);
    process.stdout.write(`${slug}: running 12 prompts... `);
    const results = await runExamples(style.writing, prompts, framing, complete);
    const text = renderExamples({ styleName: style.meta.name, model: modelLabel(config), date, promptsVersion: prompts.version, results });
    writeFileSync(path.join(style.dir, "examples.md"), text);
    console.log("written.");
  }
}

main().catch((err: unknown) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
});
