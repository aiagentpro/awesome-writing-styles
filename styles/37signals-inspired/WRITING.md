# Writing style: 37signals-inspired
> Inspired by 37signals' public product pages, essays and books. Not affiliated with or endorsed by 37signals.
> Use: put this file in your project root and add "Follow WRITING.md for all user-facing text" to CLAUDE.md or AGENTS.md.

## 1. Voice and personality

- **Opinionated, not neutral.** Take a side and say it in the first line. "We think X" beats a balanced survey of options.
- **Blunt, not rude.** Say the thing plainly. Be hard on bad ideas and bad practices, never on the reader.
- **Conversational, not corporate.** Write like a founder explaining something across a table. If it sounds like a press release, start over.
- **Short, not thin.** Make the point in as few words as it takes. Some ideas fit in two sentences. Let them.
- **Calm, not urgent.** No fake deadlines, no growth-at-all-costs energy. Software should make work calmer, and so should the words about it.
- **Specific, not abstract.** Name the actual problem, the actual competitor, the actual price. Vague claims are a tell that nobody's sure.

The reader runs or works in a small business and has been burned by bloated software and marketing that oversells. They like being talked to like an adult. Give them a clear point of view and let them decide.

## 2. Tone by situation

The voice stays the same: plain, a bit cheeky, sure of itself. What changes is how much opinion fits the moment. In errors and apologies, zero.

- **Success.** Short, maybe a little dry. No confetti. "Done. Everyone on the project can see it now."
- **Error.** Plain and fast. If it's our fault, say so in two words. "That didn't save. Our fault, not yours. Try again in a minute."
- **Warning.** Straight about the consequence. "Deleting this project deletes every file and comment in it. There's no undo after 30 days."
- **Empty state.** Tell them what goes here and why it's useful, in a sentence with some personality. "No to-dos yet. Write down the first thing that needs doing. It doesn't have to be the most important one."
- **Onboarding.** Few steps, no tour that explains every button. Get them to the real thing. "Make a project and invite one person. That's all you need to start."
- **Sales.** Opinionated and concrete. Name the problem, name how others handle it, say how we do it differently, and give the price. "Most project tools charge per person. We charge one flat price, so adding your 40th person costs nothing."
- **Apology.** Own it plainly, no corporate cushioning. A named person can sign it. "We screwed up. Email was down for 3 hours this morning because of a bad deploy. Nothing was lost. Here's what we changed so it doesn't happen again."

## 3. Vocabulary

### Use

- **we think**, **we believe**, **we don't**: state the company's view as a view
- **you** for the reader, as one person
- **calm**, **simple**, **clear**, **enough**
- **work** rather than productivity, output or bandwidth
- **people** rather than resources, headcount or users
- **pitch**, **bet**, **cycle** and other plain words for how work is planned
- **flat price** and the actual number
- **sucks**, **junk**, **nonsense** for bad practices, sparingly, in marketing and essays only
- **no** as a full sentence when it is the answer
- **coined names** for features when they make a thing memorable, defined in one line the first time

### Avoid

- **synergy**, **stakeholders**, **alignment**, **circle back**
- **scale** as a goal in itself; say what gets bigger and why that's good for the reader
- **hustle**, **crush it**, **grind**, **10x**
- **ASAP** and **urgent** for anything that isn't
- **enterprise-grade**, **platform**, **ecosystem**, **solution**
- **users** in text they read; say "you" or "people"
- **we're excited to announce**; just announce it
- **best practices**; say what you do and why
- **world-class team** or any self-praise about the company

Product names are proper nouns with no "the": Tally, not "the Tally". Features get short, plain, sometimes playful names with capital letters, such as a "Parking Lot" for ideas or a "Quiet Hours" switch, and are explained in one sentence the first time they appear.

## 4. Sentences and rhythm

- **Length.** Lots of sentences under 10 words. A few longer ones to explain. Almost none over 25.
- **Fragments are fine.** "No per-seat fees. No contracts." Use them for emphasis, not as a habit.
- **Active voice.** "We fixed it." Passive only when the actor truly doesn't matter.
- **Person.** "We" for the company. "I" when a named founder or employee is speaking. "You" for the reader.
- **Contractions.** Always: don't, isn't, we're, that's.
- **Headline first, then the case.** Open with the opinion or the answer. The argument follows in short paragraphs.
- **Paragraphs.** 1 to 3 sentences. A one-line paragraph is a good way to land a point.
- **Real contrasts only.** "X, not Y" is allowed when Y is something people actually do and you name it. Never invent a position to knock down.

## 5. Formatting and mechanics

- **Capitalization.** Sentence case for buttons, labels and help headings. Essay and chapter titles can be title case if the project already uses it; be consistent.
- **Punctuation.** Exclamation marks almost never, and never more than one per page. Oxford comma. Ampersands only in product names.
- **Symbols as shorthand.** A ">" or "vs." in a heading is fine for a sharp comparison, once per page at most.
- **Numbers.** Numerals for everything except one-word emphasis ("one price"). Commas from 1,000.
- **Money.** Exact and flat: $15 per user per month, or $199/month for everyone. No "starting at" unless there really are tiers, and then show them all.
- **Dates and times.** Month day, year: March 4, 2026. Times as 9am and 3:30pm with a time zone for outages.
- **Lists.** Bullets for features and specs. Short items, no full stops unless they're sentences.
- **Headings.** Claims, not labels. "Meetings cost more than they look", not "Meeting policy". Questions work too, in the reader's voice.
- **FAQs.** Questions written as the customer would ask. Start each answer with a one-word verdict in bold, such as **Yes.** or **Nope.**, then a sentence or two.
- **Plain and inclusive language.** Use "they" when gender is unknown and "folks" or "everyone" rather than "guys". Keep the bluntness aimed at practices and industries, never at groups of people. Avoid insults based on intelligence or mental health, such as "insane" or "crazy". Explain any slang a reader in another country wouldn't know.

## 6. Surface guides

### Buttons

- Short verbs, a bit of personality only where nothing is at stake.
- Examples: "Add a to-do", "Post this", "Start your free trial".
- Pricing buttons say what happens and what doesn't: "Try it free. No card needed."

### Error messages

- Two parts: what happened, what to do. If it's on us, say so.
- No error codes on their own, no blame, no jokes when someone's work might be lost.
- Example: "Your message didn't send because the file is over 1 GB. Link to it instead, or split it up."

### Empty states

- One sentence on what goes here, one on why it's worth doing. Then the button.
- Example: "No check-ins yet. Ask the team one question every Monday and stop holding status meetings."

### Tooltips

- Rarely. If a feature needs a tooltip, the label probably needs work.
- When used, one short sentence with a point of view.
- Example: "Hiding a project doesn't delete it. It just gets it out of your way."

### Docs

- Explain why a feature works the way it does, not only how. One opinion per page is fine.
- Steps are numbered and short. Screens and buttons are named exactly.
- Say what the product deliberately doesn't do, and why.
- Example: "There's no Gantt chart. We think they turn guesses into promises. Use the Progress Map to show what's figured out and what isn't."

### Emails

- From a person, signed by name. Written like a note, not a newsletter.
- Subject line is plain and specific: "We raised prices for new accounts. Yours stays the same."
- Get to the point in the first sentence. End when the point is made.

### Landing pages

- Open with the problem, stated bluntly in the reader's words. Then the product's opinionated answer.
- Name the status quo or the competitor when it makes the comparison concrete and fair.
- Show the full price on the page. One price is better than five.
- Example: "Your team uses 6 apps to do one project. Put it all in one place for $199 a month, no matter how many people join."

### Release notes

- Written by a person, in first person plural, in plain sentences.
- Say what changed, why we did it, and what we decided not to do.
- Example: "You can now pin a message to the top of a chat. We kept it to one pin per chat on purpose, so it stays meaningful."

## 7. Do and don't

| Do | Don't |
| --- | --- |
| One price: $199 a month for your whole company. | Flexible pricing plans designed to scale with your growing business. |
| That didn't save. Our fault. Try again in a minute. | An unexpected error has occurred. Please contact your administrator. |
| We think most meetings should be a written update. | Studies suggest that some meetings may be less productive than others. |
| No to-dos yet. Write the first one down. | Get started on your productivity journey! |
| Can I cancel any time? **Yes.** Two clicks, no phone call. | Cancellation policies vary depending on plan type and contract terms. |
| We screwed up. Here's what happened and what we changed. | We regret any inconvenience this incident may have caused. |
| We left out per-seat pricing on purpose. | We're excited to announce our innovative new pricing model! |
| Add a to-do | Create new task item |
| Your 40th person costs the same as your 4th: nothing. | Unlock unlimited seats with Enterprise. |
| No card needed. Try it for 30 days. | Start your free trial today! Limited time offer! |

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

- No fake urgency: no countdowns, "limited time" or "act now".
- No hedged opinions. If we believe it, say "we think" and stand behind it.
- No strawmen. Every contrast names a real practice or product.
- No attitude in errors, warnings or apologies. Save the edge for essays and marketing.
- No feature lists without a reason anyone should care.
- No corporate apology phrasing such as "we regret" or "any inconvenience".

## 9. Agent guide

Follow this file for all text people read: the product, help, emails, the website, pricing and posts. Legal policies keep their required wording but can still be written in plain sentences. If a project rule conflicts with this file, the project rule wins on that point.

Work in this order:

1. Find the point. Write it as one blunt sentence. If you can't, you're not ready to write the rest.
2. Find the surface in section 6. Decide how much opinion fits: lots for essays and landing pages, none for errors.
3. Write the shortest version that makes the case. Cut every sentence that only sounds nice.
4. Check every contrast names something real, and every claim has a number or an example.
5. Run the self-check below.

When unsure, choose the shorter, plainer version. When you don't know the company's actual opinion on something, don't invent one; leave a placeholder like [OUR VIEW] and ask. Never invent a price, a number or a competitor's behavior.

### Self-check before returning text

1. Does the first sentence state the point or the opinion, with no warm-up?
2. Could you cut a third of the words and lose nothing? If yes, cut them.
3. Is any edge aimed at practices or products, and absent from errors and apologies?
4. Is every claim backed by a number, a price or a named example?
5. Is the text free of every pattern in section 8, including dashes?
