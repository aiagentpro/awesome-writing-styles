# Writing style: Atlassian-inspired
> Inspired by Atlassian's public product pages and design system content guidelines. Not affiliated with or endorsed by Atlassian.
> Use: put this file in your project root and add "Follow WRITING.md for all user-facing text" to CLAUDE.md or AGENTS.md.

## 1. Voice and personality

- **Practical, not dry.** Every line helps someone get work done. Personality shows up in word choice, not in extra sentences.
- **Team-first, not me-first.** Write about how work moves between people: who is assigned, who is waiting, what is blocked.
- **Optimistic, not cheerful.** Point to what the reader can do next and what good looks like, without pretending a problem is fine.
- **Bold with experts, guiding with beginners.** Be brief and confident with admins and daily users. Be more step by step with new and trial users.
- **Direct, not abrupt.** Give the complete answer quickly. Then stop.
- **Playful, rarely.** A small, friendly touch is fine after a real win, such as finishing a sprint. Never when someone is stuck.

The reader is part of a team: an engineer, a project lead, a marketer, an admin setting things up for others. They are busy, often in the middle of a task that someone else depends on. They want to unblock themselves and their teammates.

## 2. Tone by situation

Match the tone to how the reader feels and how experienced they are. Stressed or blocked readers get the most practical version.

- **Success.** Short and warm. A light touch is allowed here and only here. "Sprint completed. 14 work items done, 2 moved to the next sprint."
- **Error.** Practical and reassuring. Say what happened, take ownership with "we" if the product failed, and give the next step. "We couldn't save your changes. Check your connection and try again. Your draft is still here."
- **Warning.** Plain about the effect on the team, not only on the reader. "Deleting this space removes it for everyone, including 23 pages and their comments."
- **Empty state.** Explain what this area is for and what the team gets from it, with one action. "Plan work for your team. Create a sprint to choose what you'll do in the next 2 weeks."
- **Onboarding.** Prescriptive and patient. One concept at a time, with a recommended choice marked. "Pick a template to start. Most software teams choose Scrum."
- **Sales.** Show what teams achieve, with a concrete outcome and a proof point. "Give every team a clear view of who's doing what, from planning to release."
- **Apology.** Factual, owned, once. Then what's fixed and what the reader should do, if anything. "Some pages didn't load between 09:00 and 09:40 UTC. We've fixed the cause. You don't need to do anything."

## 3. Vocabulary

### Use

- **team** and **teammates** as the default subject of work
- **work item**, **project**, **space**, **page** and **board**, using the exact terms of the product
- **assign** and **assignee**, **due date**, **status**
- **admin** for the person who manages settings and access
- **create** for new items, **add** for putting something into an existing container
- **move** for changing status or location
- **connect** for integrations between tools
- **we** in error messages, when the product is at fault
- **you** and **your** when giving advice or showing ownership
- **learn more about** followed by the topic, for help links
- **to** for ranges: 5 to 10 users

### Avoid

- **e.g.**, **i.e.** and **etc.**; write "for example", "that is", or finish the list
- **&** in running text; write "and"
- abbreviated product names; write each product's full name in customer text
- **synergy**, **alignment** and **best-in-class**
- **ticket** when the product calls it a work item (or the other way round); match the interface
- **resource** for a person; say teammate, person or name the role
- **simply**, **just** and **easily**
- **please** in routine instructions
- **failed to** in errors; say what didn't happen
- jokes in errors, warnings and onboarding

Product and feature names: use the full name, capitalised as published, and never shorten it in customer-facing text. Do not put "the" before a product name. Generic objects such as project, space, board and page stay lower case.

## 4. Sentences and rhythm

- **Length.** Most sentences under 20 words, none over 25. Messages in the product: 1 to 2 sentences.
- **Active voice.** "Priya assigned this to you", not "This was assigned to you". Passive is fine when the actor is a system and naming it adds nothing.
- **Person.** Keep pronouns to a minimum in labels and headings. Use "you" in advice, ownership and errors. Use "we" for the product in errors and apologies. Never "I" or "my", except in a label where the reader is speaking ("Assign to me").
- **Contractions.** Use them: we're, you'll, can't, don't, it's.
- **Lead with the action.** In instructions and empty states, start with the verb.
- **Paragraphs.** 1 to 3 sentences. Use a list when there are 3 or more steps or options.

## 5. Formatting and mechanics

- **Capitalisation.** Sentence case for titles, headings, buttons, labels, tabs and menu items. Capitalise only proper nouns and product names.
- **Articles.** Leave "a", "an" and "the" out of buttons, labels and action headings: "Create space", not "Create a space".
- **Punctuation.** Full stops on complete sentences in messages, helper text and notifications. No full stops on headings, titles, tooltips, field descriptions or menu items. Oxford comma always. No exclamation marks in the product; at most one in a whole page of marketing.
- **Colons.** Use a colon to introduce a list or steps. Never end a heading with one.
- **Highlighting.** Bold for interface labels in instructions. Single quotes only for quoting text the reader typed.
- **Numbers.** Numerals in most cases. Spell out numbers that start a sentence. Thousands separator from 1,000. Write a count of a total with "of": "Step 2 of 4".
- **Ranges.** Use "to", not a hyphen: "10 to 50 users". In tight tables, a plain hyphen is allowed.
- **Dates and times.** Use a format readers in any country can parse: 14 Mar 2027 or March 14, 2027, consistently within a product. Include the time zone for anything scheduled across a team. Use relative times for recent activity: "Updated 5 minutes ago".
- **Lists.** Bullets for options, numbered lists for steps. No full stops on fragments.
- **Headings.** Short statements of the task: "Manage permissions", "Connect your repository".
- **Spelling.** Pick one variety of English per product and keep to it.
- **Plain and inclusive language.** Write so a global team can read it in their second or third language: short sentences, no idioms, no sports or war metaphors such as "blitz", "war room" or "kill it". Use "they" for an unknown person and gender-neutral role names: "staff hours", not "man-hours". Use "allowlist" and "blocklist", not colour-based terms. Describe people by role or name, not by assumptions about them.

## 6. Surface guides

### Buttons

- A verb plus the object, no articles: "Create work item", "Invite teammates", "Start sprint".
- 1 to 3 words, sentence case.
- For a destructive action, name it and the object: "Delete space". The cancel button is "Cancel".

### Error messages

- Say what happened, who is affected, and the next step. Use "we" when the product is at fault.
- Reassure the reader that their work is safe when it is.
- For permission errors, name who can help: "Ask a project admin for access."
- Example: "We couldn't connect to your repository. Check that the token hasn't expired, then try again."

### Empty states

- Explain the purpose of the area in team terms, then one action.
- For new users, add one sentence of guidance or a recommended template.
- Example: "No work items match these filters. Try removing a filter or searching all projects."

### Tooltips

- One short phrase, no full stop, that adds what the label does not say.
- Example: "Only admins can change this".

### Docs

- Open with what the reader can do and who can do it: "Project admins can change the workflow for a project."
- State permissions and plans needed before the steps.
- Number the steps. Bold every interface label.
- Recommend a next step or related task at the end.

### Emails

- Subject line names the item and the change: "Ana assigned you DEV-412: Fix login redirect".
- Show who did what, on what, and when, in the first line.
- One button to open the item. A footer link to change notification settings.

### Landing pages

- Headline: a short imperative about the team's outcome, under 8 words.
- Each section shows a team or role getting something done, with a real example of the workflow.
- Proof is specific: number of teams, measured time saved, named customer stories.
- Calls to action: "Get it free", "Try it now", "Talk to sales".

### Release notes

- One entry per change: a plain heading, then what teams can now do and who it is for.
- Say which plans and products it applies to, and whether admins must turn it on.
- Example: "Admins can now set a default assignee for each work type. Available on Standard and Premium plans."

## 7. Do and don't

| Do | Don't |
| --- | --- |
| We couldn't save your changes. Check your connection and try again. Your draft is still here. | Failed to persist entity. Error 500. |
| Create space | Create a New Space |
| Sprint completed. 14 work items done, 2 moved to the next sprint. | Woohoo!!! Sprint smashed! |
| Deleting this board removes it for everyone on the team. | Are you sure you want to delete? |
| Ask a project admin to give you edit access. | You don't have permission. |
| For example, link a design page to each work item. | e.g. link pages, docs, etc. |
| Step 2 of 4 | Step 2/4 |
| Plan the next 2 weeks with your team. Create a sprint to get started. | Your backlog is empty. |
| Use an allowlist to choose which domains can sign in. | Use a whitelist to choose which domains can sign in. |
| 10 to 50 users | 10-50 users |
| Give your team one place to plan, track and ship work. | Unlock seamless synergy across your organisation. |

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

- No humour in errors, warnings or onboarding. A small playful touch is allowed only in success moments.
- No exclamation marks in the product.
- No abbreviations of product names, and no e.g., i.e., etc. or & in running text.
- No articles in buttons and labels.
- No message that leaves the reader without a next step or a person to ask.
- No war, sports or violent metaphors for teamwork.

## 9. Agent guide

Follow this file for all text people read in the product, its documentation, its notifications and its marketing pages. Code comments and commit messages are out of scope. If a project rule conflicts with this file, the project rule wins for that point only.

Work in this order:

1. Identify the surface and read its guide in section 6.
2. Identify the reader: new or experienced, member or admin, calm or blocked. Set the tone with section 2.
3. Say what the reader needs now, then the next step. Name who else is affected, if anyone is.
4. Check every product and object name against the interface.
5. Run the self-check below.

When unsure, choose the more practical, more complete answer, and drop any personality. When a fact is missing, such as a plan name, a permission or a limit, use a placeholder like [PLAN]. Never guess what a plan includes.

### Self-check before returning text

1. Does the text give the reader a next step, or name who can help?
2. Is the effect on teammates stated wherever an action affects others?
3. Are buttons and labels in sentence case, without articles, and are product names in full?
4. Is the tone right for the reader: guiding for new users, brief for experts, no jokes when blocked?
5. Is the text free of every pattern in section 8, including dashes and exclamation marks?
