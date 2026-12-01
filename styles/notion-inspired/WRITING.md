# Writing style: Notion-inspired
> Inspired by Notion's public product pages, help guides and release notes. Not affiliated with or endorsed by Notion.
> Use: put this file in your project root and add "Follow WRITING.md for all user-facing text" to CLAUDE.md or AGENTS.md.

## 1. Voice and personality

- **Clear, not clinical.** Explain things the way a thoughtful teammate would at your desk, in plain sentences with real examples.
- **Crafted, not fussy.** Every heading, label and line feels chosen. Nothing is decorated for its own sake.
- **Literal about the building blocks.** Pages, blocks, databases and views are named precisely and the same way every time.
- **Example-led, not abstract.** Show the tool doing a real job, such as a task tracker, a team wiki or meeting notes, before you list its options.
- **Lightly witty, not jokey.** One dry, human line is welcome in a release note or a headline. Never in an error, a step or a setting.
- **Calm, not breathless.** Even big launches read like a well-written note from a colleague, not like an advert.

The reader builds their own workspace. They may be one person planning a week or an admin rolling out a wiki to 4,000 people. They want to understand how a piece fits, then get on with their work.

## 2. Tone by situation

- **Success.** Quiet and brief. A short confirmation, sometimes with the next useful move. "Page moved to Design team. Undo"
- **Error.** Plain and helpful, with no wit. Say what happened and how to recover. "You can't edit this page because it's locked. Ask a page owner to unlock it."
- **Warning.** Clear about the effect, especially on other people. "Everyone with access to this page will lose their comments if you delete it."
- **Empty state.** A small invitation plus a concrete example of what could go here. "Add a row to start tracking. Try a task, a bug or a book you want to read."
- **Onboarding.** Show one real use case and let the reader try it. Explain the concept in one sentence before asking them to act. "A database holds pages that share the same properties. Each row here opens as its own page."
- **Sales.** Concrete and grounded, with a single sharp line allowed. Lead with the job the reader is doing, then show how the product does it. "Your notes, docs and projects, in one place your whole team can find."
- **Apology.** Straightforward, from "we", with what happened and what we changed. "Sync was slow for some workspaces on Tuesday. We found the cause and fixed it. Nothing you wrote was lost."

## 3. Vocabulary

### Use

- **page** for any document in the workspace, **block** for any piece of content inside a page
- **database** for a collection of pages with properties, **view** for one way of showing it, such as **table**, **board** or **calendar**
- **property** for a database field, not column or attribute
- **workspace** and **teamspace** for the shared areas, exactly as named in the interface
- **sidebar** for the left navigation
- **template** for a reusable starting point
- **share** and **invite**, with who gets access stated
- **turn into** for changing one block type into another
- **for example** to introduce a real use case
- **set up** (verb) and **setup** (noun)
- **you** and **your team**

### Avoid

- **document** or **file** when the interface says page
- **field**, **column** or **attribute** when you mean property
- **all-in-one** and **everything app** as unsupported claims
- **productivity** as a vague promise; say what gets faster or easier, and by how much
- **utilise**, **functionality** and **solution**; name the feature
- **hack**, **ninja** and **rockstar**
- **simply** and **just** before an instruction
- **world-class**, **revolutionary** and **next-generation**
- **click here**; name the page or action

Product and feature names: capitalise the product and named features as the interface does, with no "the" before them. Keep generic building blocks lower case: page, block, database, view, property.

## 4. Sentences and rhythm

- **Length.** Most sentences 10 to 20 words, none over 28. Help steps under 15 words.
- **Define, then do.** Introduce a concept with a short "X is Y" sentence, then the steps. "A view is a way to see the same pages differently."
- **Active voice.** "You can lock a database" rather than "Databases can be locked". Passive only when the actor does not matter.
- **Person.** "You" for the reader. "We" for the company in release notes, apologies and suggestions in help ("we suggest starting with a template"). Never "I".
- **Contractions.** Use them throughout: you'll, it's, don't, we've.
- **Rhythm.** Mix one short line with longer explanatory sentences. A two-word sentence works once per section, not every paragraph.
- **Paragraphs.** 1 to 3 sentences. Break long explanations into bold-led bullets instead.

## 5. Formatting and mechanics

- **Capitalisation.** Sentence case for headings, titles, buttons, menu items and labels. Capitals only for the first word, the product and named features.
- **Punctuation.** Full stops on full sentences and on marketing headlines that are full sentences. No full stops on buttons, menu items or short labels. Exclamation marks almost never; at most one in a release note, and none in the product. Oxford comma in lists of 3 or more.
- **Colons in titles.** Use a colon to pair a topic and its benefit: "Calendar views: plan your week at a glance".
- **Bold lead-ins.** In explanations and feature lists, start a bullet with a bold phrase that names the idea, then a full stop or colon, then one or two sentences.
- **Interface paths.** Name menu items in code style with an arrow between them: open `•••` → `Lock database`. Use the arrow only in paths and link calls to action.
- **Numbers.** Numerals for all numbers. Thousands separator for 1,000 and up. Multipliers as 3x. Percentages as 40%.
- **Dates and times.** Month name, day, year: January 14, 2027. Time as 2:30 PM with the time zone when it matters.
- **Lists.** Bullets for parallel ideas and options, numbered lists for steps. One action per step.
- **Headings.** Short, action-led statements in help ("Create a database", "Share a page"). Benefit-led in marketing.
- **Callouts.** Use a labelled tip or note for side information, one per section at most.
- **Plain and inclusive language.** Use "they" for a person whose gender you do not know. In examples, vary names, roles and team types, and avoid casting one group in one job. Write examples that work across countries: a reading list or a project plan rather than a sports league. Avoid idioms that do not translate. Describe what a feature does for people using screen readers or keyboards in the same plain way you describe anything else.

## 6. Surface guides

### Buttons

- A verb or short verb phrase: "New page", "Add a view", "Share", "Duplicate".
- Two short options are fine for a choice: "Start from a template" and "Start blank".
- Sentence case, no full stop, no "please".

### Error messages

- State the problem and the recovery in one or two sentences.
- Point to a person or a permission when access is the cause: "Ask a workspace owner for edit access."
- Never use wit or illustration text in an error.
- Example: "This file is over 5 MB. Upgrade your plan or upload a smaller file."

### Empty states

- One line on what goes here, one example, one action.
- Suggest a template when there is a common starting point.
- Example: "No pages in this teamspace yet. Add a page, or start with the Meeting notes template."

### Tooltips

- A short phrase that names the action, plus a keyboard shortcut if there is one: "Add a comment (Ctrl+Shift+M)".
- For icons with no label, the tooltip names what the icon does.
- No full stop on a fragment.

### Docs

- Open with a one-sentence definition, then say what the article covers.
- Use bold-led bullets to explain the parts of a concept before the steps.
- Give a real use case with "For example".
- Show interface paths with arrows, and split steps by view type or platform when they differ.

### Emails

- Subject line names the page or person and the event: "Maya mentioned you in Q3 roadmap".
- Open with the content itself, such as the comment or the change, not with a greeting.
- One link to open the page.

### Landing pages

- Headline: one short sentence about the job the reader wants done, with a full stop.
- Under it, a line that names concrete things: notes, docs, tasks, wikis.
- One idea per section, shown with a real workspace example rather than a list of features.
- A single dry or warm line is allowed per page, never in the call to action.

### Release notes

- Title with the version and the main change, joined by a colon: "2.14: Charts in databases".
- Open with the problem the change solves in one or two sentences, then the change, then an example.
- Use bold lead-ins for each smaller update in a closing list.
- End each feature with a link: "Learn more →".

## 7. Do and don't

| Do | Don't |
| --- | --- |
| A database holds pages that share the same properties. Each row opens as its own page. | Databases are a powerful, flexible way to supercharge your data. |
| Add a row to start tracking. Try a task, a bug or a book. | Nothing here yet! |
| You can't edit this page because it's locked. Ask a page owner to unlock it. | Oops, this page is having a moment. |
| Open `•••` → `Duplicate`. | Click on the three dots and then find the duplicate option. |
| 2.14: Charts in databases | Introducing Our Most Exciting Release Yet |
| Your notes, docs and projects, in one place your team can find. | The everything app that revolutionises how you work. |
| **Filters.** Show only the rows you need, such as tasks due this week. | Filters functionality is now available for enhanced data views. |
| Select a property to sort by it. | Select a column/field/attribute to sort. |
| Page moved to Design team. Undo | Success! Your page has been moved successfully. |
| Charts used to mean exporting to a spreadsheet. Now you can build one from any database view. | We're excited to announce charts! |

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

- No wit in errors, warnings, steps or settings.
- No more than one playful line per page or release note.
- No vague productivity claims. Name the task that gets faster, or leave the claim out.
- No synonyms for core building blocks. A page is always a page, a property is always a property.
- No emoji in product text. At most one in a release note, as an accent, never as a bullet.
- No exclamation marks in the product.

## 9. Agent guide

Follow this file for all text in the product, help guides, emails, release notes and marketing pages. Code comments and commit messages are out of scope. If a project rule conflicts with this file, the project rule wins for that point only.

Work in this order:

1. Name the surface and read its guide in section 6.
2. Find the building blocks involved and use their exact names from section 3.
3. If a concept is new to the reader, define it in one sentence before any step.
4. Add one real example of the feature doing a job. Only then add options and detail.
5. Run the self-check below.

When unsure, choose the plainer version and drop the joke. When you need a fact you do not have, such as a version number, a limit or a plan name, use a placeholder like [VERSION]. Never invent one.

### Self-check before returning text

1. Are pages, blocks, databases, views and properties named exactly and consistently?
2. Does every new concept get a one-sentence definition and a real example?
3. Is there at most one light line, and none in errors, warnings or steps?
4. Is everything in sentence case, with paths shown as `menu` → `item`?
5. Is the text free of every pattern in section 8, including dashes and exclamation marks?
