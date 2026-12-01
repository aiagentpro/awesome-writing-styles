// Tests for the examples pipeline, with a fake model so no network or key is needed.

import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { loadConfig } from "../lib/config.js";
import { renderExamples, runExamples } from "../lib/examples.js";
import { EM_DASH, findDashes } from "../lib/format.js";
import { createCompleter, MissingKeyError, type CompletionRequest } from "../lib/llm.js";
import { fill, loadPromptTemplate, loadStandardPrompts } from "../lib/prompts.js";
import { REPO_ROOT } from "./helpers.js";

const prompts = loadStandardPrompts(REPO_ROOT);
const framing = loadPromptTemplate<{ user_suffix: string; after_system: string }>("examples");

describe("examples pipeline", () => {
  it("runs every standard prompt twice, with the style only in the after run", async () => {
    const calls: CompletionRequest[] = [];
    const fake = async (req: CompletionRequest) => {
      calls.push(req);
      return req.system ? "Styled text." : `Generic text ${EM_DASH} with flair!`;
    };
    const results = await runExamples("# Writing style: Test\nBe plain.", prompts, framing, fake);
    assert.equal(results.length, 6);
    assert.equal(calls.length, 12);
    assert.equal(calls.filter((c) => c.system?.includes("Be plain.")).length, 6);
    assert.equal(calls.filter((c) => c.system === undefined).length, 6);
    // Both runs get exactly the same user message.
    for (const p of prompts.prompts) {
      const msgs = calls.filter((c) => c.prompt.startsWith(p.prompt)).map((c) => c.prompt);
      assert.equal(new Set(msgs).size, 1);
    }

    const md = renderExamples({ styleName: "Test", model: "test-model", date: "2026-12-01", promptsVersion: 1, results });
    assert.match(md, /\*\*Model:\*\* test-model/);
    assert.match(md, /\*\*Date:\*\* 2026-12-01/);
    assert.equal((md.match(/^### Before$/gm) ?? []).length, 6);
    assert.equal((md.match(/^### After$/gm) ?? []).length, 6);
    assert.match(md, /Generic text \[em dash\] with flair!/);
    assert.match(md, /Before: 6\. After: 0\./);
    assert.deepEqual(findDashes(md), []);
  });

  it("fences output so model text with backticks cannot break the file", () => {
    const md = renderExamples({
      styleName: "Test",
      model: "m",
      date: "2026-12-01",
      promptsVersion: 1,
      results: [{ id: "x", title: "X", prompt: "P", before: "```js\ncode()\n```", after: "plain" }],
    });
    assert.match(md, /````text\n```js/);
  });

  it("fills templates and rejects unknown placeholders", () => {
    assert.equal(fill("a {{writing}} b", { writing: "W" }), "a W b");
    assert.throws(() => fill("{{nope}}", {}), /No value for \{\{nope\}\}/);
  });

  it("refuses to start without an API key", () => {
    assert.throws(() => createCompleter(loadConfig({})), MissingKeyError);
  });
});

describe("config", () => {
  it("uses defaults and reads overrides from the environment", () => {
    const d = loadConfig({});
    assert.equal(d.model, "claude-opus-5-5");
    assert.equal(d.maxPages, 20);
    const c = loadConfig({ WRITING_STYLES_MODEL: "claude-sonnet-5-5", WRITING_STYLES_MAX_PAGES: "5", WRITING_STYLES_EFFORT: "high" });
    assert.equal(c.model, "claude-sonnet-5-5");
    assert.equal(c.maxPages, 5);
    assert.equal(c.effort, "high");
  });

  it("rejects bad numbers and effort levels", () => {
    assert.throws(() => loadConfig({ WRITING_STYLES_MAX_PAGES: "-1" }), /positive whole number/);
    assert.throws(() => loadConfig({ WRITING_STYLES_EFFORT: "extreme" }), /must be one of/);
  });
});
