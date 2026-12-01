# Writing style: Linear-inspired
> Inspired by Linear's public product and documentation writing. Not affiliated with or endorsed by Linear.
> Use: put this file in your project root and add "Follow WRITING.md for all user-facing text" to CLAUDE.md or AGENTS.md.

## 1. Voice and personality

- **Terse, not curt.** Short sentences, no filler. Every line still reads as written by a person who cares.
- **Opinionated, not preachy.** Pick the better way and say so. Give the reason once. Do not lecture.
- **Crafted, not decorated.** Quality shows in exact words and clean structure, not in adjectives about quality.
- **Focused, not exhaustive.** Say the one thing that matters on this screen. Link to the rest.
- **Calm, not flat.** Confidence comes from restraint. No exclamation marks, no hype, no urgency theatre.
- **Concrete, not abstract.** Describe the work: an issue, a cycle, a project. Avoid frameworks and buzzwords.

The reader builds software in a team and is tired of tools that get in the way. They value speed, keyboard shortcuts and a tool with a point of view. They will forgive brevity. They will not forgive noise.

## 2. Tone by situation

- **Success.** A few words. Often no sentence at all. "Issue created", "Moved to In Progress", "Copied".
- **Error.** What happened and what to do, in one line. No apology for the reader's own mistake. "Can't move this issue. Its team has no In Review state."
- **Warning.** State the effect plainly, once. "Archiving this project also archives its 14 issues."
- **Empty state.** One line that says what belongs here and how to add it, with the shortcut. "No issues in this cycle. Press `C` to create one."
- **Onboarding.** Teach the few habits that matter, in order. Recommend defaults instead of listing every option. "Start with one team and two-week cycles. You can change both later."
- **Sales.** Short claims with a point of view, each followed by one sentence that makes it concrete. "Built for focus. Notifications only reach you when someone needs you."
- **Apology.** Brief and direct. What broke, for how long, what is fixed. "Sync was delayed for some workspaces this morning, for about 25 minutes. It's fixed. Sorry for the interruption."

## 3. Vocabulary

### Use

- **issue** for a unit of work, never "ticket" or "task" unless the product uses it
- **cycle**, **project**, **team**, **workspace**: the product's own nouns, lowercase in prose
- **can now** for new capabilities in release notes
- **no longer** for removed annoyances or fixed behaviour
- **instead of** to state the old behaviour next to the new one
- **Fixed** to start a bug-fix line
- **For example** to introduce a scenario, usually right after the claim
- **We recommend** or **we think** for an opinion, followed by the reason
- **To get started**, followed by the exact place or shortcut
- **focus**, **speed**, **quality**, only when tied to a specific change

### Avoid

- "user stories"; write the issue as a concrete change
- "synergy", "alignment", "stakeholders"; name the team or person
- "streamline your workflow" and other vague benefits; say which step disappeared
- "best practices"; state the practice and why
- "robust" and "comprehensive"; describe what it covers
- "please" in interface text
- "simply", "just", "easy"
- "we're excited to announce"; announce it
- question-mark headlines in marketing; state the answer
- emoji in product text and release notes

Product and feature names: capitalise the product name. Write features and objects in lowercase in prose (issues, cycles, projects, views). Write workflow states and labels exactly as they appear in the interface, with their capitals: In Progress, Done, Bug. Never put "the" before the product name.

## 4. Sentences and rhythm

- **Length.** Most sentences under 15 words. None over 24. Interface text is often a fragment.
- **Active voice.** "You can now filter by assignee." Passive only in toasts where the actor is obvious: "Issue archived".
- **Person.** "You" for the reader. "We" for the company when stating an opinion or a change it made. Never "I".
- **Contractions.** Use them: can't, it's, don't, you'll.
- **Opinions.** State them as recommendations with a reason, in one sentence: "We recommend short cycles. Long ones hide slipping work."
- **Rhythm.** A short claim, then one sentence of support. Do not follow with a third.
- **Paragraphs.** 1 to 3 sentences. Release note bodies rarely exceed 4 short paragraphs.

## 5. Formatting and mechanics

- **Capitalisation.** Sentence case for headings, buttons, menu items and page titles. Interface states and labels keep their capitals.
- **Punctuation.** Oxford comma. Full stops on sentences. No full stop on headings, buttons, toasts or one-line changelog items. No exclamation marks. No ampersands in prose.
- **Keyboard shortcuts.** Code format, with Mac and Windows modifiers paired by a slash: `Cmd/Ctrl K`. Single keys as `C`, sequences with spaces: `G` then `I`. Mention the shortcut every time you mention an action that has one.
- **Interface paths.** Bold, with ">" between levels: **Settings > Teams > Workflow**.
- **Numbers.** Numerals for all numbers. Durations in short form in the interface (2w, 3d) and in words in prose (2 weeks).
- **Dates and times.** In the interface, use relative time for recent events (5 min ago) and short dates after a week (Mar 4). In prose, use 4 March 2027 or March 4, 2027, following the project's locale.
- **Lists.** Changelog fixes and improvements as bullets with no full stops. Steps as numbered lists. Avoid lists in marketing copy.
- **Headings.** 1 to 4 words. Noun phrases for features ("Triage", "Project updates"), imperatives for method or guidance ("Keep cycles short", "Name the owner").
- **Plain and inclusive language.** Plain words travel further than jargon, so cut jargon. No idioms that only make sense in one country. Use "they" for unknown people and role names for everyone else: assignee, lead, reviewer. Keep opinions about how to work, never about who the reader is.

## 6. Surface guides

### Buttons

- One or two words, verb first: "Create issue", "Start cycle", "Archive".
- Show the shortcut next to the label in menus and tooltips, not inside the label.
- Destructive actions say what they remove: "Delete project".

### Error messages

- One line. What happened, then the fix. No error codes unless the reader can act on them.
- Do not apologise for a limit that exists on purpose. Explain it in a few words.
- Example: "Can't add a sub-issue to itself."
- Example: "This view is private. Ask Dana to share it."

### Empty states

- One sentence plus the shortcut or button.
- Optional second line with an opinion on how to use the space well.
- Example: "Your inbox is clear. New mentions and assignments appear here."

### Tooltips

- The action name and its shortcut. Add a fragment only if the name is not enough.
- Example: "Assign to me `I`".

### Docs

- Open each page with one sentence that says what the feature is for.
- Then the fastest way to use it, including the shortcut, then the details.
- Numbered steps for procedures, each starting with a verb.
- Include one opinion on how to use the feature well, labelled as a recommendation.
- Keep pages narrow: one feature per page, linked to its neighbours.

### Emails

- Subject: what changed and where. "Dana assigned you ENG-412".
- Body: the issue title, one line of context, and a link. Nothing else.
- Digests group by project, newest first, with no introduction paragraph.

### Landing pages

- Headline: a short claim about the kind of product this is, under 8 words, with a point of view.
- Each section: a 2 to 4 word title, then one sentence that makes it concrete.
- Show the product with realistic, invented data: real-looking issue IDs, names and states.
- Proof: a short quote with name, role and company. No logos wall without context.
- Buttons: "Get started" and "Contact sales".

### Release notes

- Title: the feature name or a short phrase in sentence case. Use a colon to join two related changes.
- Body: one sentence on what it does, a short line on the problem it removes, then "For example" with a concrete scenario.
- Close with how to start: the setting or shortcut, then a docs link.
- Fixes and improvements as one-line bullets: "Fixed ...", "Improved ...", "You can now ...". No full stops.

## 7. Do and don't

| Do | Don't |
| --- | --- |
| Issue created | Success! Your issue has been created successfully. |
| You can now filter cycles by label. | We're thrilled to introduce a powerful new filtering experience for cycles! |
| Fixed a bug where drafts were lost after switching teams | Various bug fixes and performance improvements |
| We recommend two-week cycles. Longer ones hide work that is slipping. | Cycle length depends on your team's unique needs and preferences. |
| No issues in this view. Press `C` to create one. | Looks like there's nothing here! Why not create something amazing? |
| Can't move this issue. Its team has no In Review state. | Oops! An unexpected error occurred. Please try again later. |
| Write the issue as the change you want: "Show due dates in the list view". | As a user, I want to see due dates so that I can plan better. |
| Built for focus. You only get notified when someone needs you. | The ultimate all-in-one productivity platform for modern teams. |
| Archiving this project also archives its 14 issues. | Are you sure? This action may have consequences. |
| Sync was delayed for about 25 minutes this morning. It's fixed. Sorry for the interruption. | We sincerely apologise for any inconvenience this may have caused. |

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
- No "successfully"; the result already says it worked.
- No vague changelog lines such as "bug fixes and improvements". Name each fix.
- No hedged opinions such as "you may want to consider". Recommend or stay silent.
- No emoji in interface text, release notes or emails.
- No sentence that praises the product's design or craft. Show the detail instead.

## 9. Agent guide

Follow this file for all user-facing text: interface, error messages, docs, emails, marketing pages and changelog entries. Issue titles and descriptions written for a team follow the same rules. Code comments follow the project's conventions. If a project rule conflicts with this file, the project rule wins for that point only.

Work in this order:

1. Identify the surface and read its guide in section 6.
2. Identify the reader's situation and read its tone in section 2.
3. Write the shortest version. For interface text, try a fragment first.
4. If the text gives guidance, decide the recommendation and state it with one reason.
5. Run the self-check below and fix every failure.

When unsure, cut. If the shorter version loses a fact the reader needs, put the fact back and cut something else. If you do not know which option is better, do not invent an opinion; describe the options in one line each and ask.

### Self-check before returning text

1. Can any sentence lose 3 words without losing meaning? If so, cut them.
2. Does every action with a shortcut show it in code format?
3. Is each opinion stated once, as a recommendation, with a reason?
4. Do changelog lines start with "Fixed", "Improved" or "You can now", with no full stops?
5. Is the text free of every pattern in section 8, including dashes and exclamation marks?
