// Compares styles against the public pages in their meta.yaml and fails on any run of
// WRITING_STYLES_COPYCHECK_MIN_WORDS (default 12) or more matching words.
// Usage: npm run copycheck -- <slug> [<slug> ...] | --all | --changed <git-base>
// Pages that cannot be fetched are reported as warnings, not failures.

import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import path from "node:path";
import { loadConfig } from "../lib/config.js";
import { findCopies, type CopyMatch } from "../lib/copycheck.js";
import { findRepoRoot } from "../lib/paths.js";
import { extractText, safeFetch } from "../lib/site.js";
import { listStyleSlugs, loadStyle } from "../lib/styles.js";

function changedSlugs(root: string, base: string): string[] {
  if (!/^[\w./-]+$/.test(base)) throw new Error(`Unsafe git ref: ${base}`);
  const out = execFileSync("git", ["diff", "--name-only", `${base}...HEAD`], { cwd: root, encoding: "utf8" });
  const slugs = new Set<string>();
  for (const file of out.split("\n")) {
    const m = /^styles\/([^/]+)\//.exec(file);
    if (m) slugs.add(m[1]!);
  }
  return [...slugs].filter((s) => listStyleSlugs(root).includes(s));
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  const root = findRepoRoot();
  const config = loadConfig();
  const changedAt = args.indexOf("--changed");
  const slugs = args.includes("--all")
    ? listStyleSlugs(root)
    : changedAt !== -1
      ? changedSlugs(root, args[changedAt + 1] ?? "origin/main")
      : args.filter((a) => !a.startsWith("--"));
  if (slugs.length === 0) {
    console.log("No styles to check.");
    return;
  }

  const matches: (CopyMatch & { slug: string })[] = [];
  let warnings = 0;
  for (const slug of slugs) {
    const style = loadStyle(root, slug);
    const files = ["WRITING.md", "meta.yaml"].map((f) => readFileSync(path.join(style.dir, f), "utf8")).join("\n");
    for (const ref of style.meta.references) {
      try {
        const page = await safeFetch(ref.url, config.fetchTimeoutMs);
        if (page.status !== 200) throw new Error(`HTTP ${page.status}`);
        const text = /html/i.test(page.contentType) ? extractText(page.body).lines.join("\n") : page.body;
        for (const m of findCopies(files, text, ref.url, config.copycheckMinWords)) matches.push({ ...m, slug });
      } catch (err) {
        warnings++;
        console.warn(`warning: ${slug}: could not read ${ref.url} (${(err as Error).message})`);
      }
    }
    console.log(`${slug}: checked ${style.meta.references.length} reference(s).`);
  }
  for (const m of matches) console.error(`styles/${m.slug}: line ${m.line}: matches ${m.reference}: "${m.words}"`);
  if (matches.length > 0) {
    console.error(`\n${matches.length} copied run(s) of ${config.copycheckMinWords}+ words. Rewrite them in your own words.`);
    process.exit(1);
  }
  console.log(`No copied runs found${warnings ? ` (${warnings} page(s) could not be read)` : ""}.`);
}

main().catch((err: unknown) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
});
