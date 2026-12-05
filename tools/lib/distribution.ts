// Files for the channels beyond GitHub and npm, all built from the same sources as everything else:
//   .github/plugin/*.json   GitHub Copilot plugin and marketplace manifests, mirrored from .claude-plugin/
//                           (committed, checked by check-data)
//   Hugging Face dataset    styles.jsonl, examples.jsonl, benchmark.json and a dataset card
//                           (built in CI by scripts/dataset.ts and uploaded by .github/workflows/huggingface.yml)

import type { GalleryInput } from "./gallery.js";
import { readExample } from "./launch.js";
import { CATEGORIES, type Style } from "./styles.js";
import { RAW_BASE, REPO_URL, SUMMARY } from "./project.js";

/** The skill folders the Copilot plugin installs, relative to the repository root. */
export const COPILOT_SKILLS = ["./skills/writing-style/"];

interface ClaudePlugin {
  name: string;
  version: string;
  description: string;
  author: unknown;
  homepage?: string;
  repository?: string;
  license?: string;
  keywords?: string[];
}

interface ClaudeMarketplace {
  name: string;
  owner: unknown;
  metadata: { description: string; version: string };
  plugins: Record<string, unknown>[];
}

const json = (value: unknown) => JSON.stringify(value, null, 2) + "\n";

/** .github/plugin/plugin.json: the Claude Code plugin manifest plus the skills Copilot should load. */
export function buildCopilotPlugin(claude: ClaudePlugin): string {
  return json({
    name: claude.name,
    description: claude.description,
    version: claude.version,
    author: claude.author,
    homepage: claude.homepage,
    repository: claude.repository,
    license: claude.license,
    keywords: claude.keywords,
    skills: COPILOT_SKILLS,
  });
}

/** .github/plugin/marketplace.json: the same marketplace, in the order Copilot's own manifests use. */
export function buildCopilotMarketplace(claude: ClaudeMarketplace): string {
  return json({ name: claude.name, metadata: claude.metadata, owner: claude.owner, plugins: claude.plugins });
}

function ordered(styles: Style[]): Style[] {
  const rank = (s: Style) => CATEGORIES.indexOf(s.meta.category);
  return [...styles].sort((a, b) => rank(a) - rank(b) || a.slug.localeCompare(b.slug));
}

const jsonl = (rows: unknown[]) => rows.map((r) => JSON.stringify(r)).join("\n") + "\n";

/** The Hugging Face dataset, as file name to contents. `benchmarkJson` is data/benchmark.json; `repoId` is
 *  the dataset's owner/name on Hugging Face, used in the card's loading example. */
export function buildDatasetFiles(input: GalleryInput, benchmarkJson: string, repoId: string): Map<string, string> {
  const styles = ordered(input.styles);
  const styleRows = styles.map((s) => ({
    slug: s.slug,
    name: s.meta.name,
    kind: s.meta.kind,
    brand: s.meta.brand ?? null,
    category: s.meta.category,
    descriptor: s.meta.descriptor,
    writing_md: s.writing,
    source_url: `${REPO_URL}/blob/main/styles/${s.slug}/WRITING.md`,
  }));
  const exampleRows = styles.flatMap((s) => {
    const md = input.examples.get(s.slug);
    if (!md) return [];
    return input.prompts.flatMap((p, i) => {
      const pair = readExample(md, i + 1);
      return pair ? [{ style: s.slug, prompt_id: p.id, prompt_title: p.title, prompt: p.prompt, before: pair.before, after: pair.after }] : [];
    });
  });
  return new Map([
    ["README.md", datasetCard(repoId, styleRows.length, exampleRows.length, input.prompts.length)],
    ["styles.jsonl", jsonl(styleRows)],
    ["examples.jsonl", jsonl(exampleRows)],
    ["benchmark.json", benchmarkJson],
  ]);
}

function datasetCard(repoId: string, styles: number, examples: number, prompts: number): string {
  return [
    "---",
    "license: cc0-1.0",
    "language:",
    "- en",
    "pretty_name: Awesome Writing Styles",
    "task_categories:",
    "- text-generation",
    "tags:",
    "- writing-style",
    "- style-transfer",
    "- ux-writing",
    "- ai-slop",
    "- agents",
    "size_categories:",
    "- n<1K",
    "configs:",
    "- config_name: styles",
    "  data_files: styles.jsonl",
    "- config_name: examples",
    "  data_files: examples.jsonl",
    "---",
    "",
    "# Awesome Writing Styles",
    "",
    SUMMARY,
    "",
    `This dataset mirrors [${REPO_URL.replace("https://", "")}](${REPO_URL}) and is updated automatically from its \`main\` branch. Do not edit it here; open an issue or pull request on GitHub instead.`,
    "",
    "## Configs",
    "",
    `- **styles** (${styles} rows): one row per style. \`writing_md\` is the full \`WRITING.md\`, the file you give an AI agent as project instructions.`,
    `- **examples** (${examples} rows): the same model answering ${prompts} standard prompts without a style (\`before\`) and with the style's \`WRITING.md\` (\`after\`). Model output is unedited, except that em and en dashes are written as \`[em dash]\` and \`[en dash]\`.`,
    "",
    "`benchmark.json` counts anti-slop pattern matches, exclamation marks and length across every example. See [BENCHMARK.md](" + `${REPO_URL}/blob/main/BENCHMARK.md` + ") for the method and its limits.",
    "",
    "## Load it",
    "",
    "```python",
    "from datasets import load_dataset",
    "",
    `styles = load_dataset("${repoId}", "styles", split="train")`,
    `examples = load_dataset("${repoId}", "examples", split="train")`,
    "```",
    "",
    "## Use a style",
    "",
    "```sh",
    "npx awesome-writing-styles add plain-english",
    "```",
    "",
    `Or fetch one file: \`${RAW_BASE}/styles/<slug>/WRITING.md\`.`,
    "",
    "## Licence and brands",
    "",
    "Released under CC0 1.0. Styles named \"-inspired\" describe publicly observable writing patterns and are not affiliated with or endorsed by the companies they name.",
    "",
  ].join("\n");
}
