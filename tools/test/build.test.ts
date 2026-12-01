// Tests for the generated feed: deterministic output and the right content.

import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { buildLlmsTxt, buildStylesJson } from "../lib/build.js";
import { findDashes } from "../lib/format.js";
import { loadAllStyles } from "../lib/styles.js";
import { makeRoot } from "./helpers.js";

describe("build", () => {
  it("is deterministic and lists every style", () => {
    const root = makeRoot();
    const a = buildStylesJson(loadAllStyles(root));
    const b = buildStylesJson(loadAllStyles(root));
    assert.equal(a, b);
    const data = JSON.parse(a) as { styles: { slug: string; raw_url: string; examples: string | null }[] };
    assert.deepEqual(data.styles.map((s) => s.slug), ["acme-inspired"]);
    assert.match(data.styles[0]!.raw_url, /\/styles\/acme-inspired\/WRITING\.md$/);
    assert.equal(data.styles[0]!.examples, null);
  });

  it("writes an llms.txt with a title, summary and one link per style, and no dashes", () => {
    const text = buildLlmsTxt(loadAllStyles(makeRoot()));
    assert.match(text, /^# Awesome Writing Styles\n\n> /);
    assert.match(text, /## Developer and API\n\n- \[Acme-inspired\]\(.+\/styles\/acme-inspired\/WRITING\.md\): Precise and calm, for tests\./);
    assert.deepEqual(findDashes(text), []);
  });
});
