// Tests for the extra channels: Copilot plugin manifests, the Hugging Face dataset, the website and
// the workflows that publish them.

import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { parse } from "yaml";
import { loadPatterns } from "../lib/antislop.js";
import { runBenchmark } from "../lib/benchmark.js";
import { buildCopilotMarketplace, buildCopilotPlugin, buildDatasetFiles, COPILOT_SKILLS } from "../lib/distribution.js";
import { findDashes } from "../lib/format.js";
import { loadGalleryInput } from "../lib/gallery.js";
import { HF_DATASET_URL } from "../lib/project.js";
import { renderSite, scriptJson, siteData } from "../lib/website.js";
import { REPO_ROOT } from "./helpers.js";

const readJson = (file: string) => JSON.parse(readFileSync(path.join(REPO_ROOT, file), "utf8"));
const input = loadGalleryInput(REPO_ROOT);
const workflow = (name: string) => readFileSync(path.join(REPO_ROOT, ".github", "workflows", name), "utf8");

describe("Copilot plugin manifests", () => {
  const claudePlugin = readJson(".claude-plugin/plugin.json");
  const claudeMarket = readJson(".claude-plugin/marketplace.json");

  it("mirror the Claude Code manifests and list skill folders that exist", () => {
    const plugin = JSON.parse(buildCopilotPlugin(claudePlugin));
    assert.equal(plugin.name, claudePlugin.name);
    assert.equal(plugin.version, claudePlugin.version);
    assert.deepEqual(plugin.skills, COPILOT_SKILLS);
    for (const dir of COPILOT_SKILLS) assert.ok(existsSync(path.join(REPO_ROOT, dir, "SKILL.md")), dir);
    const market = JSON.parse(buildCopilotMarketplace(claudeMarket));
    assert.deepEqual(market.plugins, claudeMarket.plugins);
    assert.equal(market.metadata.version, claudeMarket.metadata.version);
  });

  it("put metadata.version before the plugin version, so bump-version edits them in order", () => {
    const text = buildCopilotMarketplace(claudeMarket);
    assert.ok(text.indexOf('"metadata"') < text.indexOf('"plugins"'));
  });

  it("are committed and up to date", () => {
    assert.equal(readFileSync(path.join(REPO_ROOT, ".github/plugin/plugin.json"), "utf8"), buildCopilotPlugin(claudePlugin));
    assert.equal(readFileSync(path.join(REPO_ROOT, ".github/plugin/marketplace.json"), "utf8"), buildCopilotMarketplace(claudeMarket));
  });
});

describe("Hugging Face dataset", () => {
  const files = buildDatasetFiles(input, '{"version":1}\n', "owner/name");

  it("has a row per style and per example, as valid JSON lines", () => {
    const rows = (name: string) => files.get(name)!.trimEnd().split("\n").map((l) => JSON.parse(l));
    const styles = rows("styles.jsonl");
    const examples = rows("examples.jsonl");
    assert.equal(styles.length, input.styles.length);
    assert.equal(examples.length, input.examples.size * input.prompts.length);
    assert.ok(styles[0].writing_md.startsWith("# "));
    assert.deepEqual(Object.keys(examples[0]), ["style", "prompt_id", "prompt_title", "prompt", "before", "after"]);
    assert.equal(files.get("benchmark.json"), '{"version":1}\n');
  });

  it("has a dataset card with licence, configs and the real dataset id", () => {
    const card = files.get("README.md")!;
    const front = parse(card.split("---")[1]!) as { license: string; configs: { config_name: string; data_files: string }[] };
    assert.equal(front.license, "cc0-1.0");
    assert.deepEqual(front.configs.map((c) => c.data_files), ["styles.jsonl", "examples.jsonl"]);
    assert.match(card, /load_dataset\("owner\/name", "styles"/);
    assert.deepEqual(findDashes(card), []);
  });
});

describe("website", () => {
  const data = siteData(input);
  const html = renderSite(data, runBenchmark(input, loadPatterns(REPO_ROOT)));

  it("embeds every style with an answer for every prompt, and the baseline", () => {
    assert.equal(data.styles.length, input.examples.size);
    for (const s of data.styles) assert.equal(s.answers.filter(Boolean).length, input.prompts.length, s.slug);
    assert.equal(data.without.filter(Boolean).length, input.prompts.length);
  });

  it("is one page with no dashes, safe embedded data and the install command", () => {
    assert.match(html, /^<!DOCTYPE html>/);
    assert.match(html, /npx awesome-writing-styles add plain-english/);
    assert.deepEqual(findDashes(html), []);
    const embedded = /<script type="application\/json" id="data">([\s\S]*?)<\/script>/.exec(html)![1]!;
    assert.deepEqual(JSON.parse(embedded), data);
    assert.equal(scriptJson({ a: "</script><b>" }), '{"a":"\\u003c/script>\\u003cb>"}');
  });
});

describe("publishing workflows", () => {
  it("pin every action to a full commit", () => {
    for (const name of ["pages.yml", "huggingface.yml"]) {
      for (const m of workflow(name).matchAll(/uses: (\S+)/g)) assert.match(m[1]!, /@[0-9a-f]{40}$/, `${name}: ${m[1]}`);
    }
  });

  it("skip private repositories, and Hugging Face also needs its variable", () => {
    assert.match(workflow("pages.yml"), /if: \$\{\{ !github\.event\.repository\.private \}\}/);
    assert.match(workflow("huggingface.yml"), /if: \$\{\{ !github\.event\.repository\.private && vars\.HF_DATASET_REPO != '' \}\}/);
  });

  it("keep the Hugging Face token in a secret and never print it", () => {
    const hf = workflow("huggingface.yml");
    assert.match(hf, /HF_TOKEN: \$\{\{ secrets\.HF_TOKEN \}\}/);
    assert.doesNotMatch(hf, /echo[^\n]*\$HF_TOKEN/);
  });

  it("run scripts that exist in package.json", () => {
    const scripts = readJson("tools/package.json").scripts;
    assert.ok(scripts.site && scripts.dataset);
    assert.match(workflow("pages.yml"), /npm run site -- --out/);
    assert.match(workflow("huggingface.yml"), /npm run dataset -- --out/);
  });
});

describe("Hugging Face dataset links", () => {
  it("README, llms.txt and the website point at the dataset the workflow uploads to", () => {
    assert.ok(readFileSync(path.join(REPO_ROOT, "README.md"), "utf8").includes(`](${HF_DATASET_URL})`));
    assert.ok(readFileSync(path.join(REPO_ROOT, "llms.txt"), "utf8").includes(HF_DATASET_URL));
    assert.ok(renderSite(siteData(input), runBenchmark(input, loadPatterns(REPO_ROOT))).includes(`href="${HF_DATASET_URL}"`));
  });
});
