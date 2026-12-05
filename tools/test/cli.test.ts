// CLI tests: list, add (the acceptance test), init with a fake site and model, check, and URL safety.

import assert from "node:assert/strict";
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { describe, it } from "node:test";
import type { Io } from "../cli/args.js";
import { parseArgs } from "../cli/args.js";
import { add, check, init, list } from "../cli/commands.js";
import { diffLines } from "../lib/diff.js";
import { EM_DASH, validateWriting } from "../lib/format.js";
import { normalise, siteName } from "../lib/init.js";
import type { CompletionRequest } from "../lib/llm.js";
import { INSTRUCTION } from "../lib/plan.js";
import { checkUrl, extractLinks, extractText, isPrivateAddress, parseRobots, readSite, type Fetcher } from "../lib/site.js";
import { listStyleSlugs, readBaselineBlock } from "../lib/styles.js";
import { makeRoot, REPO_ROOT, validWriting } from "./helpers.js";

function fakeIo(cwd: string, answer?: boolean): Io & { output: string[]; errors: string[] } {
  const output: string[] = [];
  const errors: string[] = [];
  return { cwd, output, errors, out: (s) => output.push(s), err: (s) => errors.push(s), confirm: async () => answer };
}
const emptyDir = () => mkdtempSync(path.join(tmpdir(), "aws-project-"));
const args = (argv: string[]) => parseArgs(argv, ["yes", "dry-run", "force", "json"]);

describe("add", () => {
  it("acceptance: add stripe-inspired in an empty folder creates WRITING.md and a CLAUDE.md that references it", async (t) => {
    if (!listStyleSlugs(REPO_ROOT).includes("stripe-inspired")) return t.skip("stripe-inspired not in this checkout");
    const dir = emptyDir();
    const code = await add(REPO_ROOT, args(["stripe-inspired", "--yes"]), fakeIo(dir));
    assert.equal(code, 0);
    assert.equal(readFileSync(path.join(dir, "WRITING.md"), "utf8"), readFileSync(path.join(REPO_ROOT, "styles/stripe-inspired/WRITING.md"), "utf8"));
    assert.match(readFileSync(path.join(dir, "CLAUDE.md"), "utf8"), /Follow WRITING\.md for all user-facing text/);
    assert.match(readFileSync(path.join(dir, "AGENTS.md"), "utf8"), /Follow WRITING\.md for all user-facing text/);
  });

  it("copies the style and creates both agent files, showing a diff first", async () => {
    const root = makeRoot();
    const dir = emptyDir();
    const io = fakeIo(dir);
    assert.equal(await add(root, args(["acme-inspired", "--yes"]), io), 0);
    assert.ok(existsSync(path.join(dir, "WRITING.md")));
    assert.equal(readFileSync(path.join(dir, "CLAUDE.md"), "utf8"), `${INSTRUCTION}\n`);
    const shown = io.output.join("\n");
    assert.match(shown, /Create WRITING\.md/);
    assert.match(shown, /\+ # Writing style: Acme-inspired/);
    assert.match(shown, /Claude Code reads CLAUDE\.md\. Codex and Cursor read AGENTS\.md\./);
  });

  it("appends to existing agent files without touching their content, and is idempotent", async () => {
    const root = makeRoot();
    const dir = emptyDir();
    writeFileSync(path.join(dir, "CLAUDE.md"), "# My project\n\nRun make test.\n");
    await add(root, args(["acme-inspired", "--yes"]), fakeIo(dir));
    assert.equal(readFileSync(path.join(dir, "CLAUDE.md"), "utf8"), `# My project\n\nRun make test.\n\n${INSTRUCTION}\n`);
    const again = fakeIo(dir);
    assert.equal(await add(root, args(["acme-inspired", "--yes"]), again), 0);
    assert.match(again.output.join("\n"), /Nothing to change/);
  });

  it("writes nothing without confirmation, on a no, or on a dry run", async () => {
    const root = makeRoot();
    for (const [argv, answer, code] of [
      [["acme-inspired"], undefined, 1],
      [["acme-inspired"], false, 1],
      [["acme-inspired", "--dry-run"], undefined, 0],
    ] as const) {
      const dir = emptyDir();
      const io = fakeIo(dir, answer);
      assert.equal(await add(root, args([...argv]), io), code);
      assert.ok(!existsSync(path.join(dir, "WRITING.md")));
    }
  });

  it("rejects unknown styles with exit code 2", async () => {
    const io = fakeIo(emptyDir());
    assert.equal(await add(makeRoot(), args(["acme"]), io), 2);
    assert.match(io.errors.join(), /Did you mean: acme-inspired/);
  });
});

describe("list", () => {
  it("groups styles by category with their descriptor", () => {
    const io = fakeIo(emptyDir());
    assert.equal(list(makeRoot(), io), 0);
    const text = io.output.join("\n");
    assert.match(text, /Developer and API\n {2}acme-inspired {2}Precise and calm, for tests\./);
  });
});

describe("check", () => {
  it("flags anti-slop patterns with line and column, and skips code blocks", () => {
    const root = makeRoot();
    const dir = emptyDir();
    writeFileSync(path.join(dir, "copy.md"), `Welcome.\nLet's dive in and leverage our robust API ${EM_DASH} fast!!\n\`\`\`\nleverage()\n\`\`\`\n`);
    const io = fakeIo(dir);
    assert.equal(check(root, args(["copy.md"]), io), 1);
    const text = io.output.join("\n");
    assert.match(text, /copy\.md:2:1 {2}filler-opener/);
    assert.match(text, /copy\.md:2:\d+ {2}inflated-word .*\[leverage\]/);
    assert.match(text, /\[robust\]/);
    assert.match(text, /em-or-en-dash/);
    assert.match(text, /exclamation-run/);
    assert.doesNotMatch(text, /copy\.md:4/);
  });

  it("adds the style's Avoid terms with --style, and passes clean text", () => {
    const root = makeRoot();
    const dir = emptyDir();
    const style = path.join(root, "styles/acme-inspired/WRITING.md");
    writeFileSync(style, readFileSync(style, "utf8").replace("- Avoid rule 1.", '- "click here" as link text'));
    writeFileSync(path.join(dir, "a.md"), "For details, click here.\n");
    writeFileSync(path.join(dir, "b.md"), "See the billing guide.\n");
    const io = fakeIo(dir);
    assert.equal(check(root, args(["a.md", "--style", "acme-inspired"]), io), 1);
    assert.match(io.output.join("\n"), /acme-inspired:avoid/);
    assert.equal(check(root, args(["b.md", "--style", "acme-inspired"]), fakeIo(dir)), 0);
  });
});

describe("init", () => {
  it("names the style after the host, not the page title, which is often a tagline", () => {
    assert.equal(siteName({ origin: "https://www.mozilla.org", title: "Internet for people, not profit" }), "mozilla.org");
    assert.equal(siteName({ origin: "https://www.gov.uk", title: "Welcome to GOV.UK" }), "gov.uk");
    assert.equal(siteName({ origin: "https://docs.example.com", title: "" }), "docs.example.com");
  });

  const html = (title: string, body: string, links: string[] = []) =>
    `<html><head><title>${title}</title><script>var x = "skip me";</script></head><body><h1>${body}</h1>${links.map((l) => `<a href="${l}">link</a>`).join("")}<footer>Footer text</footer></body></html>`;
  const site: Record<string, string> = {
    "https://example.com/": html("Example Co | Home", "Send invoices in two minutes.", ["/pricing", "/private/x", "https://other.com/"]),
    "https://example.com/pricing": html("Pricing", "Free for 3 clients.", ["/"]),
    "https://example.com/private/x": html("Secret", "Should not be read."),
  };
  const fetcher: Fetcher = async (url) => {
    if (url.endsWith("/robots.txt")) return { url, status: 200, contentType: "text/plain", body: "User-agent: *\nDisallow: /private\n" };
    const body = site[url];
    return body ? { url, status: 200, contentType: "text/html; charset=utf-8", body } : { url, status: 404, contentType: "text/html", body: "" };
  };

  it("reads the site, writes a valid WRITING.md and links the agent files", async () => {
    const root = makeRoot();
    const dir = emptyDir();
    const requests: CompletionRequest[] = [];
    const complete = async (req: CompletionRequest) => {
      requests.push(req);
      return "```markdown\n" + validWriting().replace("Keep it short.", `Keep it short ${EM_DASH} always.`) + "```";
    };
    const io = fakeIo(dir);
    const code = await init(root, args(["https://example.com/", "--yes"]), io, { complete, fetcher, date: "2026-12-01" });
    assert.equal(code, 0, io.errors.join("\n"));
    assert.equal(requests.length, 1);
    assert.match(requests[0]!.prompt, /Send invoices in two minutes\./);
    assert.match(requests[0]!.prompt, /Free for 3 clients\./);
    assert.doesNotMatch(requests[0]!.prompt, /Should not be read|skip me/);
    const writing = readFileSync(path.join(dir, "WRITING.md"), "utf8");
    assert.match(writing, /^# Writing style: example\.com\n> Generated by awesome-writing-styles init from the public text of example\.com on 2026-12-01\./);
    assert.deepEqual(validateWriting(writing, { kind: "custom", name: "example.com" }, readBaselineBlock(root)), []);
    assert.match(readFileSync(path.join(dir, "CLAUDE.md"), "utf8"), /Follow WRITING\.md/);
    assert.match(io.output.join("\n"), /Share your style/);
  });

  it("asks the model to repair a failing draft once, and saves a draft if it still fails", async () => {
    const root = makeRoot();
    const dir = emptyDir();
    const calls: string[] = [];
    const complete = async (req: CompletionRequest) => {
      calls.push(req.prompt);
      return "# Writing style: X\n> nothing\n\nToo short.";
    };
    const io = fakeIo(dir);
    assert.equal(await init(root, args(["https://example.com/", "--yes"]), io, { complete, fetcher, date: "2026-12-01" }), 1);
    assert.equal(calls.length, 2);
    assert.match(calls[1]!, /fails these checks/);
    assert.ok(existsSync(path.join(dir, "WRITING.draft.md")));
    assert.ok(!existsSync(path.join(dir, "WRITING.md")));
  });

  it("refuses to replace an existing WRITING.md without --force", async () => {
    const dir = emptyDir();
    writeFileSync(path.join(dir, "WRITING.md"), "mine");
    const io = fakeIo(dir);
    assert.equal(await init(makeRoot(), args(["https://example.com/"]), io, { complete: async () => "", fetcher }), 1);
    assert.equal(readFileSync(path.join(dir, "WRITING.md"), "utf8"), "mine");
  });

  it("normalises dashes and restores the exact baseline", () => {
    const root = makeRoot();
    const baseline = readBaselineBlock(root);
    const edited = validWriting().replace("Say what the thing is.", "Say it.").replace("Keep it short.", `Pages 1${String.fromCodePoint(0x2013)}3 ${EM_DASH} done.`);
    const out = normalise(edited, baseline, "Acme-inspired", "> Inspired by Acme's public product and documentation writing. Not affiliated with or endorsed by Acme.");
    assert.match(out, /Pages 1 to 3, done\./);
    assert.ok(out.includes(baseline));
  });
});

describe("site reading safety", () => {
  it("blocks private, loopback and link-local addresses", () => {
    for (const ip of ["127.0.0.1", "10.1.2.3", "172.16.5.4", "192.168.1.1", "169.254.169.254", "100.64.0.1", "0.0.0.0", "::1", "fd00::1", "fe80::1", "::ffff:127.0.0.1"]) {
      assert.ok(isPrivateAddress(ip), ip);
    }
    for (const ip of ["93.184.216.34", "1.1.1.1", "2606:4700:4700::1111"]) assert.ok(!isPrivateAddress(ip), ip);
  });

  it("rejects unsafe URLs before any request", () => {
    for (const url of ["ftp://example.com", "file:///etc/passwd", "http://localhost:3000", "http://127.0.0.1/", "http://[::1]/", "http://169.254.169.254/latest", "https://user:pw@example.com", "not a url", "http://printer.local/"]) {
      assert.throws(() => checkUrl(url), Error, url);
    }
    assert.equal(checkUrl("https://example.com/about").hostname, "example.com");
  });

  it("parses robots.txt rules for all agents", () => {
    assert.deepEqual(parseRobots("User-agent: Googlebot\nDisallow: /g\n\nUser-agent: *\nDisallow: /admin\nDisallow:\n"), ["/admin"]);
  });

  it("extracts visible text and same-page links", () => {
    const { title, lines } = extractText("<title>A &amp; B</title><style>.x{}</style><p>Hello&nbsp;there</p><p>Second</p>");
    assert.equal(title, "A & B");
    assert.deepEqual(lines, ["Hello there", "Second"]);
    assert.deepEqual(extractLinks('<a href="/a?x=1#y">a</a><a href="#top">t</a>', "https://e.com/"), ["https://e.com/a"]);
  });

  it("stops at the page limit and never leaves the host", async () => {
    const visited: string[] = [];
    const fetcher: Fetcher = async (url) => {
      visited.push(url);
      const n = Number(/\/p(\d+)$/.exec(url)?.[1] ?? 0);
      return { url, status: 200, contentType: "text/html", body: `<p>Page ${n}</p><a href="/p${n + 1}">next</a><a href="https://elsewhere.com/">x</a>` };
    };
    const result = await readSite("https://example.com/", { maxPages: 3, timeoutMs: 1000, maxChars: 10000, fetcher });
    assert.equal(result.pages.length, 3);
    assert.ok(visited.every((u) => u.startsWith("https://example.com/")));
  });
});

describe("diff", () => {
  it("shows added and removed lines", () => {
    assert.deepEqual(diffLines("a\nb\n", "a\nc\n"), [
      { op: " ", text: "a" },
      { op: "-", text: "b" },
      { op: "+", text: "c" },
    ]);
  });
});
