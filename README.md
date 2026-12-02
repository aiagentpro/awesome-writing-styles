# Awesome Writing Styles [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

> Drop-in WRITING.md files that make AI coding agents write like well-written companies instead of like AI.

[![npm version](https://img.shields.io/npm/v/awesome-writing-styles?logo=npm&color=cb3837)](https://www.npmjs.com/package/awesome-writing-styles) [![npm downloads](https://img.shields.io/npm/dm/awesome-writing-styles?logo=npm&label=downloads)](https://npmtrends.com/awesome-writing-styles) [![Styles](https://img.shields.io/badge/styles-30-2ea44f)](data/styles.json) [![Claude Code plugin](https://img.shields.io/badge/Claude_Code-plugin-D97757?logo=claude&logoColor=white)](#claude-code-plugin) [![Works with](https://img.shields.io/badge/works_with-Codex_%C2%B7_Cursor_%C2%B7_Copilot_%C2%B7_Gemini-555)](#agent-setup) [![Content licence: CC0 1.0](https://img.shields.io/badge/content-CC0_1.0-lightgrey)](LICENSE) [![CLI licence: MIT](https://img.shields.io/badge/CLI-MIT-blue)](tools/LICENSE) [![OpenSSF Scorecard](https://api.scorecard.dev/projects/github.com/aiagentpro/awesome-writing-styles/badge)](https://scorecard.dev/viewer/?uri=github.com/aiagentpro/awesome-writing-styles) [![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen)](#contributing) [![GitHub stars](https://img.shields.io/github/stars/aiagentpro/awesome-writing-styles?style=social)](https://github.com/aiagentpro/awesome-writing-styles/stargazers)

Ask an AI agent for a pricing headline and you get "Simple, transparent pricing that grows with you". Give it a `WRITING.md` and you get copy with a point of view. This repository holds 30 of those files: 24 inspired by companies known for their writing and 6 brand-free archetypes. Each one is a single Markdown file that tells Claude Code, Codex, Cursor or any other agent how to write every button, error message, email, doc and landing page in your product.

<table>
<tr>
<th>Same prompt, no style file</th>
<th><a href="https://github.com/aiagentpro/awesome-writing-styles/blob/main/styles/stripe-inspired/examples.md">Stripe-inspired</a></th>
<th><a href="https://github.com/aiagentpro/awesome-writing-styles/blob/main/styles/37signals-inspired/examples.md">37signals-inspired</a></th>
<th><a href="https://github.com/aiagentpro/awesome-writing-styles/blob/main/styles/gov-uk-inspired/examples.md">GOV.UK-inspired</a></th>
</tr>
<tr valign="top">
<td><b>Simple, transparent pricing that grows with you</b><br>Start free, upgrade when you're ready. No hidden fees, no long-term contracts. Just the tools you need at a price that makes sense.</td>
<td><b>Pricing based on the payments you process.</b><br>[RATE] plus [FIXED FEE] per successful charge, with [NUMBER] currencies supported in one integration.</td>
<td><b>One price. Everyone's in.</b><br>[PRICE] a month for your whole company. No per-seat fees, no contracts, and your 40th person costs the same as your 4th: nothing.</td>
<td><b>Check what you'll pay for [SERVICE NAME]</b><br>See the price of each plan, what each plan includes and how to pay.</td>
</tr>
</table>

<sub>Prompt: "Write the headline and subheadline for a pricing page". Same model, output unedited. Every style has before and after examples for the same 6 prompts.</sub>

Install a style in one command:

```sh
npx awesome-writing-styles add plain-english
```

This copies the style into your project and tells your agent to follow it. The styles are listed below, by category.

## Contents

- [Quick start](#quick-start)
- [Developer and API](#developer-and-api)
- [Plain Language and Public Service](#plain-language-and-public-service)
- [Consumer and Playful](#consumer-and-playful)
- [Premium and Minimal](#premium-and-minimal)
- [Enterprise and B2B](#enterprise-and-b2b)
- [Editorial and Bold](#editorial-and-bold)
- [Brand-Free Archetypes](#brand-free-archetypes)
- [How to use](#how-to-use)
- [What is in a style](#what-is-in-a-style)
- [What is in this repository](#what-is-in-this-repository)
- [FAQ](#faq)

## Quick start

Pick a style from the list below, then use whichever of these fits how you work. Each one ends with the same result: a `WRITING.md` in your project root and one line in your agent's instructions that points to it.

| Way                | Command                                                                                                                         | Best for                                           |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| CLI                | `npx awesome-writing-styles add stripe-inspired`                                                                                | Any project. Shows a diff and asks before writing. |
| Copy the file      | `curl -o WRITING.md https://raw.githubusercontent.com/aiagentpro/awesome-writing-styles/main/styles/stripe-inspired/WRITING.md` | No Node.js, or you want to read it first.          |
| Claude Code plugin | `/plugin marketplace add aiagentpro/awesome-writing-styles`                                                                     | Rewriting text on demand in any style.             |
| Your own site      | `npx awesome-writing-styles init https://your-site.com`                                                                         | A style based on how your company already writes.  |

If you copy the file by hand, add this line to `CLAUDE.md`, `AGENTS.md` or your agent's equivalent:

```text
Follow WRITING.md for all user-facing text.
```

Then ask your agent for copy as you normally would. To check text you already have, run `npx awesome-writing-styles check README.md --style stripe-inspired`, which flags AI-sounding patterns and the style's banned words with line numbers.

## Developer and API

- [Stripe-inspired](https://github.com/aiagentpro/awesome-writing-styles/blob/main/styles/stripe-inspired/WRITING.md) - Precise, calm and example-first, with exact objects, amounts and fixes for developers who handle money.
- [Twilio-inspired](https://github.com/aiagentpro/awesome-writing-styles/blob/main/styles/twilio-inspired/WRITING.md) - Friendly step-by-step docs that list prerequisites, show each result and never skip a step.
- [Vercel-inspired](https://github.com/aiagentpro/awesome-writing-styles/blob/main/styles/vercel-inspired/WRITING.md) - Minimal and confident, command first, with numbers in place of adjectives.
- [Linear-inspired](https://github.com/aiagentpro/awesome-writing-styles/blob/main/styles/linear-inspired/WRITING.md) - Terse and opinionated, with short claims, clear recommendations and changelogs that name every fix.
- [GitHub-inspired](https://github.com/aiagentpro/awesome-writing-styles/blob/main/styles/github-inspired/WRITING.md) - Helpful, developer-plain docs with exact labels, one action per step and words that translate well.
- [Cloudflare-inspired](https://github.com/aiagentpro/awesome-writing-styles/blob/main/styles/cloudflare-inspired/WRITING.md) - Technical and transparent, explaining why before how, with exact UTC times and causes when things break.

## Plain Language and Public Service

- [GOV.UK-inspired](https://github.com/aiagentpro/awesome-writing-styles/blob/main/styles/gov-uk-inspired/WRITING.md) - Public service plain English with strict formats for dates, forms, errors and start pages, built on user needs.
- [Monzo-inspired](https://github.com/aiagentpro/awesome-writing-styles/blob/main/styles/monzo-inspired/WRITING.md) - Warm, human banking talk that leads with what it means for your money and keeps jokes away from bad news.
- [Wise-inspired](https://github.com/aiagentpro/awesome-writing-styles/blob/main/styles/wise-inspired/WRITING.md) - Transparent money writing that shows the fee, the rate, what arrives and when, for readers in any country.
- [NHS-inspired](https://github.com/aiagentpro/awesome-writing-styles/blob/main/styles/nhs-inspired/WRITING.md) - Clear, reassuring health writing in everyday words, with urgent help impossible to miss.

## Consumer and Playful

- [Duolingo-inspired](https://github.com/aiagentpro/awesome-writing-styles/blob/main/styles/duolingo-inspired/WRITING.md) - Playful, encouraging coaching that cheers real progress with numbers and keeps jokes out of errors and money.
- [Mailchimp-inspired](https://github.com/aiagentpro/awesome-writing-styles/blob/main/styles/mailchimp-inspired/WRITING.md) - Friendly, plainspoken help for small businesses, with dry humour that stays out of errors and billing.
- [Slack-inspired](https://github.com/aiagentpro/awesome-writing-styles/blob/main/styles/slack-inspired/WRITING.md) - Warm, workplace-casual writing that talks to one teammate at a time and puts clarity before cleverness.
- [Spotify-inspired](https://github.com/aiagentpro/awesome-writing-styles/blob/main/styles/spotify-inspired/WRITING.md) - Short, cultural lines about the listener, with plain and exact support and billing text.
- [Headspace-inspired](https://github.com/aiagentpro/awesome-writing-styles/blob/main/styles/headspace-inspired/WRITING.md) - Calm, kind writing that normalises hard feelings, invites without pressure and keeps health claims honest.

## Premium and Minimal

- [Apple-inspired](https://github.com/aiagentpro/awesome-writing-styles/blob/main/styles/apple-inspired/WRITING.md) - Short, benefit-led copy with quiet confidence, plain interface labels and footnoted claims.
- [Airbnb-inspired](https://github.com/aiagentpro/awesome-writing-styles/blob/main/styles/airbnb-inspired/WRITING.md) - Welcoming, host-like writing about people and places, with specific reassurance and clear prices.
- [Notion-inspired](https://github.com/aiagentpro/awesome-writing-styles/blob/main/styles/notion-inspired/WRITING.md) - Clear, crafted writing that defines each building block plainly and shows it doing real work.

## Enterprise and B2B

- [Atlassian-inspired](https://github.com/aiagentpro/awesome-writing-styles/blob/main/styles/atlassian-inspired/WRITING.md) - Practical, team-focused writing that always gives a next step and adjusts to how experienced the reader is.
- [Shopify-inspired](https://github.com/aiagentpro/awesome-writing-styles/blob/main/styles/shopify-inspired/WRITING.md) - Merchant-first, encouraging writing that explains what each task means for the business.
- [Microsoft-inspired](https://github.com/aiagentpro/awesome-writing-styles/blob/main/styles/microsoft-inspired/WRITING.md) - Inclusive, direct writing that puts the point first, starts with verbs and works for a global audience.

## Editorial and Bold

- [Patagonia-inspired](https://github.com/aiagentpro/awesome-writing-styles/blob/main/styles/patagonia-inspired/WRITING.md) - Plain, values-led writing that backs every claim with a number, admits its own impact and offers repair first.
- [37signals-inspired](https://github.com/aiagentpro/awesome-writing-styles/blob/main/styles/37signals-inspired/WRITING.md) - Blunt, opinionated and calm, with the point in the first line, flat prices and no corporate cushioning.
- [Economist-inspired](https://github.com/aiagentpro/awesome-writing-styles/blob/main/styles/economist-inspired/WRITING.md) - Concise, precise and argued, with claim-led headlines, exact figures and a dry final twist.

## Brand-Free Archetypes

- [Plain English](https://github.com/aiagentpro/awesome-writing-styles/blob/main/styles/plain-english/WRITING.md) - Everyday words and short sentences that anyone can act on after one read.
- [Technical precise](https://github.com/aiagentpro/awesome-writing-styles/blob/main/styles/technical-precise/WRITING.md) - Exact names, units, versions and limits for API docs, developer tools and infrastructure.
- [Friendly casual](https://github.com/aiagentpro/awesome-writing-styles/blob/main/styles/friendly-casual/WRITING.md) - Warm, conversational text for consumer apps and small businesses, kept plain wherever money or errors are involved.
- [Luxury understated](https://github.com/aiagentpro/awesome-writing-styles/blob/main/styles/luxury-understated/WRITING.md) - Restrained, exact prose for premium goods and services that lets material, craft and price speak.
- [Playful](https://github.com/aiagentpro/awesome-writing-styles/blob/main/styles/playful/WRITING.md) - Humour for games, learning and social apps, with strict rules on where jokes never go.
- [Regulated and compliant](https://github.com/aiagentpro/awesome-writing-styles/blob/main/styles/regulated-compliant/WRITING.md) - Clear, balanced text for finance and health, careful with claims, costs, risks and required disclosures.

## How to use

### Agent setup

Every style is plain Markdown, so it works with any tool that reads project instructions. Put `WRITING.md` in your project root and point to it from the file your tool reads:

| Tool                              | Instructions file                     | What to add                                   |
| --------------------------------- | ------------------------------------- | --------------------------------------------- |
| Claude Code                       | `CLAUDE.md`                           | `Follow WRITING.md for all user-facing text.` |
| OpenAI Codex                      | `AGENTS.md`                           | `Follow WRITING.md for all user-facing text.` |
| Cursor                            | `AGENTS.md` or `.cursor/rules/`       | `Follow WRITING.md for all user-facing text.` |
| GitHub Copilot                    | `.github/copilot-instructions.md`     | `Follow WRITING.md for all user-facing text.` |
| Gemini CLI                        | `GEMINI.md`                           | `Follow WRITING.md for all user-facing text.` |
| Windsurf                          | `.windsurf/rules/`                    | `Follow WRITING.md for all user-facing text.` |
| ChatGPT, Claude.ai or an API call | Project instructions or system prompt | Paste the whole `WRITING.md`.                 |

`npx awesome-writing-styles add <slug>` writes the line to both `CLAUDE.md` and `AGENTS.md` for you, creating them if needed.

### Command line tool

The CLI needs Node.js 20 or later and nothing else. Every command that writes files shows a diff first, and `--dry-run` writes nothing.

```sh
npx awesome-writing-styles list                                   # every style, by category
npx awesome-writing-styles add <slug> [--dir <path>] [--yes]      # install a style
npx awesome-writing-styles init <url> [--name <name>] [--force]   # write a style from your own site
npx awesome-writing-styles check <file> [--style <slug>] [--json] # flag AI-sounding patterns
```

`init` reads up to 20 pages of a public website and writes a `WRITING.md` in the same 9-section format. It uses `ANTHROPIC_API_KEY` if it is set, and otherwise runs the Claude Code CLI with your existing sign-in. See the [CLI README](tools/README.md) and [.env.example](tools/.env.example) for every setting.

### Claude Code plugin

The plugin adds a `writing-style` skill that rewrites any text in a chosen style, or in your project's own `WRITING.md`.

```text
/plugin marketplace add aiagentpro/awesome-writing-styles
/plugin install awesome-writing-styles@awesome-writing-styles
```

Then ask in plain words, for example "Rewrite this error message in the gov-uk-inspired style" or "Make this release note sound less like AI". The skill keeps every fact, number and link from your original.

### For tool builders

Two generated files make the collection easy to read by machine. [`data/styles.json`](https://raw.githubusercontent.com/aiagentpro/awesome-writing-styles/main/data/styles.json) lists every style with its slug, name, category and one-line description. [`llms.txt`](https://raw.githubusercontent.com/aiagentpro/awesome-writing-styles/main/llms.txt) gives the same list with raw links, for agents that fetch it directly. Each style is also available at a stable raw URL: `https://raw.githubusercontent.com/aiagentpro/awesome-writing-styles/main/styles/<slug>/WRITING.md`.

## What is in a style

Every style folder has the same three files, so you can compare styles or switch between them without surprises.

| File          | What it is                                                                                                                    |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `WRITING.md`  | The style itself, 150 to 400 lines. This is the file your agent reads.                                                        |
| `examples.md` | Before and after text for the [6 standard prompts](prompts/standard-prompts.yaml): the same model with and without the style. |
| `meta.yaml`   | The name, category, one-line description and the public pages the style was based on.                                         |

Every `WRITING.md` has the same 9 sections, in this order:

| Section                     | What it tells the agent                                                                             |
| --------------------------- | --------------------------------------------------------------------------------------------------- |
| 1. Voice and personality    | Who is speaking and to whom.                                                                        |
| 2. Tone by situation        | How the voice changes for success, errors, warnings, empty states, onboarding, sales and apologies. |
| 3. Vocabulary               | Words to use, words to avoid and how to write product names.                                        |
| 4. Sentences and rhythm     | Sentence length, voice and structure.                                                               |
| 5. Formatting and mechanics | Capitals, numbers, dates, punctuation and lists.                                                    |
| 6. Surface guides           | Rules for buttons, errors, empty states, tooltips, docs, emails, landing pages and release notes.   |
| 7. Do and don't             | Paired examples, written fresh for this repository.                                                 |
| 8. Anti-slop rules          | The shared [anti-slop baseline](anti-slop/BASELINE.md), plus bans specific to the style.            |
| 9. Agent guide              | Step-by-step instructions and a self-check the agent runs before it answers.                        |

The anti-slop baseline is the same in every style. It bans the patterns that make text read as machine-written on autopilot, such as "Let's dive in", "It's not just X, it's Y", inflated words like "seamless" and "leverage", and em dashes.

## What is in this repository

```text
styles/<slug>/          30 styles: WRITING.md, examples.md and meta.yaml in each
anti-slop/              The shared baseline, its public sources and machine-checkable patterns
WRITING.template.md     The 9-section template for writing a new style
prompts/                The 6 standard prompts used to generate every examples.md
skills/writing-style/   The Claude Code skill behind the plugin
.claude-plugin/         Plugin and marketplace manifests for Claude Code
data/styles.json        Generated index of every style
llms.txt                Generated list for agents and LLM tools
tools/                  The CLI and the scripts that validate, build and test the collection
docs/BLIND-TEST.md      How we test whether people prefer styled text
```

## FAQ

<details>
<summary><b>Why not just tell the model to "write like Stripe"?</b></summary>

A model's memory of a brand voice is vague, and it drifts back to generic copy within a few replies. A style file gives it concrete rules: which words to use and avoid, how to write an error compared with a sales page, and a self-check to run before it answers. The result is the same on every run, and your team can review and change the rules in a pull request.

</details>

<details>
<summary><b>Are these the companies' official guidelines?</b></summary>

No. Styles named "-inspired" describe publicly observable writing patterns, in our own words. They are not affiliated with or endorsed by the companies they name. Companies can [submit an official style](https://github.com/aiagentpro/awesome-writing-styles/issues/new?template=official-style.yml). The [footnotes](#footnotes) link to the brand policy.

</details>

<details>
<summary><b>Can I change a style or mix two?</b></summary>

Yes. Once it is in your project, `WRITING.md` is your file. Edit the vocabulary, add your product names or take sections from another style. To start from your own website instead, run `npx awesome-writing-styles init <url>`.

</details>

<details>
<summary><b>Can I use these in commercial products?</b></summary>

Yes. The style files and everything outside `tools/` are released under CC0 1.0, so you can use, change and ship them without credit. The CLI and scripts in `tools/` are MIT licensed. Both licences are linked from the badges at the top.

</details>

<details>
<summary><b>Does it make text pass AI detectors?</b></summary>

That is not the goal. The aim is writing that people find clear and trust. The [blind test method](docs/BLIND-TEST.md) explains how we measure whether people prefer the styled text.

</details>

## Contributing

Contributions are welcome. You can [request a style](https://github.com/aiagentpro/awesome-writing-styles/issues/new?template=request-style.yml), add one from the [template](WRITING.template.md), or improve the tools. Read the [contribution guidelines](contributing.md) first. Every new style is checked for format, copied text and the anti-slop baseline before it is merged.

## Footnotes

We do not claim ownership of any company's voice. These files describe publicly observable writing patterns for educational purposes. Styles named "-inspired" are not affiliated with or endorsed by the companies they name. See the [brand policy](BRAND-POLICY.md) for naming rules and takedown requests.
