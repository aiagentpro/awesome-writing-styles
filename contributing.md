# Contribution guidelines

Thank you for helping. This list is curated, so every style is researched, written in our own words and checked before it is merged. Please read the [Code of Conduct](CODE_OF_CONDUCT.md) and the [brand policy](BRAND-POLICY.md) first.

## Ways to contribute

- **Request a style:** open a **Request a style** issue with the brand and two public pages that show its writing.
- **Add a style:** follow the steps below and open a pull request.
- **Submit an official style for your company:** use the **Submit an official style** issue form. See [BRAND-POLICY.md](BRAND-POLICY.md#official-styles).
- **Improve a style:** make a file more accurate or more useful, and show before and after evidence in the pull request.
- **Add a link:** suggest a public style guide, writing tool or reading for the resource sections. See [Add a link](#add-a-link).
- **Improve the tools:** the CLI and scripts live in [`tools/`](tools/).

## Add a style

1. Pick a slug. Brand styles are `<brand>-inspired` in lowercase with hyphens, for example `gov-uk-inspired`. Brand-free archetypes use a plain descriptive slug, for example `plain-english`.
2. Create `styles/<slug>/` and copy [`WRITING.template.md`](WRITING.template.md) into it as `WRITING.md`.
3. Fill in all 9 sections in order. The template explains what goes in each one.
4. Add `styles/<slug>/meta.yaml`. Copy the shape from any existing style and list at least two public pages you studied under `references`.
5. Add the style to the right category in [README.md](README.md), at the bottom of the category, in the form `- [Name](https://github.com/aiagentpro/awesome-writing-styles/blob/main/styles/<slug>/WRITING.md) - Description.` Use the full URL: awesome-lint rejects relative links in list items. If the total number of styles changes, update the `styles` badge at the top too. Add the same entry to [README.zh-CN.md](README.zh-CN.md) and [README.ja.md](README.ja.md) under the matching category. A translated description is welcome; if you cannot write one, use the English descriptor and a maintainer will translate it. The validator fails if a translation is missing a style.
6. Run the checks (see below) and open a pull request.

A maintainer adds the `regenerate-examples` label, which generates `examples.md` for your style from the [6 standard prompts](prompts/standard-prompts.yaml).

## Rules for every style

- **Your own words.** Never copy a sentence from a brand's site, product or guide. Describe the pattern and write a fresh example. The `copycheck` workflow flags any sentence of 12 or more words that matches a page in `references`.
- **150 to 400 lines**, so the file fits easily in an agent's context.
- **No em dashes or en dashes** anywhere. Use a comma, a full stop, or a plain hyphen.
- **The anti-slop baseline block** in section 8 must match [`anti-slop/BASELINE.md`](anti-slop/BASELINE.md) exactly. Add style-specific bans below it.
- **Plain and inclusive language guidance** in every style, whatever its tone.
- **Leave a style out** if it cannot be described well from public writing. Curation matters more than count.

## Add a link

The Public Style Guides, Writing Tools and Further Reading sections link to resources outside this repository. A link belongs there if it is:

- Free to read, or a book with a public page.
- Maintained: no archived repositories and no pages that redirect somewhere else.
- About writing for products, docs or interfaces, not general writing advice.

Use the format `- [Name](https://...) - Description.`, add the entry in alphabetical order, and write the description in your own words. Add the same link to `README.zh-CN.md` and `README.ja.md`. If you cannot translate the description, use the English one and say so in the pull request.

## Run the checks

You need Node.js 20 or later.

```sh
cd tools
npm ci
npm run validate          # format, rules, meta.yaml and README checks
npm test                  # tool tests
npm run build-data        # regenerate data/styles.json, llms.txt, GALLERY.md and the README gallery blocks
```

`npm run ci` runs everything that CI runs.

Maintainers release the CLI as described in [docs/RELEASING.md](docs/RELEASING.md).

## Commits and pull requests

- Use [Conventional Commits](https://www.conventionalcommits.org/), for example `feat: add monzo-inspired style` or `fix: correct date format in gov-uk-inspired`.
- Sign off each commit (`git commit -s`) to confirm you wrote it or have the right to submit it, under the [Developer Certificate of Origin](https://developercertificate.org/).
- Keep one style, or one change, per pull request.
- Every new style needs one maintainer approval and a passing `copycheck`.

## Licence of contributions

By contributing, you agree that style files, the list and other content are released under [CC0 1.0](LICENSE), and code inside `tools/` under the [MIT licence](tools/LICENSE).
