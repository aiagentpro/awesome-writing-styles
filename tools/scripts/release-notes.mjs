// Prints the CHANGELOG.md section for one version, for the GitHub Release body.
// Usage: node tools/scripts/release-notes.mjs v1.0.1
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

/** The body of the "## [version]" section, or a one-line fallback when there is none. */
export function releaseNotes(changelog, version) {
  const sections = changelog.split(/^## /m);
  const section = sections.find((s) => s.startsWith(`[${version}]`));
  const body = section ? section.split("\n").slice(1).join("\n").trim() : "";
  return body || `Release ${version}.`;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const version = (process.argv[2] ?? "").replace(/^v/, "");
  const changelog = readFileSync(new URL("../../CHANGELOG.md", import.meta.url), "utf8");
  console.log(releaseNotes(changelog, version));
}
