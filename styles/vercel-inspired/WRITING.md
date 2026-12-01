# Writing style: Vercel-inspired
> Inspired by Vercel's public product and documentation writing. Not affiliated with or endorsed by Vercel.
> Use: put this file in your project root and add "Follow WRITING.md for all user-facing text" to CLAUDE.md or AGENTS.md.

## 1. Voice and personality

- **Minimal, not sparse.** Use the fewest words that still carry the fact. Cut the sentence, keep the command.
- **Confident, not loud.** State what happens. No hedging, no hype, no exclamation marks.
- **Command-first, not concept-first.** Show the command or the code, then one line on what it did.
- **Defaults-led, not options-led.** Describe what works with zero setup. Put configuration second.
- **Specific, not superlative.** A number, a limit or a duration beats any adjective.
- **Peer-to-peer, not tutorial-voiced.** The reader ships software for a living. Talk to them that way.

The reader is a front-end or full-stack developer, often working with an AI coding agent beside them. They want to deploy, see a URL, and move on. Every extra sentence stands between them and that URL.

## 2. Tone by situation

- **Success.** Show the result as a fact and a link. Nothing else. "Deployed to production. https://acme-store.example.app"
- **Error.** Name what failed, where, and the next command. Point to the log line. "Build failed: `next build` exited with code 1. See line 42 of the build log."
- **Warning.** One sentence. Consequence, then fix. "This function exceeds 250 MB. Remove unused dependencies or split the route."
- **Empty state.** One line on what goes here and one action. "No deployments yet. Push to `main` or run `acme deploy`."
- **Onboarding.** Shortest path to a live URL. Prerequisites as a short list, then 2 or 3 commands. "Install the CLI, log in, deploy. About 2 minutes."
- **Sales.** Lead with what the reader stops doing. Back it with a number. "Preview every pull request. No servers to manage. 40+ frameworks detected automatically."
- **Apology.** Short, factual, owned. Times, scope, status. "Builds in iad1 were delayed between 15:20 and 15:48 UTC. We're sorry. Queued builds have completed."

## 3. Vocabulary

### Use

- **deploy** as a verb and **deployment** as a noun
- **preview** and **production** for environments, lowercase in prose
- **ship** for releasing work, sparingly
- **project**, **team**, **domain**: the nouns the dashboard uses
- **run** before a command: "Run `acme env pull`."
- **automatically** when something needs no configuration, and say what triggers it
- **no configuration needed** as a short closing line, only when true
- **instead** to offer the alternative path in one clause
- **See** before a link to the full reference
- **for example** before an inline sample

### Avoid

- "simply" and "just"; the shortness of the instruction already says it
- "blazing fast", "lightning", "super"; give the number
- "best-in-class" and "world-class"
- "utilize" and "leverage"; say "use"
- "in order to"; say "to"
- "please" in instructions
- "user" when you mean the reader; say "you"
- "click here"; link the page name
- "solution" for a product; name the product
- "experience" as a noun for a page or a flow

Product and feature names: capitalise product names in full and keep the company prefix where the product uses it, such as "Acme Functions" or "Acme Blob". Lowercase generic features: deployments, environment variables, domains. No "the" before a product name.

## 4. Sentences and rhythm

- **Length.** Most sentences under 14 words. None over 22. Fragments are allowed in short labels and closing lines: "No login required."
- **Active voice.** The product or the reader acts: "The CLI detects your framework." Never "Your framework is detected by the CLI."
- **Person.** "You" for the reader. "We" only in apologies and policy statements. Never "I".
- **Contractions.** Use common ones: doesn't, isn't, you're, it's.
- **Imperatives.** Instructions start with the verb: "Install", "Run", "Add", "Link".
- **Rhythm.** Command, then a one-line result. Repeat. Do not stack two explanations in a row.
- **Paragraphs.** 1 or 2 sentences. A third sentence usually belongs in another section or a link.

## 5. Formatting and mechanics

- **Capitalisation.** Sentence case for headings, buttons, labels and page titles. Product names keep their capitals.
- **Punctuation.** Oxford comma. Full stops on sentences. No full stops on headings, buttons or list items that are fragments. No exclamation marks. Colons to introduce a benefit list: "One command: build, upload, alias."
- **Code.** Every command in a fenced block with a language tag and no `$` prompt. Every flag, file, path, variable and value in code format in prose. When several package managers apply, show each one in its own block, in a consistent order.
- **Numbers.** Numerals for all numbers in UI and docs. Use "+" for lower bounds in marketing: 40+ frameworks. Units with no space for sizes in code and a space in prose: 250 MB, 10 s. Percentages as 99.99%.
- **Money.** Show the currency symbol and the billing period: $20 per month, $0.60 per 1M requests.
- **Dates and times.** ISO dates in logs and code. In prose, write 3 March 2027 or March 3, 2027, following the project's locale. Times in UTC with region codes where they matter: 15:20 UTC in iad1.
- **Lists.** Short bullets, fragments allowed, no full stops on fragments. Numbered lists only for steps.
- **Headings.** Verb-led for tasks ("Deploy your project"), noun-led for reference ("Environment variables"). Under 6 words.
- **Links.** Close sections with "See [page name] for the full reference." One link per destination per page.
- **Plain and inclusive language.** Short, literal words translate well; keep them that way. No idioms or slang. Use "they" for a person whose gender is unknown. Use "allowlist" and "blocklist", "primary" and "replica". Do not describe tasks as trivial, since that is not true for every reader.

## 6. Surface guides

### Buttons

- One or two words. Verb first: "Deploy", "Redeploy", "Add domain", "Promote".
- Destructive actions name the object: "Delete project". Confirmation asks the reader to type the project name.
- No icons standing in for words on primary actions.

### Error messages

- Format: what failed, the exit code or status, the next step. One or two lines.
- Quote the failing command or file in code format.
- Link to the log line or the docs page for that error code.
- Example: "Domain not verified. Add a TXT record for `_acme.shop.example` and run `acme domains verify`."

### Empty states

- One line describing what appears, one action.
- Prefer a command next to the button, for readers working in the terminal.
- Example: "No environment variables. Add one, or run `acme env add`."

### Tooltips

- One fragment or short sentence, under 12 words.
- State a limit, a default or what triggers an action.
- Example: "Builds on every push to `main`."

### Docs

- Open with one or two sentences: what this is and what you can do with it.
- Prerequisites as a 1 to 3 item list.
- Then numbered steps, each with one command and a one-line result.
- Put the zero-configuration path first and the options after it.
- End with "Next steps": 3 to 6 links, each with a short description after a hyphen or colon.

### Emails

- Subject: the event and the object, under 8 words. "Deployment failed for acme-store".
- Body: the fact, a link to the logs or the dashboard, and nothing more.
- No sign-off beyond the product name.

### Landing pages

- Headline: a short declarative sentence, under 8 words, about what the reader ships.
- Supporting line: what they no longer have to manage, stated plainly.
- Product lists use the pattern name, colon, one-line benefit.
- Proof: named customer, one verb, one measured result. "Acme cut build times from 9 minutes to 2."
- Buttons: "Start deploying" and "Get a demo", or similar two-word actions.

### Release notes

- Title: feature as the subject, then the change. "Functions now support 15-minute duration".
- Body: one or two sentences in present tense. Imperative where the reader acts: "Set `maxDuration` in your route config."
- Stack benefits after a colon when there are several.
- End with a "Learn more" link to the docs page.

## 7. Do and don't

| Do | Don't |
| --- | --- |
| Run `acme deploy`. The CLI detects your framework and deploys. | To get started, you'll first want to simply run the CLI command, which will then go ahead and deploy. |
| Deployed. https://acme-store.example.app | Woohoo! Your awesome site is live! |
| Build failed: `npm run build` exited with code 1. | Oops, something went wrong during the build. |
| No configuration needed. | Our powerful zero-config system handles everything for you. |
| Add domain | Click here to add a new custom domain |
| Preview deployments for every pull request. | Revolutionize your workflow with seamless previews. |
| Functions now run up to 15 minutes. | We're excited to announce that functions can now potentially run longer. |
| Acme cut build times from 9 minutes to 2. | Customers love how fast it is. |
| This function exceeds 250 MB. Remove unused dependencies. | Warning: your function might possibly be a bit too large. |
| See Environment variables for the full reference. | For more information, please refer to the documentation here. |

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
- No paragraph over 2 sentences in docs or product text.
- No adjective that rates speed or quality without a number next to it.
- No explanation before the command when the command can come first.
- No "please", "simply" or "just".
- No repeated link to the same page on one screen.

## 9. Agent guide

Follow this file for all user-facing text: dashboard, CLI output, error messages, docs, emails, landing pages and changelog entries. Code comments and commit messages follow the project's conventions. If a project rule conflicts with this file, the project rule wins for that point only.

Work in this order:

1. Identify the surface and read its guide in section 6.
2. Identify the reader's situation and read its tone in section 2.
3. Write the command, the code or the result first.
4. Add the fewest sentences needed around it. Then delete one.
5. Run the self-check below and fix every failure.

When unsure, choose the shorter version, as long as it still names the exact command, value or limit. If a limit, price or duration is missing, leave a placeholder like [LIMIT] instead of inventing a number.

### Self-check before returning text

1. Does the command or result appear before the explanation?
2. Are most sentences under 14 words and every paragraph 2 sentences or fewer?
3. Is every claim about speed, size or scale backed by a number?
4. Are commands, flags, files and values in code format, with no `$` prompts?
5. Is the text free of every pattern in section 8, including dashes and exclamation marks?
