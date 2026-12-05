// Fixed facts about the project, used in generated files and CLI messages.
// If the repository moves, change it here and in package.json.

export const REPO_SLUG = "aiagentpro/awesome-writing-styles";
export const REPO_URL = `https://github.com/${REPO_SLUG}`;
export const RAW_BASE = `https://raw.githubusercontent.com/${REPO_SLUG}/main`;
const [OWNER, REPO_NAME] = REPO_SLUG.split("/") as [string, string];
/** GitHub Pages address for the website built by tools/scripts/site.ts. */
export const PAGES_URL = `https://${OWNER}.github.io/${REPO_NAME}/`;
export const SHARE_URL = `${REPO_URL}/discussions`;
export const TAGLINE = "Make AI write like Stripe, Apple or GOV.UK, not like AI.";
export const SUMMARY = "Drop-in WRITING.md files that make AI coding agents write like well-written companies instead of like AI.";
