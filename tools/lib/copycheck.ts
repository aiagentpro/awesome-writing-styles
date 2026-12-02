// Finds runs of N or more words in a style that also appear in one of its referenced pages.
// A match means the text may be copied and must be rewritten in our own words.

export interface CopyMatch {
  line: number; // line in the style file where the matching run starts
  words: string; // the matching run, normalised
  reference: string; // URL it matched
}

interface Token {
  word: string;
  line: number;
}

/** Lowercase words with apostrophes and punctuation variants folded, so formatting does not hide copies. */
export function tokenize(text: string): Token[] {
  const tokens: Token[] = [];
  text.split("\n").forEach((line, i) => {
    const clean = line
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/<!--.*?-->/g, " ")
      .replace(/[*_`#>|[\]()]/g, " ")
      .toLowerCase();
    for (const m of clean.matchAll(/[\p{L}\p{N}]+(?:'[\p{L}]+)?/gu)) tokens.push({ word: m[0], line: i + 1 });
  });
  return tokens;
}

function shingles(tokens: Token[], n: number): Set<string> {
  const out = new Set<string>();
  for (let i = 0; i + n <= tokens.length; i++) out.add(tokens.slice(i, i + n).map((t) => t.word).join(" "));
  return out;
}

/** Matching runs, merged so one long copied passage is reported once. */
export function findCopies(styleText: string, referenceText: string, reference: string, n: number): CopyMatch[] {
  const ref = shingles(tokenize(referenceText), n);
  const tokens = tokenize(styleText);
  const matches: CopyMatch[] = [];
  let i = 0;
  while (i + n <= tokens.length) {
    const key = tokens.slice(i, i + n).map((t) => t.word).join(" ");
    if (!ref.has(key)) {
      i++;
      continue;
    }
    let end = i + n;
    while (end < tokens.length && ref.has(tokens.slice(end - n + 1, end + 1).map((t) => t.word).join(" "))) end++;
    matches.push({ line: tokens[i]!.line, words: tokens.slice(i, end).map((t) => t.word).join(" "), reference });
    i = end;
  }
  return matches;
}
