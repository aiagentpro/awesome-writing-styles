// Tests that the release workflow and the npm trust script agree, so npm trusted publishing
// matches the job that publishes, and that no npm token is used.

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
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

describe("release", () => {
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

  it("skips a version that is already on npm", () => {
    assert.match(workflow, /if: steps\.published\.outputs\.exists != 'true'/);
  });
});
