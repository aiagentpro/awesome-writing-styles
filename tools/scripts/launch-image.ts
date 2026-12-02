// Writes docs/launch/error-message-grid.svg (phone-sized launch image) and docs/launch/social-preview.svg
// (1280 by 640, for GitHub's social preview) from generated examples (prompt 1, the declined card).
// Usage: npm run launch-image -- [slug slug ...]   (default: the 6 styles below)
// Fails if any chosen style has no examples.md yet, so the image never shows invented text.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { readExample, renderLaunchSvg, renderSocialSvg } from "../lib/launch.js";
import { findRepoRoot } from "../lib/paths.js";
import { TAGLINE } from "../lib/project.js";
import { loadStandardPrompts } from "../lib/prompts.js";
import { loadStyle } from "../lib/styles.js";

// The social preview shows the first 3, which match the tagline: Stripe, Apple and GOV.UK.
const DEFAULT = ["stripe-inspired", "apple-inspired", "gov-uk-inspired", "mailchimp-inspired", "monzo-inspired", "plain-english"];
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
const social = renderSocialSvg({ tagline: TAGLINE, prompt: prompt.prompt, generic: generic!, styles: styles.slice(0, 3) });
writeFileSync(path.join(out, "social-preview.svg"), social);
console.log("Wrote docs/launch/error-message-grid.svg and docs/launch/social-preview.svg");
