// Fixed facts about the project, used in generated files and CLI messages.
// If the repository moves, change it here and in package.json.

export const REPO_SLUG = "aiagentpro/awesome-writing-styles";
export const REPO_URL = `https://github.com/${REPO_SLUG}`;
export const RAW_BASE = `https://raw.githubusercontent.com/${REPO_SLUG}/main`;
const [OWNER, REPO_NAME] = REPO_SLUG.split("/") as [string, string];
/** GitHub Pages address for the website built by tools/scripts/site.ts. */
export const PAGES_URL = `https://${OWNER}.github.io/${REPO_NAME}/`;
/** The Hugging Face dataset that .github/workflows/huggingface.yml uploads to. Keep it equal to the
 *  repository variable HF_DATASET_REPO. */
export const HF_DATASET = "vksagent/awesome-writing-styles";
export const HF_DATASET_URL = `https://huggingface.co/datasets/${HF_DATASET}`;
export const SHARE_URL = `${REPO_URL}/discussions`;
export const TAGLINE = "Give your AI agent your style guide.";
export const SUMMARY = "A WRITING.md style guide your AI coding agent follows. Start from a preset, generate one from your own website, and check any text for AI habits.";
