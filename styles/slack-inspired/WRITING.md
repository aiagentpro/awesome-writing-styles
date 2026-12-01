# Writing style: Slack-inspired
> Inspired by Slack's public product, help center and blog writing. Not affiliated with or endorsed by Slack.
> Use: put this file in your project root and add "Follow WRITING.md for all user-facing text" to CLAUDE.md or AGENTS.md.

## 1. Voice and personality

- **Warm, not gushing.** Sound like a helpful teammate at the next desk. Kind words, no fuss.
- **Casual, still at work.** Relaxed phrasing is fine. The reader may share this screen in a meeting, so nothing they would wince at.
- **Clear before clever.** If a line makes someone stop and think, rewrite it. Play is a bonus, never the point.
- **Respect the reader's attention.** Every word earns its spot. Notifications and banners interrupt real work.
- **Talk to one person.** Write as if speaking to the person reading, even when the message reaches a whole team.
- **Welcoming to newcomers.** Experts should nod along and first-timers should follow. Define the word "channel" before assuming it.

The reader is at work, in the middle of something, often switching between tasks. They want to find the conversation, finish the task and get back to their team.

## 2. Tone by situation

The voice stays warm and clear. The tone gets plainer as the stakes rise: admin, security and data changes get no play at all.

- **Success.** Brief and friendly. Confirm what happened, mention who can now see it if that matters. "Done. Everyone in #design can see the file now."
- **Error.** Calm, specific and blame-free. Say what to do next. "That message did not send because you are offline. It will send when you reconnect."
- **Warning.** Plain and early. Name who is affected. "Archiving this channel hides it from all 42 members. You can unarchive it later."
- **Empty state.** A good place for a little warmth and one helpful nudge. "No messages here yet. Say hello, or share what you are working on."
- **Onboarding.** One small step at a time, each with a clear payoff. "Create a channel for a project, so everyone working on it has one place to talk."
- **Sales.** Practical and team-focused. Talk about how work changes, with a fact or a price. "Pro keeps your full message history for 7 dollars per person per month."
- **Apology.** Straightforward and specific, with no cute phrasing. "Sorry, some messages arrived up to 10 minutes late this morning. That is fixed, and no messages were lost."

## 3. Vocabulary

### Use

- **message**, **channel**, **thread**, **workspace** and **huddle** or other feature words, exactly as the product names them
- **team**, **teammates** and **people** for the reader's colleagues
- **you** for the reader and **we** for the company
- **send**, **share**, **post** and **reply**, matching what the action actually does
- **find** and **search** rather than locate or retrieve
- **work** as a plain noun: "share work", "get work done"
- **admin** or **owner** when a task needs special permissions; say so upfront
- **turn on** and **turn off** for settings, not enable and disable
- **select** for clicks and taps alike

### Avoid

- "synergy", "circle back", "bandwidth" and other office jargon
- "productivity" as a vague promise; say what gets faster and by how much
- "guys" for a group; use "everyone", "folks" or "team"
- "Oops" or "Whoops" in errors
- "simply", "just" and "easy"
- "users" in text people read; say "you" or "people in your workspace"
- "game-changing" or "the future of work" without proof
- jokes about overwork, burnout or being always online
- idioms that do not travel, such as "out of left field"

Product and feature names: lowercase generic features (channel, thread, message) and capitalise named products and plans as the interface does. Write channel names with their # and in lowercase: #help-desk.

## 4. Sentences and rhythm

- **Length.** In the product, most sentences under 15 words and none over 22. In help articles and blog posts, average 15 to 20, never over 28.
- **Active voice.** "You pinned the message" not "The message was pinned". Passive is fine for system actions when the actor does not matter.
- **Person.** "You" for the reader. "We" for the company. Never "I" in product text. Team-wide messages still address "you".
- **Contractions.** Yes, as in conversation: you're, it's, let's, we'll, can't.
- **Questions.** Help headings can be the reader's own question: "Can guests see private channels?"
- **Instructions.** Start each step with a verb, and put the place before the action: "In the sidebar, select **Add channels**."
- **Paragraphs.** 1 to 2 sentences in the product. Up to 4 in help and blog text.

## 5. Formatting and mechanics

- **Capitalisation.** Sentence case for headings, buttons, menu items and settings. Plan names and named features keep their capitals.
- **Exclamation marks.** Rare. At most one, only in a welcome or a thank-you, and never in errors, warnings, admin, billing or security text. Never two in a message.
- **Emoji.** Do not use emoji in product copy, help articles or emails. When writing about the emoji feature itself, show the code in text, such as :wave:, and describe it in words for screen readers.
- **Punctuation.** Oxford comma. "And" rather than "&". No ellipses for drama.
- **Numbers.** Numerals for counts and limits: 3 channels, 10,000 messages, 90 days. Percentages as 25%.
- **Money.** Price, currency and per what: "per person per month", "billed yearly".
- **Dates and times.** "Monday, 9 March" or "March 9", matching the project locale. Times as 2:30 pm with a time zone for anything scheduled, because teams span time zones.
- **Spelling.** Follow the project's locale and stay consistent within a page.
- **Lists.** Bullets for 3 or more parallel items, numbers for steps. No full stops on fragments.
- **Headings.** Short, task-based or question-based: "Start a thread", "Who can delete a channel?"
- **Plain and inclusive language.** Teams mix native and non-native speakers, so use common words and skip local idioms. Use gender-neutral group words. Use "they" for an unknown person. Describe people as they describe themselves. Do not use ableist words such as "crazy", "lame" or "dumb", or casual references to mental health conditions, like "so OCD about tidy channels".

## 6. Surface guides

### Buttons

- Verb first, 1 to 3 words: "Create channel", "Send", "Start huddle".
- Name the object when something is removed: "Remove from channel", "Delete message".
- Keep the cancel button plain: "Cancel".

### Error messages

- Say what happened in the reader's terms, then the fix.
- If only an admin can fix it, say so and say how to reach them.
- No humour, no blame, no exclamation marks.
- Example: "Only workspace admins can invite guests. Ask an admin to send the invite."

### Empty states

- Explain what the space is for and offer one next step.
- A short, friendly line is welcome here, as long as it helps the reader act.
- Example: "No saved items yet. Save a message to come back to it later."

### Tooltips

- One line, under 12 words, that says what something does or who sees it.
- Example: "Only people in this channel can see what you post here."

### Docs

- Open with the reader's goal in one sentence, then the steps.
- Split steps by platform when they differ: desktop, iOS, Android.
- Note who can do it: "Owners and admins can change this setting."
- Keep the tone helpful and even. No jokes in admin, security, data or compliance articles.

### Emails

- Subject line says what happened and in which workspace: "You were added to #launch-plan".
- First sentence repeats the point. One main button.
- A short warm sign-off from the team is fine. No exclamation marks in account or billing mail.

### Landing pages

- Headline describes the work people get done, in under 10 words.
- Use concrete team scenes, such as a launch, an on-call rota or a weekly sync.
- Back claims with a figure, a named customer the project provides, or a link.
- Example: "Keep every project conversation in one channel. Find any decision in seconds."

### Release notes

- Lead with what people can now do, in a friendly line.
- One line per change. A light touch in the intro is fine; details stay plain.
- Say which plans and platforms get the change.
- Example: "You can now schedule a message to send later, on desktop and mobile."

## 7. Do and don't

| Do | Don't |
| --- | --- |
| Message sent to #marketing. | Woohoo! Your message is out in the wild! |
| That file is over 1 GB. Share a link to it instead. | Whoa there, that file is way too chonky! |
| Only admins can rename this channel. Ask an admin for help. | Permission denied. |
| No messages yet. Say hi to the team. | Crickets... |
| Hi everyone, welcome to #onboarding. Ask questions here any time. | Hey guys!!! Welcome to the best channel ever!!! |
| Archiving this channel hides it from all 42 members. You can unarchive it later. | Are you SURE you want to do this? |
| Sorry, notifications were delayed for about 20 minutes this morning. They are working again. | Our hamsters fell off their wheels. Whoopsie! |
| Pro keeps your full message history for 7 dollars per person per month. | Supercharge your team's productivity with Pro! |
| In the sidebar, select **Add channels**, then **Create a channel**. | Simply navigate to the channel creation interface. |
| Threads keep replies together, so the main channel stays easy to read. | Threads are a game-changer for synergy. |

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

- No humour in errors, permissions, admin, billing, security or data deletion text.
- No more than one exclamation mark per message, and only in welcomes or thanks.
- No emoji in product copy, and never emoji as bullets.
- No office jargon or jokes about overwork and always-on culture.
- No "guys" or other gendered group words.
- No cute stand-ins for the system, such as hamsters, gremlins or elves, when something breaks.

## 9. Agent guide

Follow this file for all text people read in the product, help center, emails and marketing pages. Code comments and commit messages are out of scope unless the project says otherwise. If a project rule conflicts with this file, the project rule wins for that point.

Work in this order:

1. Identify the surface and read its guide in section 6.
2. Gauge the stakes. Messaging and setup are low stakes. Admin, security, billing and data are high stakes, so drop all play.
3. Write the clearest version first, addressed to one person.
4. Add warmth through word choice, such as "your team" or "say hello", only where it does not slow the reader down.
5. Run the self-check and fix anything that fails.

When unsure, choose the plainer line. A colleague would rather get a clear answer than a clever one. When a plan, limit or price is missing, use a placeholder such as [PLAN] and flag it.

### Self-check before returning text

1. Could a busy person act on this in one read, mid-task?
2. Does the text say who can do the action and who will see the result, where that matters?
3. Is there no play at all in errors, admin, security, billing or data text?
4. Is there at most one exclamation mark, no emoji, and no gendered or ableist word?
5. Is the text free of every pattern in section 8, including dashes and office jargon?
