// The only file that talks to a model provider. Everything else calls complete().
// The API key comes from ANTHROPIC_API_KEY (see tools/.env.example); it is never logged or written.

import Anthropic from "@anthropic-ai/sdk";
import type { Config } from "./config.js";

export interface CompletionRequest {
  system?: string;
  prompt: string;
}

export type Complete = (req: CompletionRequest) => Promise<string>;

export class MissingKeyError extends Error {
  constructor() {
    super("ANTHROPIC_API_KEY is not set. Export it in your shell, then run the command again.");
  }
}

/** Builds a complete() function bound to the configured model. */
export function createCompleter(config: Config): Complete {
  if (!config.anthropicApiKey) throw new MissingKeyError();
  const client = new Anthropic({ apiKey: config.anthropicApiKey });

  return async ({ system, prompt }) => {
    // Streaming avoids HTTP timeouts on long outputs such as a full WRITING.md.
    // Server-side fallbacks re-run a refused request on a fallback model chosen by the API.
    const stream = client.beta.messages.stream({
      model: config.model,
      max_tokens: config.maxTokens,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      output_config: { effort: config.effort },
      ...(system ? { system } : {}),
      messages: [{ role: "user", content: prompt }],
    });
    const message = await stream.finalMessage();
    if (message.stop_reason === "refusal") throw new Error("The model declined this request.");
    if (message.stop_reason === "max_tokens") {
      throw new Error("The model hit the output limit. Raise WRITING_STYLES_MAX_TOKENS and try again.");
    }
    return message.content
      .filter((b): b is Anthropic.Beta.BetaTextBlock => b.type === "text")
      .map((b) => b.text)
      .join("")
      .trim();
  };
}

/** The model name actually recorded in outputs. */
export function modelLabel(config: Config): string {
  return config.model;
}
