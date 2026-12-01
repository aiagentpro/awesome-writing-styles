// Tests for the launch image builder.

import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { renderExamples } from "../lib/examples.js";
import { readExample, renderLaunchSvg, wrap } from "../lib/launch.js";

describe("launch image", () => {
  it("reads prompt 1 back out of a generated examples.md", () => {
    const md = renderExamples({
      styleName: "Test", model: "m", date: "2026-12-01", promptsVersion: 1,
      results: [{ id: "a", title: "A", prompt: "P", before: "Oops! Payment failed.", after: "Your card was declined." }],
    });
    assert.deepEqual(readExample(md, 1), { before: "Oops! Payment failed.", after: "Your card was declined." });
    assert.equal(readExample(md, 2), undefined);
  });

  it("wraps and truncates text", () => {
    assert.deepEqual(wrap("one two three four", 9, 5), ["one two", "three", "four"]);
    assert.equal(wrap("a b c d e f g h", 3, 2).length, 2);
  });

  it("renders an accessible SVG with escaped text", () => {
    const svg = renderLaunchSvg({ tagline: "T", prompt: "P <x>", generic: "G & co", styles: [{ name: "S", text: "Hi" }] });
    assert.match(svg, /<title id="t">T<\/title>/);
    assert.match(svg, /P &lt;x&gt;/);
    assert.match(svg, /G &amp; co/);
  });
});
