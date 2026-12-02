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
  const words = text.replace(/\s+/g, " ").trim().split(" ");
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

/** The 1280 by 640 social preview for GitHub and link cards: generic AI next to 3 styles, side by side. */
export function renderSocialSvg(opts: { tagline: string; prompt: string; generic: string; styles: { name: string; text: string }[] }): string {
  const W = 1280;
  const H = 640;
  const pad = 40;
  const gap = 18;
  const body = SOCIAL_MIN_FONT_PX;
  const lineH = 31;
  const titleY = 72;
  const promptY = 116;
  const top = 146;
  const cards = [{ name: "Generic AI", text: opts.generic, highlight: true }, ...opts.styles.slice(0, 3).map((s) => ({ ...s, highlight: false }))];
  const cardW = (W - 2 * pad - (cards.length - 1) * gap) / cards.length;
  const cardH = H - top - pad;
  const width = Math.floor((cardW - 40) / (body * 0.52));
  const maxLines = Math.floor((cardH - 64 - 16) / lineH);

  const drawn = cards.map((c, i) => {
    const x = pad + i * (cardW + gap);
    const lines = truncate(textLines(c.text).flatMap((l) => wrap(l, width, 99)), width, maxLines);
    const tspans = lines.map((l, j) => `<tspan x="${x + 20}" dy="${j === 0 ? 0 : lineH}">${escapeXml(l)}</tspan>`).join("");
    return [
      `<rect x="${x}" y="${top}" width="${cardW}" height="${cardH}" rx="14" fill="${c.highlight ? "#fff4f2" : "#ffffff"}" stroke="${c.highlight ? "#d4523c" : "#d0d4da"}" stroke-width="3"/>`,
      `<text x="${x + 20}" y="${top + 42}" font-size="26" font-weight="700" fill="${c.highlight ? "#b42318" : "#111827"}">${escapeXml(c.name)}</text>`,
      `<text x="${x + 20}" y="${top + 42 + lineH + 6}" font-size="${body}" fill="#1f2937">${tspans}</text>`,
    ].join("\n");
  });

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="t d">
<title id="t">${escapeXml(opts.tagline)}</title>
<desc id="d">The same prompt, "${escapeXml(opts.prompt)}", answered by a model with no style file and with ${cards.length - 1} writing styles.</desc>
<rect width="${W}" height="${H}" fill="#f3f4f6"/>
<g font-family="Inter, Helvetica, Arial, sans-serif">
<text x="${pad}" y="${titleY}" font-size="46" font-weight="800" fill="#111827">${escapeXml(opts.tagline)}</text>
<text x="${pad}" y="${promptY}" font-size="${body}" fill="#4b5563">${escapeXml(`Prompt: ${opts.prompt}`)}</text>
${drawn.join("\n")}
</g>
</svg>
`;
}
