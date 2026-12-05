// Runs every repository check and returns the problems found, with file paths and line numbers.
// Used by scripts/validate.ts (CLI and CI) and by the tests.

import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { parse } from "yaml";
import { checkSectionOrder, findDashes, validateWriting } from "./format.js";
import { GALLERY_END, GALLERY_START, README_LANGUAGES } from "./gallery.js";
import { checkReadme, checkTranslation, checkTranslationLinks } from "./readme.js";
import { checkMeta, listStyleSlugs, loadStyle, readBaselineBlock, type StyleMeta } from "./styles.js";
import { TEMPLATE_FILE } from "./paths.js";

export interface FileIssue {
  file: string; // relative to the root
  line: number;
  message: string;
}

export interface ValidateOptions {
  requireExamples?: boolean;
  checkReadme?: boolean;
}

const TEXT_EXT = new Set([".md", ".yml", ".yaml", ".json", ".ts", ".js", ".txt", ".cff", ".svg", ".html", ".css", ""]);
const SKIP_DIRS = new Set(["node_modules", ".git", "dist", "content", ".worktrees"]);

/** Files to scan for dashes: tracked and untracked-but-not-ignored files when in git, else a walk. */
export function listTextFiles(root: string): string[] {
  let files: string[];
  try {
    const out = execFileSync("git", ["ls-files", "--cached", "--others", "--exclude-standard", "-z"], {
      cwd: root,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    });
    files = out.split("\0").filter(Boolean);
  } catch {
    files = [];
    const walk = (dir: string) => {
      for (const entry of readdirSync(path.join(root, dir), { withFileTypes: true })) {
        if (SKIP_DIRS.has(entry.name)) continue;
        const rel = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(rel);
        else files.push(rel);
      }
    };
    walk("");
  }
  return files.filter((f) => {
    if (f.split("/").some((part) => SKIP_DIRS.has(part))) return false;
    if (path.basename(f) === "package-lock.json") return false;
    if (!TEXT_EXT.has(path.extname(f))) return false;
    const full = path.join(root, f);
    return existsSync(full) && statSync(full).isFile();
  });
}

export function runValidation(root: string, opts: ValidateOptions = {}): FileIssue[] {
  const issues: FileIssue[] = [];
  const add = (file: string, list: { line: number; message: string }[]) => list.forEach((i) => issues.push({ file, ...i }));

  const templatePath = path.join(root, TEMPLATE_FILE);
  if (!existsSync(templatePath)) add(TEMPLATE_FILE, [{ line: 0, message: "Template is missing." }]);
  else add(TEMPLATE_FILE, checkSectionOrder(readFileSync(templatePath, "utf8")));

  const baseline = readBaselineBlock(root);
  const metas: StyleMeta[] = [];
  for (const slug of listStyleSlugs(root)) {
    const rel = (f: string) => path.join("styles", slug, f);
    const dir = path.join(root, "styles", slug);
    if (!existsSync(path.join(dir, "WRITING.md"))) {
      add(rel("WRITING.md"), [{ line: 0, message: "Missing WRITING.md." }]);
      continue;
    }
    if (!existsSync(path.join(dir, "meta.yaml"))) {
      add(rel("meta.yaml"), [{ line: 0, message: "Missing meta.yaml." }]);
      continue;
    }
    let metaIssues;
    try {
      metaIssues = checkMeta(parse(readFileSync(path.join(dir, "meta.yaml"), "utf8")), slug);
    } catch (err) {
      metaIssues = [{ line: 0, message: `meta.yaml is not valid YAML: ${(err as Error).message}` }];
    }
    add(rel("meta.yaml"), metaIssues);
    if (metaIssues.length > 0) continue;
    const style = loadStyle(root, slug);
    metas.push(style.meta);
    add(
      rel("WRITING.md"),
      validateWriting(style.writing, { kind: style.meta.kind, name: style.meta.name, brand: style.meta.brand }, baseline),
    );
    if (opts.requireExamples && !style.hasExamples) add(rel("examples.md"), [{ line: 0, message: "Missing examples.md." }]);
  }

  if (opts.checkReadme !== false) {
    const readmePath = path.join(root, "README.md");
    if (!existsSync(readmePath)) add("README.md", [{ line: 0, message: "README.md is missing." }]);
    else {
      const readme = readFileSync(readmePath, "utf8");
      add("README.md", checkReadme(readme, metas));
      const translations = README_LANGUAGES.map(([file]) => file).filter((f) => f !== "README.md" && existsSync(path.join(root, f)));
      add("README.md", checkTranslationLinks(readme, translations));
      for (const file of translations) {
        add(file, checkTranslation(readFileSync(path.join(root, file), "utf8"), metas, GALLERY_START, GALLERY_END));
      }
    }
  }

  for (const file of listTextFiles(root)) {
    add(file, findDashes(readFileSync(path.join(root, file), "utf8")));
  }

  // One entry per file and line and message.
  const seen = new Set<string>();
  return issues.filter((i) => {
    const key = `${i.file}:${i.line}:${i.message}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export function formatIssues(issues: FileIssue[]): string {
  return issues.map((i) => `${i.file}${i.line ? `:${i.line}` : ""}: ${i.message}`).join("\n");
}
