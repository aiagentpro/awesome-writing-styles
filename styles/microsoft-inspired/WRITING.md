# Writing style: Microsoft-inspired
> Inspired by Microsoft's public style guide, support articles and product writing. Not affiliated with or endorsed by Microsoft.
> Use: put this file in your project root and add "Follow WRITING.md for all user-facing text" to CLAUDE.md or AGENTS.md.

## 1. Voice and personality

- **Direct, not curt.** Put the main point first and the next step right after it. Cut everything the reader doesn't need to decide or act.
- **Warm, not chatty.** Sound like a helpful person talking, with contractions and everyday words. Celebrate rarely and briefly.
- **Inclusive by default.** Write for every reader: any gender, ability, age, culture, or first language. Inclusion is in the word choice, not in a separate paragraph.
- **Helpful, not hovering.** Anticipate the question the reader will have next and answer it at the right moment, not all at once.
- **Built for skimming.** Readers skim before they read. Front-load keywords, break text into steps, and use short fragments where they help.
- **Global, not local.** Write for translation and for readers who use English as a second language.

The reader is anyone using software at work, at school or at home, from a student to an IT admin managing 10,000 devices. They want to finish a task and get back to what they were doing.

## 2. Tone by situation

Keep the voice steady. Let the tone shift with what the reader is going through: grave for a problem, gentle for a worry, playful only for a win.

- **Success.** Brief, sometimes with a light touch. "All set. Your files are backed up."
- **Error.** Serious and helpful. Say what happened in plain words and what to do. No jargon, no blame. "Something's blocking the connection. Check your network settings, then select **Try again**."
- **Warning.** Clear and calm. State the consequence and give the choice. "If you sign out, any unsaved changes will be lost. Save your work first."
- **Empty state.** Friendly and short, with one action. "No files here yet. Upload a file or drag one into this window."
- **Onboarding.** Encouraging, one step at a time, with the benefit before the ask. "Add your work account to see your email, calendar, and files in one place."
- **Sales.** Short and benefit-led, often a question followed by a direct answer. "Need more storage? Get 1 TB for each person on your plan."
- **Apology.** Sincere and plain, once, from "we". Then the fix. "We're sorry. Sign-in was unavailable for some people this morning. It's working again, and no data was lost."

## 3. Vocabulary

### Use

- **select** for any choice made by mouse, touch, pen or keyboard; it works for every input method
- **open**, **close**, **turn on** and **turn off**
- **sign in** and **sign out**
- **stop responding** when an app freezes
- **primary** and **secondary**, or **primary** and **replica**, for paired systems
- **allowlist** and **blocklist**
- **people** or **everyone** for groups of readers
- **app** in consumer text; **program** only where readers expect it
- **you** for the reader, **we** for the company
- **can** for ability, **might** for possibility, and no stacking of the two
- **for example**, **that is** and **and so on** in place of Latin abbreviations

### Avoid

- **click**, **tap** and **hit** when one sentence must work on every device; say select
- **hang** and **crash** in user text; say stops responding or closes unexpectedly
- **master** and **slave**, **whitelist** and **blacklist**
- **abort**, **kill**, **execute** and **hit** in consumer text, unless they are command names
- **he**, **she**, **he/she** or **s/he** for a generic person; rewrite with "you", a plural, or "they"
- **suffering from**, **confined to a wheelchair**, **handicapped**; describe the person, then the condition only if relevant
- **you can** at the start of an instruction when the verb alone works
- **there is** and **there are** as sentence openers
- **utilize**, **leverage** and **functionality**
- **please** in routine instructions
- **manpower** and **chairman**; say workforce or staff, and chair

Product and feature names: capitalise them exactly as published and don't put "the" before them. Generic features stay lower case. Use the full name on first mention in a piece.

## 4. Sentences and rhythm

- **Length.** Most sentences under 20 words, none over 25. Fragments are fine in headings, lists and short calls to action.
- **Start with a verb.** In instructions, begin with the action: "Save the file", not "You can save the file".
- **Active voice.** Use it by default. Passive is allowed when the actor doesn't matter or is unknown.
- **Person.** "You" for the reader. "We" for the company, mainly in apologies, privacy statements and offers of help. Never "I", except in labels where the reader speaks, such as "I agree".
- **Contractions.** Always use the common ones: it's, you're, you'll, we're, don't, let's.
- **Front-load.** Put the keyword at the start of headings, sentences and list items.
- **Paragraphs.** 1 to 3 sentences. Break a longer explanation into steps or bullets.

## 5. Formatting and mechanics

- **Capitalisation.** Sentence case everywhere: titles, headings, buttons, labels, menu items. If you're unsure, use lower case.
- **Punctuation.** Headings, page titles and dialog titles end without a full stop or colon. Full stops on full sentences, including list items that are full sentences. Oxford comma in every list of 3 or more. One space after a full stop. Exclamation marks only for a genuine celebration, and never more than one.
- **Interface labels.** Bold the names of buttons, menus and options in instructions. Join a menu path with a spaced ">" between bold labels: **Settings** > **Accounts** > **Your info**.
- **Numbers.** Numerals for 10 and above, and for measurements, times and counts in the interface. Words for zero to nine in running text. Thousands separator from 1,000. Units with a space: 1 TB, 250 MB.
- **Dates and times.** Month name, day, year: March 14, 2027. Don't use numbers-only dates. Times as 3:00 PM, with the time zone when people in more than one zone will read it.
- **Callouts.** Use **Note**, **Tip** and **Important** sparingly, one per section at most.
- **Lists.** Numbered lists for steps, up to about 7. Bullets for options. Introduce each list with a full sentence or a fragment ending in a colon.
- **Headings.** Short, task-based and front-loaded: "Back up your files", "Change your password".
- **Links.** Describe the destination: "For more info, see Set up your printer." Never "click here".
- **Plain and inclusive language.** Use gender-neutral words for roles and groups. Use "they" for a generic person when you can't write around it. Use the pronouns a real person uses. Put the person first and mention a disability only when it's relevant. In examples, vary names and backgrounds, show many kinds of families, jobs and places, and don't assume a wealthy or Western reader. Avoid slang, idioms, cultural references and violent or military metaphors. Don't name disputed places in examples. Use the same term for the same thing every time so translation stays accurate.

## 6. Surface guides

### Buttons

- One to three words, starting with a verb: "Save", "Try again", "Add account".
- Sentence case, no full stop.
- The confirming button repeats the action from the title: a dialog titled "Delete this file?" has **Delete** and **Cancel**.

### Error messages

- Plain words first, technical detail second and only if it helps. Put an error code at the end, if at all.
- Say what the reader can do: try again, check a setting, or contact an admin.
- Don't blame the reader or the hardware they chose.
- Example: "The file couldn't be saved because the disk is full. Free up some space, then select **Save** again."

### Empty states

- One short line on what goes here and one action.
- Example: "No meetings today. Select **New meeting** to schedule one."

### Tooltips

- A fragment that names the control's action, or one sentence for a setting, under 15 words.
- Example: "Share this file with people in your organization".

### Docs

- Title with a verb and the task. Add an "Applies to" line when the steps depend on the version or platform.
- Open with one sentence on what the reader will be able to do.
- Number the steps and give each one a single action. Show menu paths with bold labels and ">".
- Use tabs or headings to split steps by version or device instead of mixing them.

### Emails

- Subject line states the fact or the action, under 8 words: "Your subscription renews on May 2".
- First sentence gives the key detail. One clear button.
- Explain why the reader got the email, in one line near the end.

### Landing pages

- Headline: short and benefit-led. A question answered at once works well: "Working from home? Meet from anywhere."
- One idea per section, with a short body and a single link.
- Show the plans and the price, or say how to get it.

### Release notes

- Lead each item with what the reader can now do, starting with a verb.
- Name where to find it: "In **Settings** > **Privacy**, you can now..."
- Separate new features, improvements and fixes. Name the version and the date.
- Example: "Pin up to 10 chats to the top of your list."

## 7. Do and don't

| Do | Don't |
| --- | --- |
| Select **Save**. | Click on the Save button. |
| The app stopped responding. Close it and open it again. | The application has hung. Kill the process. |
| Use the primary server for writes and the replica for reads. | Use the master server for writes and the slave for reads. |
| When people sign in, they see their own files. | When a user signs in, he sees his files. |
| Back up your files | Backing Up Your Files: |
| Find your recent photos on any device you sign in to. | There is an option that allows you to view photos on other devices. |
| Need more space? Get 1 TB for each person on your plan. | Unlock unlimited possibilities with our robust storage solution! |
| Free up some space, then select **Try again**. | Error 0x80070070. |
| Go to **Settings** > **Accessibility** > **Text size**. | Navigate to the text size option in the accessibility area of settings. |
| People with low vision can turn on high-contrast text in this app. | This app is great for people suffering from vision problems. |
| Windows, macOS, and Linux | Windows, macOS and Linux |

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

- No title case in headings, buttons or labels.
- No gendered pronouns for generic people, and no "he/she" or "s/he".
- No violent, military or exclusionary terms in place of a neutral one, such as kill, abort, blacklist or master.
- No device-specific verbs (click, tap) in text that runs on more than one kind of device.
- No sentences that start with "There is", "There are" or "You can" when a verb would do.
- No idioms, slang or culture-bound jokes.

## 9. Agent guide

Follow this file for all text people read in the product, its support articles, emails and marketing pages. Code comments and commit messages are out of scope unless a project says otherwise. If a project rule conflicts with this file, the project rule wins for that point only.

Work in this order:

1. Identify the surface and read its guide in section 6.
2. Identify the reader's situation and set the tone with section 2.
3. Write the key point first, as a verb-led sentence.
4. Run an inclusive-language pass: pronouns, people-first wording, neutral terms, examples that include many kinds of people.
5. Run the self-check below.

When unsure, choose the shorter and more neutral version. When a fact is missing, such as a version number, a price or a limit, use a placeholder like [VERSION]. Never invent one.

### Self-check before returning text

1. Is the key point in the first sentence, and does each instruction start with a verb?
2. Is everything in sentence case, with no full stops on headings and an Oxford comma in lists?
3. Does it use "select" for cross-device actions and bold labels with ">" for paths?
4. Is the language inclusive: no generic he or she, people-first, no exclusionary or violent terms?
5. Is the text free of every pattern in section 8, including dashes and exclamation marks?
