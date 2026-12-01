// Tests for the copied-text check.

import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { findCopies } from "../lib/copycheck.js";

const ref = "Our payments platform lets businesses of every size accept cards online and in person with one simple integration today.";

describe("copycheck", () => {
  it("flags a run of 12 or more matching words, ignoring case and formatting", () => {
    const style = "Intro line.\n**Accept** cards online and in person with one simple integration, for businesses of every size.\n" +
      "We say: lets businesses of every size accept cards online and in person with one simple integration.";
    const m = findCopies(style, ref, "https://example.com", 12);
    assert.equal(m.length, 1);
    assert.equal(m[0]!.line, 3);
    assert.match(m[0]!.words, /^lets businesses of every size accept cards online and in person with one simple integration$/);
  });

  it("passes text that shares fewer than 12 words in a row", () => {
    const style = "Accept cards online and in person. Businesses of every size use one integration.";
    assert.deepEqual(findCopies(style, ref, "https://example.com", 12), []);
  });
});
