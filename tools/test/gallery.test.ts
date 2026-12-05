// Tests for the gallery: GALLERY.md, the README gallery blocks and the translated README checks.

import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { findDashes } from "../lib/format.js";
import {
  GALLERY_END,
  GALLERY_START,
  LABELS,
  renderGalleryPage,
  renderReadmeGallery,
  replaceGalleryBlock,
  toCell,
  type GalleryInput,
} from "../lib/gallery.js";
import type { StandardPrompt } from "../lib/prompts.js";
import { checkTranslation, checkTranslationLinks } from "../lib/readme.js";
import { loadAllStyles, type Style } from "../lib/styles.js";
import { runValidation } from "../lib/validate.js";
import { makeRoot } from "./helpers.js";

const prompts: StandardPrompt[] = [
  { id: "card-declined", title: "Card payment declined", prompt: "Write the error message" },
  { id: "pricing-headline", title: "Pricing page headline", prompt: "Write the headline" },
];

const examplesMd = (before: string[], after: string[]) =>
  prompts
    .map((p, i) => `## ${i + 1}. ${p.title}\n\n> ${p.prompt}\n\n### Before\n\n\`\`\`text\n${before[i]}\n\`\`\`\n\n### After\n\n\`\`\`text\n${after[i]}\n\`\`\`\n`)
    .join("\n");

function input(): GalleryInput {
  const acme = loadAllStyles(makeRoot())[0]!;
  const plain: Style = { ...acme, slug: "plain", meta: { ...acme.meta, slug: "plain", name: "Plain", category: "Brand-Free Archetypes" } };
  const examples = new Map([
    ["acme-inspired", examplesMd(["Generic error.", "Simple pricing"], ["Card declined.", "**Pay per call.**\n\nOne <price> for `all` plans."])],
    ["plain", examplesMd(["Payment failed.", "Simple, transparent pricing\n\nStart free."], ["Your card was declined.", "Plans and prices"])],
  ]);
  return { styles: [acme, plain], prompts, examples };
}

describe("toCell", () => {
  it("escapes HTML, keeps bold and code, drops heading marks and turns lines into breaks", () => {
    assert.equal(toCell("# Title\n**Bold** a <b> & `code`"), "Title<br><b>Bold</b> a &lt;b&gt; &amp; <code>code</code>");
    assert.equal(toCell("a\n\n\n\nb"), "a<br><br>b");
  });
});

describe("README gallery block", () => {
  it("shows the baseline, then each featured style that has examples, between the markers", () => {
    const block = renderReadmeGallery(input(), "en", ["acme-inspired", "missing-style"], "plain");
    assert.ok(block.startsWith(GALLERY_START) && block.endsWith(GALLERY_END));
    assert.match(block, /<th>Pricing page headline<\/th>/);
    assert.match(block, /<i>Without a style<\/i><\/td><td><b>Simple, transparent pricing<\/b><br>Start free\./);
    assert.match(block, /Acme-inspired<\/a><\/td><td><b>Pay per call\.<\/b><br>One &lt;price&gt; for <code>all<\/code> plans\./);
    assert.doesNotMatch(block, /missing-style/);
    assert.match(block, /1 of the 2 styles shown/);
    assert.deepEqual(findDashes(block), []);
  });

  it("uses each language's labels and punctuation, and rejects unknown languages", () => {
    const ja = renderReadmeGallery(input(), "ja", ["acme-inspired"], "plain");
    assert.ok(ja.includes(LABELS.ja!.without) && ja.includes(`${LABELS.ja!.seeAll}</a>。</sub>`));
    const zh = renderReadmeGallery(input(), "zh-CN", ["acme-inspired"], "plain");
    assert.ok(zh.includes(LABELS["zh-CN"]!.without));
    assert.throws(() => renderReadmeGallery(input(), "xx"), /No gallery labels/);
  });

  it("replaces only the block between the markers, and is idempotent", () => {
    const readme = `# Title\n\nIntro.\n\n${GALLERY_START}\nold\n${GALLERY_END}\n\nRest.\n`;
    const block = renderReadmeGallery(input(), "en", ["acme-inspired"], "plain");
    const once = replaceGalleryBlock(readme, block)!;
    assert.ok(once.startsWith("# Title\n\nIntro.\n\n") && once.endsWith("\n\nRest.\n"));
    assert.doesNotMatch(once, /\nold\n/);
    assert.equal(replaceGalleryBlock(once, block), once);
    assert.equal(replaceGalleryBlock("# No markers\n", block), undefined);
  });
});

describe("GALLERY.md", () => {
  it("answers every prompt for every style with examples, in category order, with no dashes", () => {
    const page = renderGalleryPage(input(), "plain");
    assert.match(page, /^# Gallery\n/);
    assert.match(page, /## 1\. Card payment declined/);
    assert.match(page, /## 2\. Pricing page headline/);
    assert.match(page, /\[Pricing page headline\]\(#2-pricing-page-headline\)/);
    assert.equal((page.match(/<tr valign="top">/g) ?? []).length, prompts.length * 3);
    assert.ok(page.indexOf("Acme-inspired") < page.indexOf(">Plain<"), "Developer and API comes before archetypes");
    assert.deepEqual(findDashes(page), []);
  });
});

describe("translated READMEs", () => {
  const styles = loadAllStyles(makeRoot()).map((s) => s.meta);
  const link = "https://github.com/aiagentpro/awesome-writing-styles/blob/main/styles/acme-inspired/WRITING.md";
  const good = [
    "# Awesome Writing Styles [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)",
    "",
    "[English](README.md) · **日本語**",
    "",
    GALLERY_START,
    GALLERY_END,
    "",
    `- [Acme-inspired](${link}) - 説明。`,
  ].join("\n");

  it("accepts a translation that lists every style", () => {
    assert.deepEqual(checkTranslation(good, styles, GALLERY_START, GALLERY_END), []);
  });

  it("fails on a missing style, back link or gallery markers", () => {
    const msgs = (t: string) => checkTranslation(t, styles, GALLERY_START, GALLERY_END).map((i) => i.message);
    assert.ok(msgs(good.replace(link, "x")).some((m) => m.includes("acme-inspired is not listed")));
    assert.ok(msgs(good.replace("](README.md)", "](x)")).some((m) => m.includes("Link back")));
    assert.ok(msgs(good.replace(GALLERY_START, "")).some((m) => m.includes("gallery markers")));
  });

  it("requires the English README to link each translation, and runs in full validation", () => {
    assert.deepEqual(checkTranslationLinks("[日本語](README.ja.md)", ["README.ja.md"]), []);
    assert.equal(checkTranslationLinks("nothing", ["README.ja.md"]).length, 1);
    const root = makeRoot();
    writeFileSync(path.join(root, "README.ja.md"), good.replace(link, "x"));
    const issues = runValidation(root);
    assert.ok(issues.some((i) => i.file === "README.ja.md" && i.message.includes("not listed")));
    assert.ok(issues.some((i) => i.file === "README.md" && i.message.includes("Link README.ja.md")));
  });
});
