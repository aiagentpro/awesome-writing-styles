#!/usr/bin/env node
// Entry point for `npx awesome-writing-styles`.

import { readFileSync, realpathSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { findContentRoot, findToolsRoot } from "../lib/paths.js";
import { parseArgs, terminalIo, type Io } from "./args.js";
import { add, check, init, list } from "./commands.js";

const HELP = `awesome-writing-styles: stop your AI writing like AI. Pick a voice for it instead.

Usage:
  npx awesome-writing-styles list
  npx awesome-writing-styles add <slug> [--dir <path>] [--yes] [--dry-run]
  npx awesome-writing-styles init <url> [--name <name>] [--dir <path>] [--force] [--yes] [--dry-run]
  npx awesome-writing-styles check <file> [--style <slug>] [--json]

Commands:
  list    List every style by category.
  add     Copy a style's WRITING.md into your project and tell CLAUDE.md and AGENTS.md to follow it.
          Shows a diff and asks before writing.
  init    Read up to 20 pages of your own website and write a WRITING.md in your voice.
          Uses ANTHROPIC_API_KEY if set, otherwise your Claude Code sign-in.
          Model: WRITING_STYLES_MODEL (default claude-opus-5-5).
  check   Flag AI-sounding patterns in a text file, with line numbers. Add --style to also flag
          words on that style's Avoid list. Exits with 1 when it finds something.

Options:
  -y, --yes     Apply changes without asking.
  --dry-run     Show the changes and write nothing.
  -h, --help    Show this help.
  --version     Show the version.`;

const BOOLEANS = ["yes", "dry-run", "force", "json", "help", "version"];

export async function run(argv: string[], io: Io = terminalIo): Promise<number> {
  const [command, ...rest] = argv;
  const args = parseArgs(rest, BOOLEANS);
  if (!command || command === "help" || command === "--help" || command === "-h" || args.flags.help) {
    io.out(HELP);
    return command ? 0 : 2;
  }
  if (command === "--version" || command === "version") {
    const pkg = JSON.parse(readFileSync(path.join(findToolsRoot(), "package.json"), "utf8")) as { version: string };
    io.out(pkg.version);
    return 0;
  }
  const root = findContentRoot();
  switch (command) {
    case "list":
      return list(root, io);
    case "add":
      return add(root, args, io);
    case "init":
      return init(root, args, io);
    case "check":
      return check(root, args, io);
    default:
      io.err(`Unknown command "${command}".\n\n${HELP}`);
      return 2;
  }
}

const isMain = process.argv[1] !== undefined && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url));
if (isMain) {
  run(process.argv.slice(2)).then(
    (code) => process.exit(code),
    (err: unknown) => {
      console.error(err instanceof Error ? err.message : String(err));
      process.exit(1);
    },
  );
}
