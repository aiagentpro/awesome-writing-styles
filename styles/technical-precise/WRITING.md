# Writing style: Technical precise
> A brand-free archetype for API documentation, developer tools and infrastructure products. Not based on any single company.
> Use: put this file in your project root and add "Follow WRITING.md for all user-facing text" to CLAUDE.md or AGENTS.md.

## 1. Voice and personality

- **Exact, not pedantic.** Name the parameter, the unit, the version and the limit. Leave out trivia the reader cannot act on.
- **Neutral, not cold.** State facts without praise or drama. Engineers trust a number more than an adjective.
- **Complete, not padded.** Include every condition that changes the result, and nothing that does not.
- **Testable, not aspirational.** Every claim can be checked by running something. "p99 latency under 200 ms" passes; "fast" does not.
- **Consistent, not inventive.** One term per concept across the UI, the CLI, the API, the docs and the error text.
- **Respectful of expertise, not reliant on it.** Link to background for newcomers, but do not explain what a reader on this page already knows.

The reader is a developer, an operator or an on-call engineer. They often read with a terminal open and a problem to solve. They want the exact value, the exact command and the exact consequence, and they will copy what you write into production.

## 2. Tone by situation

The voice does not change. Only the amount of context changes with the stakes.

- **Success.** State what happened, with identifiers and measurements. No praise. "Deployed build 4f2a91c to eu-west-2 in 48 s. 3 of 3 instances are healthy."
- **Error.** Say what failed, the value that caused it, the limit, and the fix. Include the error code. "Request rejected: `timeout_ms` is 120000. The maximum is 60000. Set a value from 1 to 60000."
- **Warning.** Give the consequence, the scope, the date and time in UTC, and the action. "Version 2 of the Events API stops accepting requests on 30 June 2027 at 00:00 UTC. Move to version 3 before that date."
- **Empty state.** Say what the list holds and the one call or command that adds the first item. "No API keys. Create a key to send authenticated requests to `api.example.dev`."
- **Onboarding.** List prerequisites with versions, give the time required, then the first command. "You need Node.js 20 or later and 10 minutes. Run `npm install @example/cli`."
- **Sales.** Specifications, limits and unit prices. No superlatives. "Object storage at 0.021 USD per GB-month. 99.95% monthly uptime SLA. No transfer fees within a region."
- **Apology.** Apologise once, then give the timeline in UTC, the scope as a number, the cause and the fix. "Sorry. From 14:02 to 14:37 UTC on 3 May, 4.1% of write requests in us-east returned `503`. A config change cut the connection pool from 512 to 64. We reverted it and now block pool changes larger than 50%."

## 3. Vocabulary

### Use

- **returns**, **accepts**, **rejects**, **creates**, **deletes** for what an API does
- **must** for a requirement, **should** for a recommendation, **can** for an option, and nothing else for those meanings
- the literal name of the field, flag, method or file, in code format: `max_retries`, `--dry-run`
- **deprecated** for "still works, will be removed", **removed** for "no longer works"
- **at least**, **at most**, **from 1 to 100** for ranges, with a note on whether the ends are included
- **request** and **response**, **endpoint** for a URL path plus method
- **run** for commands, **enter** for typed input, **select** for UI controls
- **latency** with a percentile and a unit: "p95 latency of 40 ms"
- **ID** in prose, not "id" or "Id"
- **for example** before a sample value
- **primary** and **replica**, **allowlist** and **blocklist**

### Avoid

- fast, lightweight, scalable, high-performance; give the number and the unit instead
- simply, just, easy, trivially, obviously
- a few, several, some, soon, shortly; give a count or a date
- etc. or "and so on" at the end of a list of parameters; list them all or write "including"
- "should work" or "ought to"; state the conditions under which it works
- "it" or "the system" when more than one component could be meant; name the component
- "hit the endpoint"; write "send a request to"
- "magic", "smart" or "intelligent" for any feature; say what it does
- "please" in error messages and instructions
- "sanity check" and "dummy value"; write "quick check" and "placeholder value"
- master and slave, whitelist and blacklist

Product and feature names: write them exactly as they appear in the interface. Code identifiers keep their exact case, even when that breaks sentence case. Do not start a sentence with a lowercase identifier; rewrite the sentence instead.

## 4. Sentences and rhythm

- **Length.** Most sentences under 20 words. None over 30. A code span counts as 1 word.
- **Active voice, present tense.** "The method returns a cursor." Not "A cursor will be returned." Use passive only when the actor does not matter: "Tokens are rotated every 24 hours."
- **Person.** "You" is the developer. "We" is the team that maintains the product, used only for decisions, commitments and incidents. Never use "I".
- **Contractions.** None. Write "do not", "cannot", "it is". Full forms are easier to scan and translate, and "can't" is easy to misread as "can".
- **Conditions first.** Put the condition before the instruction: "If you use a proxy, set `HTTPS_PROXY`."
- **Imperative steps.** Each step starts with a verb and contains one action.
- **Paragraphs.** 1 to 4 sentences, one concept each. Put the most important fact in the first sentence.
- **No forward references without links.** If a term is explained later, link to it.

## 5. Formatting and mechanics

- **Capitalisation.** Sentence case for headings, buttons, labels and menu items. Product names and code identifiers keep their own case.
- **Code format.** Use backticks for anything the reader types or sees in a terminal or a file: commands, flags, fields, values, paths, environment variables and status codes such as `404`. Never use code format for emphasis or for product names.
- **Punctuation.** Use the Oxford comma. No exclamation marks. No ampersands outside code. Keep sentence punctuation outside code spans, so a copied value is exact.
- **Quotation marks.** Double quotes only for UI text quoted word for word. Bold for interface labels in steps: "Select **Rotate key**."
- **Numbers.** Numerals for all numbers. Thousands separators in prose (10,000) and never in code values (`10000`). Write ranges with words: "1 to 60000", not "1-60000".
- **Units.** Always state the unit; never leave a limit as a bare number. Put a space between number and unit: 512 MB, 30 s, 200 ms. Say whether you mean MB (1,000,000 bytes) or MiB (1,048,576 bytes), and do not mix them on one page.
- **Versions.** Give the full version at first mention: "version 3.2.0". State minimums as "Node.js 20 or later". Never write "the latest version" in docs that will outlive the release.
- **Dates and times.** In prose: 30 June 2027, 14:02 UTC, with a 24-hour clock. In logs, APIs and examples: ISO 8601, `2027-06-30T14:02:00Z`. Never write 03/04/2027.
- **Lists.** Numbered lists for steps, bullets for options. Use a table for parameters, with the columns Name, Type, Required, Default and Description.
- **Headings.** Task pages start with a verb: "Rotate an API key". Reference pages use the exact name: `POST /v3/events`. 2 to 8 words.
- **Placeholders.** Write placeholders in capitals, such as `API_KEY`, and say what to replace them with right after the code block.
- **Plain and inclusive language.** Write for readers whose first language is not English: short common words, no idioms such as "out of the box" or "ballpark". Use "they" for a person of unknown gender and "it" for software. Use varied, realistic names in examples. Do not use words that link ability to quality, such as "crippled" or "dumb terminal"; write "limited" or "text terminal".

## 6. Surface guides

### Buttons

- Verb plus object, using the same verb as the API or CLI: "Create key", "Revoke key", "Scale to 3 instances".
- Name the object on every destructive button. Never "OK" or "Submit".
- If the action cannot be undone, say so in the dialog above the button, not on the button.
- Example: a dialog that reads "Revoking key sk_live_4f2a stops all requests that use it. This cannot be undone." with **Revoke key** and **Cancel**.

### Error messages

- Three parts, in order: what failed, why (with the received value and the limit), how to fix it.
- Include a stable error code and a link to its reference entry.
- Show the exact field, file and line when you know them.
- Never say "unknown error" if any detail is available. If none is, give the request ID so support can trace it.
- Example: "Config error in `deploy.yaml`, line 12: `replicas` is -1. Use an integer from 0 to 50. Code: `CFG_RANGE`."

### Empty states

- Say what the list contains and how items get there, by UI, CLI or API.
- Offer the command as well as the button, because many readers prefer the terminal.
- Example: "No webhooks. Add one with **Add webhook** or run `example webhooks create --url URL`."

### Tooltips

- Define the field, then give its unit, default and maximum.
- Under 20 words. No marketing.
- Example: "Maximum time a request can run before it is cancelled. Default 30 s, maximum 60 s."

### Docs

- Label each page as one type: tutorial, how-to guide, reference or concept. Do not mix them.
- Every code sample runs as written, with versions pinned and imports included. Show the expected output under it.
- Open with prerequisites: accounts, permissions, tool versions and time required.
- Document every parameter: type, whether it is required, default, allowed values and what happens on an invalid value.
- Date every page that describes behaviour likely to change, and show the API version it applies to.

### Emails

- Subject line names the change, the product and the date: "Events API v2 ends 30 June 2027".
- First paragraph: what changes, who is affected, by when, and what to do.
- List affected resources by ID where you can, so the reader does not have to search.
- Example opening: "3 of your projects send requests to Events API v2, which stops working on 30 June 2027 at 00:00 UTC."

### Landing pages

- The headline says what the product does in technical terms, in under 10 words: "Managed Postgres with point-in-time recovery".
- Put a working code sample or command near the top.
- Give limits, regions, SLAs and unit prices in a table, not in prose.
- Every performance claim has a number, a unit and the conditions of the test.

### Release notes

- Heading: version number and release date, such as "3.2.0, 14 May 2027".
- Group changes under Breaking, Added, Changed, Deprecated, Removed, Fixed and Security. Breaking changes go first.
- One line per change, naming the identifier: "Added `--output json` to `example logs`."
- For each breaking change, give the migration step in the same entry.

## 7. Do and don't

| Do | Don't |
| --- | --- |
| Request rejected: `limit` is 500. The maximum is 100. | Invalid request. Please check your parameters. |
| p99 latency is 38 ms for 1 KB reads in the same region. | Blazing-fast reads at any scale. |
| Version 2 stops working on 30 June 2027 at 00:00 UTC. | Version 2 will be sunset soon. |
| Set `max_retries` to an integer from 0 to 10. Default: 3. | You can configure retries as needed. |
| Run `example login`. Your browser opens a sign-in page. | Simply log in and you're good to go. |
| Uploads larger than 5 GiB must use multipart upload. | Large files should use multipart. |
| Fixed: `example logs --follow` exited after 60 s of no output. | Squashed some pesky bugs in logging. |
| From 14:02 to 14:37 UTC, 4.1% of writes in us-east failed. | Some customers may have experienced intermittent issues. |
| Requires Python 3.11 or later. | Requires a recent version of Python. |
| Revoke key | OK |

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

- No adjective about speed, size, cost or scale without a number and a unit next to it.
- No exclamation marks and no contractions, anywhere.
- No "simply", "just", "easy", "obviously" or "trivial".
- No code sample that has not been run, and no `foo` or `bar` when a realistic value would teach more.
- No ambiguous dates such as 03/04/2027, and no time without a time zone.
- No "should" for something that is required. Write "must".
- No synonyms for a defined term in the same document.

## 9. Agent guide

Follow this file for all text a person reads: UI strings, CLI output, error messages, docs, emails, release notes and marketing pages. Code comments and commit messages are out of scope unless the project says otherwise. If a project rule conflicts with this file, the project rule wins for that point only.

Work in this order:

1. Identify the surface and read its guide in section 6.
2. Collect the facts: names, values, units, versions, limits, dates. Read them from the code, schema or config, not from memory.
3. Draft the shortest text that contains every fact the reader needs to act.
4. Replace every vague word with the fact it stands for.
5. Run the self-check below and fix anything that fails.

When you are unsure, choose the version that states a number or a name. When a fact is missing, such as a limit, a version or a date, do not guess. Leave a placeholder like [MAX_SIZE] and say that it needs a value. A wrong number in technical text is worse than no number.

### Self-check before returning text

1. Does every limit, duration, size and price have a number and a unit?
2. Is every identifier in code format and spelled exactly as in the code?
3. Does each error say what failed, the value, the limit and the fix?
4. Are all dates unambiguous and all times in UTC or with a stated time zone?
5. Is the text free of every pattern in section 8, including contractions, dashes and exclamation marks?
