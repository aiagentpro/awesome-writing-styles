// Validates the repository: template, every style, meta.yaml, README entries and the dash rule.
// Usage: npm run validate [-- --require-examples] [--skip-readme] [--root <dir>]

import path from "node:path";
import { findRepoRoot } from "../lib/paths.js";
import { formatIssues, runValidation } from "../lib/validate.js";

const args = process.argv.slice(2);
const rootFlag = args.indexOf("--root");
const root = rootFlag !== -1 && args[rootFlag + 1] ? path.resolve(args[rootFlag + 1]!) : findRepoRoot();

const issues = runValidation(root, {
  requireExamples: args.includes("--require-examples"),
  checkReadme: !args.includes("--skip-readme"),
});
if (issues.length > 0) {
  console.error(formatIssues(issues));
  console.error(`\n${issues.length} problem(s) found.`);
  process.exit(1);
}
console.log("Validation passed.");
