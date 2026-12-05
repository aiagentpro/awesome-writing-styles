// Tests for the release pipeline: the workflow and the npm trust script agree, publishing uses no
// npm token, a merged version bump releases itself, and the bump and release notes scripts work.

import assert from "node:assert/strict";
import { cpSync, mkdirSync, mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { describe, it } from "node:test";
import { bumpVersion } from "../scripts/bump-version.mjs";
import { releaseNotes } from "../scripts/release-notes.mjs";
import { REPO_ROOT } from "./helpers.js";

const workflow = readFileSync(path.join(REPO_ROOT, ".github/workflows/release.yml"), "utf8");
const trust = readFileSync(path.join(REPO_ROOT, "tools/scripts/npm-trust.sh"), "utf8");
const pkg = JSON.parse(readFileSync(path.join(REPO_ROOT, "tools/package.json"), "utf8")) as {
  name: string;
  repository: { url: string };
};

function shellVar(name: string): string {
  const match = new RegExp(`^${name}=(\\S+)$`, "m").exec(trust);
  assert.ok(match, `${name} is set in npm-trust.sh`);
  return match[1]!;
}

const readJson = (root: string, file: string) => JSON.parse(readFileSync(path.join(root, file), "utf8"));

describe("release workflow", () => {
  it("trusts the same package, repository, workflow and environment that publish", () => {
    assert.equal(shellVar("PACKAGE"), pkg.name);
    assert.ok(pkg.repository.url.includes(`github.com/${shellVar("REPO")}.git`));
    assert.equal(shellVar("WORKFLOW"), "release.yml");
    assert.match(workflow, new RegExp(`^\\s+environment: ${shellVar("ENVIRONMENT")}$`, "m"));
  });

  it("publishes with OIDC and provenance, not a token", () => {
    assert.match(workflow, /id-token: write/);
    assert.match(workflow, /npm publish --provenance --access public/);
    assert.doesNotMatch(workflow, /NPM_TOKEN|NODE_AUTH_TOKEN|registry-url/);
  });

  it("releases from main when the version has no release, and skips published versions", () => {
    assert.match(workflow, /branches: \[main\]/);
    assert.match(workflow, /gh release view "\$TAG"/);
    assert.match(workflow, /if: steps\.published\.outputs\.exists != 'true'/);
    assert.match(workflow, /gh release create "\$TAG"/);
  });
});

describe("bump-version", () => {
  function copyRoot(): string {
    const root = mkdtempSync(path.join(tmpdir(), "aws-bump-"));
    mkdirSync(path.join(root, "tools"));
    for (const f of ["tools/package.json", "tools/package-lock.json", ".claude-plugin", ".github/plugin"]) {
      cpSync(path.join(REPO_ROOT, f), path.join(root, f), { recursive: true });
    }
    return root;
  }

  it("sets the version in every file that check-version reads", () => {
    const root = copyRoot();
    bumpVersion(root, "9.8.7");
    assert.equal(readJson(root, "tools/package.json").version, "9.8.7");
    const lock = readJson(root, "tools/package-lock.json");
    assert.equal(lock.version, "9.8.7");
    assert.equal(lock.packages[""].version, "9.8.7");
    assert.equal(readJson(root, ".claude-plugin/plugin.json").version, "9.8.7");
    const market = readJson(root, ".claude-plugin/marketplace.json");
    assert.equal(market.metadata.version, "9.8.7");
    assert.equal(market.plugins[0].version, "9.8.7");
    assert.equal(readJson(root, ".github/plugin/plugin.json").version, "9.8.7");
    const copilot = readJson(root, ".github/plugin/marketplace.json");
    assert.equal(copilot.metadata.version, "9.8.7");
    assert.equal(copilot.plugins[0].version, "9.8.7");
  });

  it("rejects something that is not a version", () => {
    assert.throws(() => bumpVersion(copyRoot(), "next"), /Not a version/);
  });
});

describe("release-notes", () => {
  const changelog = "# Changelog\n\n## [1.1.0] - 2027-01-05\n\n### Fixed\n\n- A fix.\n\n## [1.0.0] - 2026-12-02\n\n- First.\n";

  it("prints only that version's section", () => {
    assert.equal(releaseNotes(changelog, "1.1.0"), "### Fixed\n\n- A fix.");
    assert.equal(releaseNotes(changelog, "1.0.0"), "- First.");
  });

  it("falls back to one line when the version has no section", () => {
    assert.equal(releaseNotes(changelog, "2.0.0"), "Release 2.0.0.");
  });
});
