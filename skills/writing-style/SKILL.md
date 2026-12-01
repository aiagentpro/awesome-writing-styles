---
name: writing-style
description: Rewrite or write user-facing text (UI copy, error messages, emails, docs, landing pages, release notes) in a chosen writing style from the awesome-writing-styles collection, such as stripe-inspired, gov-uk-inspired or plain-english, or in the project's own WRITING.md. Use when the user asks to rewrite text "in the style of" a style, to make copy sound less like AI, or to apply WRITING.md to some text.
license: CC0-1.0
---

# Writing style

Rewrite text so it follows one writing style file, a `WRITING.md` with 9 fixed sections: voice, tone by situation, vocabulary, sentences and rhythm, formatting, surface guides, do and don't, anti-slop rules, and an agent guide with a self-check.

## 1. Find the style file

Use the first of these that applies:

1. **The user named a style** (a slug such as `stripe-inspired` or `plain-english`, or a name such as "GOV.UK"):
   - If this skill is installed from the plugin, the file is at `../../styles/<slug>/WRITING.md` relative to this `SKILL.md`. Read it.
   - Otherwise fetch `https://raw.githubusercontent.com/aiagentpro/awesome-writing-styles/main/styles/<slug>/WRITING.md`.
   - If you do not know the slug, read the list at `https://raw.githubusercontent.com/aiagentpro/awesome-writing-styles/main/data/styles.json` (fields: `slug`, `name`, `category`, `descriptor`) and pick the closest match. Tell the user which one you chose.
2. **No style named, and the project has a `WRITING.md`** in its root: use that.
3. **Neither:** ask which style to use, and offer three that fit the text, with their one-line descriptors. If the user just wants it to sound less like AI, use `plain-english`.

Read the whole style file before writing. Do not work from memory of a brand's voice; the file is the source of truth.

## 2. Rewrite

1. Identify the surface (button, error message, empty state, tooltip, docs, email, landing page or release note) and read its rules in section 6 of the style file.
2. Identify the reader's situation (success, error, warning, empty state, onboarding, sales or apology) and read its tone in section 2.
3. Keep every fact, number, name, link and placeholder from the original. Do not add claims, prices, dates or features that were not there. If a fact the style needs is missing, leave a clear placeholder such as `[DATE]` and say so.
4. Write the new version using the vocabulary, sentence and formatting rules in sections 3 to 5.
5. Remove every pattern in section 8, including em dashes and en dashes.
6. Run the 5-point self-check in section 9 of the style file and fix anything that fails.

## 3. Return

- Return the rewritten text first, ready to paste.
- Then, only if useful, up to 3 short bullets on the main changes, such as "Moved the fix to the first sentence".
- For several pieces of text, keep the original order and label each one.
- Do not explain the style or praise the result.

## Optional check

If Node.js is available, `npx awesome-writing-styles check <file> --style <slug>` flags remaining AI-sounding patterns and words from the style's Avoid list, with line numbers. Treat a match as a prompt to look again.

## Notes

- Brand styles are named `<brand>-inspired`. They describe publicly observable writing patterns and are not affiliated with or endorsed by the brands. Never tell the user the output is "official" copy from that company.
- Code, commands and quoted interface labels stay exactly as they are.
