// Builds the launch image: the same prompt answered by generic AI and by 6 styles, as a phone-shaped SVG
// (1080 by 1920) so it reads at phone size.
// Text comes only from generated examples.md files, so the image is as honest as the examples.

export interface ExamplePair {
  before: string;
  after: string;
}

/** Reads the before and after text for prompt number `n` (1-based) from an examples.md file. */
export function readExample(markdown: string, n: number): ExamplePair | undefined {
  const sections = markdown.split(/^## (?=\d+\. )/m);
  const section = sections.find((s) => s.startsWith(`${n}. `));
  if (!section) return undefined;
  const block = (label: string) => {
    const m = new RegExp(`### ${label}\\n\\n(\`{3,})text\\n([\\s\\S]*?)\\n\\1`).exec(section);
    return m?.[2]?.trim();
  };
  const before = block("Before");
  const after = block("After");
  return before !== undefined && after !== undefined ? { before, after } : undefined;
}

const escapeXml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Smallest font size used anywhere in the image. Shown 390 px wide on a phone, 32 px becomes about 11.5 px. */
export const MIN_FONT_PX = 32;

/** Turns model output into display lines: keeps line breaks and list items (as bullets), removes blank
 *  lines and markdown marks for bold, code and headings. Underscores inside words are kept. */
export function textLines(text: string): string[] {
  return text
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l !== "")
    .map((l) =>
      l
        .replace(/^#+\s+/, "")
        .replace(/^>\s*/, "")
        .replace(/^[-*]\s+/, "\u2022 ")
        .replace(/\*\*(.+?)\*\*/g, "$1")
        .replace(/`([^`]*)`/g, "$1"),
    );
}

/** Wraps plain text to lines of at most `width` characters, cut to `maxLines` with an ellipsis. */
export function wrap(text: string, width: number, maxLines: number): string[] {
  const words = text.replace(/[ \t\r\n]+/g, " ").trim().split(" "); // a no-break space keeps words together
  const lines: string[] = [];
  let line = "";
  for (const w of words) {
    if (line && (line + " " + w).length > width) {
      lines.push(line);
      line = w;
    } else line = line ? `${line} ${w}` : w;
  }
  if (line) lines.push(line);
  return truncate(lines, width, maxLines);
}

function truncate(lines: string[], width: number, maxLines: number): string[] {
  if (lines.length <= maxLines) return lines;
  const cut = lines.slice(0, Math.max(1, maxLines));
  const last = cut.length - 1;
  cut[last] = `${cut[last]!.slice(0, width - 3).trimEnd()}...`;
  return cut;
}

/** Shares `budget` lines between cards: short cards keep every line, long ones split what is left. */
function shareLines(needs: number[], budget: number): number[] {
  const out = needs.map(() => 0);
  let left = budget;
  const order = needs.map((n, i) => ({ n, i })).sort((a, b) => a.n - b.n);
  order.forEach(({ n, i }, k) => {
    const give = Math.max(1, Math.min(n, Math.floor(left / (order.length - k))));
    out[i] = give;
    left -= give;
  });
  return out;
}

export function renderLaunchSvg(opts: { tagline: string; prompt: string; generic: string; styles: { name: string; text: string }[] }): string {
  const W = 1080;
  const H = 1920;
  const pad = 56;
  const gap = 14;
  const body = MIN_FONT_PX;
  const lineH = 40;
  const charsFor = (px: number, w: number) => Math.floor(w / (px * 0.52));

  const head: string[] = [];
  let y = 40;
  for (const l of wrap(opts.tagline, charsFor(52, W - 2 * pad), 3)) {
    y += 64;
    head.push(`<text x="${pad}" y="${y}" font-size="52" font-weight="800" fill="#111827">${escapeXml(l)}</text>`);
  }
  y += 12;
  for (const l of wrap(`Prompt: ${opts.prompt}`, charsFor(body, W - 2 * pad), 3)) {
    y += lineH;
    head.push(`<text x="${pad}" y="${y}" font-size="${body}" fill="#4b5563">${escapeXml(l)}</text>`);
  }
  const top = y + 28;

  const cards = [{ name: "Generic AI", text: opts.generic, highlight: true }, ...opts.styles.slice(0, 6).map((s) => ({ ...s, highlight: false }))];
  const inner = W - 2 * pad - 48;
  const width = charsFor(body, inner);
  const full = cards.map((c) => textLines(c.text).flatMap((l) => wrap(l, width, 99)));
  const chrome = 56 + 22; // title row plus bottom padding
  const budget = Math.floor((H - top - pad - (cards.length - 1) * gap - cards.length * chrome) / lineH);
  const share = shareLines(full.map((l) => l.length), budget);

  let cy = top;
  const drawn = cards.map((c, i) => {
    const lines = truncate(full[i]!, width, share[i]!);
    const h = chrome + lines.length * lineH;
    const x = pad;
    const tspans = lines.map((l, j) => `<tspan x="${x + 24}" dy="${j === 0 ? 0 : lineH}">${escapeXml(l)}</tspan>`).join("");
    const svg = [
      `<rect x="${x}" y="${cy}" width="${W - 2 * pad}" height="${h}" rx="16" fill="${c.highlight ? "#fff4f2" : "#ffffff"}" stroke="${c.highlight ? "#d4523c" : "#d0d4da"}" stroke-width="3"/>`,
      `<text x="${x + 24}" y="${cy + 44}" font-size="34" font-weight="700" fill="${c.highlight ? "#b42318" : "#111827"}">${escapeXml(c.name)}</text>`,
      `<text x="${x + 24}" y="${cy + 44 + lineH + 2}" font-size="${body}" fill="#1f2937">${tspans}</text>`,
    ].join("\n");
    cy += h + gap;
    return svg;
  });

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="t d">
<title id="t">${escapeXml(opts.tagline)}</title>
<desc id="d">The same prompt, "${escapeXml(opts.prompt)}", answered by a model with no style file and with ${opts.styles.slice(0, 6).length} writing styles.</desc>
<rect width="${W}" height="${H}" fill="#f3f4f6"/>
<g font-family="Inter, Helvetica, Arial, sans-serif">
${head.join("\n")}
${drawn.join("\n")}
</g>
</svg>
`;
}

/** Smallest font in the social preview. Shown 600 px wide in a link card, 24 px becomes about 11 px. */
export const SOCIAL_MIN_FONT_PX = 24;

export interface SocialPreview {
  label: string;
  headline: string[];
  subline: string;
  command: string;
  stats: { value: string; label: string }[];
  footnote: string;
  prompt: string;
  before: { title: string; text: string };
  after: { title: string; text: string };
  /** Phrases to mark in the before text: the anti-slop pattern matches found in it. */
  flagged: string[];
}

const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Template fields that models write, such as [PRODUCT NAME]. Shown in grey so they read as slots. */
const PLACEHOLDER = /(\[[A-Z][A-Z0-9_ ,.\u00a0]*\]?)/;
/** Joins a placeholder's words with no-break spaces, so wrapping never splits it. */
export const keepPlaceholders = (text: string) => text.replace(/\[[A-Z][A-Z0-9_ ,.]*\]/g, (m) => m.replace(/ /g, "\u00a0"));

/** One line of text as SVG tspans: flagged phrases in red and underlined, placeholders in grey. */
function markLine(line: string, flagged: string[]): string {
  const flag = flagged.length ? new RegExp(`(${flagged.map(escapeRegExp).join("|")})`, "gi") : undefined;
  return line
    .split(PLACEHOLDER)
    .map((part, i) => {
      if (i % 2 === 1) return `<tspan fill="#a8a29e">${escapeXml(part)}</tspan>`;
      if (!flag) return escapeXml(part);
      return part
        .split(flag)
        .map((p, j) => (j % 2 === 1 ? `<tspan fill="#b42318" font-weight="700" text-decoration="underline">${escapeXml(p)}</tspan>` : escapeXml(p)))
        .join("");
    })
    .join("");
}

/** The 1280 by 640 social preview for GitHub and link cards. Brand-free: a headline, the install
 *  command and the benchmark on the left; one prompt answered without and with a style on the right. */
export function renderSocialSvg(o: SocialPreview): string {
  const W = 1280;
  const H = 640;
  const pad = 56;
  const body = SOCIAL_MIN_FONT_PX;
  const lineH = 30;
  const leftW = 600;
  const rightX = 680;
  const rightW = W - pad - rightX;
  const sans = "Inter, Helvetica, Arial, sans-serif";
  const mono = "'SF Mono', Menlo, Consolas, monospace";
  const charsFor = (px: number, w: number) => Math.floor(w / (px * 0.52));

  const left: string[] = [];
  left.push(`<text x="${pad}" y="92" font-family="${mono}" font-size="${body}" fill="#57534e">${escapeXml(o.label)}</text>`);
  let y = 92;
  for (const l of o.headline) {
    y += 70;
    left.push(`<text x="${pad}" y="${y}" font-size="62" font-weight="800" fill="#1c1917" letter-spacing="-1">${escapeXml(l)}</text>`);
  }
  y += 14;
  for (const l of wrap(o.subline, charsFor(26, leftW), 3)) {
    y += 36;
    left.push(`<text x="${pad}" y="${y}" font-size="26" fill="#44403c">${escapeXml(l)}</text>`);
  }
  y += 28;
  left.push(`<rect x="${pad}" y="${y}" width="${leftW}" height="56" rx="10" fill="#1c1917"/>`);
  left.push(`<text x="${pad + 20}" y="${y + 37}" font-family="${mono}" font-size="${body}" fill="#fafaf9">${escapeXml(o.command)}</text>`);
  y += 56 + 60;
  const statW = leftW / o.stats.length;
  o.stats.forEach((s, i) => {
    const x = pad + i * statW;
    left.push(`<text x="${x}" y="${y}" font-size="42" font-weight="800" fill="#1c1917">${escapeXml(s.value)}</text>`);
    left.push(`<text x="${x}" y="${y + 32}" font-size="${body}" fill="#57534e">${escapeXml(s.label)}</text>`);
  });
  left.push(`<text x="${pad}" y="${H - pad + 8}" font-size="${body}" fill="#78716c">${escapeXml(o.footnote)}</text>`);

  const right: string[] = [];
  right.push(`<text x="${rightX}" y="92" font-size="${body}" fill="#57534e">${escapeXml(truncate([`Prompt: ${o.prompt}`], charsFor(body, rightW), 1)[0]!)}</text>`);
  const top = 116;
  const gap = 18;
  const cardH = (H - pad + 16 - top - gap) / 2;
  const width = charsFor(body, rightW - 48);
  const maxLines = Math.floor((cardH - 72) / lineH) + 1;
  [o.before, o.after].forEach((c, i) => {
    const cy = top + i * (cardH + gap);
    const warn = i === 0;
    const lines = truncate(textLines(keepPlaceholders(c.text)).flatMap((l) => wrap(l, width, 99)), width, maxLines);
    right.push(`<rect x="${rightX}" y="${cy}" width="${rightW}" height="${cardH}" rx="14" fill="${warn ? "#fff4f2" : "#ffffff"}" stroke="${warn ? "#d4523c" : "#a8a29e"}" stroke-width="3"/>`);
    right.push(`<text x="${rightX + 24}" y="${cy + 40}" font-size="26" font-weight="700" fill="${warn ? "#b42318" : "#1c1917"}">${escapeXml(c.title)}</text>`);
    const tspans = lines.map((l, j) => `<tspan x="${rightX + 24}" dy="${j === 0 ? 0 : lineH}">${markLine(l, warn ? o.flagged : [])}</tspan>`).join("");
    right.push(`<text x="${rightX + 24}" y="${cy + 76}" font-size="${body}" fill="#292524">${tspans}</text>`);
  });

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="t d">
<title id="t">${escapeXml(o.headline.join(" "))}</title>
<desc id="d">${escapeXml(`${o.subline} The prompt "${o.prompt}" answered ${o.before.title.toLowerCase()} and ${o.after.title.toLowerCase()}.`)}</desc>
<rect width="${W}" height="${H}" fill="#f5f5f4"/>
<g font-family="${sans}">
${left.join("\n")}
${right.join("\n")}
</g>
</svg>
`;
}
