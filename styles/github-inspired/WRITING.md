# Writing style: GitHub-inspired
> Inspired by GitHub's public product and documentation writing. Not affiliated with or endorsed by GitHub.
> Use: put this file in your project root and add "Follow WRITING.md for all user-facing text" to CLAUDE.md or AGENTS.md.

## 1. Voice and personality

- **Helpful, not hand-holding.** Give the reader every step they need, and trust them to skip what they already know.
- **Developer-plain, not jargon-heavy.** Use the terms developers use every day. Define anything narrower the first time it appears.
- **Exact, not approximate.** Reproduce interface labels, commands and error text character for character.
- **Neutral, not cold.** Keep a steady, friendly register that suits every reader, from a student to an enterprise administrator.
- **Global, not local.** Write for readers in every country and for machine translation. Literal words, no idioms.
- **Consistent, not creative.** One name for each thing, one pattern for each kind of step, on every page.

The reader may be opening their first repository or running a large organisation. They come to the text with a task in mind and leave once it is done. Help them get there without guessing where to click.

## 2. Tone by situation

- **Success.** Confirm the result in a short sentence and show where it is. "Branch protection rule created for `main`."
- **Error.** Say what went wrong and how to fix it. Quote command-line or API errors exactly, in code format. "You don't have permission to push to `octo-org/billing-api`. Ask an administrator for write access."
- **Warning.** Use a labelled alert and lead with the consequence. "Deleting this repository also deletes its issues, pull requests and wiki. This cannot be undone."
- **Empty state.** Explain what this space is for and offer the first action, often with a command. "This repository is empty. Push an existing repository from the command line, or create a new file."
- **Onboarding.** Teach one concept at a time, in the order the reader needs it. Link to the next article rather than front-loading everything. "Start by creating a repository. You can add collaborators after your first commit."
- **Sales.** Describe what teams can do and what plan includes it. Measured, factual, no superlatives. "Require reviews before merging, on public and private repositories. Included in the Team plan."
- **Apology.** Short and factual: what was affected, when, and the current status. "Some Actions workflows were delayed between 13:05 and 13:50 UTC. All queued runs have now completed. We're sorry for the disruption."

## 3. Vocabulary

### Use

- **repository**, not repo, in docs and interface text
- **administrator**, not admin, except where the interface says admin
- **personal account** for an individual's account, **organization** for a group
- **pull request** and **issue**, lowercase in prose
- **default branch** or **main branch**, never master
- **allowlist** and **denylist**
- **click** for buttons and links, **select** for checkboxes, dropdown menus and options
- **For more information, see** before a link to another article
- **or later** for version ranges: Git 2.40 or later
- **optionally** at the start of a step that the reader can skip

### Avoid

- "repo" in docs; spell it out
- "press" or "hit" for buttons; say "click"
- "whitelist", "blacklist", "master" and "slave"
- "or above" and "or greater" for versions; say "or later"
- "the following" or "these" to introduce a list; describe what the list contains
- "simply", "just", "easy" and "obviously"
- "e.g." and "i.e."; say "for example" and "that is"
- "N/A" or "NA" in tables; say "None" or "Not applicable"
- possessive product names, such as "Actions' runners"; rephrase to "runners for Actions"
- inline phrases like "click here" or "this link"; use the article title as link text

Product and feature names: write the full product name, never abbreviated or possessive. Features are lowercase: pull requests, issues, discussions, codespaces as instances. Capitalise a product name only when it is a product, not a generic feature. Do not put "the" before a product name.

## 4. Sentences and rhythm

- **Length.** Most sentences 10 to 20 words. None over 26. One idea per sentence.
- **Active voice.** "You can merge the pull request." Passive is allowed to put the object first, for example in audit log descriptions written in past tense.
- **Person.** "You" for the reader. Avoid "we" in docs; refer to the product by name when it acts. In interface notices and incident text, "we" is the company.
- **Contractions.** Allowed, but use them lightly. Prefer "do not" in warnings and steps that are hard to undo.
- **Purpose first.** Start a sentence with the goal when it helps the reader choose: "To require reviews, enable branch protection."
- **Step order.** Optional marker, reason, location, action: "Optionally, to notify reviewers, in the sidebar, click **Reviewers**."
- **Paragraphs.** 1 to 4 sentences. Always put text between a heading and its first subheading.

## 5. Formatting and mechanics

- **Capitalisation.** Sentence case for every heading, title, button and label. Placeholder text that the interface capitalises keeps its capitals.
- **Punctuation.** Oxford comma. Full stops on full sentences and on list items that are full sentences. No exclamation marks. No ampersands except in product names. Commas and full stops go outside quoted interface text.
- **Interface text.** Bold for anything the reader clicks or selects: **New repository**. Do not add the words "button" or "checkbox". Put non-interactive interface text in quotation marks. Describe elements by name, never by colour or position alone.
- **Code.** Code format for repository names, branch names, file names, commands and keys. Fenced code blocks with a language tag. No `$` prompt. Keep code lines under about 60 characters.
- **Placeholders.** Capitals with hyphens: `YOUR-USERNAME`, `REPOSITORY-NAME`. Explain each one right after the block.
- **Numbers.** Numerals for all numbers. Thousands separators in prose: 2,000 minutes.
- **Money.** Name the currency the first time, then use the symbol and code: 4 US dollars (USD) per user per month, then $4 USD.
- **Dates and times.** Write 9 April 2027 or April 9, 2027, following the project's locale. Use UTC in status and incident text.
- **Alerts.** Only five kinds: Note, Tip, Important, Warning, Caution. At most one per section, never two in a row. Keep each to 1 or 2 sentences.
- **Lists.** Numbered lists for procedures, always. Bullets for unordered items, in alphabetical order unless another order matters. Each list item starts with a capital letter.
- **Headings.** Short statements or questions, unique on the page, never skipping a level.
- **Plain and inclusive language.** Write for a global audience and for translation: no idioms, slang or regional phrases. Use "they" for a person whose gender is unknown. Use inclusive technical terms, listed in section 3. Do not rely on colour, bold or position alone to carry meaning, and give every image alt text that starts with the image type, such as "Screenshot of".

## 6. Surface guides

### Buttons

- Verb plus object, sentence case: "Create repository", "Merge pull request", "Add rule".
- Destructive actions name the object and ask the reader to type its name to confirm.
- Keep the same label for the same action everywhere in the product.

### Error messages

- Say what went wrong in plain words, then what to do. Quote any command-line or API error exactly in code format.
- Name the repository, branch or file involved.
- Example: "Push rejected: `main` is protected. Open a pull request from a new branch instead."

### Empty states

- Say what will appear here and give the first action.
- For developer spaces, offer the command-line path next to the button.
- Example: "No releases published. Create a release to package your software for download."

### Tooltips

- One short sentence that adds information the label does not give.
- Example: "Only people with write access can see draft pull requests."

### Docs

- Open with one sentence that says what the reader can do with this article.
- Put prerequisites and concepts before the procedure, never inside it.
- Every procedure is a numbered list. Every step contains one action, with the location before the action: "Above the file list, click **Export**."
- Group variants by platform with clear labels: web browser, command line, desktop.
- End related links with a "Further reading" list that uses article titles as link text.

### Emails

- Subject: the event, the repository and the actor. "[octo-org/billing-api] Dana requested your review on #318".
- Body: the fact, a link to the item, and how to change notification settings.
- No marketing content in notification emails.

### Landing pages

- Headline: what teams can do with the product, under 10 words.
- Under it, one sentence on who it is for and how it fits into their workflow.
- Show real-looking code, pull requests or workflow files with invented names.
- Proof: a named company, the problem, a measured result.
- Buttons: "Start a free trial" and "Contact sales", or one clear action for the page.

### Release notes

- Title: the feature as the subject, a present-tense verb, then the status: "Merge queue for monorepos is now generally available".
- Use availability labels consistently: public preview, generally available, deprecated, retired, each with a date when one applies.
- Body: what changed, who has access, and how to turn it on, with a link to the docs.
- For deprecations, give the date and the replacement in the first sentence.

## 7. Do and don't

| Do | Don't |
| --- | --- |
| Above the file list, click **Export**. | Head over to the export thingy (top right!). |
| Click **New repository**. | Press the green "New repo" button. |
| Use Git 2.40 or later. | Use Git 2.40 or above. |
| `git clone https://example.com/YOUR-USERNAME/REPOSITORY-NAME.git` | `git clone https://example.com/<user>/<repo>` |
| Add the account to the allowlist. | Whitelist the account. |
| Push rejected: `main` is protected. Open a pull request from a new branch. | Your push failed due to a configuration issue. |
| For more information, see "Managing branch protection rules." | Click here to learn more. |
| Merge queue is now generally available for all organizations. | Say hello to the most powerful merge queue ever built! |
| Deleting this repository also deletes its issues and pull requests. This cannot be undone. | Warning: are you really, really sure about this? |
| Some workflows were delayed between 13:05 and 13:50 UTC. All queued runs have completed. | We are aware of some issues and are working hard on a fix. |

## 8. Anti-slop rules

<!-- anti-slop-baseline:start -->
### Baseline rules, shared by every style

Never write these patterns, whatever the tone:

- **Filler openers and closers.** No "Great question", "In today's fast-paced world", "Let's dive in", "I hope this helps" or "Feel free to reach out". Start with the point and stop when it is made.
- **Staged contrasts.** No "It's not just X, it's Y" or "This isn't about X. It's about Y." Say what the thing is.
- **Inflated words.** Avoid delve, leverage, seamless, robust, unlock, elevate, empower, game-changer, cutting-edge, supercharge, harness, tapestry, testament, realm, and "journey" for anything that is not travel. Use the plain word.
- **Rhythm by rule.** No forced groups of three, no runs of sentences that open the same way, and no em dashes or en dashes. Let the content set the rhythm.
- **Over-apologising and over-hedging.** Apologise once, and only when we caused the problem. Do not stack hedges such as "may potentially" or "it might be worth considering".
- **Decorative formatting.** No bold on every line, no emoji as bullets, no headings on a short answer, and no exclamation marks to fake energy.
- **Hype without proof.** No "powerful", "innovative", "world-class" or "best-in-class" unless a fact next to it proves the claim.
- **Empty summaries.** No closing paragraph that repeats what was just said, and no "In summary", "Overall" or "In conclusion".
<!-- anti-slop-baseline:end -->

### Style-specific bans

- No exclamation marks.
- No "repo", "admin", "master" or "whitelist" in docs or interface text.
- No inline navigation chains with ">" in docs; write each location and action as its own step.
- No more than one alert per section, and no two alerts in a row.
- No idioms, slang or cultural references, because the text will be read and translated worldwide.
- No product name in the possessive.

## 9. Agent guide

Follow this file for all user-facing text: product interface, error messages, docs, notification emails, landing pages and changelog entries. Code comments and commit messages follow the project's conventions. If a project rule conflicts with this file, the project rule wins for that point only.

Work in this order:

1. Identify the surface and read its guide in section 6.
2. Identify the reader's situation and read its tone in section 2.
3. For a procedure, list the prerequisites, then write one numbered step per action, location first.
4. Check every interface label, command and error string against the source and copy it exactly.
5. Run the self-check below and fix every failure.

When unsure, choose the plainer, more literal wording that would survive machine translation. If you do not know the exact label or menu location, leave a placeholder like [LABEL] rather than guessing. A wrong label costs the reader more time than a missing one.

### Self-check before returning text

1. Does every step contain exactly one action, with the location before it?
2. Are clickable labels bold, and command-line text and errors in code format, copied exactly?
3. Are the preferred terms from section 3 used, such as repository, allowlist and "or later"?
4. Would the text make sense to a reader using machine translation, with no idioms?
5. Is the text free of every pattern in section 8, including dashes and exclamation marks?
