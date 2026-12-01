// Loads style folders and checks their meta.yaml against the schema in contributing.md.

import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { parse } from "yaml";
import { BASELINE_END, BASELINE_START, type Issue, type StyleKind } from "./format.js";
import { BASELINE_FILE, STYLES_DIR } from "./paths.js";

/** Categories in README order. The README uses these exact strings as headings. */
export const CATEGORIES = [
  "Developer and API",
  "Plain Language and Public Service",
  "Consumer and Playful",
  "Premium and Minimal",
  "Enterprise and B2B",
  "Editorial and Bold",
  "Brand-Free Archetypes",
] as const;

export type Category = (typeof CATEGORIES)[number];

export interface Reference {
  title: string;
  url: string;
}

export interface StyleMeta {
  slug: string;
  name: string;
  kind: StyleKind;
  brand?: string;
  category: Category;
  descriptor: string;
  references: Reference[];
  reviewed: string;
  owner_reviewed: boolean;
}

export interface Style {
  slug: string;
  dir: string;
  meta: StyleMeta;
  writing: string;
  hasExamples: boolean;
}

const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;

export function listStyleSlugs(root: string): string[] {
  const dir = path.join(root, STYLES_DIR);
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();
}

/** Checks a parsed meta.yaml object. Returns issues; an empty list means it is valid. */
export function checkMeta(raw: unknown, folderSlug: string): Issue[] {
  const issues: Issue[] = [];
  const fail = (message: string) => issues.push({ line: 0, message });
  if (typeof raw !== "object" || raw === null) {
    fail("meta.yaml must be a mapping.");
    return issues;
  }
  const m = raw as Record<string, unknown>;
  const str = (key: string) => (typeof m[key] === "string" && (m[key] as string).trim() !== "" ? (m[key] as string) : undefined);

  if (m.slug !== folderSlug) fail(`slug must equal the folder name "${folderSlug}".`);
  if (!SLUG.test(folderSlug)) fail("slug must be lowercase letters, digits and single hyphens.");
  const kind = m.kind;
  if (kind !== "inspired" && kind !== "archetype" && kind !== "official") fail("kind must be inspired, archetype or official.");
  const name = str("name");
  if (!name) fail("name is required.");
  const brand = str("brand");
  if (kind === "inspired") {
    if (!brand) fail("brand is required for inspired styles.");
    else if (name !== `${brand}-inspired`) fail(`name must be "${brand}-inspired".`);
    if (!folderSlug.endsWith("-inspired")) fail('Inspired style slugs must end in "-inspired".');
  }
  if (kind === "official" && !brand) fail("brand is required for official styles.");
  if (kind === "archetype" && brand) fail("Archetypes must not name a brand.");
  if (!(CATEGORIES as readonly string[]).includes(String(m.category))) fail(`category must be one of: ${CATEGORIES.join("; ")}.`);
  if (kind === "archetype" && m.category !== "Brand-Free Archetypes") fail('Archetypes belong in "Brand-Free Archetypes".');
  if (kind !== "archetype" && m.category === "Brand-Free Archetypes") fail("Only archetypes belong in Brand-Free Archetypes.");

  const descriptor = str("descriptor");
  if (!descriptor) fail("descriptor is required.");
  else {
    if (!/^[A-Z]/.test(descriptor)) fail("descriptor must start with a capital letter.");
    if (!descriptor.endsWith(".")) fail("descriptor must end with a full stop.");
    if (descriptor.length > 120) fail("descriptor must be 120 characters or fewer.");
  }

  const refs = m.references;
  if (!Array.isArray(refs) || refs.length < 2) fail("references must list at least two public pages.");
  else {
    refs.forEach((r, i) => {
      const ref = r as Record<string, unknown>;
      if (typeof ref?.title !== "string" || ref.title.trim() === "") fail(`references[${i}].title is required.`);
      if (typeof ref?.url !== "string" || !/^https:\/\/\S+$/.test(ref.url)) fail(`references[${i}].url must be an https URL.`);
    });
  }
  const reviewed = m.reviewed instanceof Date ? m.reviewed.toISOString().slice(0, 10) : m.reviewed;
  if (typeof reviewed !== "string" || !DATE.test(reviewed)) fail("reviewed must be a date in YYYY-MM-DD form.");
  if (typeof m.owner_reviewed !== "boolean") fail("owner_reviewed must be true or false.");
  return issues;
}

export function loadStyle(root: string, slug: string): Style {
  const dir = path.join(root, STYLES_DIR, slug);
  const metaRaw = parse(readFileSync(path.join(dir, "meta.yaml"), "utf8"), { schema: "core" }) as Record<string, unknown>;
  if (metaRaw.reviewed instanceof Date) metaRaw.reviewed = metaRaw.reviewed.toISOString().slice(0, 10);
  return {
    slug,
    dir,
    meta: metaRaw as unknown as StyleMeta,
    writing: readFileSync(path.join(dir, "WRITING.md"), "utf8"),
    hasExamples: existsSync(path.join(dir, "examples.md")),
  };
}

export function loadAllStyles(root: string): Style[] {
  return listStyleSlugs(root).map((slug) => loadStyle(root, slug));
}

/** The canonical baseline block from anti-slop/BASELINE.md, markers included. */
export function readBaselineBlock(root: string): string {
  const text = readFileSync(path.join(root, BASELINE_FILE), "utf8");
  const start = text.indexOf(BASELINE_START);
  const end = text.indexOf(BASELINE_END);
  if (start === -1 || end === -1) throw new Error(`${BASELINE_FILE} is missing the baseline markers.`);
  return text.slice(start, end + BASELINE_END.length);
}
