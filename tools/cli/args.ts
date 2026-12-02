// Minimal argument parsing and terminal helpers for the CLI. No dependencies.

import { createInterface } from "node:readline/promises";

export interface Parsed {
  positional: string[];
  flags: Record<string, string | true>;
}

/** Parses "--name value", "--name=value" and boolean "--flag". Known boolean flags never take a value. */
export function parseArgs(argv: string[], booleans: string[] = []): Parsed {
  const positional: string[] = [];
  const flags: Record<string, string | true> = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i]!;
    if (a === "-h") flags.help = true;
    else if (a === "-y") flags.yes = true;
    else if (a.startsWith("--")) {
      const eq = a.indexOf("=");
      if (eq !== -1) flags[a.slice(2, eq)] = a.slice(eq + 1);
      else {
        const name = a.slice(2);
        const next = argv[i + 1];
        if (!booleans.includes(name) && next !== undefined && !next.startsWith("-")) {
          flags[name] = next;
          i++;
        } else flags[name] = true;
      }
    } else positional.push(a);
  }
  return { positional, flags };
}

export interface Io {
  out: (s: string) => void;
  err: (s: string) => void;
  /** Asks a yes/no question. Returns undefined when there is no interactive terminal. */
  confirm: (question: string) => Promise<boolean | undefined>;
  cwd: string;
}

export const terminalIo: Io = {
  out: (s) => console.log(s),
  err: (s) => console.error(s),
  cwd: process.cwd(),
  confirm: async (question) => {
    if (!process.stdin.isTTY) return undefined;
    const rl = createInterface({ input: process.stdin, output: process.stdout });
    try {
      const answer = await rl.question(`${question} [y/N] `);
      return /^y(es)?$/i.test(answer.trim());
    } finally {
      rl.close();
    }
  },
};
