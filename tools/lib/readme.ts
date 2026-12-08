// Checks the hand-written README against the style folders and the awesome list rules.
// This file never writes the README; the owner writes it by hand.

import type { Issue } from "./format.js";
import { REPO_URL } from "./project.js";
import { CATEGORIES, type StyleMeta } from "./styles.js";

export const README_TITLE = "# Awesome Writing Styles [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)";
const TAIL_SECTIONS = ["Contributing", "Footnotes"];
/** Entries link to the style on GitHub. awesome-lint rejects relative links in list items. */
export const STYLE_LINK_BASE = `${REPO_URL}/blob/main/styles/`;
const ENTRY = new RegExp(`^- \\[([^\\]]+)\\]\\((${escapeRegExp(STYLE_LINK_BASE)}([a-z0-9-]+)/WRITING\\.md)\\) - (.+)$`);
/** Badges that report a build or test run. The awesome list rules forbid these. */
const CI_BADGE = /travis|circleci|build status|actions\/workflows\/[^)\s]*badge\.svg|github\/(actions\/)?workflow\/status|github\/checks-status/i;
const BADGE = /!\[[^\]]*\]\([^)]*\)/;
/** A link entry outside the style categories: - [Name](https://...) - Description. */
const LINK_ENTRY = /^- \[([^\]]+)\]\((https?:\/\/[^)\s]+)\) - (.+)$/;

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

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

  const firstSection = lines.findIndex((l) => l.startsWith("## "));
  lines.forEach((l, i) => {
    if (BADGE.test(l) && CI_BADGE.test(l)) fail(i + 1, "No CI or build badges; the awesome list rules forbid them.");
    else if (BADGE.test(l) && /shields\.io|badge|scorecard/i.test(l) && firstSection !== -1 && i > firstSection) {
      fail(i + 1, "Badges belong in the header, above ## Contents.");
    }
    const count = /img\.shields\.io\/badge\/styles-(\d+)-/.exec(l);
    if (count && Number(count[1]) !== styles.length) fail(i + 1, `The styles badge says ${count[1]}; there are ${styles.length} styles.`);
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
  const categoryHeadings = headings.filter((h) => (CATEGORIES as readonly string[]).includes(h));
  if (categoryHeadings.join(" | ") !== usedCategories.join(" | ")) {
    fail(0, `Category headings must be, in order: ${usedCategories.join(", ")}. Found: ${categoryHeadings.join(", ")}.`);
  }
  const firstCategory = headings.indexOf(usedCategories[0] ?? "");
  const lastCategory = headings.indexOf(usedCategories[usedCategories.length - 1] ?? "");
  if (firstCategory !== -1 && lastCategory - firstCategory + 1 !== usedCategories.length) {
    fail(0, "Category sections must sit together, with no other sections between them.");
  }
  if (headings.slice(-TAIL_SECTIONS.length).join(" | ") !== TAIL_SECTIONS.join(" | ")) {
    fail(0, `The last sections must be: ${TAIL_SECTIONS.join(", ")}.`);
  }
  const listedSections = headings.filter((h) => h !== "Contents" && !TAIL_SECTIONS.includes(h));

  // Contents: one link per section except the tail, in order, at most one level of nesting.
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
  if (contentsLinks.join(" | ") !== listedSections.join(" | ")) {
    fail(contentsStart + 1, `Contents must list every section in order: ${listedSections.join(", ")}.`);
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
        fail(i + 1, `Entries must be: - [Name](${STYLE_LINK_BASE}<slug>/WRITING.md) - Description.`);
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

  // Link entries in the other sections (public style guides, tools, reading): same awesome format, each URL once.
  const linkSeen = new Map<string, number>();
  h2.forEach((section, idx) => {
    const name = section.text.slice(3).trim();
    if (name === "Contents" || (CATEGORIES as readonly string[]).includes(name)) return;
    const end = h2[idx + 1]?.i ?? lines.length;
    for (let i = section.i + 1; i < end; i++) {
      const l = lines[i]!;
      if (!/^- \[[^\]]+\]\(https?:\/\//.test(l)) continue;
      const m = LINK_ENTRY.exec(l);
      if (!m) {
        fail(i + 1, "Link entries must be: - [Name](https://...) - Description.");
        continue;
      }
      const [, , url, description] = m;
      if (!/^[A-Z]/.test(description!) || !description!.endsWith(".")) fail(i + 1, "Descriptions start with a capital letter and end with a full stop.");
      if (linkSeen.has(url!)) fail(i + 1, `${url} is already listed on line ${linkSeen.get(url!)}.`);
      linkSeen.set(url!, i + 1);
    }
  });
  return issues.sort((a, b) => a.line - b.line);
}

/**
 * Checks a translated README (README.zh-CN.md, README.ja.md). Translations are hand-written and may lag
 * the English README in wording, but must list every style, link back to English and keep the gallery block.
 */
export function checkTranslation(text: string, styles: StyleMeta[], galleryStart: string, galleryEnd: string): Issue[] {
  const lines = text.split("\n");
  const issues: Issue[] = [];
  const fail = (line: number, message: string) => issues.push({ line, message });
  if (lines[0] !== README_TITLE) fail(1, `First line must be: ${README_TITLE}`);
  if (!text.includes("](README.md)")) fail(0, "Link back to the English README.md in the language switcher.");
  if (!text.includes(galleryStart) || !text.includes(galleryEnd)) fail(0, "Keep the gallery markers; the build fills the block between them.");
  for (const s of styles) {
    if (!text.includes(`](${STYLE_LINK_BASE}${s.slug}/WRITING.md)`)) fail(0, `Style ${s.slug} is not listed. Add it, with the English descriptor if you cannot translate it.`);
  }
  return issues;
}

/** The English README must link every translation that exists. */
export function checkTranslationLinks(readme: string, translations: string[]): Issue[] {
  return translations
    .filter((file) => !readme.includes(`](${file})`))
    .map((file) => ({ line: 0, message: `Link ${file} from the language switcher.` }));
}
