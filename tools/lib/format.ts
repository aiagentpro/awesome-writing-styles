// The WRITING.md format: the 9 fixed sections and the checks every style file must pass.
// The rules here mirror section 5 of the product spec and WRITING.template.md.

export const SECTIONS = [
  "Voice and personality",
  "Tone by situation",
  "Vocabulary",
  "Sentences and rhythm",
  "Formatting and mechanics",
  "Surface guides",
  "Do and don't",
  "Anti-slop rules",
  "Agent guide",
] as const;

export const TONE_SITUATIONS = ["Success", "Error", "Warning", "Empty state", "Onboarding", "Sales", "Apology"];

export const SURFACES = [
  "Buttons",
  "Error messages",
  "Empty states",
  "Tooltips",
  "Docs",
  "Emails",
  "Landing pages",
  "Release notes",
];

export const USE_LINE =
  '> Use: put this file in your project root and add "Follow WRITING.md for all user-facing text" to CLAUDE.md or AGENTS.md.';

export const MIN_LINES = 150;
export const MAX_LINES = 400;
export const SELF_CHECK_HEADING = "### Self-check before returning text";
export const BASELINE_START = "<!-- anti-slop-baseline:start -->";
export const BASELINE_END = "<!-- anti-slop-baseline:end -->";

// Built from code points so this source file never contains the characters it bans.
export const EN_DASH = String.fromCodePoint(0x2013);
export const EM_DASH = String.fromCodePoint(0x2014);

export type StyleKind = "inspired" | "archetype" | "official";

export interface Issue {
  line: number; // 1-based, 0 when the issue is about the whole file
  message: string;
}

export interface Section {
  number: number;
  title: string;
  startLine: number; // 1-based line of the heading
  lines: string[]; // body lines after the heading
}

export interface HeaderExpectation {
  kind: StyleKind;
  name: string; // display name, for example "Stripe-inspired" or "Plain English"
  brand?: string; // required for inspired and official styles
}

/** Lines that mark an em or en dash, as 1-based line numbers with the text. */
export function findDashes(text: string): Issue[] {
  const issues: Issue[] = [];
  text.split("\n").forEach((line, i) => {
    if (line.includes(EM_DASH) || line.includes(EN_DASH)) {
      issues.push({ line: i + 1, message: "Em or en dash. Use a comma, a full stop or a plain hyphen." });
    }
  });
  return issues;
}

export function splitSections(text: string): { sections: Section[]; extraH2: Issue[] } {
  const lines = text.split("\n");
  const sections: Section[] = [];
  const extraH2: Issue[] = [];
  let current: Section | undefined;
  let inFence = false;
  lines.forEach((line, i) => {
    if (line.trimStart().startsWith("```")) inFence = !inFence;
    if (!inFence && line.startsWith("## ")) {
      const match = /^## (\d+)\. (.+)$/.exec(line);
      if (match) {
        current = { number: Number(match[1]), title: match[2]!.trim(), startLine: i + 1, lines: [] };
        sections.push(current);
        return;
      }
      extraH2.push({ line: i + 1, message: `Unexpected heading "${line}". Only the 9 numbered sections use level 2 headings.` });
    }
    current?.lines.push(line);
  });
  return { sections, extraH2 };
}

/** Extracts the baseline block, markers included, or undefined if the markers are missing. */
export function extractBaselineBlock(text: string): string | undefined {
  const start = text.indexOf(BASELINE_START);
  const end = text.indexOf(BASELINE_END);
  if (start === -1 || end === -1 || end < start) return undefined;
  return text.slice(start, end + BASELINE_END.length);
}

function bullets(lines: string[]): string[] {
  return lines.filter((l) => /^- \S/.test(l));
}

function subsection(lines: string[], heading: string): string[] | undefined {
  const start = lines.findIndex((l) => l.trim() === heading);
  if (start === -1) return undefined;
  const rest = lines.slice(start + 1);
  const end = rest.findIndex((l) => l.startsWith("### "));
  return end === -1 ? rest : rest.slice(0, end);
}

function checkHeader(lines: string[], expect: HeaderExpectation): Issue[] {
  const issues: Issue[] = [];
  const title = `# Writing style: ${expect.name}`;
  if (lines[0] !== title) issues.push({ line: 1, message: `First line must be "${title}".` });
  const intro = lines[1] ?? "";
  if (!intro.startsWith("> ")) {
    issues.push({ line: 2, message: "Second line must be the quoted disclaimer line." });
  } else if (expect.kind === "inspired") {
    const brand = expect.brand ?? "";
    if (!intro.includes(`Inspired by ${brand}`)) issues.push({ line: 2, message: `Disclaimer must start "Inspired by ${brand}".` });
    if (!intro.includes(`Not affiliated with or endorsed by ${brand}.`)) {
      issues.push({ line: 2, message: `Disclaimer must say "Not affiliated with or endorsed by ${brand}."` });
    }
  } else if (expect.kind === "archetype") {
    if (!intro.startsWith("> A brand-free archetype")) issues.push({ line: 2, message: 'Archetype line must start "> A brand-free archetype".' });
    if (!intro.includes("Not based on any single company.")) {
      issues.push({ line: 2, message: 'Archetype line must say "Not based on any single company."' });
    }
  } else if (!intro.includes(`Official style published by ${expect.brand ?? ""}.`)) {
    issues.push({ line: 2, message: `Official line must say "Official style published by ${expect.brand ?? ""}."` });
  }
  if (lines[2] !== USE_LINE) issues.push({ line: 3, message: `Third line must be exactly: ${USE_LINE}` });
  return issues;
}

/**
 * Validates the structure shared by the template and every style: the 9 sections, in order,
 * with no other level 2 headings.
 */
export function checkSectionOrder(text: string): Issue[] {
  const { sections, extraH2 } = splitSections(text);
  const issues: Issue[] = [...extraH2];
  SECTIONS.forEach((title, i) => {
    const found = sections[i];
    const expected = `## ${i + 1}. ${title}`;
    if (!found) {
      issues.push({ line: 0, message: `Missing section "${expected}".` });
    } else if (found.number !== i + 1 || found.title !== title) {
      issues.push({ line: found.startLine, message: `Expected "${expected}" here, found "## ${found.number}. ${found.title}".` });
    }
  });
  if (sections.length > SECTIONS.length) {
    issues.push({ line: sections[SECTIONS.length]!.startLine, message: "More than 9 numbered sections." });
  }
  return issues;
}

/** Full validation of a style's WRITING.md text. */
export function validateWriting(text: string, expect: HeaderExpectation, baselineBlock: string): Issue[] {
  const lines = text.replace(/\n$/, "").split("\n");
  const issues: Issue[] = [];

  if (lines.length < MIN_LINES || lines.length > MAX_LINES) {
    issues.push({ line: 0, message: `File has ${lines.length} lines; it must have ${MIN_LINES} to ${MAX_LINES}.` });
  }
  issues.push(...checkHeader(lines, expect));
  issues.push(...findDashes(text));
  lines.forEach((l, i) => {
    if (l.includes("<!-- guide:")) issues.push({ line: i + 1, message: "Template guide comment left in the file." });
  });

  const orderIssues = checkSectionOrder(text);
  issues.push(...orderIssues);
  if (orderIssues.some((i) => i.message.startsWith("Missing") || i.message.startsWith("Expected"))) {
    return issues; // section-level checks need the right structure
  }
  const sections = splitSections(text).sections;
  const sec = (n: number) => sections[n - 1]!;

  const principles = bullets(sec(1).lines).length;
  if (principles < 5 || principles > 7) {
    issues.push({ line: sec(1).startLine, message: `Section 1 needs 5 to 7 principles as "- " bullets; found ${principles}.` });
  }

  const tone = sec(2).lines.join("\n").toLowerCase();
  for (const situation of TONE_SITUATIONS) {
    if (!tone.includes(`**${situation.toLowerCase()}`)) {
      issues.push({ line: sec(2).startLine, message: `Section 2 must cover "${situation}" (in bold).` });
    }
  }

  for (const heading of ["### Use", "### Avoid"]) {
    const body = subsection(sec(3).lines, heading);
    if (!body) issues.push({ line: sec(3).startLine, message: `Section 3 needs a "${heading}" subheading.` });
    else if (bullets(body).length < 5) {
      issues.push({ line: sec(3).startLine, message: `Section 3 "${heading}" needs at least 5 bullets.` });
    }
  }

  const surfaceHeadings = sec(6).lines.filter((l) => l.startsWith("### ")).map((l) => l.slice(4).trim());
  const expectedSurfaces = SURFACES.join(" | ");
  if (surfaceHeadings.join(" | ") !== expectedSurfaces) {
    issues.push({ line: sec(6).startLine, message: `Section 6 subheadings must be, in order: ${SURFACES.join(", ")}.` });
  }

  const rows = sec(7).lines.filter((l) => l.startsWith("|") && !/^\|\s*-/.test(l) && !/^\|\s*Do\s*\|\s*Don't\s*\|/.test(l));
  if (rows.length < 8 || rows.length > 12) {
    issues.push({ line: sec(7).startLine, message: `Section 7 needs 8 to 12 "| Do | Don't |" rows; found ${rows.length}.` });
  }

  const s8 = sec(8).lines.join("\n");
  const block = extractBaselineBlock(s8);
  if (!block) issues.push({ line: sec(8).startLine, message: "Section 8 must include the anti-slop baseline block with its markers." });
  else if (block !== baselineBlock) {
    issues.push({ line: sec(8).startLine, message: "Section 8 baseline block differs from anti-slop/BASELINE.md. Run npm run sync-baseline." });
  }
  if (!sec(8).lines.some((l) => l.trim() === "### Style-specific bans")) {
    issues.push({ line: sec(8).startLine, message: 'Section 8 needs a "### Style-specific bans" subheading.' });
  }

  const check = subsection(sec(9).lines, SELF_CHECK_HEADING);
  if (!check) issues.push({ line: sec(9).startLine, message: `Section 9 needs "${SELF_CHECK_HEADING}".` });
  else {
    const items = check.filter((l) => /^\d+\. \S/.test(l)).length;
    if (items !== 5) issues.push({ line: sec(9).startLine, message: `Self-check needs exactly 5 numbered points; found ${items}.` });
  }

  return issues.sort((a, b) => a.line - b.line);
}
