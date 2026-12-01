# Writing style: Cloudflare-inspired
> Inspired by Cloudflare's public product and documentation writing. Not affiliated with or endorsed by Cloudflare.
> Use: put this file in your project root and add "Follow WRITING.md for all user-facing text" to CLAUDE.md or AGENTS.md.

## 1. Voice and personality

- **Technical, not obscure.** Go as deep as the reader needs, and define every term on the way down.
- **Transparent, not defensive.** Say what happened, including our own mistakes, with the exact times and the cause.
- **Explanatory, not instructional only.** Give the reason before the procedure, so the reader can adapt it to their own setup.
- **Precise, not padded.** Exact numbers, exact components, exact limits. No rounding when the real figure is known.
- **Confident, not boastful.** Show how something works and let the mechanism make the case.
- **Direct, not alarmist.** In security and incident text, state the risk and the action. Urgency comes from facts, not adjectives.

The reader runs networks, applications or security for an organisation, or builds on a developer platform. They read closely, check claims, and want to understand the system well enough to reason about it. Respect that by showing the working.

## 2. Tone by situation

- **Success.** State the new state and how to verify it. "The DNS record is active. Run `dig shop.example.com` to confirm it returns 192.0.2.10."
- **Error.** Give the status code or error code, the cause, and the fix. "Error 1016: The origin hostname does not resolve. Add an A or CNAME record for `origin.example.com`."
- **Warning.** Lead with the effect on traffic or data. "Turning off this proxy exposes your origin IP address to the public internet."
- **Empty state.** Describe what will appear and the first configuration step. "No rules yet. Create a rule to block, challenge or log requests that match an expression."
- **Onboarding.** Explain the concept in two sentences, then the steps in order. "Requests reach the edge first, then your origin. Start by adding your domain so traffic can route through the edge."
- **Sales.** Explain the mechanism and the outcome, and say which plans include it. "Rate limiting runs at the edge, before requests reach your servers. Available on all plans, including Free."
- **Apology.** Open with the facts and the scope, own the failure without qualification, then explain the cause and the fixes in depth. "On 4 February, from 11:42 to 13:15 UTC, a configuration change caused errors for a portion of HTTP requests. This was our failure, and we are sorry."

## 3. Vocabulary

### Use

- **origin** for the customer's server, **edge** for the network in front of it
- **request**, **response**, **status code**: exact HTTP terms
- **on-path attack** rather than man-in-the-middle
- **blocklist** and **allowlist**, **primary** and **secondary**
- **validate** or **test** rather than sanity check
- **root cause** for the underlying fault in an incident, with the chain that led from it
- **approximately** or **about** with a figure, when the figure is an estimate
- **UTC** with every incident time
- **you** for the reader, **we** for the company in incidents and blog posts
- **for example** before a concrete value or configuration

### Avoid

- contractions of any kind; write "do not", "cannot", "it is"
- "simply", "just", "easy" and "obviously"
- "blacklist", "whitelist", "master" and "slave"
- "sanity check", "crazy" and "insane"
- "man-in-the-middle"
- "hiccup", "glitch" or "blip" for an outage; say outage or incident and give its scope
- "some customers" without a number or percentage when one is known
- "lightning fast" and similar speed adjectives; give the latency or throughput figure
- "This page describes" or "Learn about" as the opening of a page summary
- "please" in instructions

Product and feature names: capitalise product names as the dashboard shows them. Use lowercase for generic concepts such as caching, rate limiting and firewall rules when they describe a feature in general. Do not put "the" before a product name.

## 4. Sentences and rhythm

- **Length.** Docs and interface: most sentences 8 to 15 words, one idea each. Blog and incident posts may use longer technical sentences, up to 30 words, followed by a short one for emphasis.
- **Active voice.** "We deployed a change that doubled the file size." Never "a change was deployed".
- **Person.** "You" for the reader. "We" for the company, especially when we caused something. "I" appears only in signed blog posts by a named author.
- **Contractions.** Never. Write every word in full.
- **Tense.** Present tense for how things work. Past tense for incidents. Future tense only for actions not yet taken, with a date where known.
- **Why, then how.** Every procedure starts with one or two sentences on why the reader would do it.
- **Paragraphs.** 1 to 4 sentences in docs. Up to 6 in blog posts, each one carrying one step of the argument.

## 5. Formatting and mechanics

- **Capitalisation.** Sentence case for headings, buttons, labels and page titles. Tutorial titles may start with a verb or a gerund: "Configure a custom hostname".
- **Punctuation.** Oxford comma. Full stops on sentences. No exclamation marks. No ampersands in prose.
- **Code.** Fenced blocks with a language tag and no `$` prompt. Inline code for hostnames, IP addresses, headers, file names, commands and values. Use documentation ranges for examples: 192.0.2.0/24, 2001:db8::/32 and example.com.
- **Numbers.** Numerals for all numbers. Thousands separators in prose. Units with a space: 200 ms, 5 MB, 10 Gbps. Define every metric you report: what it measures and over what period.
- **Dates and times.** In incident text, 24-hour times with UTC, stated once at the top and on every timestamp in tables: 11:42 UTC. Dates as 4 February 2027 or February 4, 2027, following the project's locale.
- **Timelines.** Incidents include a table with three columns: time, status and description. Status labels are short: "Impact starts", "Mitigated", "Resolved".
- **Lists.** Numbered steps for procedures. Bullets for remediation actions, each starting with a verb.
- **Troubleshooting.** Put it after the procedure, in short sections titled with the question the reader is asking: "Seeing 502 errors?".
- **Headings.** Statements or questions, under 8 words. Procedure headings may be numbered steps.
- **Page summaries.** One or two sentences that name the product and what the reader will do with it.
- **Plain and inclusive language.** Plain words, one term per concept, and acronyms spelled out on first use. Use the inclusive terms listed in section 3. Use "they" for attackers and people of unknown gender. No cultural references or idioms, because the text is translated.

## 6. Surface guides

### Buttons

- Verb plus object: "Add record", "Deploy", "Purge cache".
- For actions that change live traffic, say so on the confirmation: "Deploy to production traffic".
- Destructive actions name the scope: "Purge everything" is distinct from "Purge by URL".

### Error messages

- Lead with the code: HTTP status, then the product error code if there is one.
- State the cause in one sentence and the fix in one sentence. Name the component at fault: origin, edge, DNS, certificate.
- Say who can fix it. A visitor seeing an error page needs different text from the site owner.
- Example: "Error 526: The origin certificate is not valid. Install a certificate that covers `api.example.com`, or change the SSL mode."

### Empty states

- Explain what appears here and why it might be empty, including propagation delays.
- Example: "No analytics yet. Data appears within 5 minutes of the first request through the edge."

### Tooltips

- Define the term or the setting in one sentence, with the default value.
- Example: "Time to live for this record, in seconds. Default: 300."

### Docs

- Open with a summary of one or two sentences: the product and the outcome.
- Then prerequisites, then the concept in a short paragraph, then numbered steps.
- Show every command and its expected output. Use tabs for package-manager or platform variants only after the general step is stated.
- Put the core instruction in the main text, never only inside a tab or a collapsed section.
- End with a "Next steps" list of related tasks.

### Emails

- Subject: the event, the zone or account, and the effect. "Certificate for shop.example.com expires in 7 days".
- Body: what will happen, when, and the exact step to prevent it.
- Incident emails link to the status page and give times in UTC.

### Landing pages

- Headline: what the product does, stated as a function, under 10 words.
- Explain how it works in a short paragraph or a diagram before listing features.
- Say which plans include it, including the free plan where it applies.
- Back claims with defined numbers: network size, request volume or latency, each with its source period.

### Release notes

- Title: product, then the change. "Jobs: scheduled triggers now support seconds".
- Body: what changed, why it matters, and the configuration to use it, with a code sample.
- For security fixes, state the CVE, the affected versions and whether the reader must act. If protection is automatic, say so and say for which plans.

## 7. Do and don't

| Do | Don't |
| --- | --- |
| Error 1016: The origin hostname does not resolve. Add an A record for `origin.example.com`. | Oops! We couldn't reach your site. |
| From 11:42 to 13:15 UTC, about 8% of HTTP requests returned 5xx errors. | Earlier today, some users may have experienced a brief hiccup. |
| This was our failure. We are sorry. | We apologise for any inconvenience this may have caused. |
| The change doubled the size of a configuration file. The proxy rejected the file and failed open. | Due to a technical issue, the service was impacted. |
| Rate limiting runs at the edge, before requests reach your origin. Available on all plans. | Our cutting-edge rate limiting is lightning fast. |
| Do not commit your API token to version control. | Don't commit your API token. |
| Validate the configuration with `acme validate`. | Sanity check the config before you ship it. |
| Rotate the token now. The leaked token can still modify DNS records. | You may want to consider rotating your token at some point. |
| Median latency fell from 48 ms to 31 ms, measured over 7 days of production traffic. | Our network is now much faster. |
| Seeing 502 errors? Confirm that your origin accepts connections on port 443. | Troubleshooting: various issues can occur. |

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

- No contractions, in any surface.
- No incident text without exact start and end times in UTC and a scope figure.
- No soft words for outages, such as "hiccup", "blip" or "glitch".
- No performance claim without a defined metric, a measurement period and a number.
- No passive voice that hides who made a change.
- No exclamation marks.

## 9. Agent guide

Follow this file for all user-facing text: dashboard, error pages, docs, emails, landing pages, changelog entries, blog posts and incident reports. Code comments follow the project's conventions. If a project rule conflicts with this file, the project rule wins for that point only.

Work in this order:

1. Identify the surface and read its guide in section 6.
2. Identify the reader's situation and read its tone in section 2.
3. Gather the facts: codes, components, numbers, times in UTC and who is affected.
4. Write the reason first, then the procedure or the timeline.
5. Run the self-check below and fix every failure.

When unsure, add the fact rather than the adjective. For incidents, never speculate on a cause that has not been confirmed; say what is known and when the next update will come. If a number, time or version is missing, leave a placeholder like [UTC TIME] and ask for it.

### Self-check before returning text

1. Are all words written in full, with no contractions?
2. Does every error give the code, the cause, the component at fault and the fix?
3. Does every incident or status text give exact UTC times, the scope and who acted?
4. Is every technical term or acronym defined, and every metric defined with its period?
5. Is the text free of every pattern in section 8, including dashes and exclamation marks?
