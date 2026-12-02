#!/bin/sh
# One-time npm setup so GitHub Actions can publish the CLI without a token:
#
#   sh tools/scripts/npm-trust.sh
#
# Sets npm trusted publishing for the package. The publisher must match the release workflow
# exactly: GitHub Actions, repository aiagentpro/awesome-writing-styles, workflow release.yml,
# environment npm-publish, publishing allowed. After that, pushing a vX.Y.Z tag publishes the
# version with provenance and no npm token.
#
# npm can only trust a workflow for a package that already exists. 1.0.0 was published by hand,
# so the package exists. If npm already has this exact publisher, it says so; that counts as done.
#
# npm asks for two-factor confirmation, so this runs attached to a terminal and npm opens the
# browser (or asks for a code). It runs npm 12 on Node 22 through npx, whatever Node is
# installed, and logs in through the browser when you are not logged in. No token is created
# or stored.
#
# Exit codes: 0 done, 1 the trust step failed (see npm's message), 2 setup.
set -u

PACKAGE=awesome-writing-styles
REPO=aiagentpro/awesome-writing-styles
WORKFLOW=release.yml
ENVIRONMENT=npm-publish

# npm's browser two-factor step prints a link and waits in the terminal for the approval.
# Without an interactive terminal (an agent's `!` shell, CI) it fails at once with EOTP.
if ! [ -t 0 ] || ! [ -t 1 ]; then
	echo "npm-trust: run this in an interactive terminal (Terminal, iTerm), not a piped or" >&2
	echo "npm-trust: agent shell: npm waits there for the browser two-factor approval." >&2
	exit 2
fi

command -v npx >/dev/null 2>&1 || {
	echo "npm-trust: npx not found; install Node.js (https://nodejs.org) first" >&2
	exit 2
}

# npm 12 (trusted publishing commands) on Node 22, without changing the installed Node.
npm12() { npx -y -p node@22 -p npm@12.2.2 npm "$@"; }

echo "npm-trust: preparing npm 12 (the first run downloads it; this can take a minute)..."
if ! npm12 view "$PACKAGE" version >/dev/null 2>&1; then
	echo "npm-trust: $PACKAGE is not on npm yet. Publish the first version by hand, then re-run." >&2
	exit 2
fi

if ! user=$(npm12 whoami 2>/dev/null); then
	echo "npm-trust: not logged in to npm; opening the browser to log in..."
	npm12 login --auth-type=web || {
		echo "npm-trust: npm login failed" >&2
		exit 2
	}
	user=$(npm12 whoami 2>/dev/null) || {
		echo "npm-trust: still not logged in" >&2
		exit 2
	}
fi
echo "npm-trust: logged in as $user"
echo "npm-trust: npm will ask you to confirm in the browser (or for a code)."
echo

echo "== trusted publisher for $PACKAGE"
if npm12 trust github "$PACKAGE" --repo "$REPO" --file "$WORKFLOW" --env "$ENVIRONMENT" \
	--allow-publish --auth-type=web --yes; then
	echo "   OK: $PACKAGE trusts $REPO $WORKFLOW ($ENVIRONMENT)"
else
	echo "   FAILED: see npm's message above. If it says a trusted publisher already exists,"
	echo "   open https://www.npmjs.com/package/$PACKAGE/access and check it matches:"
	echo "   $REPO, $WORKFLOW, environment $ENVIRONMENT, publishing allowed."
	echo "npm-trust: fix it and re-run: sh tools/scripts/npm-trust.sh"
	exit 1
fi
echo
echo "npm-trust: all set. In the package settings on npmjs.com you can now set publishing"
echo "access to require two-factor authentication and disallow tokens. Trusted publishing"
echo "keeps working; tokens stop."
