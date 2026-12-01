// Reads the visible text of a public website for `init`.
// Safety: only http and https; every connection is checked against private, loopback and link-local
// addresses at connect time (not just before), redirects are re-checked, robots.txt is respected,
// and response size is capped.

import dns from "node:dns";
import http from "node:http";
import https from "node:https";
import net from "node:net";

export const USER_AGENT = "awesome-writing-styles-init/1.0 (+https://github.com/aiagentpro/awesome-writing-styles)";
const MAX_BYTES = 2_000_000;
const MAX_REDIRECTS = 5;
const SKIP_EXT = /\.(pdf|jpe?g|png|gif|webp|avif|svg|ico|css|js|mjs|json|xml|rss|atom|zip|gz|tar|mp4|mp3|webm|mov|woff2?|ttf|eot|dmg|exe|csv|txt)$/i;

export class UnsafeUrlError extends Error {}

function ipv4ToInt(ip: string): number {
  return ip.split(".").reduce((n, part) => (n << 8) + Number(part), 0) >>> 0;
}

function inV4(ip: string, cidr: string): boolean {
  const [base, bits] = cidr.split("/");
  const mask = bits === "0" ? 0 : (~0 << (32 - Number(bits))) >>> 0;
  return (ipv4ToInt(ip) & mask) === (ipv4ToInt(base!) & mask);
}

const BLOCKED_V4 = [
  "0.0.0.0/8", "10.0.0.0/8", "100.64.0.0/10", "127.0.0.0/8", "169.254.0.0/16", "172.16.0.0/12",
  "192.0.0.0/24", "192.0.2.0/24", "192.168.0.0/16", "198.18.0.0/15", "198.51.100.0/24",
  "203.0.113.0/24", "224.0.0.0/4", "240.0.0.0/4",
];

/** True for any address that is not a normal public internet address. */
export function isPrivateAddress(address: string): boolean {
  if (net.isIPv4(address)) return BLOCKED_V4.some((c) => inV4(address, c));
  if (net.isIPv6(address)) {
    const a = address.toLowerCase();
    const mapped = /^::ffff:(\d+\.\d+\.\d+\.\d+)$/.exec(a);
    if (mapped) return isPrivateAddress(mapped[1]!);
    return a === "::" || a === "::1" || /^f[cd]/.test(a) || /^fe[89ab]/.test(a) || /^ff/.test(a) || a.startsWith("2001:db8");
  }
  return true;
}

export function checkUrl(raw: string): URL {
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    throw new UnsafeUrlError(`Not a valid URL: ${raw}`);
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") throw new UnsafeUrlError("Only http and https URLs are allowed.");
  if (url.username || url.password) throw new UnsafeUrlError("URLs with credentials are not allowed.");
  const host = url.hostname.replace(/^\[|\]$/g, "");
  if (host === "localhost" || host.endsWith(".localhost") || host.endsWith(".local") || host.endsWith(".internal")) {
    throw new UnsafeUrlError("Local addresses are not allowed.");
  }
  if (net.isIP(host) && isPrivateAddress(host)) throw new UnsafeUrlError("Private or local IP addresses are not allowed.");
  return url;
}

/** DNS lookup that refuses private addresses, used at connect time to stop DNS rebinding. */
const safeLookup: net.LookupFunction = (hostname, options, callback) => {
  dns.lookup(hostname, { ...options, all: true }, (err, addresses) => {
    if (err) return (callback as (e: Error) => void)(err);
    const list = addresses as dns.LookupAddress[];
    const bad = list.find((a) => isPrivateAddress(a.address));
    if (bad || list.length === 0) {
      return (callback as (e: Error) => void)(new UnsafeUrlError(`${hostname} resolves to a private or local address.`));
    }
    if ((options as dns.LookupOptions).all) return (callback as (e: null, a: dns.LookupAddress[]) => void)(null, list);
    (callback as (e: null, a: string, f: number) => void)(null, list[0]!.address, list[0]!.family);
  });
};

export interface FetchResult {
  url: string; // final URL after redirects
  status: number;
  contentType: string;
  body: string;
}

export type Fetcher = (url: string, timeoutMs: number) => Promise<FetchResult>;

function requestOnce(url: URL, timeoutMs: number): Promise<{ status: number; headers: http.IncomingHttpHeaders; body: string }> {
  const mod = url.protocol === "https:" ? https : http;
  return new Promise((resolve, reject) => {
    const req = mod.request(
      url,
      { method: "GET", lookup: safeLookup, timeout: timeoutMs, headers: { "user-agent": USER_AGENT, accept: "text/html,text/plain;q=0.5", "accept-encoding": "identity" } },
      (res) => {
        const chunks: Buffer[] = [];
        let size = 0;
        res.on("data", (c: Buffer) => {
          size += c.length;
          if (size > MAX_BYTES) {
            req.destroy();
            resolve({ status: res.statusCode ?? 0, headers: res.headers, body: Buffer.concat(chunks).toString("utf8") });
            return;
          }
          chunks.push(c);
        });
        res.on("end", () => resolve({ status: res.statusCode ?? 0, headers: res.headers, body: Buffer.concat(chunks).toString("utf8") }));
        res.on("error", reject);
      },
    );
    req.on("timeout", () => req.destroy(new Error(`Timed out after ${timeoutMs} ms: ${url.href}`)));
    req.on("error", reject);
    req.end();
  });
}

export const safeFetch: Fetcher = async (raw, timeoutMs) => {
  let url = checkUrl(raw);
  for (let i = 0; i <= MAX_REDIRECTS; i++) {
    const res = await requestOnce(url, timeoutMs);
    if (res.status >= 300 && res.status < 400 && res.headers.location) {
      url = checkUrl(new URL(res.headers.location, url).href);
      continue;
    }
    return { url: url.href, status: res.status, contentType: String(res.headers["content-type"] ?? ""), body: res.body };
  }
  throw new Error(`Too many redirects: ${raw}`);
};

/** Disallowed path prefixes for all user agents, from a robots.txt body. */
export function parseRobots(body: string): string[] {
  const rules: string[] = [];
  let applies = false;
  let lastWasAgent = false;
  for (const rawLine of body.split("\n")) {
    const line = rawLine.replace(/#.*/, "").trim();
    const m = /^([a-z-]+)\s*:\s*(.*)$/i.exec(line);
    if (!m) continue;
    const key = m[1]!.toLowerCase();
    const value = m[2]!.trim();
    if (key === "user-agent") {
      applies = (lastWasAgent && applies) || value === "*" || value.toLowerCase().startsWith("awesome-writing-styles");
      lastWasAgent = true;
      continue;
    }
    lastWasAgent = false;
    if (key === "disallow" && applies && value) rules.push(value);
  }
  return rules;
}

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", rsquo: "'", lsquo: "'", rdquo: '"', ldquo: '"', hellip: "...", mdash: ", ", ndash: "-" };

function decodeEntities(s: string): string {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (whole, code: string) => {
    if (code[0] === "#") {
      const n = code[1]?.toLowerCase() === "x" ? Number.parseInt(code.slice(2), 16) : Number.parseInt(code.slice(1), 10);
      return Number.isFinite(n) && n > 0 && n < 0x110000 ? String.fromCodePoint(n) : "";
    }
    return ENTITIES[code.toLowerCase()] ?? whole;
  });
}

/** The visible text of an HTML page, one block per line. */
export function extractText(html: string): { title: string; lines: string[] } {
  const title = decodeEntities(/<title[^>]*>([\s\S]*?)<\/title>/i.exec(html)?.[1] ?? "").replace(/\s+/g, " ").trim();
  const text = html
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<(script|style|noscript|svg|template|head|title|iframe|canvas)\b[\s\S]*?<\/\1\s*>/gi, " ")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/?(p|div|li|h[1-6]|section|article|header|footer|nav|main|aside|tr|td|th|button|a|label|option|blockquote|figcaption|dt|dd|summary)\b[^>]*>/gi, "\n")
    .replace(/<[^>]+>/g, " ");
  const lines = decodeEntities(text)
    .split("\n")
    .map((l) => l.replace(/\s+/g, " ").trim())
    .filter((l) => l.length > 1);
  return { title, lines };
}

export function extractLinks(html: string, base: string): string[] {
  const out: string[] = [];
  for (const m of html.matchAll(/<a\b[^>]*\bhref\s*=\s*["']([^"'#][^"']*)["']/gi)) {
    try {
      const u = new URL(decodeEntities(m[1]!), base);
      u.hash = "";
      u.search = "";
      out.push(u.href);
    } catch {
      // ignore malformed links
    }
  }
  return out;
}

export interface SiteText {
  origin: string;
  title: string;
  pages: { url: string; title: string }[];
  text: string;
}

/**
 * Breadth-first crawl of one site, same host only, up to maxPages HTML pages.
 * Lines repeated across pages (menus, footers) are kept once.
 */
export async function readSite(
  startUrl: string,
  opts: { maxPages: number; timeoutMs: number; maxChars: number; fetcher?: Fetcher; onPage?: (url: string) => void },
): Promise<SiteText> {
  const fetcher = opts.fetcher ?? safeFetch;
  const start = checkUrl(startUrl);
  start.hash = "";
  let disallow: string[] = [];
  try {
    const robots = await fetcher(new URL("/robots.txt", start).href, opts.timeoutMs);
    if (robots.status === 200) disallow = parseRobots(robots.body);
  } catch {
    // no robots.txt is fine
  }
  const allowed = (u: URL) => !disallow.some((prefix) => u.pathname.startsWith(prefix));
  if (!allowed(start)) throw new Error(`robots.txt asks crawlers not to read ${start.pathname}.`);

  const queue = [start.href];
  const queued = new Set(queue);
  const seenLines = new Set<string>();
  const pages: SiteText["pages"] = [];
  const parts: string[] = [];
  let chars = 0;
  let siteTitle = "";

  while (queue.length > 0 && pages.length < opts.maxPages && chars < opts.maxChars) {
    const next = queue.shift()!;
    let res: FetchResult;
    try {
      res = await fetcher(next, opts.timeoutMs);
    } catch (err) {
      if (err instanceof UnsafeUrlError) throw err;
      continue;
    }
    if (res.status !== 200 || !/text\/html|application\/xhtml/i.test(res.contentType)) continue;
    const finalUrl = new URL(res.url);
    if (finalUrl.host !== start.host) continue;
    opts.onPage?.(res.url);
    const { title, lines } = extractText(res.body);
    if (!siteTitle) siteTitle = title;
    const fresh = lines.filter((l) => !seenLines.has(l));
    fresh.forEach((l) => seenLines.add(l));
    const block = `## Page: ${finalUrl.pathname}${title ? ` (${title})` : ""}\n${fresh.join("\n")}`;
    parts.push(block);
    chars += block.length;
    pages.push({ url: res.url, title });
    for (const link of extractLinks(res.body, res.url)) {
      const u = new URL(link);
      if (u.host !== start.host || SKIP_EXT.test(u.pathname) || queued.has(u.href) || !allowed(u)) continue;
      queued.add(u.href);
      queue.push(u.href);
    }
  }
  if (pages.length === 0) throw new Error(`Could not read any HTML pages from ${start.href}.`);
  return { origin: start.origin, title: siteTitle, pages, text: parts.join("\n\n").slice(0, opts.maxChars) };
}
