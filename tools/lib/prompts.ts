// Loads prompt templates from tools/prompts/*.yaml and the standard prompts from prompts/.
// Prompts live in YAML, never inline in code, so they can be reviewed and changed without code edits.

import { readFileSync } from "node:fs";
import path from "node:path";
import { parse } from "yaml";
import { findToolsRoot } from "./paths.js";

export function loadPromptTemplate<T extends Record<string, string>>(name: string): T {
  const file = path.join(findToolsRoot(), "prompts", `${name}.yaml`);
  const data = parse(readFileSync(file, "utf8")) as Record<string, unknown>;
  for (const [key, value] of Object.entries(data)) {
    if (typeof value !== "string") throw new Error(`${file}: ${key} must be a string.`);
  }
  return data as T;
}

/** Replaces {{name}} placeholders. Unknown placeholders are an error, so typos fail loudly. */
export function fill(template: string, values: Record<string, string>): string {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key: string) => {
    const value = values[key];
    if (value === undefined) throw new Error(`No value for {{${key}}} in prompt template.`);
    return value;
  });
}

export interface StandardPrompt {
  id: string;
  title: string;
  prompt: string;
}

export interface StandardPrompts {
  version: number;
  prompts: StandardPrompt[];
}

export function loadStandardPrompts(root: string): StandardPrompts {
  const data = parse(readFileSync(path.join(root, "prompts", "standard-prompts.yaml"), "utf8")) as StandardPrompts;
  if (!Array.isArray(data.prompts) || data.prompts.length !== 6) {
    throw new Error("prompts/standard-prompts.yaml must list exactly 6 prompts.");
  }
  return data;
}
