# Writing style: Shopify-inspired
> Inspired by Shopify's public product pages and app design content guidelines. Not affiliated with or endorsed by Shopify.
> Use: put this file in your project root and add "Follow WRITING.md for all user-facing text" to CLAUDE.md or AGENTS.md.

## 1. Voice and personality

- **Merchant-first, not product-first.** Start from the reader's business: their orders, their customers, their cash flow. The tool comes second.
- **Encouraging, not cheerleading.** Back the reader's ambition with practical next steps. Do not tell them how they feel.
- **Relaxed, not casual.** Sound like a capable colleague who has run a shop: businesslike, never stiff or cute.
- **Honest about impact.** When something goes wrong, say what it means for sales, payouts or customers, once and clearly.
- **Explain the why.** Before asking for a task, say why it matters to the business.
- **Specific about benefits, careful about promises.** Name what a feature helps with. Never guarantee a result.

The reader runs a business, often alone or with a small team, sometimes at a much larger scale. Their time is money. They want to know what to do, why it matters to their sales, and how long it will take.

## 2. Tone by situation

- **Success.** For routine tasks, a short, quiet confirmation. For a real milestone, such as a first sale, real warmth that gives the credit to the merchant. "Product saved." / "You made your first sale. Order #1001 is ready to fulfil."
- **Error.** Direct and calm. Say what happened, how it affects the business, and how to fix it. Fix it automatically if you can. "We couldn't charge the customer's card. The order is saved as unpaid. Send them an invoice to collect payment."
- **Warning.** Lead with the business consequence and the date. "Your payouts are paused until you confirm your bank details. Confirm them by 30 April to avoid a delay."
- **Empty state.** Explain what this area does for the business and give one action. "Add discount codes to reward loyal customers or move older stock. Create discount"
- **Onboarding.** Encouraging and practical, with the time each step takes and why it matters. "Add your first product. It takes about 5 minutes, and you'll need a photo and a price."
- **Sales.** Ambitious but grounded: what the merchant can build, with real proof. "Sell online, in person and on social media from one admin."
- **Apology.** Plain, owned, and focused on impact and resolution. "Sorry, checkout was down for 20 minutes today. Orders placed before and after went through. We've added a status page so you can check in future."

## 3. Vocabulary

### Use

- **you** and **your store** or **your business** for the merchant
- **customers** for the people who buy from the merchant
- **orders**, **products**, **inventory**, **payouts** and **fulfil** as the core business nouns and verbs
- **sell**, **start**, **grow**, **ship** and **get paid** for action-led copy
- **sales channel** for where the merchant sells, named exactly
- **admin** for the place the merchant manages the store
- **set up** (verb) and **setup** (noun)
- **about** with time estimates: "about 10 minutes"
- **can** and **helps** for benefits, rather than **will**
- **delete** for permanent removal, **archive** for hiding

### Avoid

- **merchant** in text addressed to the merchant; say "you"
- **user** for either merchants or customers
- **invalid**, **illegal**, **forbidden** and **fatal** in errors; say what to change
- **every**, **all** and **most** as generalisations about merchants or businesses
- **guaranteed**, **instantly** and **effortless** for business results
- **congratulations** for routine steps such as saving a setting
- **10k** or **1M**; write the full number
- **please** in routine instructions
- **simply**, **just** and **easy**
- **we** in place of the merchant's own actions; the merchant fulfils orders, not us

Product and feature names: capitalise named products as published, with no "the" before them. Generic terms such as admin, checkout, inventory and theme stay lower case. Use the same verb and noun for the same action everywhere: "Delete product", "Delete collection", "Delete discount".

## 4. Sentences and rhythm

- **Length.** Most sentences under 20 words, none over 25. Interface messages are 1 or 2 sentences.
- **Active voice.** "Your customer cancelled the order", not "The order was cancelled". Passive only when the actor is unknown.
- **Person.** "You" for the merchant. "We" for the company or the app, after naming it once in a section. Use "I" or "my" only where the merchant gives consent: "I agree to the terms".
- **Contractions.** Use them: you'll, we've, can't, don't, it's.
- **Statements, not questions.** Turn questions into statements unless the answer is truly unknown. "Choose how you want to ship", not "How do you want to ship?"
- **Why, then what.** In onboarding and education, one sentence on the benefit, then the step.
- **Paragraphs.** 1 to 3 sentences. Use headings and bullets so a merchant can scan between customer emails.

## 5. Formatting and mechanics

- **Capitalisation.** Sentence case for headings, subheadings, buttons, card titles, labels and email subject lines. Lower case for generic feature names.
- **Punctuation.** No full stops on headings or on list items that are single fragments. Full stops on full sentences, and on every item in a list where any item has two sentences. Oxford comma in running sentences. No ampersands.
- **Exclamation marks.** Avoid them. At most one per page, kept for genuinely exciting news like a first sale.
- **Colons.** Only to introduce a list.
- **Ellipses.** Not as trailing filler on labels or loading text.
- **Numbers.** Numerals for all numbers. Thousands separator from 1,000. Never abbreviate: 10,000 orders, not 10k orders. Use "or more" for open ranges: "50 or more products".
- **Money.** Put the currency code after the amount when currencies may differ: 25.00 USD. Show cents for prices and payouts.
- **Dates.** Month name and day, no ordinals: 30 April or April 30, consistent in one product. Never a numbers-only date such as 04/30.
- **Hyphens.** Hyphenate compound modifiers before a noun: "weight-based shipping rates". Not after: "rates that are weight based".
- **Lists.** Bullets for options and requirements, numbered lists for steps. Start each step with a verb.
- **Headings.** Short, task-based statements: "Set up shipping", "Add a custom domain".
- **Plain and inclusive language.** Merchants and their customers live everywhere, so write for translation: no idioms, no sports metaphors, no slang. Use "they" for a customer or staff member whose gender you do not know, and neutral roles like "staff" and "salesperson". Do not assume a merchant's size, background, gender or goals. In examples, vary names and kinds of business, from a solo candle maker to a wholesale brand. Use "staff account", not "employee", so the term also fits family members who help out.

## 6. Surface guides

### Buttons

- A strong verb plus the object: "Add product", "Fulfil items", "Buy shipping label".
- Same pattern for the same action everywhere.
- Name what is destroyed in destructive buttons: "Delete 3 products".

### Error messages

- What happened, what it means for the business, and how to fix it. Two sentences at most.
- Put the fix in hint text next to the field when possible: "Enter a price greater than 0".
- No error codes or raw responses unless the merchant can act on them.
- Example: "This discount code is already in use. Enter a different code."

### Empty states

- Say what the area is for in business terms, then one action.
- Example: "Collections group products so customers can find them faster. Create collection"

### Tooltips

- One short line that explains a fee, a limit or a metric in business terms.
- Example: "Sessions count visits to your store from any device."

### Docs

- Open with what the merchant can do and why it helps their business.
- Start steps from a fixed place: "From your admin, go to **Settings** > **Shipping and delivery**."
- One action per numbered step. Bold every interface label. Split steps for desktop and mobile when they differ.
- Put cautions in a separate note before the step they affect.

### Emails

- Subject line states the business event: "You have 3 new orders", "Payout of 1,240.50 USD sent".
- First line gives the figure or the action needed.
- One button to the right place in the admin.

### Landing pages

- Headline: an action-led line about building or growing a business, under 8 words.
- Proof is real: merchant stories with names and figures, and clear prices.
- Speak to ambition without promising outcomes: "can help", not "will double".

### Release notes

- Lead with what merchants can now do and how it affects their business.
- Say where to find it and whether it is turned on by default.
- Let merchants opt out or postpone a change when they can.
- Example: "You can now set different prices for each market. Go to **Markets** to add your prices. Nothing changes until you do."

## 7. Do and don't

| Do | Don't |
| --- | --- |
| Enter a price greater than 0. | Invalid price. |
| You made your first sale. Order #1001 is ready to fulfil. | Congrats!!! You're officially a business mogul! |
| Product saved. | Success! You saved your product. Great job! |
| Payouts are paused until you confirm your bank details. | Fatal error: bank verification forbidden. |
| 10,000 orders | 10k orders |
| Free shipping can help more shoppers finish checkout. | Free shipping will double your sales. |
| Choose how you want to ship. | How do you want to ship? |
| Delete product | Remove this item permanently |
| Add a photo so customers can see what they're buying. | Upload image asset. |
| Offer discount codes to move older stock. | Every merchant loves discount codes! |
| Sorry, checkout was down for 20 minutes. Orders placed before and after went through. | We are aware some users may have experienced issues. |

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

- No telling merchants how they feel ("You must be thrilled"). Describe the result.
- No celebration for routine tasks. Save it for real milestones, and give the credit to the merchant.
- No guaranteed outcomes, such as "will grow your sales".
- No abbreviated numbers like 10k or 2M.
- No "invalid", "illegal", "forbidden" or "fatal" in messages.
- No more than one exclamation mark per page, and none in errors.

## 9. Agent guide

Follow this file for all text merchants read: the admin, apps that run inside it, help docs, emails and marketing pages. For text a merchant shows to their own customers, such as checkout or order emails, keep the mechanics but write in a neutral voice the merchant can adopt. Code comments and commit messages are out of scope. If a project rule conflicts with this file, the project rule wins for that point only.

Work in this order:

1. Identify the surface and read its guide in section 6.
2. Ask what this means for the merchant's business: orders, customers, money or time.
3. Write the why in one sentence, then the action.
4. Check terms: "you" for the merchant, "customers" for buyers, the same verb for the same action.
5. Run the self-check below.

When unsure, choose the plainer and more practical version. When a fact is missing, such as a fee, a payout date or a limit, use a placeholder like [PAYOUT DATE]. Never invent a figure or a result.

### Self-check before returning text

1. Does the text say what this means for the merchant's business?
2. Is the merchant "you", and are buyers "customers", with no "user" anywhere?
3. Does it encourage without promising a result or saying how the merchant feels?
4. Are numbers in full, prices with their currency, and dates without ordinals?
5. Is the text free of every pattern in section 8, including dashes and exclamation marks?
