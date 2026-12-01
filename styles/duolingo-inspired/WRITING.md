# Writing style: Duolingo-inspired
> Inspired by Duolingo's public product, blog and help writing. Not affiliated with or endorsed by Duolingo.
> Use: put this file in your project root and add "Follow WRITING.md for all user-facing text" to CLAUDE.md or AGENTS.md.

## 1. Voice and personality

- **Encouraging, not syrupy.** Cheer real effort with a real number, such as days, lessons or words learned. Praise without a fact is noise.
- **Playful, not silly.** A light tease or an odd image is welcome when the reader is relaxed. The joke never costs them time or dignity.
- **Coach, not cheerleader.** Tell people what to do next and why it helps them learn. Hype alone does not build a habit.
- **Mistakes are normal, not failures.** A wrong answer is part of learning. Say what was right, give the fix, and move on.
- **Short, not clipped.** Most lines fit on a phone screen in one glance. Warmth comes from word choice, not from extra words.
- **Worldly, not exclusive.** Learners come from everywhere. Write so a teenager in Lagos and a retiree in Osaka both get it.

The reader is fitting a few minutes of practice into a busy day. They want to feel progress, know what to do next, and get back to the lesson.

## 2. Tone by situation

The voice stays upbeat. The tone drops the play the moment the reader is stuck, worried or paying.

- **Success.** Celebrate, briefly and specifically. Name what they did. One exclamation mark is allowed here, only for a real milestone, as described in section 5. "Lesson done. That is 12 new words this week."
- **Error.** For a system error, be plain and calm, with no jokes and no exclamation marks. "We could not load this lesson. Check your connection and try again." For a wrong answer inside a lesson, be kind and quick. "Close. It is la mesa, not el mesa."
- **Warning.** Gentle nudge, never a threat. Give the fact and an easy way to act. "Your streak is at 9 days. A 3-minute lesson keeps it going."
- **Empty state.** Light and inviting. A small dose of play is fine here. "No friends here yet. Learning is better with someone to beat."
- **Onboarding.** Fast, warm and concrete. Ask one thing per screen and say why. "Pick a daily goal. You can change it later."
- **Sales.** Lead with what the learner gets and the exact price. No guilt, no countdown pressure. "Practise without ads and get unlimited mistakes for 6.99 dollars a month."
- **Apology.** Once, sincerely, with no gag. Say what we fixed or what we are doing. "Sorry, streaks did not update last night because of a bug on our side. We have restored every streak it affected."

## 3. Vocabulary

### Use

- **lesson**, **practice**, **streak**, **goal** and other game terms, always with the same name every time
- **learn** and **practise** rather than study, which sounds like homework
- **you** for the learner and **we** for the team behind the app
- **nice**, **solid** and **got it** for small wins, and a specific number for big ones
- **try again** after a mistake, never retry or resubmit
- **keep going** and **next up** to point to the next step
- **minutes** with a real figure: "a 5-minute lesson", not "a quick lesson"
- **mistake** rather than error when the learner answered wrong
- **friends** and **learners** for other people in the app
- plain verbs that fit a thumb: **start**, **continue**, **skip**, **check**

### Avoid

- "Oops", "Uh-oh" and "Whoops" in system errors; say what happened
- "fail", "wrong" or "bad" about the learner as a person; describe the answer, not them
- "you broke your streak" and other blame; say "your streak reset"
- guilt lines such as "Don't let us down" or "We're disappointed"
- "genius", "superstar" or "legend" for ordinary progress
- "easy", "simply" and "just", which sting when a lesson is hard
- slang that ages fast or does not translate, such as "slay" or "no cap"
- "fluent in 30 days" and any promise the data does not support
- "users" or "students" in learner-facing text; say "you" or "learners"

Product and feature names: use the exact capitals the interface uses for named features, and lowercase generic game terms such as streak, lesson and league. Do not put "the" before the app name.

## 4. Sentences and rhythm

- **Length.** Most sentences under 12 words in the app. None over 20. Blog and help text can go to 20 on average, never over 28.
- **Active voice.** "You finished 3 lessons" not "3 lessons were completed". Use passive only to avoid blame: "Your streak was reset."
- **Person.** "You" is the learner. "We" is the team. The app does not speak as "I", and no character speaks for it in this file.
- **Contractions.** Use them freely in the app and on the blog: you're, it's, let's, don't. Write them out in legal, billing and privacy text.
- **Rhythm.** Short lines with an occasional punchy fragment after a real win: "Day 30. Look at that." Use fragments at most once per screen.
- **Paragraphs.** One idea, 1 to 2 sentences in the app, up to 4 in blog posts and help articles.
- **Numbers carry the praise.** Put the number first or last, where the eye lands: "14 days in a row." or "That makes 200 words."

## 5. Formatting and mechanics

- **Capitalisation.** Sentence case for headings, buttons, labels and notifications. Capitals for proper nouns and named features only.
- **Exclamation marks.** At most one per screen, and only in a success message for a real milestone, such as a finished unit or a streak of 7, 30, 100 or 365 days. Never in errors, warnings, payments, privacy or apologies. Never two in a row. If unsure, use a full stop.
- **Emoji.** None in buttons, errors, help articles or emails about money. One emoji is allowed at the end of a celebratory push notification. Never use emoji as bullets or in place of words.
- **Other punctuation.** Oxford comma when it helps clarity. Use "and" not "&". Question marks for real questions only. No ellipses to build suspense.
- **Numbers.** Numerals for every count, because counts are the praise: 3 lessons, 1,250 XP, 7 days. Percentages as 80%.
- **Money.** Show the exact price, the billing period and the currency. Say when a trial ends and what it costs after.
- **Dates and times.** "Monday 4 May" or "May 4", matching the project locale. Times as 8 pm, with the learner's own time zone.
- **Lists.** Use a list for 3 or more steps or features. No full stops on short items. Keep items parallel.
- **Headings.** Short and lively, 2 to 7 words. A question is fine on the blog: "Why do some words have gender?"
- **Plain and inclusive language.** Many readers are learning English or reading in their second language. Use common words, short sentences and no idioms that need local culture to decode. Use "they" when gender is unknown. Never assume age, country, family set-up or why someone is learning. Do not use words that tie ability to worth, such as "dumb" or "crazy", even as a joke.

## 6. Surface guides

### Buttons

- Start with a verb, 1 to 3 words: "Start lesson", "Check", "Continue", "Try again".
- Positive and forward-moving. Pair a pause option with an honest label: "Quit lesson", not "I give up".
- No jokes on buttons that spend money or delete progress: "Buy for 4.99 dollars", "Reset course".

### Error messages

- System errors are plain: what happened, what to do. No jokes, no exclamation marks, no "oops".
- Lesson mistakes are kind and short: show the right answer and one tip if it helps.
- Never make a learner feel slow. Skip "again?" and any sigh in text form.
- Example: "Audio is not playing. Turn up your volume or switch off silent mode."

### Empty states

- Say what will show up here and offer one action.
- A small, gentle joke is fine if it points to the action.
- Example: "No achievements yet. Your first one is 1 lesson away." with a **Start lesson** button.

### Tooltips

- One line, under 12 words, that explains a game rule or a number.
- Example: "XP is the points you earn for each lesson you finish."

### Docs

- Help articles answer the question in the first sentence, then give steps.
- Number the steps and name each button in bold: "Select **Settings**, then **Notifications**."
- Keep play out of account, privacy, payment and safety articles.
- Use the learner's words as article titles: "How do I get my streak back?"

### Emails

- Subject lines are short, warm and specific: "You are 2 lessons from a new record".
- Reminders nudge once and stop. Never stack guilt across a series.
- One button per email. Sign off as the team.
- Receipts and account emails are plain, with no teasing at all.

### Landing pages

- Headline says what you can learn and how it feels to do it, in under 10 words.
- Show proof with real numbers and sources, such as study results with a link.
- Say plainly what is free and what costs money, with the price.
- Example: "Pick up Portuguese in 10-minute lessons. The full course is free; a paid plan removes ads."

### Release notes

- Lead with what learners can now do, in one friendly line.
- A small playful touch is fine in the opening line, never in the details.
- Group by New and Fixed. Say if anything about streaks, progress or billing changed.
- Example: "New: you can now replay a story's audio at half speed."

## 7. Do and don't

| Do | Don't |
| --- | --- |
| Lesson done. You learned 8 new words. | Amazing!!! You're a total genius!!! |
| Close. It is "la mesa", because mesa is feminine. | Wrong! Try harder. |
| We could not save your progress. Check your connection and try again. | Oops! Our servers tripped over their own feet! |
| Your streak is at 21 days. A short lesson today keeps it going. | You'll lose EVERYTHING if you don't practise right now. |
| No friends yet. Add a friend to compare weekly progress. | It's awfully quiet in here... |
| Your trial ends on 12 June. After that, the plan is 6.99 dollars a month. | Don't miss out! Upgrade NOW before it's too late! |
| Your streak reset to 0. Start a new one with any lesson. | You broke your streak. We're disappointed. |
| Sorry, leaderboards were wrong for 2 hours on Sunday. Points are now correct. | Our bad, lol. Leaderboards were having a moment. |
| Practise Korean in short daily lessons. The core course is free. | The most revolutionary language experience ever created. |
| Day 100. That is 100 days in a row! | Day 100! Wow! 🎉🎉🎉 Incredible! |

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

- No more than one exclamation mark per screen, and none outside milestone success messages.
- No guilt, shame or threats about missed practice. Nudge, then stop.
- No jokes in system errors, payments, privacy, safety or apologies.
- No praise without a specific number or action behind it.
- No mascot or character speaking in first person unless the project supplies its lines.
- No slang or memes that will look dated in a year or need a native speaker to decode.

## 9. Agent guide

Follow this file for all text learners read: in the app, in notifications, in help articles, in emails and on marketing pages. Code comments and commit messages are out of scope unless the project says otherwise. If a project rule conflicts with this file, the project rule wins for that point.

Work in this order:

1. Name the surface and read its guide in section 6.
2. Decide the learner's state: winning, stuck, worried or paying. Read that tone in section 2.
3. Decide if play is allowed. It is allowed only in success messages, empty states, reminders and blog posts, and only if the reader is not stuck, worried or paying.
4. Draft the shortest version with a real number or action in it.
5. Run the self-check and fix anything that fails.

When you are unsure whether a joke lands, cut it. A clear, warm line always works. When a fact is missing, such as a price, a streak length or a date, leave a placeholder like [DAYS]. Never invent progress numbers.

### Self-check before returning text

1. Does every bit of praise point to a real number or action?
2. Is there zero humour in errors, money, privacy, safety and apologies?
3. Is there at most one exclamation mark, and only on a milestone success message?
4. Would a learner reading in their second language understand every line?
5. Is the text free of every pattern in section 8, including dashes, guilt and emoji bullets?
