// Settings for the CLI and scripts. Every value that can vary comes from an environment
// variable listed in tools/.env.example. Read settings only through loadConfig().

export type Provider = "auto" | "api" | "claude-code";

export interface Config {
  provider: Provider;
  anthropicApiKey: string | undefined;
  claudeBin: string;
  claudeTimeoutMs: number;
  model: string;
  effort: "low" | "medium" | "high" | "xhigh" | "max";
  maxTokens: number;
  maxPages: number;
  fetchTimeoutMs: number;
  maxSiteChars: number;
  copycheckMinWords: number;
}

const EFFORTS = ["low", "medium", "high", "xhigh", "max"] as const;
const PROVIDERS = ["auto", "api", "claude-code"] as const;

function intFrom(env: NodeJS.ProcessEnv, name: string, fallback: number): number {
  const raw = env[name];
  if (raw === undefined || raw.trim() === "") return fallback;
  const value = Number.parseInt(raw, 10);
  if (!Number.isFinite(value) || value <= 0) {
    throw new Error(`${name} must be a positive whole number, got "${raw}".`);
  }
  return value;
}

export function loadConfig(env: NodeJS.ProcessEnv = process.env): Config {
  const effortRaw = (env.WRITING_STYLES_EFFORT ?? "medium").trim() || "medium";
  if (!(EFFORTS as readonly string[]).includes(effortRaw)) {
    throw new Error(`WRITING_STYLES_EFFORT must be one of ${EFFORTS.join(", ")}, got "${effortRaw}".`);
  }
  const providerRaw = (env.WRITING_STYLES_PROVIDER ?? "auto").trim() || "auto";
  if (!(PROVIDERS as readonly string[]).includes(providerRaw)) {
    throw new Error(`WRITING_STYLES_PROVIDER must be one of ${PROVIDERS.join(", ")}, got "${providerRaw}".`);
  }
  return {
    provider: providerRaw as Provider,
    claudeBin: env.WRITING_STYLES_CLAUDE_BIN?.trim() || "claude",
    claudeTimeoutMs: intFrom(env, "WRITING_STYLES_CLAUDE_TIMEOUT_MS", 600000),
    anthropicApiKey: env.ANTHROPIC_API_KEY?.trim() || undefined,
    model: env.WRITING_STYLES_MODEL?.trim() || "claude-opus-5-5",
    effort: effortRaw as Config["effort"],
    maxTokens: intFrom(env, "WRITING_STYLES_MAX_TOKENS", 32000),
    maxPages: intFrom(env, "WRITING_STYLES_MAX_PAGES", 20),
    fetchTimeoutMs: intFrom(env, "WRITING_STYLES_FETCH_TIMEOUT_MS", 15000),
    maxSiteChars: intFrom(env, "WRITING_STYLES_MAX_SITE_CHARS", 60000),
    copycheckMinWords: intFrom(env, "WRITING_STYLES_COPYCHECK_MIN_WORDS", 12),
  };
}
