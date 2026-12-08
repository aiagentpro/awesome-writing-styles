# Changelog

All notable changes to this project are listed here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the CLI follows [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Changed

- The README leads with the list. The description at the top is now objective, as the awesome list rules ask: "Voice and tone rules for product writing, as WRITING.md files that AI coding agents follow." `add` is the one install command up front; `init` and `check` are described as optional extras.
- Fewer badges: the licence, Scorecard, downloads, stars and "PRs welcome" badges are gone.
- The FAQ says plainly that the blind test has not been run yet.

### Added

- Three curated sections of outside resources in all three READMEs: Public Style Guides (11), Writing Tools (7) and Further Reading (7). Every link was checked.
- The validator checks those entries: `- [Name](https://...) - Description.`, a capital letter and full stop, and no link listed twice.
- Contribution rules for adding a link.

## [1.1.1] - 2026-12-05

### Changed

- Repositioned as a style guide your agent follows: "Give your AI agent your style guide." The README quick start leads with generating one from your own site (`init`), then the presets (`add`), then checking text (`check`). Brand names stay inside the list as reference points, never in the headline.
- The social preview names no brand. It shows the benchmark and the same release note written without a style and with the `plain-english` preset.

### Added

- Links to the Hugging Face dataset from the README, `llms.txt` and the website.

## [1.1.0] - 2026-12-05

### Added

- `GALLERY.md`: every style answering all 6 standard prompts, generated from the examples, and a gallery of featured styles at the top of each README, kept in sync by `npm run build-data`.
- Simplified Chinese and Japanese READMEs. The validator checks that each one lists every style.
- `add` says which tools it sets up: Claude Code through `CLAUDE.md`, Codex and Cursor through `AGENTS.md`.
- `BENCHMARK.md` and `data/benchmark.json`: anti-slop pattern matches, exclamation marks and length for every example answer, with and without a style, with a one-line summary in each README. Generated from the committed examples, so anyone can rerun it.
- GitHub Copilot plugin: `.github/plugin/` manifests, generated from the Claude Code ones and versioned with them.
- A website for GitHub Pages (`npm run site`) with every style answering every standard prompt, deployed by the `pages` workflow.
- A Hugging Face dataset (`npm run dataset`) with every style, every example and the benchmark, uploaded by the `huggingface` workflow once `HF_DATASET_REPO` and `HF_TOKEN` are set.

## [1.0.0] - 2026-12-02

### Added

- 30 styles: 24 inspired by well-written companies and 6 brand-free archetypes, each in the same 9-section `WRITING.md` format.
- The shared anti-slop baseline, its public sources and machine-checkable patterns.
- `WRITING.template.md` for contributors.
- The `awesome-writing-styles` CLI with `list`, `add`, `init` and `check`.
- The `writing-style` skill and a Claude Code plugin marketplace entry.
- Scripts to validate styles, generate examples, check for copied text and build `data/styles.json` and `llms.txt`.
- Generated before and after examples for all 30 styles.
- `init` and the examples script run through the Claude Code CLI with your own sign-in when `ANTHROPIC_API_KEY` is not set.
- A phone-sized launch image built from the generated examples.
- Automatic releases: merging a version bump into `main` runs the checks, publishes to npm with trusted publishing and provenance (no npm token), and creates the tag and GitHub Release. `npm run bump` sets the version everywhere, and `tools/scripts/npm-trust.sh` set up the trusted publisher. See `docs/RELEASING.md`.
- README: badges, a before and after example, a quick start, setup for each agent, the CLI and plugin, what each style and the repository contain, and an FAQ.

### Fixed

- README list entries now use full URLs, so `awesome-lint` passes. The validator allows non-CI badges in the header and guide sections around the list, and checks the styles badge count.
