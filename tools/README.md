# awesome-writing-styles

Give your AI agent your style guide. Start from a preset, generate one from your own website with `init`, and check any text for AI habits with `check`. This package is the command line tool for the [Awesome Writing Styles](https://github.com/aiagentpro/awesome-writing-styles#readme) collection of drop-in `WRITING.md` files for Claude Code, Codex and Cursor.

```sh
npx awesome-writing-styles list                     # every style, by category
npx awesome-writing-styles add plain-english        # copy a style into this project
npx awesome-writing-styles init https://example.com # write a WRITING.md from your own site
npx awesome-writing-styles check docs/intro.md      # flag AI-sounding patterns
```

`add` copies the style's `WRITING.md` into the current folder and adds "Follow WRITING.md for all user-facing text." to `CLAUDE.md` and `AGENTS.md`, creating them if needed. It shows a diff and asks before writing anything.

`init` reads up to 20 pages of a public website and asks a model to describe its voice in the same 9-section format. It uses `ANTHROPIC_API_KEY` if it is set. Without a key it runs the [Claude Code](https://docs.claude.com/en/docs/claude-code/overview) CLI in headless mode with your own sign-in, with no tools or settings. See [.env.example](https://github.com/aiagentpro/awesome-writing-styles/blob/main/tools/.env.example) for every setting.

The code is MIT licensed. The style files are CC0 1.0.
