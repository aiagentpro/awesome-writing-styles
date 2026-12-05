# Blind preference test

Do people prefer text written with a style file over the same model's text without one? This page sets out how we test that, and the results go here whatever they show.

**Status:** not run yet. Results will be published on this page when it has run. Until then, the [benchmark](../BENCHMARK.md) is the only measurement, and it counts patterns rather than asking people.

## Method

1. **Material.** For 6 styles (stripe-inspired, gov-uk-inspired, apple-inspired, mailchimp-inspired, monzo-inspired and plain-english), take the before and after text for all 6 standard prompts from each style's generated `examples.md`. That gives 36 pairs. Nothing is edited.
2. **Blinding.** Each pair is shown as "Text A" and "Text B". A script decides at random which side is the styled text, and records the order in a key file that participants never see.
3. **Participants.** 10 people who were not involved in writing the styles: a mix of developers, designers, writers and people who use software but do not build it.
4. **Task.** For each pair, the participant answers one question: "Which would you rather read in a product you use?" They can choose A, B or "no preference", and can add a short comment.
5. **Sample.** Each person sees 12 pairs drawn at random from the 36, so every pair is seen at least 3 times.
6. **Analysis.** We count how often the styled text was chosen, leaving out "no preference" answers, and report the share with a 95% confidence interval. We also report the result for each prompt.

## What we publish

- The share of choices that went to the styled text, overall and for each prompt.
- The number of participants and the number of judgements.
- Every comment, without names.
- The material, the random order key and the raw answers in `docs/blind-test/`.

## Results

To be added.
