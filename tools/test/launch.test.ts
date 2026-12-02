// Tests for the launch image builder.

import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { renderExamples } from "../lib/examples.js";
import { MIN_FONT_PX, readExample, renderLaunchSvg, renderSocialSvg, SOCIAL_MIN_FONT_PX, textLines, wrap } from "../lib/launch.js";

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

  it("keeps underscores in code, line breaks and list items, and drops markdown marks", () => {
    assert.deepEqual(textLines("The card was declined (`card_declined`)."), ["The card was declined (card_declined)."]);
    assert.deepEqual(
      textLines("Your payment has been declined\n\nYou can:\n\n- check your card\n* use another card\n\n**Try again**"),
      ["Your payment has been declined", "You can:", "\u2022 check your card", "\u2022 use another card", "Try again"],
    );
  });

  it("is a phone-shaped image with text large enough to read at phone width", () => {
    const svg = renderLaunchSvg({ tagline: "T", prompt: "P", generic: "G", styles: [{ name: "S", text: "Hi" }] });
    assert.match(svg, /width="1080" height="1920"/);
    const sizes = Array.from(svg.matchAll(/font-size="(\d+)"/g), (m) => Number(m[1]));
    assert.ok(Math.min(...sizes) >= MIN_FONT_PX, `smallest font is ${Math.min(...sizes)}px`);
    // Shown 390 px wide on a phone, the smallest text must still be at least 11 px.
    assert.ok((MIN_FONT_PX * 390) / 1080 >= 11);
  });

  it("renders an accessible SVG with escaped text", () => {
    const svg = renderLaunchSvg({ tagline: "T", prompt: "P <x>", generic: "G & co", styles: [{ name: "S", text: "Hi" }] });
    assert.match(svg, /<title id="t">T<\/title>/);
    assert.match(svg, /P &lt;x&gt;/);
    assert.match(svg, /G &amp; co/);
  });

  it("renders a 1280 by 640 social preview that stays readable when shown 600 px wide", () => {
    const svg = renderSocialSvg({
      tagline: "Make AI write like X",
      prompt: "P",
      generic: "Generic & text",
      styles: [{ name: "A", text: "a" }, { name: "B", text: "b" }, { name: "C", text: "c" }, { name: "D", text: "d" }],
    });
    assert.match(svg, /width="1280" height="640"/);
    assert.match(svg, /Generic &amp; text/);
    assert.equal((svg.match(/<rect x=/g) ?? []).length, 4, "generic plus 3 styles");
    const sizes = Array.from(svg.matchAll(/font-size="(\d+)"/g), (m) => Number(m[1]));
    assert.ok(Math.min(...sizes) >= SOCIAL_MIN_FONT_PX);
    assert.ok((SOCIAL_MIN_FONT_PX * 600) / 1280 >= 11);
  });
});
