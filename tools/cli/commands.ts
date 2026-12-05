// The CLI commands: list, add, init and check. Each returns an exit code.

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { checkText, loadPatterns, styleAvoidPatterns } from "../lib/antislop.js";
import { loadConfig } from "../lib/config.js";
import { generateWriting, type InitPrompts } from "../lib/init.js";
import { createCompleter, type Complete } from "../lib/llm.js";
import { AGENT_NOTE, applyPlan, describePlan, planInstall, type FileChange } from "../lib/plan.js";
import { loadPromptTemplate } from "../lib/prompts.js";
import { readSite, type Fetcher } from "../lib/site.js";
import { CATEGORIES, listStyleSlugs, loadAllStyles, loadStyle } from "../lib/styles.js";
import type { Io, Parsed } from "./args.js";

export { SHARE_URL } from "../lib/project.js";
import { SHARE_URL } from "../lib/project.js";

export function list(root: string, io: Io): number {
  const styles = loadAllStyles(root);
  for (const category of CATEGORIES) {
    const inCategory = styles.filter((s) => s.meta.category === category);
    if (inCategory.length === 0) continue;
    io.out(`\n${category}`);
    const width = Math.max(...inCategory.map((s) => s.slug.length));
    for (const s of inCategory) io.out(`  ${s.slug.padEnd(width)}  ${s.meta.descriptor}`);
  }
  io.out(`\n${styles.length} styles. Add one with: npx awesome-writing-styles add <slug>`);
  return 0;
}

async function confirmAndApply(dir: string, changes: FileChange[], args: Parsed, io: Io): Promise<number> {
  io.out(describePlan(changes));
  if (changes.length === 0) return 0;
  if (args.flags["dry-run"]) {
    io.out("\nDry run: nothing was written.");
    return 0;
  }
  let ok = args.flags.yes === true;
  if (!ok) {
    const answer = await io.confirm("\nApply these changes?");
    if (answer === undefined) {
      io.err("\nNo terminal to confirm in. Run again with --yes to apply these changes.");
      return 1;
    }
    ok = answer;
  }
  if (!ok) {
    io.out("No changes made.");
    return 1;
  }
  applyPlan(dir, changes);
  io.out(`\nDone. Changed ${changes.map((c) => c.file).join(", ")}.`);
  return 0;
}

function suggest(root: string, slug: string): string {
  const slugs = listStyleSlugs(root);
  const close = slugs.filter((s) => s.startsWith(slug.split("-")[0] ?? slug) || s.includes(slug));
  return close.length ? ` Did you mean: ${close.slice(0, 3).join(", ")}?` : " Run list to see every style.";
}

export async function add(root: string, args: Parsed, io: Io): Promise<number> {
  const slug = args.positional[0];
  if (!slug) {
    io.err("Name a style, for example: npx awesome-writing-styles add plain-english");
    return 2;
  }
  if (!listStyleSlugs(root).includes(slug)) {
    io.err(`There is no style called "${slug}".${suggest(root, slug)}`);
    return 2;
  }
  const dir = path.resolve(io.cwd, typeof args.flags.dir === "string" ? args.flags.dir : ".");
  const style = loadStyle(root, slug);
  io.out(`Adding ${style.meta.name} to ${dir}. ${AGENT_NOTE}\n`);
  return confirmAndApply(dir, planInstall(dir, style.writing), args, io);
}

export interface InitDeps {
  complete?: Complete;
  fetcher?: Fetcher;
  date?: string;
}

export async function init(root: string, args: Parsed, io: Io, deps: InitDeps = {}): Promise<number> {
  const url = args.positional[0];
  if (!url) {
    io.err("Give your website's address, for example: npx awesome-writing-styles init https://example.com");
    return 2;
  }
  const dir = path.resolve(io.cwd, typeof args.flags.dir === "string" ? args.flags.dir : ".");
  if (existsSync(path.join(dir, "WRITING.md")) && !args.flags.force) {
    io.err("WRITING.md already exists here. Run again with --force to replace it after you see the diff.");
    return 1;
  }
  const config = loadConfig();
  const complete = deps.complete ?? createCompleter(config); // fails early, before any fetching, if the api backend has no key
  io.out(`Reading up to ${config.maxPages} pages from ${url}`);
  const site = await readSite(url, {
    maxPages: config.maxPages,
    timeoutMs: config.fetchTimeoutMs,
    maxChars: config.maxSiteChars,
    fetcher: deps.fetcher,
    onPage: (u) => io.out(`  read ${u}`),
  });
  io.out(`\nRead ${site.pages.length} page(s), ${site.text.length} characters. Asking ${config.model} to write WRITING.md...`);
  const result = await generateWriting({
    site,
    contentRoot: root,
    prompts: loadPromptTemplate<InitPrompts & Record<string, string>>("init"),
    complete,
    name: typeof args.flags.name === "string" ? args.flags.name : undefined,
    date: deps.date ?? new Date().toISOString().slice(0, 10),
  });
  if (result.issues.length > 0) {
    const draft = path.join(dir, "WRITING.draft.md");
    writeFileSync(draft, result.writing);
    io.err(`\nThe generated file still fails ${result.issues.length} check(s), so it was saved as ${draft} for you to fix:`);
    result.issues.slice(0, 10).forEach((i) => io.err(`  ${i.line ? `line ${i.line}: ` : ""}${i.message}`));
    return 1;
  }
  io.out(`Generated a valid WRITING.md (${result.writing.split("\n").length - 1} lines).\n`);
  const code = await confirmAndApply(dir, planInstall(dir, result.writing), args, io);
  if (code === 0 && !args.flags["dry-run"]) {
    io.out(`\nRead it through and edit anything that does not sound like you.\nShare your style with others: ${SHARE_URL}`);
  }
  return code;
}

export function check(root: string, args: Parsed, io: Io): number {
  const file = args.positional[0];
  if (!file) {
    io.err("Name a file to check, for example: npx awesome-writing-styles check docs/intro.md");
    return 2;
  }
  const full = path.resolve(io.cwd, file);
  if (!existsSync(full)) {
    io.err(`File not found: ${file}`);
    return 2;
  }
  const patterns = loadPatterns(root);
  const slug = args.flags.style;
  if (typeof slug === "string") {
    if (!listStyleSlugs(root).includes(slug)) {
      io.err(`There is no style called "${slug}".${suggest(root, slug)}`);
      return 2;
    }
    patterns.push(...styleAvoidPatterns(loadStyle(root, slug).writing, slug));
  } else if (args.flags.style === true) {
    io.err("--style needs a style slug.");
    return 2;
  }
  const findings = checkText(readFileSync(full, "utf8"), patterns);
  if (args.flags.json) {
    io.out(JSON.stringify({ file, findings }, null, 2));
  } else if (findings.length === 0) {
    io.out(`${file}: no problems found.`);
  } else {
    for (const f of findings) io.out(`${file}:${f.line}:${f.column}  ${f.id}  ${f.message}  [${f.match}]`);
    io.out(`\n${findings.length} problem(s). A match is a prompt to look again, not proof of bad writing.`);
  }
  return findings.length === 0 ? 0 : 1;
}
