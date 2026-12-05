// Tests for the benchmark: measuring answers, totals by prompt and style, and the generated outputs.

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { loadPatterns } from "../lib/antislop.js";
import {
  BENCHMARK_END,
  BENCHMARK_LABELS,
  BENCHMARK_START,
  buildBenchmarkJson,
  change,
  measure,
  renderBenchmarkPage,
  renderReadmeBenchmark,
  runBenchmark,
} from "../lib/benchmark.js";
import { findDashes } from "../lib/format.js";
import { replaceMarkedBlock, type GalleryInput } from "../lib/gallery.js";
import type { StandardPrompt } from "../lib/prompts.js";
import { loadAllStyles, type Style } from "../lib/styles.js";
import { makeRoot, REPO_ROOT } from "./helpers.js";

const root = makeRoot();
const patterns = loadPatterns(root);

const prompts: StandardPrompt[] = [
  { id: "card-declined", title: "Card payment declined", prompt: "Write the error message" },
  { id: "pricing-headline", title: "Pricing page headline", prompt: "Write the headline" },
];

const examplesMd = (before: string[], after: string[]) =>
  [
    "# Examples",
    "",
    "- **Model:** test-model",
    "- **Date:** 2026-12-01",
    "",
    ...prompts.map((p, i) => `## ${i + 1}. ${p.title}\n\n> ${p.prompt}\n\n### Before\n\n\`\`\`text\n${before[i]}\n\`\`\`\n\n### After\n\n\`\`\`text\n${after[i]}\n\`\`\`\n`),
  ].join("\n");

function input(): GalleryInput {
  const acme = loadAllStyles(root)[0]!;
  const plain: Style = { ...acme, slug: "plain", meta: { ...acme.meta, slug: "plain", name: "Plain", category: "Brand-Free Archetypes" } };
  const none: Style = { ...acme, slug: "none", meta: { ...acme.meta, slug: "none", name: "None" } };
  const examples = new Map([
    [
      "acme-inspired",
      examplesMd(
        ["Oops!! Your powerful card failed [em dash] try again!", "Simple, transparent pricing. Let's dive in!"],
        ["Your card was declined.", "Plans and prices"],
      ),
    ],
    ["plain", examplesMd(["Payment failed.", "Pricing that grows with you"], ["Card declined. Try another card.", "Pricing"])],
  ]);
  return { styles: [acme, plain, none], prompts, examples };
}

describe("measure", () => {
  it("counts words, exclamation marks and pattern matches, including dash markers", () => {
    const m = measure("Oops!! Your powerful card failed [em dash] try again!", patterns);
    assert.equal(m.words, 7, "a dash marker stands for one character, not two words");
    assert.equal(m.exclamations, 3);
    assert.deepEqual([...m.matches].sort(), ["em-or-en-dash", "exclamation-run", "hype-adjective", "oops"]);
  });

  it("finds nothing in plain text", () => {
    assert.deepEqual(measure("Your card was declined.", patterns), { words: 4, exclamations: 0, matches: [] });
  });
});

describe("runBenchmark", () => {
  const r = runBenchmark(input(), patterns);

  it("totals every answer, before and after, and skips styles without examples", () => {
    assert.equal(r.styles, 2);
    assert.equal(r.before.answers, 4);
    assert.equal(r.after.answers, 4);
    assert.equal(r.before.matches, 5, "4 in the first answer, filler-opener in the second");
    assert.equal(r.before.flagged, 2);
    assert.equal(r.after.matches, 0);
    assert.equal(r.before.exclamations, 4);
    assert.equal(r.before.byPattern["filler-opener"], 1);
    assert.deepEqual(r.models, ["test-model"]);
    assert.deepEqual(r.dates, ["2026-12-01"]);
  });

  it("splits totals by prompt and by style, in category order", () => {
    assert.deepEqual(r.byPrompt.map((p) => [p.id, p.before.matches, p.before.answers]), [["card-declined", 4, 2], ["pricing-headline", 1, 2]]);
    assert.deepEqual(r.byStyle.map((s) => [s.id, s.before.matches]), [["acme-inspired", 5], ["plain", 0]]);
  });

  it("writes JSON that parses back to the same numbers", () => {
    const data = JSON.parse(buildBenchmarkJson(r));
    assert.equal(data.version, 1);
    assert.equal(data.before.matches, 5);
  });
});

describe("change", () => {
  it("rounds, signs and handles zero", () => {
    assert.equal(change(73, 2), "-97%");
    assert.equal(change(10, 15), "+50%");
    assert.equal(change(0, 0), "0%");
    assert.equal(change(0, 3), "new");
  });
});

describe("benchmark outputs", () => {
  const r = runBenchmark(input(), patterns);

  it("README summary has the numbers, the link and each language's full stop", () => {
    const en = renderReadmeBenchmark(r, "en");
    assert.ok(en.startsWith(BENCHMARK_START) && en.endsWith(BENCHMARK_END));
    assert.match(en, /4 answers to the same 2 prompts/);
    assert.match(en, /5 anti-slop pattern matches without a style and 0 with one/);
    assert.match(en, /<a href="BENCHMARK\.md">[^<]+<\/a>\.\n/);
    for (const lang of ["zh-CN", "ja"]) assert.ok(renderReadmeBenchmark(r, lang).includes(`${BENCHMARK_LABELS[lang]!.link}</a>。`));
    assert.throws(() => renderReadmeBenchmark(r, "xx"), /No benchmark labels/);
  });

  it("says 'longer' when styled answers are longer", () => {
    const longer = { ...r, after: { ...r.after, words: r.before.words * 2 } };
    assert.match(renderReadmeBenchmark(longer, "en"), /100% longer/);
  });

  it("BENCHMARK.md has the results, every pattern, the limits and no dashes", () => {
    const page = renderBenchmarkPage(r);
    assert.match(page, /^# Benchmark\n/);
    assert.match(page, /\| Anti-slop pattern matches \| 5 \| 0 \| -100% \|/);
    for (const p of patterns) assert.ok(page.includes(`\`${p.id}\``), p.id);
    assert.match(page, /## What this does not show/);
    assert.match(page, /\[Acme-inspired\]\(styles\/acme-inspired\/examples\.md\)/);
    assert.deepEqual(findDashes(page), []);
  });

  it("the block replaces cleanly between its markers", () => {
    const readme = `Intro.\n\n${BENCHMARK_START}\nold\n${BENCHMARK_END}\n\nRest.\n`;
    const once = replaceMarkedBlock(readme, BENCHMARK_START, BENCHMARK_END, renderReadmeBenchmark(r, "en"))!;
    assert.doesNotMatch(once, /\nold\n/);
    assert.equal(replaceMarkedBlock(once, BENCHMARK_START, BENCHMARK_END, renderReadmeBenchmark(r, "en")), once);
    assert.equal(replaceMarkedBlock("none", BENCHMARK_START, BENCHMARK_END, "x"), undefined);
  });

  it("every committed README carries the benchmark block", () => {
    for (const file of ["README.md", "README.zh-CN.md", "README.ja.md"]) {
      const text = readFileSync(path.join(REPO_ROOT, file), "utf8");
      assert.ok(text.includes(BENCHMARK_START) && text.includes(BENCHMARK_END), file);
    }
  });
});
