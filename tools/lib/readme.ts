// Checks the hand-written README against the style folders and the awesome list rules.
// This file never writes the README; the owner writes it by hand.

import type { Issue } from "./format.js";
import { CATEGORIES, type StyleMeta } from "./styles.js";

export const README_TITLE = "# Awesome Writing Styles [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)";
const TAIL_SECTIONS = ["Contributing", "Footnotes"];
const ENTRY = /^- \[([^\]]+)\]\((styles\/([a-z0-9-]+)\/WRITING\.md)\) - (.+)$/;

/** GitHub's heading anchor for simple headings: lowercase, spaces to hyphens, punctuation dropped. */
export function anchorFor(heading: string): string {
  return heading
    .toLowerCase()
    .replace(/[^a-z0-9 -]/g, "")
    .replace(/ /g, "-");
}

export function checkReadme(text: string, styles: StyleMeta[]): Issue[] {
  const lines = text.replace(/\n$/, "").split("\n");
  const issues: Issue[] = [];
  const fail = (line: number, message: string) => issues.push({ line, message });

  if (lines[0] !== README_TITLE) fail(1, `First line must be: ${README_TITLE}`);
  if (!(lines[2] ?? "").startsWith("> ")) fail(3, "Line 3 must be the one-line description, as a quote.");

  lines.forEach((l, i) => {
    if (/shields\.io|badge\.svg|badge\.fury|\/badges?\//.test(l) && i !== 0) fail(i + 1, "Only the Awesome badge is allowed; no CI or other badges.");
    if (/^#+\s*licen[cs]e\b/i.test(l)) fail(i + 1, "No licence section in the README; the licence lives in LICENSE.");
  });

  // Hard wrapping: two consecutive plain paragraph lines.
  let inFence = false;
  for (let i = 1; i < lines.length; i++) {
    if (lines[i]!.startsWith("```")) inFence = !inFence;
    const plain = (s: string) => s.trim() !== "" && !/^(#|-|\*|>|\||`|\d+\.|!\[|<)/.test(s.trim());
    if (!inFence && plain(lines[i - 1]!) && plain(lines[i]!)) fail(i + 1, "Looks hard-wrapped. Keep each paragraph on one line.");
  }

  const h2 = lines.map((l, i) => ({ text: l, i })).filter((x) => x.text.startsWith("## "));
  const headings = h2.map((x) => x.text.slice(3).trim());
  if (headings[0] !== "Contents") fail(h2[0] ? h2[0].i + 1 : 0, "The first section must be ## Contents.");

  const usedCategories = CATEGORIES.filter((c) => styles.some((s) => s.category === c));
  const expectedHeadings = ["Contents", ...usedCategories, ...TAIL_SECTIONS];
  if (headings.join(" | ") !== expectedHeadings.join(" | ")) {
    fail(0, `Level 2 headings must be, in order: ${expectedHeadings.join(", ")}. Found: ${headings.join(", ")}.`);
  }

  // Contents: one link per category, nothing else, at most one level of nesting.
  const contentsStart = h2[0]?.i ?? 0;
  const contentsEnd = h2[1]?.i ?? lines.length;
  const contentsLinks: string[] = [];
  for (let i = contentsStart + 1; i < contentsEnd; i++) {
    const l = lines[i]!;
    if (l.trim() === "") continue;
    const m = /^( {0,2})- \[([^\]]+)\]\(#([a-z0-9-]+)\)$/.exec(l);
    if (!m) {
      fail(i + 1, "Contents lines must be links to sections, like - [Name](#anchor).");
      continue;
    }
    if (m[1]!.length === 0) contentsLinks.push(m[2]!);
    if (anchorFor(m[2]!) !== m[3]) fail(i + 1, `Anchor for "${m[2]}" should be #${anchorFor(m[2]!)}.`);
    if (TAIL_SECTIONS.includes(m[2]!)) fail(i + 1, `Contents must not list ${m[2]}.`);
  }
  if (contentsLinks.join(" | ") !== usedCategories.join(" | ")) {
    fail(contentsStart + 1, `Contents must list the categories in order: ${usedCategories.join(", ")}.`);
  }

  // Entries.
  const seen = new Map<string, number>();
  const bySlug = new Map(styles.map((s) => [s.slug, s]));
  h2.forEach((section, idx) => {
    const name = section.text.slice(3).trim();
    if (!(CATEGORIES as readonly string[]).includes(name)) return;
    const end = h2[idx + 1]?.i ?? lines.length;
    for (let i = section.i + 1; i < end; i++) {
      const l = lines[i]!;
      if (!l.startsWith("- ")) continue;
      const m = ENTRY.exec(l);
      if (!m) {
        fail(i + 1, "Entries must be: - [Name](styles/<slug>/WRITING.md) - Description.");
        continue;
      }
      const [, entryName, , slug, description] = m;
      const style = bySlug.get(slug!);
      if (seen.has(slug!)) fail(i + 1, `${slug} is listed twice.`);
      seen.set(slug!, i + 1);
      if (!/^[A-Z]/.test(description!) || !description!.endsWith(".")) {
        fail(i + 1, "Descriptions start with a capital letter and end with a full stop.");
      }
      if (!style) {
        fail(i + 1, `No style folder for ${slug}.`);
        continue;
      }
      if (style.category !== name) fail(i + 1, `${slug} belongs under "${style.category}", not "${name}".`);
      if (entryName !== style.name) fail(i + 1, `Entry name should be "${style.name}" to match meta.yaml.`);
      if (description !== style.descriptor) fail(i + 1, `Description should match meta.yaml descriptor: "${style.descriptor}"`);
    }
  });
  for (const s of styles) {
    if (!seen.has(s.slug)) fail(0, `Style folder ${s.slug} is not listed in the README.`);
  }
  return issues.sort((a, b) => a.line - b.line);
}
