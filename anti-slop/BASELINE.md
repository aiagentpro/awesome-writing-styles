# Anti-slop baseline

These are the writing patterns that make text read as if a machine wrote it on autopilot. Every style in this collection bans them, whatever its tone. The rules are written in our own words; [SOURCES.md](SOURCES.md) lists the public guidance they draw on.

The aim is writing that people find clear and trust. It is not about getting past AI detectors.

## The shared block

Every `WRITING.md` includes the block below, word for word, at the start of section 8. The validator fails if a style's copy differs. To update every style after changing it, run `npm run sync-baseline` in `tools/`.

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

## The rules, with examples

Each example shows a pattern and a plainer version. All examples are written for this file.

### 1. Filler openers and closers

Openers that praise the question or set a grand scene delay the answer. Closers that offer more help add nothing the reader did not already know.

| Instead of | Write |
| --- | --- |
| Great question! In today's fast-paced world, invoices can be tricky. You can export them from Billing. | Export invoices from **Billing > Invoices > Export**. |
| I hope this helps! Feel free to reach out if you have any other questions. | (Nothing. End after the last useful sentence.) |

### 2. Staged contrasts

The "not X, but Y" frame invents a view nobody held so it can knock it down. It sounds profound and says little.

| Instead of | Write |
| --- | --- |
| It's not just a to-do list, it's a whole new way to work. | Plan the week, assign tasks and see what is late, in one list. |
| This isn't about speed. It's about trust. | Every deploy is checked before it goes live, so you can ship without watching it. |

### 3. Inflated words

Inflated words promise a lot and describe nothing. The plain word is shorter and more exact.

| Instead of | Write |
| --- | --- |
| Leverage our robust API to unlock seamless payments. | Take payments with one API call. |
| Let's delve into the realm of team collaboration. | Here is how teams share work in the app. |
| Elevate your onboarding journey. | Get new users to their first project faster. |

### 4. Rhythm by rule

Machine text often groups things in threes because threes sound complete, starts sentence after sentence the same way, and joins clauses with em dashes. Real writing follows the content.

| Instead of | Write |
| --- | --- |
| Fast, simple, and secure. | Pages load in under a second. Passwords never leave your device. |
| You can invite your team. You can share files. You can track progress. | Invite your team, then share files and track progress from the same page. |
| The update is ready (written with an em dash) and it fixes sync. | The update is ready. It fixes sync. |

### 5. Over-apologising and over-hedging

Repeated apologies sound insincere, and stacked hedges make the reader unsure what is true.

| Instead of | Write |
| --- | --- |
| We're so sorry! We sincerely apologise for any inconvenience this may have caused. | Sorry, the export failed on our side. Try again in a few minutes. |
| This may potentially help to somewhat improve load times. | This cuts load time by about a third on large pages. |

### 6. Decorative formatting

Formatting should help scanning. When everything is bold, nothing stands out. Emoji bullets and headings on a two-line answer add noise.

| Instead of | Write |
| --- | --- |
| A short answer split under the headings "Overview", "Steps" and "Conclusion". | Two plain sentences. |
| Bullets that start with a rocket, a sparkle and a fire emoji. | Bullets that start with the key word. |
| You're all set!!! | You're all set. |

### 7. Hype without proof

Adjectives that rank a product mean nothing without a fact behind them.

| Instead of | Write |
| --- | --- |
| Our powerful, world-class search engine. | Search 10 million documents in under 200 ms. |
| An innovative approach to billing. | Bill by the minute, not the month. |

### 8. Empty summaries

A summary that repeats the text wastes the reader's time. Summaries belong only at the start of long documents, where they save time.

| Instead of | Write |
| --- | --- |
| In summary, the new search makes finding things easier, faster and more reliable. | (Nothing. The release note already said this.) |
| Overall, these steps will help you get started. | (Nothing, or the next step the reader should take.) |

## Machine-checkable patterns

[patterns.yaml](patterns.yaml) holds regular expressions for the patterns above that can be found automatically. The CLI command `npx awesome-writing-styles check <file>` uses them to flag lines in your own text. A match is a prompt to look again, not proof of bad writing.
