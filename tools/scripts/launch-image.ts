// Writes docs/launch/error-message-grid.svg (phone-sized launch image, prompt 1, the declined card) and
// docs/launch/social-preview.svg (1280 by 640, for GitHub's social preview). The social preview names no
// brand: it shows the benchmark and one brand-free style's answer next to the same model without a style.
// Usage: npm run launch-image -- [slug slug ...]   (default: the 6 styles below)
// Fails if any chosen style has no examples.md yet, so the image never shows invented text.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { checkText, loadPatterns } from "../lib/antislop.js";
import { runBenchmark } from "../lib/benchmark.js";
import { loadGalleryInput } from "../lib/gallery.js";
import { readExample, renderLaunchSvg, renderSocialSvg } from "../lib/launch.js";
import { findRepoRoot } from "../lib/paths.js";
import { TAGLINE } from "../lib/project.js";
import { loadStandardPrompts } from "../lib/prompts.js";
import { loadStyle } from "../lib/styles.js";

const DEFAULT = ["plain-english", "friendly-casual", "stripe-inspired", "apple-inspired", "mailchimp-inspired", "monzo-inspired"];
const root = findRepoRoot();
const slugs = process.argv.slice(2).length ? process.argv.slice(2) : DEFAULT;
const prompt = loadStandardPrompts(root).prompts[0]!;

let generic: string | undefined;
const styles: { name: string; text: string }[] = [];
for (const slug of slugs) {
  const style = loadStyle(root, slug);
  const file = path.join(style.dir, "examples.md");
  if (!existsSync(file)) {
    console.error(`${slug} has no examples.md. Run npm run examples -- ${slug} first.`);
    process.exit(1);
  }
  const pair = readExample(readFileSync(file, "utf8"), 1);
  if (!pair) {
    console.error(`Could not read prompt 1 from ${file}.`);
    process.exit(1);
  }
  generic ??= pair.before;
  styles.push({ name: style.meta.name, text: pair.after });
}
const out = path.join(root, "docs", "launch");
mkdirSync(out, { recursive: true });
writeFileSync(path.join(out, "error-message-grid.svg"), renderLaunchSvg({ tagline: TAGLINE, prompt: prompt.prompt, generic: generic!, styles }));

// Social preview: a brand-free archetype, on the prompt where the unstyled answer shows the most habits.
const SOCIAL_STYLE = "plain-english";
const SOCIAL_PROMPT = "search-release-note";
const input = loadGalleryInput(root);
const patterns = loadPatterns(root);
const bench = runBenchmark(input, patterns);
const promptIndex = input.prompts.findIndex((p) => p.id === SOCIAL_PROMPT);
const pair = readExample(input.examples.get(SOCIAL_STYLE) ?? "", promptIndex + 1);
if (promptIndex === -1 || !pair) {
  console.error(`No ${SOCIAL_PROMPT} example for ${SOCIAL_STYLE}.`);
  process.exit(1);
}
const shorter = Math.round((1 - bench.after.words / bench.before.words) * 100);
const social = renderSocialSvg({
  label: "awesome-writing-styles",
  headline: ["Give your AI agent", "your style guide."],
  subline: "Generate one from your own site, or start from a preset. Works in Claude Code, Codex, Cursor and Copilot.",
  command: "npx awesome-writing-styles init <url>",
  stats: [
    { value: `${bench.before.matches} \u2192 ${bench.after.matches}`, label: "slop patterns" },
    { value: `${bench.before.exclamations} \u2192 ${bench.after.exclamations}`, label: "exclamations" },
    { value: `${shorter}%`, label: "shorter" },
  ],
  footnote: `${bench.before.answers} answers, same model, with and without a style`,
  prompt: input.prompts[promptIndex]!.title,
  before: { title: "Without a style", text: pair.before },
  after: { title: `With the ${SOCIAL_STYLE} preset`, text: pair.after },
  flagged: [...new Set(checkText(pair.before, patterns).map((f) => f.match))],
});
writeFileSync(path.join(out, "social-preview.svg"), social);
console.log("Wrote docs/launch/error-message-grid.svg and docs/launch/social-preview.svg");
