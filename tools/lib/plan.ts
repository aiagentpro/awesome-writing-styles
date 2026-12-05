// Plans the file changes for `add` and `init`: WRITING.md, plus one instruction line in CLAUDE.md
// and AGENTS.md. Nothing is written until applyPlan() runs, so the CLI can show a diff first.

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { diffLines, formatDiff } from "./diff.js";

export const INSTRUCTION = "Follow WRITING.md for all user-facing text.";
export const AGENT_FILES = ["CLAUDE.md", "AGENTS.md"];
/** Which tools read each agent file, shown by `add` so people know one command covers them. */
export const AGENT_NOTE = "Claude Code reads CLAUDE.md. Codex and Cursor read AGENTS.md.";

export interface FileChange {
  file: string; // relative to the project directory
  before: string; // "" when the file does not exist
  after: string;
  created: boolean;
}

function read(dir: string, file: string): string | undefined {
  const full = path.join(dir, file);
  return existsSync(full) ? readFileSync(full, "utf8") : undefined;
}

/** True if the file already tells agents to follow WRITING.md. */
export function hasInstruction(text: string): boolean {
  return /follow\s+`?WRITING\.md`?/i.test(text);
}

export function planInstall(dir: string, writing: string): FileChange[] {
  const changes: FileChange[] = [];
  const current = read(dir, "WRITING.md");
  if (current !== writing) changes.push({ file: "WRITING.md", before: current ?? "", after: writing, created: current === undefined });
  for (const file of AGENT_FILES) {
    const text = read(dir, file);
    if (text === undefined) {
      changes.push({ file, before: "", after: `${INSTRUCTION}\n`, created: true });
    } else if (!hasInstruction(text)) {
      const sep = text === "" || text.endsWith("\n\n") ? "" : text.endsWith("\n") ? "\n" : "\n\n";
      changes.push({ file, before: text, after: `${text}${sep}${INSTRUCTION}\n`, created: false });
    }
  }
  return changes;
}

export function describePlan(changes: FileChange[]): string {
  if (changes.length === 0) return "Nothing to change. This project already uses that style.";
  return changes
    .map((c) => {
      const head = c.created ? `Create ${c.file}` : `Update ${c.file}`;
      return `${head}\n${formatDiff(diffLines(c.before, c.after))}`;
    })
    .join("\n\n");
}

export function applyPlan(dir: string, changes: FileChange[]): void {
  for (const c of changes) writeFileSync(path.join(dir, c.file), c.after);
}
