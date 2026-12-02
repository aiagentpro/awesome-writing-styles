# Releasing

Releases run entirely in GitHub Actions. Merging a version bump into `main` releases it.

## Cutting a release

1. On `dev`, set the new version and add its CHANGELOG section:

   ```sh
   cd tools
   npm run bump -- 1.0.1
   ```

   This sets the version in `tools/package.json`, `tools/package-lock.json`, `.claude-plugin/plugin.json` and both versions in `.claude-plugin/marketplace.json`. Then add a `## [1.0.1] - YYYY-MM-DD` section to `CHANGELOG.md`.
2. Merge `dev` into `main` through a pull request.

That is all. On the push to `main`, the `release` workflow (`.github/workflows/release.yml`) sees that `v1.0.1` has no GitHub Release yet, and:

1. Runs every check (`npm run ci` in `tools/`).
2. Checks that the package, plugin and marketplace versions match.
3. Publishes the CLI to npm with provenance, unless that version is already on npm, then reads it back from npm.
4. Creates the `v1.0.1` tag on that commit and a GitHub Release with the CHANGELOG section as its notes.

A push to `main` that does not change the version does nothing. A version with a hyphen, such as `1.1.0-beta.1`, becomes a pre-release. Pushing a `vX.Y.Z` tag yourself, or **Actions, release, Run workflow**, runs the same steps.

## How publishing is trusted

The workflow uses [npm trusted publishing](https://docs.npmjs.com/trusted-publishers): npm accepts a short-lived OIDC token from `release.yml` in the `npm-publish` environment. No npm token is stored in the repository. `1.0.0` was published by hand, so it is the only version without provenance.

This is already set up:

- **npm:** the package trusts GitHub Actions, repository `aiagentpro/awesome-writing-styles`, workflow `release.yml`, environment `npm-publish`. `sh tools/scripts/npm-trust.sh` set this, and can be re-run in an interactive terminal if it ever needs fixing.
- **GitHub:** the `npm-publish` environment only accepts runs from `main` and `v*` tags.

The publisher, the environment name in `release.yml` and the values in `npm-trust.sh` must match. `tools/test/release.test.ts` checks that they do.
