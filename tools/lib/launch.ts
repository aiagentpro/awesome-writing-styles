// Builds the launch image: the same prompt answered by generic AI and by 6 styles, as an SVG.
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

/** Wraps plain text to lines of at most `width` characters, cut to `maxLines` with an ellipsis. */
export function wrap(text: string, width: number, maxLines: number): string[] {
  const words = text.replace(/[*_`#>]/g, "").replace(/\s+/g, " ").trim().split(" ");
  const lines: string[] = [];
  let line = "";
  for (const w of words) {
    if ((line + " " + w).trim().length > width) {
      lines.push(line);
      line = w;
    } else line = (line + " " + w).trim();
  }
  if (line) lines.push(line);
  if (lines.length > maxLines) {
    const cut = lines.slice(0, maxLines);
    cut[maxLines - 1] = `${cut[maxLines - 1]!.slice(0, width - 3)}...`;
    return cut;
  }
  return lines;
}

export function renderLaunchSvg(opts: { tagline: string; prompt: string; generic: string; styles: { name: string; text: string }[] }): string {
  const W = 1280;
  const H = 640;
  const pad = 32;
  const card = (x: number, y: number, w: number, h: number, title: string, text: string, highlight: boolean) => {
    const lines = wrap(text, Math.floor((w - 32) / 9.6), Math.floor((h - 64) / 22));
    const tspans = lines.map((l, i) => `<tspan x="${x + 16}" dy="${i === 0 ? 0 : 22}">${escapeXml(l)}</tspan>`).join("");
    return [
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${highlight ? "#fff4f2" : "#ffffff"}" stroke="${highlight ? "#d4523c" : "#d0d4da"}" stroke-width="2"/>`,
      `<text x="${x + 16}" y="${y + 30}" font-size="18" font-weight="700" fill="#111827">${escapeXml(title)}</text>`,
      `<text x="${x + 16}" y="${y + 58}" font-size="16" fill="#1f2937">${tspans}</text>`,
    ].join("\n");
  };
  const top = 118;
  const leftW = 340;
  const gridX = pad + leftW + 24;
  const colW = (W - gridX - pad - 2 * 16) / 3;
  const rowH = (H - top - pad - 16) / 2;
  const grid = opts.styles
    .slice(0, 6)
    .map((s, i) => card(gridX + (i % 3) * (colW + 16), top + Math.floor(i / 3) * (rowH + 16), colW, rowH, s.name, s.text, false))
    .join("\n");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="t d">
<title id="t">${escapeXml(opts.tagline)}</title>
<desc id="d">The same prompt, "${escapeXml(opts.prompt)}", answered by a model with no style file and with 6 writing styles.</desc>
<rect width="${W}" height="${H}" fill="#f3f4f6"/>
<g font-family="Inter, Helvetica, Arial, sans-serif">
<text x="${pad}" y="58" font-size="34" font-weight="800" fill="#111827">${escapeXml(opts.tagline)}</text>
<text x="${pad}" y="92" font-size="18" fill="#4b5563">Prompt: ${escapeXml(opts.prompt)}</text>
${card(pad, top, leftW, H - top - pad, "Generic AI", opts.generic, true)}
${grid}
</g>
</svg>
`;
}
