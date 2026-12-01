// Generates a WRITING.md from a website's text: one model call, normalise, validate,
// and at most one repair call with the validation problems.

import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { CUSTOM_PREFIX, EM_DASH, EN_DASH, extractBaselineBlock, validateWriting, type Issue } from "./format.js";
import type { Complete } from "./llm.js";
import { fill } from "./prompts.js";
import { TEMPLATE_FILE } from "./paths.js";
import { readBaselineBlock } from "./styles.js";
import type { SiteText } from "./site.js";

export interface InitPrompts {
  system: string;
  user: string;
  repair: string;
}

export interface InitResult {
  writing: string;
  issues: Issue[];
  attempts: number;
}

/** A readable name from the page title or host, for the file's title line. */
export function siteName(site: Pick<SiteText, "origin" | "title">): string {
  const fromTitle = site.title.split(/\s[|:\u00b7-]\s|\s[\u2013\u2014]\s/)[0]?.trim();
  if (fromTitle && fromTitle.length <= 40) return fromTitle;
  const host = new URL(site.origin).hostname.replace(/^www\./, "");
  const label = host.split(".")[0] ?? host;
  return label.charAt(0).toUpperCase() + label.slice(1);
}

export function headerLine(origin: string, date: string): string {
  return `${CUSTOM_PREFIX}${new URL(origin).hostname} on ${date}. Review and edit before use.`;
}

/**
 * Cleans model output without changing its substance: removes a wrapping code fence,
 * restores the exact baseline block and header lines, and replaces dashes with plain punctuation.
 */
export function normalise(raw: string, baseline: string, name: string, header: string): string {
  let text = raw.trim();
  const fenced = /^```(?:markdown|md)?\n([\s\S]*?)\n```$/.exec(text);
  if (fenced) text = fenced[1]!.trim();
  const block = extractBaselineBlock(text);
  if (block) text = text.replace(block, baseline);
  text = text
    .replace(new RegExp(`(\\d)\\s*${EN_DASH}\\s*(\\d)`, "g"), "$1 to $2")
    .replace(new RegExp(`\\s*${EM_DASH}\\s*`, "g"), ", ")
    .replace(new RegExp(EN_DASH, "g"), "-");
  const lines = text.split("\n");
  if (lines[0]?.startsWith("# ")) lines[0] = `# Writing style: ${name}`;
  if (lines[1]?.startsWith("> ")) lines[1] = header;
  return `${lines.join("\n").trimEnd()}\n`;
}

export async function generateWriting(opts: {
  site: SiteText;
  contentRoot: string;
  prompts: InitPrompts;
  complete: Complete;
  name?: string;
  date: string;
}): Promise<InitResult> {
  const { site, contentRoot, prompts, complete, date } = opts;
  const name = opts.name ?? siteName(site);
  const header = headerLine(site.origin, date);
  const baseline = readBaselineBlock(contentRoot);
  const template = readFileSync(path.join(contentRoot, TEMPLATE_FILE), "utf8");
  const examplePath = path.join(contentRoot, "styles", "plain-english", "WRITING.md");
  const example = existsSync(examplePath) ? readFileSync(examplePath, "utf8") : "(no example available)";

  const system = fill(prompts.system, { name, header, baseline, template, example });
  const user = fill(prompts.user, { origin: site.origin, pageCount: String(site.pages.length), siteText: site.text });
  const check = (text: string) => validateWriting(text, { kind: "custom", name }, baseline);

  let writing = normalise(await complete({ system, prompt: user }), baseline, name, header);
  let issues = check(writing);
  let attempts = 1;
  if (issues.length > 0) {
    const list = issues.map((i) => `- ${i.line ? `line ${i.line}: ` : ""}${i.message}`).join("\n");
    const repaired = await complete({ system, prompt: fill(prompts.repair, { issues: list, draft: writing }) });
    writing = normalise(repaired, baseline, name, header);
    issues = check(writing);
    attempts = 2;
  }
  return { writing, issues, attempts };
}
