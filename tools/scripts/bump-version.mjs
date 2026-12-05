// Sets one version everywhere a release reads it: tools/package.json, tools/package-lock.json,
// .claude-plugin/plugin.json, both versions in .claude-plugin/marketplace.json, and the same in .github/plugin/.
// Usage: npm run bump -- 1.0.1   (from tools/)
// Merging the bump into main releases it: the release workflow tags, publishes and writes the
// GitHub Release.
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SEMVER = /^\d+\.\d+\.\d+(-[0-9A-Za-z.]+)?$/;

/** Writes `version` into every versioned file under `root`. Returns the files it changed. */
export function bumpVersion(root, version) {
  if (!SEMVER.test(version)) throw new Error(`Not a version: ${version}. Use a form like 1.0.1.`);
  // [file, how many "version" fields to change, counted from the top]. Text edits keep each
  // file's own formatting. In the lockfile the first two are the package itself.
  const edits = [
    ["tools/package.json", 1],
    ["tools/package-lock.json", 2],
    [".claude-plugin/plugin.json", 1],
    [".claude-plugin/marketplace.json", 2],
    // Copilot manifests, generated from the two above by build-data. Bumped here too so check-data passes.
    [".github/plugin/plugin.json", 1],
    [".github/plugin/marketplace.json", 2],
  ];
  for (const [file, count] of edits) {
    const full = path.join(root, file);
    let left = count;
    const text = readFileSync(full, "utf8").replace(/("version"\s*:\s*)"[^"]*"/g, (match, key) =>
      left-- > 0 ? `${key}"${version}"` : match,
    );
    if (left > 0) throw new Error(`${file} has fewer than ${count} version fields.`);
    writeFileSync(full, text);
  }
  return edits.map(([file]) => file);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const version = (process.argv[2] ?? "").replace(/^v/, "");
  try {
    const root = fileURLToPath(new URL("../../", import.meta.url));
    for (const file of bumpVersion(root, version)) console.log(`${file}: ${version}`);
    console.log(`Add a "## [${version}] - YYYY-MM-DD" section to CHANGELOG.md, then merge to main to release.`);
  } catch (err) {
    console.error(err instanceof Error ? err.message : String(err));
    process.exit(1);
  }
}
