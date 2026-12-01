// Settings for the CLI and scripts. Every value that can vary comes from an environment
// variable listed in tools/.env.example. Read settings only through loadConfig().

export interface Config {
  anthropicApiKey: string | undefined;
  model: string;
  effort: "low" | "medium" | "high" | "xhigh" | "max";
  maxTokens: number;
  maxPages: number;
  fetchTimeoutMs: number;
  maxSiteChars: number;
  copycheckMinWords: number;
}

const EFFORTS = ["low", "medium", "high", "xhigh", "max"] as const;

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
  return {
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
