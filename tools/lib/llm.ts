// The only file that talks to a model. Everything else calls complete().
// Two backends:
//   api          the Anthropic API. The key comes from ANTHROPIC_API_KEY and is never logged or written.
//   claude-code  the Claude Code CLI in headless mode (`claude -p`), using the person's own sign-in.
//                It runs with no tools, no settings, no MCP servers and no saved session.

import { execFile } from "node:child_process";
import os from "node:os";
import Anthropic from "@anthropic-ai/sdk";
import type { Config } from "./config.js";

export interface CompletionRequest {
  system?: string;
  prompt: string;
}

export type Complete = (req: CompletionRequest) => Promise<string>;

export type Backend = "api" | "claude-code";

/** Runs a program with arguments (never through a shell), writes input to stdin and returns stdout. */
export type Runner = (bin: string, args: string[], input: string, timeoutMs: number) => Promise<string>;

export class MissingKeyError extends Error {
  constructor() {
    super("ANTHROPIC_API_KEY is not set. Export it in your shell, or set WRITING_STYLES_PROVIDER=claude-code to use your Claude Code sign-in.");
  }
}

export class ClaudeCodeError extends Error {}

/** The backend a config resolves to. auto picks api when a key is set, claude-code otherwise. */
export function resolveBackend(config: Config): Backend {
  if (config.provider === "api" || config.provider === "claude-code") return config.provider;
  return config.anthropicApiKey ? "api" : "claude-code";
}

/** Builds a complete() function bound to the configured model and backend. */
export function createCompleter(config: Config, runner: Runner = runProcess): Complete {
  return resolveBackend(config) === "api" ? apiCompleter(config) : claudeCodeCompleter(config, runner);
}

function apiCompleter(config: Config): Complete {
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
    checkStop(message.stop_reason);
    return message.content
      .filter((b): b is Anthropic.Beta.BetaTextBlock => b.type === "text")
      .map((b) => b.text)
      .join("")
      .trim();
  };
}

/** Arguments for one headless Claude Code call. The prompt itself goes over stdin. */
export function claudeCodeArgs(config: Config, system: string | undefined): string[] {
  return [
    "-p",
    "--model", config.model,
    "--effort", config.effort,
    // Replaces Claude Code's own system prompt. Claude Code still adds a short fixed preamble.
    "--system-prompt", system ?? "",
    "--tools", "",
    "--setting-sources", "",
    "--strict-mcp-config",
    "--no-session-persistence",
    "--output-format", "json",
  ];
}

interface ClaudeCodeResult {
  type?: string;
  subtype?: string;
  is_error?: boolean;
  stop_reason?: string | null;
  result?: string;
}

/** Turns the JSON that `claude -p --output-format json` prints into the reply text. */
export function parseClaudeCodeOutput(stdout: string): string {
  let parsed: ClaudeCodeResult;
  try {
    parsed = JSON.parse(stdout) as ClaudeCodeResult;
  } catch {
    throw new ClaudeCodeError("Claude Code did not return JSON. Check that `claude -p` works in your shell.");
  }
  checkStop(parsed.stop_reason ?? null);
  if (parsed.is_error || parsed.subtype !== "success" || typeof parsed.result !== "string") {
    throw new ClaudeCodeError(`Claude Code returned an error (${parsed.subtype ?? "unknown"}). Run \`claude\` to check you are signed in.`);
  }
  return parsed.result.trim();
}

function claudeCodeCompleter(config: Config, runner: Runner): Complete {
  return async ({ system, prompt }) => {
    const stdout = await runner(config.claudeBin, claudeCodeArgs(config, system), prompt, config.claudeTimeoutMs);
    return parseClaudeCodeOutput(stdout);
  };
}

function checkStop(stopReason: string | null): void {
  if (stopReason === "refusal") throw new Error("The model declined this request.");
  if (stopReason === "max_tokens") {
    throw new Error("The model hit the output limit. Raise WRITING_STYLES_MAX_TOKENS and try again.");
  }
}

/** Default runner. execFile passes arguments straight to the program, so nothing is shell-parsed.
 *  It runs in the temp folder so no project CLAUDE.md is picked up. */
export const runProcess: Runner = (bin, args, input, timeoutMs) =>
  new Promise((resolve, reject) => {
    const child = execFile(
      bin,
      args,
      { cwd: os.tmpdir(), timeout: timeoutMs, maxBuffer: 64 * 1024 * 1024 },
      (err, stdout) => {
        if (!err) return resolve(stdout);
        const code = (err as NodeJS.ErrnoException).code;
        if (code === "ENOENT") {
          return reject(new ClaudeCodeError(`Could not find "${bin}". Install Claude Code and sign in, or set ANTHROPIC_API_KEY.`));
        }
        if (err.killed) return reject(new ClaudeCodeError(`Claude Code took longer than ${timeoutMs} ms. Raise WRITING_STYLES_CLAUDE_TIMEOUT_MS.`));
        // A failed run still prints its JSON result, which says why.
        if (stdout.trim().startsWith("{")) return resolve(stdout);
        reject(new ClaudeCodeError(`Claude Code exited with an error (code ${String(code ?? "unknown")}).`));
      },
    );
    child.stdin?.end(input);
  });

/** The model name recorded in outputs, with the backend when it is not the plain API. */
export function modelLabel(config: Config): string {
  return resolveBackend(config) === "claude-code" ? `${config.model} via Claude Code` : config.model;
}
