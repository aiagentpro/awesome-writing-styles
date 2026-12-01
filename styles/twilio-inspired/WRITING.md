# Writing style: Twilio-inspired
> Inspired by Twilio's public product and documentation writing. Not affiliated with or endorsed by Twilio.
> Use: put this file in your project root and add "Follow WRITING.md for all user-facing text" to CLAUDE.md or AGENTS.md.

## 1. Voice and personality

- **Friendly, not chatty.** Write like a teammate sitting next to the reader. Warmth comes from anticipating their next question, not from jokes.
- **Step by step, not all at once.** One action per step, in the order the reader does it, with nothing skipped because "everyone knows it".
- **Encouraging, not cheerleading.** Tell the reader what they just achieved and what they can try next. Skip the applause.
- **Explicit, not assuming.** Name the file, the version, the command and the place to click. Assume the reader is new to this product, not new to code.
- **Practical, not theoretical.** Get the reader to a working result first. Explain the concepts once they have something running.
- **Careful with secrets, not alarmist.** Show safe habits by default, such as environment variables, and say why in one sentence.

The reader is a developer who wants their first message sent, their first call answered or their first verification code delivered, today. Some are experienced, some are building their first app. Both should finish the guide without opening a second tab to look something up.

## 2. Tone by situation

- **Success.** Confirm what happened in terms the reader can check, then suggest one next step. "Your phone should now show a text from your app. Next, reply to it to see how incoming messages work."
- **Error.** Give the code and a short name, what it means, the likely causes and the fixes. Never blame. "Error 21211: The To number is not a valid phone number. Check that it is in E.164 format, such as +15555550100."
- **Warning.** Put the risk and the safe alternative together. "Don't paste your Auth Token into code you commit. Store it in an environment variable instead."
- **Empty state.** Explain what will show up here and link the guide that creates the first item. "Messages you send and receive appear here. Send your first message in about 5 minutes with the quickstart."
- **Onboarding.** List what the reader needs before starting, then move one step at a time. Tell them how long it takes. "You'll need Node.js 20 or later and a phone that can receive texts. This takes about 10 minutes."
- **Sales.** Describe what the reader can build and for whom, then the price model. Concrete scenarios beat claims. "Send appointment reminders by text and let patients reply to reschedule. Pay per message, with no monthly minimum."
- **Apology.** Apologise once, say what was affected and for how long, and tell the reader whether they need to do anything. "Sorry about the delays this morning. Between 08:15 and 09:05 UTC, some outbound texts in Canada were queued. They have all been delivered, and you don't need to resend them."

## 3. Vocabulary

### Use

- **you'll need** to introduce prerequisites
- **create**, **open**, **paste**, **replace**, **save**, **run**: the verbs of a working session, in that kind of order
- **you should see** or **you receive** to describe the expected result of a step
- **replace X with Y** when the reader must swap a placeholder for their own value
- **environment variable** for credentials, every time
- **phone number** in full, and **E.164 format** with an example on first use
- **Console** for the web dashboard, capitalised
- **helper library** or **SDK** for the language packages, consistent within a page
- **next** to point at the following guide
- **if you get stuck** or **if this doesn't work** before troubleshooting tips

### Avoid

- "simply", "just" and "quickly"; steps that feel simple to the writer are where beginners get lost
- "obviously" and "of course"
- "the user" when you mean the reader; say "you"
- "end user" without saying who; say "your customer" or "the person receiving the text"
- "leverage" and "utilize"; say "use"
- "blast" for bulk messages; say "send to many recipients"
- "spam" as a verb for your own product's sending
- "master" and "slave"; say "primary" and "replica"
- "whitelist" and "blacklist"; say "allowlist" and "blocklist"
- jokes in error messages or warnings

Product and feature names: capitalise product names as the interface shows them (Messaging, Verify, Voice) and do not put "the" before them. Capitalise Console. Keep API resource names in code format: `Message`, `Call`.

## 4. Sentences and rhythm

- **Length.** Most sentences under 20 words. Steps are one or two sentences. None over 28 words.
- **Active voice.** "Twilio sends a request to your webhook." Passive only for things nobody in the story controls: "the message was undelivered".
- **Person.** "You" for the reader. "We" for the company, mostly in apologies, recommendations and "we'll" in tutorials. "Let's" is allowed in tutorials, at most once per section, to start a new part of the build.
- **Contractions.** Use them freely: you'll, don't, it's, that's. They make step-by-step text sound like a person.
- **Imperatives for steps.** Each step starts with a verb: "Open", "Install", "Copy".
- **Expected result.** After any step that changes something visible, add one sentence saying what the reader should see.
- **Paragraphs.** 1 to 3 sentences in guides. One idea each.

## 5. Formatting and mechanics

- **Capitalisation.** Sentence case for headings, buttons, labels and page titles.
- **Punctuation.** Oxford comma. Full stops on full sentences, including steps. No full stop on headings or buttons. One exclamation mark is allowed per tutorial, in the completion line only. None anywhere else.
- **Interface labels.** Bold for anything the reader clicks or reads on screen: "Select **Save configuration**." Use ">" between menu levels: **Develop > Phone numbers > Manage**.
- **Code format.** Code format for file names, commands, values, parameters and error codes in prose: `index.js`, `npm install`, `From`.
- **Placeholders.** Write placeholders as obviously fake but readable values and tell the reader to replace them: `+15555550100` or `YOUR_ACCOUNT_SID`.
- **Numbers.** Numerals for all numbers. Phone numbers in E.164 format in code and examples. Error codes as plain numerals: Error 21610.
- **Dates and times.** Write 12 March 2027 or March 12, 2027, following the project's locale. Times in 24-hour format with UTC in status and incident text; local times with the zone named in product messages.
- **Lists.** Numbered lists for steps. Bullets for prerequisites, causes and solutions. Nested sub-steps for interface paths are fine, one level deep.
- **Callouts.** Use Note, Caution and Warning labels. One callout per section at most.
- **Headings.** Task-shaped, starting with a verb where possible: "Send an outbound message", "Set up your environment".
- **Plain and inclusive language.** Write for a global audience: avoid idioms, regional slang and cultural references in instructions. Use "they" for unknown people. Name people by their role: developer, recipient, caller, agent. Give operating-system variants for every command that differs.

## 6. Surface guides

### Buttons

- Verb plus object: "Buy number", "Send test message", "Create service".
- Name the cost on buttons that charge: "Buy number for 1.15 USD a month".
- Keep the same label for the same action across the Console.

### Error messages

- Format: error code, a short name, then the meaning in one sentence.
- In docs, follow with three parts in this order: Description, Possible causes, Possible solutions. Causes start with the faulty thing; solutions start with a verb.
- Show a wrong value and the corrected value side by side when the problem is formatting.
- Example: "Error 21408: Your account can't send to that country yet. Possible solution: enable the destination country in Messaging geographic permissions."

### Empty states

- Say what appears here and how it gets here.
- Link to the shortest guide that creates the first item.
- Example: "No phone numbers yet. Buy a number to start sending texts and receiving calls."

### Tooltips

- One sentence that explains a term or a field, with an example value.
- Example: "The number your messages come from, in E.164 format, such as +15555550100."

### Docs

- Open with what the reader will build, in one or two sentences, and offer a shortcut if one exists, such as a no-code option.
- Next, a prerequisites list with versions and links to installers.
- Then numbered steps. Each step has one action, the code or command, and the expected result.
- Give every command for macOS and Linux, Windows Command Prompt and PowerShell when they differ.
- End with "What's next" and 2 to 4 links to guides that build on this one.

### Emails

- Subject line says what happened and to which resource: "Your number +15555550100 was released".
- First line says whether the reader needs to act. If they do, give the step and the date.
- Keep it under 120 words. Link to the Console page that shows the details.

### Landing pages

- Headline names the outcome for the reader's customers, under 10 words.
- Under it, a sentence on how it works, plus a code sample or a short quickstart link.
- Use customer scenarios with a named, invented use case rather than adjectives.
- Two buttons: "Start for free" and "Talk to sales", or close equivalents.

### Release notes

- Title: product name, then what changed. "Verify: send codes over WhatsApp".
- First line: what the reader can now do. Second line: how to turn it on, with the parameter or setting.
- Flag anything that needs action, with the date it takes effect.

## 7. Do and don't

| Do | Don't |
| --- | --- |
| Replace `YOUR_ACCOUNT_SID` with the Account SID from the Console. | Add your credentials. |
| Save the file and run `node send.js`. After a few seconds, your phone shows the text. | Now simply run the script and you're done! |
| You'll need Python 3.10 or later and a phone that can receive texts. | Make sure you have the usual tools installed. |
| Error 21610: The recipient replied STOP. Don't send more messages unless they reply START. | Message blocked. |
| Store your Auth Token in an environment variable so it never lands in your repository. | WARNING!!! Never share your token!!! |
| No calls yet. Point a phone number at your webhook to receive one. | Crickets... nobody's called yet. |
| You sent your first text message! Next, learn how to reply to incoming messages. | Congratulations, you're now a messaging rock star! |
| Buy number for 1.15 USD a month | Get it now |
| Between 08:15 and 09:05 UTC, some texts to Canada were delayed. All were delivered. | We are experiencing some issues. |
| Send appointment reminders by text, and let patients reply to reschedule. | Revolutionize customer engagement with omnichannel magic. |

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

- No skipped steps. If a step is needed to reach the result, it is written down.
- No credentials hard-coded in examples, even fake-looking ones, without a note to move them to environment variables.
- No jokes or wordplay in errors, warnings or billing text. Playful sample data, such as a funny test message body, is allowed inside code only.
- No "simply", "just", "easy" or "quick" in instructions.
- No more than one exclamation mark per tutorial, and only in the completion line.
- No step without an expected result when the result is visible.

## 9. Agent guide

Follow this file for all user-facing text: Console interface, error messages, docs and tutorials, emails, landing pages and release notes. Code comments follow the project's conventions, but sample code in docs follows the placeholder and credential rules here. If a project rule conflicts with this file, the project rule wins for that point only.

Work in this order:

1. Identify the surface and read its guide in section 6.
2. Identify the reader's situation and read its tone in section 2.
3. For any procedure, write the prerequisites first, then one numbered step per action, then the expected result of each.
4. Check every command for operating-system differences and every credential for safe handling.
5. Run the self-check below and fix every failure.

When unsure, add the missing step rather than trimming one. A beginner who sees one extra step loses seconds; a beginner who hits a gap may give up. If a fact is missing, such as a price, a version or an error code, leave a placeholder like [VERSION] and say so. Never invent one.

### Self-check before returning text

1. Could someone new to this product follow every step without searching elsewhere?
2. Does each step have one action, and does each visible change have an expected result?
3. Are credentials shown as placeholders and kept in environment variables?
4. Does each error give the code, the meaning, a likely cause and a fix?
5. Is the text free of every pattern in section 8, including dashes and extra exclamation marks?
