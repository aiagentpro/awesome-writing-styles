// One passing sample and at least one failing sample for every validation rule.

import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { EM_DASH, EN_DASH, validateWriting } from "../lib/format.js";
import { checkReadme } from "../lib/readme.js";
import { checkMeta, type StyleMeta } from "../lib/styles.js";
import { runValidation } from "../lib/validate.js";
import { BASELINE, makeRoot, validMeta, validReadme, validWriting } from "./helpers.js";
import { parse } from "yaml";

const expectInspired = { kind: "inspired" as const, name: "Acme-inspired", brand: "Acme" };
const messages = (text: string, expect = expectInspired) => validateWriting(text, expect, BASELINE).map((i) => i.message);
const hasIssue = (text: string, fragment: string, expect = expectInspired) =>
  messages(text, expect).some((m) => m.includes(fragment));

describe("WRITING.md format", () => {
  it("accepts a valid inspired style", () => {
    assert.deepEqual(messages(validWriting()), []);
  });

  it("accepts a valid archetype", () => {
    assert.deepEqual(messages(validWriting({ archetype: true }), { kind: "archetype" as never, name: "Plain test" } as never), []);
  });

  it("fails when the file is too short", () => {
    const short = validWriting().split("\n").slice(0, 120).join("\n");
    assert.ok(hasIssue(short, "lines; it must have 150 to 400"));
  });

  it("fails when the file is too long", () => {
    const long = validWriting() + Array.from({ length: 300 }, () => "Extra line.").join("\n");
    assert.ok(hasIssue(long, "lines; it must have 150 to 400"));
  });

  it("fails on a wrong title", () => {
    assert.ok(hasIssue(validWriting().replace("# Writing style: Acme-inspired", "# Acme voice"), "First line must be"));
  });

  it("fails when the disclaimer is missing", () => {
    assert.ok(hasIssue(validWriting().replace(" Not affiliated with or endorsed by Acme.", ""), "Not affiliated"));
  });

  it("fails when the use line is changed", () => {
    assert.ok(hasIssue(validWriting().replace("> Use: put this file", "> Put this file"), "Third line must be"));
  });

  it("fails on an em dash and on an en dash", () => {
    assert.ok(hasIssue(validWriting().replace("Keep it short.", `Keep it short ${EM_DASH} always.`), "Em or en dash"));
    assert.ok(hasIssue(validWriting().replace("Keep it short.", `Pages 1${EN_DASH}3.`), "Em or en dash"));
  });

  it("fails when sections are out of order", () => {
    const swapped = validWriting().replace("## 3. Vocabulary", "## 3. Sentences and rhythm");
    assert.ok(hasIssue(swapped, 'Expected "## 3. Vocabulary"'));
  });

  it("fails when a section is missing", () => {
    assert.ok(hasIssue(validWriting().replace("## 9. Agent guide", "### Agent guide"), "Missing section"));
  });

  it("fails on an extra level 2 heading", () => {
    assert.ok(hasIssue(validWriting().replace("## 4. Sentences and rhythm", "## Notes\n\n## 4. Sentences and rhythm"), "Unexpected heading"));
  });

  it("fails when a template guide comment is left in", () => {
    assert.ok(hasIssue(validWriting().replace("- Principle rule 1.", "<!-- guide: fill me -->\n- Principle rule 1."), "guide comment"));
  });

  it("fails with too few or too many principles", () => {
    assert.ok(hasIssue(validWriting().replace("- Principle rule 1.\n- Principle rule 2.\n", ""), "5 to 7 principles"));
    assert.ok(hasIssue(validWriting().replace("- Principle rule 1.", "- Principle rule 1.\n- Extra a.\n- Extra b."), "5 to 7 principles"));
  });

  it("fails when a tone situation is missing", () => {
    assert.ok(hasIssue(validWriting().replace("**Apology.**", "Sorry."), '"Apology"'));
  });

  it("fails when the vocabulary lists are missing or short", () => {
    assert.ok(hasIssue(validWriting().replace("### Avoid", "### Never"), '"### Avoid"'));
    const short = validWriting().replace(/- Use rule [3-8]\.\n/g, "");
    assert.ok(hasIssue(short, '"### Use" needs at least 5'));
  });

  it("fails when a surface guide is missing", () => {
    assert.ok(hasIssue(validWriting().replace("### Tooltips", "### Hints"), "Section 6 subheadings"));
  });

  it("fails with too few do and don't pairs", () => {
    const few = validWriting().replace(/\| Plain version [1-5]\. \| Noisy version [1-5]! \|\n/g, "");
    assert.ok(hasIssue(few, "8 to 12"));
  });

  it("fails when the baseline block is missing or edited", () => {
    assert.ok(hasIssue(validWriting().replace(BASELINE, "Our own rules."), "baseline block with its markers"));
    assert.ok(hasIssue(validWriting().replace("Say what the thing is.", "Say it."), "differs from anti-slop/BASELINE.md"));
  });

  it("fails without style-specific bans", () => {
    assert.ok(hasIssue(validWriting().replace("### Style-specific bans", "### Bans"), "Style-specific bans"));
  });

  it("fails unless the self-check has exactly 5 points", () => {
    assert.ok(hasIssue(validWriting().replace("5. Five.", ""), "exactly 5 numbered points"));
    assert.ok(hasIssue(validWriting().replace("### Self-check before returning text", "### Checks"), "Self-check"));
  });
});

describe("meta.yaml", () => {
  const meta = (text = validMeta()) => parse(text) as Record<string, unknown>;

  it("accepts valid meta", () => {
    assert.deepEqual(checkMeta(meta(), "acme-inspired"), []);
  });

  it("fails on each broken field", () => {
    const cases: [Record<string, unknown>, string][] = [
      [{ slug: "other" }, "slug must equal"],
      [{ kind: "brand" }, "kind must be"],
      [{ name: "Acme" }, 'name must be "Acme-inspired"'],
      [{ category: "Misc" }, "category must be one of"],
      [{ descriptor: "precise and calm." }, "capital letter"],
      [{ descriptor: "Precise and calm" }, "full stop"],
      [{ references: [{ title: "One", url: "https://example.com" }] }, "at least two"],
      [{ references: [{ title: "A", url: "http://example.com" }, { title: "B", url: "https://x.y" }] }, "https URL"],
      [{ reviewed: "1 Dec 2026" }, "YYYY-MM-DD"],
      [{ owner_reviewed: "no" }, "owner_reviewed"],
    ];
    for (const [patch, fragment] of cases) {
      const issues = checkMeta({ ...meta(), ...patch }, "acme-inspired").map((i) => i.message);
      assert.ok(issues.some((m) => m.includes(fragment)), `expected "${fragment}" in ${JSON.stringify(issues)}`);
    }
  });

  it("keeps archetypes brand-free and in their category", () => {
    const issues = checkMeta({ ...meta(), kind: "archetype" }, "acme-inspired").map((i) => i.message);
    assert.ok(issues.some((m) => m.includes("must not name a brand")));
    assert.ok(issues.some((m) => m.includes('belong in "Brand-Free Archetypes"')));
  });
});

describe("README checks", () => {
  const styles = [
    { slug: "acme-inspired", name: "Acme-inspired", category: "Developer and API", descriptor: "Precise and calm, for tests." },
  ] as StyleMeta[];
  const readmeIssues = (text: string) => checkReadme(text, styles).map((i) => i.message);

  it("accepts a valid README", () => {
    assert.deepEqual(readmeIssues(validReadme()), []);
  });

  it("fails when a style is not listed", () => {
    assert.ok(readmeIssues(validReadme([])).some((m) => m.includes("is not listed in the README")));
  });

  it("fails on a malformed entry", () => {
    const bad = ["- [Acme-inspired](styles/acme-inspired/WRITING.md): Precise and calm, for tests."];
    assert.ok(readmeIssues(validReadme(bad)).some((m) => m.includes("Entries must be")));
  });

  it("fails on lowercase or unpunctuated descriptions", () => {
    const bad = ["- [Acme-inspired](styles/acme-inspired/WRITING.md) - precise and calm, for tests"];
    assert.ok(readmeIssues(validReadme(bad)).some((m) => m.includes("capital letter and end with a full stop")));
  });

  it("fails when the description drifts from meta.yaml", () => {
    const bad = ["- [Acme-inspired](styles/acme-inspired/WRITING.md) - Something else."];
    assert.ok(readmeIssues(validReadme(bad)).some((m) => m.includes("should match meta.yaml")));
  });

  it("fails on CI badges, licence sections and a missing Contents", () => {
    assert.ok(readmeIssues(validReadme().replace("> Drop-in", "[![CI](https://img.shields.io/x.svg)](x)\n\n> Drop-in")).some((m) => m.includes("Only the Awesome badge")));
    assert.ok(readmeIssues(validReadme().replace("## Footnotes", "## License\n\nMIT\n\n## Footnotes")).some((m) => m.includes("No licence section")));
    assert.ok(readmeIssues(validReadme().replace("## Contents", "## Intro")).some((m) => m.includes("first section must be ## Contents")));
  });

  it("fails when Contents lists Contributing", () => {
    const text = validReadme().replace("- [Developer and API](#developer-and-api)", "- [Developer and API](#developer-and-api)\n- [Contributing](#contributing)");
    assert.ok(readmeIssues(text).some((m) => m.includes("must not list Contributing")));
  });

  it("fails on hard-wrapped paragraphs", () => {
    const text = validReadme().replace("Contributions are welcome.", "Contributions are\nwelcome.");
    assert.ok(readmeIssues(text).some((m) => m.includes("hard-wrapped")));
  });
});

describe("runValidation on a content root", () => {
  it("passes on a valid root", () => {
    assert.deepEqual(runValidation(makeRoot()), []);
  });

  it("reports dashes in any text file, with the path", () => {
    const root = makeRoot();
    writeFileSync(path.join(root, "notes.md"), `A note ${EM_DASH} with a dash.\n`);
    const issues = runValidation(root);
    assert.ok(issues.some((i) => i.file === "notes.md" && i.line === 1));
  });

  it("requires examples.md only when asked", () => {
    const root = makeRoot();
    assert.deepEqual(runValidation(root), []);
    assert.ok(runValidation(root, { requireExamples: true }).some((i) => i.file.endsWith("examples.md")));
  });
});
