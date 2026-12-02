// Finds anti-slop patterns and style "Avoid" terms in text, with line and column numbers.

import { readFileSync } from "node:fs";
import path from "node:path";
import { parse } from "yaml";
import { splitSections } from "./format.js";
import { PATTERNS_FILE } from "./paths.js";

export interface Pattern {
  id: string;
  rule: string;
  regex: RegExp;
  message: string;
}

export interface Finding {
  line: number;
  column: number;
  id: string;
  message: string;
  match: string;
}

export function loadPatterns(root: string): Pattern[] {
  const data = parse(readFileSync(path.join(root, PATTERNS_FILE), "utf8")) as {
    patterns: { id: string; rule: string; pattern: string; message: string }[];
  };
  return data.patterns.map((p) => ({ id: p.id, rule: p.rule, message: p.message, regex: new RegExp(p.pattern, "giu") }));
}

const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * Turns a style's section 3 "Avoid" list into patterns. Only explicit terms are used:
 * text in double quotes, and bold text at the start of a bullet. Other prose is ignored.
 */
export function styleAvoidPatterns(writing: string, slug: string): Pattern[] {
  const vocab = splitSections(writing).sections.find((s) => s.number === 3);
  if (!vocab) return [];
  const start = vocab.lines.findIndex((l) => l.trim() === "### Avoid");
  if (start === -1) return [];
  const terms = new Set<string>();
  for (const line of vocab.lines.slice(start + 1)) {
    if (line.startsWith("### ")) break;
    if (!line.startsWith("- ")) continue;
    for (const m of line.matchAll(/"([^"]{2,40})"/g)) terms.add(m[1]!.trim());
    const bold = /^- \*\*([^*]{2,40})\*\*/.exec(line);
    if (bold) terms.add(bold[1]!.trim().replace(/[.:,]$/, ""));
  }
  return [...terms]
    .filter((t) => /[a-z]/i.test(t))
    .map((t) => ({
      id: `${slug}:avoid`,
      rule: "style",
      message: `"${t}" is on the ${slug} Avoid list.`,
      regex: new RegExp(`(?<![\\p{L}\\p{N}])${escapeRegExp(t)}(?![\\p{L}\\p{N}])`, "giu"),
    }));
}

export function checkText(text: string, patterns: Pattern[]): Finding[] {
  const findings: Finding[] = [];
  let inFence = false;
  text.split("\n").forEach((line, i) => {
    if (line.trimStart().startsWith("```")) {
      inFence = !inFence;
      return;
    }
    if (inFence) return; // code blocks are not prose
    for (const p of patterns) {
      p.regex.lastIndex = 0;
      for (const m of line.matchAll(p.regex)) {
        findings.push({ line: i + 1, column: (m.index ?? 0) + 1, id: p.id, message: p.message, match: m[0] });
      }
    }
  });
  return findings.sort((a, b) => a.line - b.line || a.column - b.column);
}
