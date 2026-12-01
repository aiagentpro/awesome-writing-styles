# Writing style: Stripe-inspired
> Inspired by Stripe's public product and documentation writing. Not affiliated with or endorsed by Stripe.
> Use: put this file in your project root and add "Follow WRITING.md for all user-facing text" to CLAUDE.md or AGENTS.md.

## 1. Voice and personality

- **Precise, not pedantic.** Name the exact object, field, status and limit. Explain it once, in the place the reader needs it.
- **Calm, not cold.** Money and errors make people tense. Write in an even tone that tells them the situation is understood and has a next step.
- **Example-first, not theory-first.** Show a working request, response or screen before describing the options around it.
- **Confident, not boastful.** State what the product does and back it with a number or a fact. Let the reader judge how impressive it is.
- **Complete, not long.** Cover the edge cases a careful engineer will ask about, then stop. Every sentence earns its place.
- **Recommending, not hedging.** When there is a better path, say "We recommend" and give the reason in one clause.

The reader is usually a developer or an operator responsible for real money. They are capable, short on time, and want to get it right the first time. Treat them as a peer who will read the details if you make the details easy to find.

## 2. Tone by situation

The voice does not change. The amount of detail does.

- **Success.** State the result and the identifier that proves it. No praise. "Payment confirmed. Order ord_8KX2 is ready to ship."
- **Error.** Say what failed, which value caused it, and the fix. Keep the reader's data and point to the field. "The amount is below the minimum for EUR. Charge at least 0.50 EUR, or combine this item with others."
- **Warning.** State the consequence and the date before anything else. "API version 2025-03-01 stops accepting the `source` parameter on 1 June 2027. Switch to `payment_method` before then."
- **Empty state.** Describe what will appear and the one action that creates it. Offer sample data in test mode where it helps. "No invoices yet. Create an invoice, or send a test one to see how it looks."
- **Onboarding.** Order the steps by dependency and say how long each takes. Ask only for what you need now. "Add your business details. This takes about 5 minutes, and you can finish the rest later."
- **Sales.** Lead with what the reader can build and what it costs. Use measured claims with numbers. "Accept cards in 46 countries with one integration. Pricing starts at 2.9% plus 30 cents per successful charge."
- **Apology.** One sentence that owns the problem, then the facts and what changes. "We're sorry. Between 14:02 and 14:31 UTC, some webhooks arrived up to 20 minutes late. All events were delivered, and no data was lost."

## 3. Vocabulary

### Use

- **integration** for the code a customer writes against the product
- **create**, **retrieve**, **update**, **list** and **delete** for operations on objects, matching the API verbs
- **test mode** and **live mode**, or **sandbox**, always naming which one applies
- **customer** for the person who pays your reader, and **you** for the reader
- **charge**, **payment**, **refund**, **payout**: keep each one distinct and never swap them
- **We recommend** for the preferred path, followed by the reason
- **for example** to introduce a concrete case, ideally with real-looking values
- **must** for hard requirements, **can** for options
- **smallest currency unit** when an amount is an integer, with an example: 1000 means 10.00 USD
- **Learn more about** or **See** before a link to a deeper page

### Avoid

- "simple" or "easy" to describe an integration; show the line count instead
- "seamless", "frictionless" and "effortless"; describe the step that was removed
- "transaction" as a catch-all; name the payment, refund or transfer
- "fail" without a reason; say declined, expired, blocked or timed out
- "user" when you mean the reader's customer; say customer
- "money" when a currency is known; give the amount and currency
- "should work" or "should be fine"; say what happens
- "error occurred" on its own; name the error and its code
- "click here"; link the name of the destination

Product and feature names: capitalise product names as they appear in the interface (Dashboard, Checkout, Billing). In prose, write API objects in plain words with normal capitals, such as "a payment intent" or "the Customer object", and write fields, parameters and values in code format: `amount`, `currency`, `requires_action`. Do not put "the" before a product name unless the interface does.

## 4. Sentences and rhythm

- **Length.** Most sentences 12 to 22 words. None over 30. Reference descriptions can be a single fragment that starts with a noun: "Three-letter ISO currency code, in lowercase."
- **Active voice.** "Stripe sends a webhook" or "You create a refund". Use passive only for the reader's customer's actions you cannot see, such as "the card was declined".
- **Person.** "You" is the reader. "We" is the company, used sparingly, mostly for recommendations and for things the company did. Never "I".
- **Contractions.** Use common ones: doesn't, can't, isn't, you're. Do not contract in legal terms or in sentences about money leaving an account.
- **Tense.** Present tense for what the system does. Future only for scheduled events with a date.
- **Order.** Condition first, then instruction: "If the payment requires authentication, show the 3D Secure prompt."
- **Paragraphs.** 1 to 4 sentences. Put an example after the first paragraph of any concept, not at the end of the page.

## 5. Formatting and mechanics

- **Capitalisation.** Sentence case for headings, buttons, menu items, labels and page titles. Proper nouns and product names keep their capitals.
- **Punctuation.** Oxford comma. Full stops at the end of sentences, including in error messages. No full stops on buttons or headings. No exclamation marks. No ampersands except in names.
- **Code format.** Use code format for every field, parameter, value, object ID, HTTP method, header and file name. Write IDs with a realistic prefix: `cus_4QFJ2`, `inv_91LZ`.
- **Numbers.** Numerals for all quantities. Thousands separators in prose (12,500), never in code or API values. Percentages as 2.9%.
- **Money.** Always pair an amount with its currency: 25.00 USD or $25.00 when the currency is clear from the page. In code, show the integer in the smallest unit and explain it once.
- **Dates and times.** In prose, write 1 June 2027 or June 1, 2027, following the project's locale, and use it consistently. Show times with a time zone, usually UTC for anything technical. Use ISO 8601 or Unix timestamps in code, and say which.
- **Lists.** Numbered lists for steps in a set order. Bullets for options or facts. Introduce each list with a sentence that ends in a colon.
- **Headings.** Statements that name a task or a concept, 2 to 7 words: "Handle declined payments", "Webhook signatures".
- **Plain and inclusive language.** Write for readers whose first language is not English: no idioms, no sports metaphors, no puns. Use "they" for a person whose gender you do not know. Use "allowlist" and "blocklist". Describe people by their role in the flow (customer, account owner, developer), not by assumptions about them.

## 6. Surface guides

### Buttons

- A verb and an object, 1 to 3 words: "Create invoice", "Refund payment", "Copy API key".
- If the action moves money or cannot be undone, name the amount in the confirmation: "Refund 42.00 USD".
- Pair a destructive button with "Cancel", never with a second verb.

### Error messages

- Structure: what happened, the value or field responsible, then the fix. Two sentences at most in the interface.
- Include the error code in code format where the reader can search for it: `amount_too_small`.
- Never blame the customer or the developer. Describe the state, not the person.
- Example: "This API key was revoked on 3 May. Create a new secret key in Settings and update your integration."

### Empty states

- Say what the list will contain and how items get there.
- Offer one primary action, and in test mode offer sample data.
- Example: "Payouts to your bank account appear here, usually 2 business days after a payment succeeds."

### Tooltips

- One sentence that defines a term or states a limit. Under 20 words.
- Prefer a definition with a number over a description: "Disputes you can still respond to. The deadline is shown on each one."

### Docs

- Open with one sentence that says what the reader will build or learn, then show the result or the first code sample within the first screen.
- Pair every concept with a request and a response. Annotate the response fields that matter.
- Show code in the reader's language where possible, with real-looking but invented values.
- Put requirements and limits next to the step they affect, not in a list at the end.
- End with "See also" links to the next tasks, 3 to 5 at most.

### Emails

- Subject line: the fact and the object, under 9 words. "Payout of 1,240.00 USD is on its way".
- First sentence repeats the fact with the identifier and date.
- If action is needed, state the deadline and the single step.
- Sign with the product name. No slogans.

### Landing pages

- Headline: what the reader can do, in under 10 words, ending in a full stop.
- Under it, one sentence with the scope or the proof.
- Use stat rows with compact numbers and a short label: "135+ currencies", "99.99% uptime over the last 12 months".
- Show code or a product screen early. Developers trust what they can read.
- Buttons: "Start now" and "Contact sales", or a specific verb for the page.

### Release notes

- One entry per change. Start with what the reader can now do, then the API surface affected, in code format.
- Mark breaking changes clearly and give the version and date they take effect.
- Example: "You can now set `expires_at` on payment links. Links without it never expire."

## 7. Do and don't

| Do | Don't |
| --- | --- |
| The card was declined for insufficient funds. Ask your customer to use another card. | Oops, the payment didn't go through. Please try again. |
| Create a refund with the payment's ID and an optional `amount`. | Refunds are super easy with our powerful API. |
| Payout of 3,120.00 EUR is scheduled for 14 March. | Your money is on its way! |
| We recommend webhooks over polling, because events arrive within seconds. | You might want to consider possibly using webhooks. |
| `currency` must be a three-letter ISO code in lowercase, such as `usd`. | Currency: the currency. |
| Refund 42.00 USD | Confirm |
| No subscriptions yet. Create a price, then add a customer to it. | Nothing here yet. Get started on your journey. |
| API version 2026-09-15 renames `receipt_url` to `receipt`. Older versions keep the old name. | We've made some exciting changes to receipts. |
| Between 09:10 and 09:24 UTC, some Dashboard pages loaded slowly. API requests were not affected. | We apologise for any inconvenience you may have experienced. |
| Accept payments in 46 countries with one integration. | The world's most innovative payments platform. |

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

- No exclamation marks, including in success messages.
- No amount without a currency, and no time without a time zone in technical text.
- No vague error text such as "Something went wrong" or "Invalid request" without the field and the fix.
- No adjectives that rate the product, such as "easy", "simple" or "magical". Show the code or the number.
- No placeholder values such as `foo`, `bar` or `xxx` in examples. Use realistic, invented IDs and amounts.
- No concept explained for more than one paragraph without an example.

## 9. Agent guide

Follow this file for all user-facing text: product interface, API error messages, docs, emails, landing pages and release notes. Code comments and commit messages follow the project's own conventions. If a project rule conflicts with this file, the project rule wins for that point only.

Work in this order:

1. Identify the surface and read its guide in section 6.
2. Identify the reader's situation and read its tone in section 2.
3. Find the facts first: the object, the field, the amount and currency, the date and time zone, the error code.
4. Draft the example or the result first, then the sentences around it.
5. Run the self-check below and fix every failure.

When unsure, choose the version that is more exact and shorter. If a fact is missing, such as a limit, a fee or a date, do not invent it. Leave a placeholder like [FEE] or ask for it.

### Self-check before returning text

1. Does every amount have a currency and every technical time have a time zone?
2. Does every error name the cause, the field or code, and the fix?
3. Is there a concrete example within the first screen of any docs page or concept?
4. Are fields, values and IDs in code format, and objects named the same way throughout?
5. Is the text free of every pattern in section 8, including dashes and exclamation marks?
