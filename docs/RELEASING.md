# Releasing

A release is one `vX.Y.Z` tag on `main`. The `release` workflow (`.github/workflows/release.yml`) then:

1. Runs every check (`npm run ci` in `tools/`).
2. Checks that the tag matches the version in `tools/package.json`, `.claude-plugin/plugin.json` and `.claude-plugin/marketplace.json`.
3. Publishes the CLI to npm with provenance, unless that version is already on npm.
4. Reads the version back from npm.

Publishing uses [npm trusted publishing](https://docs.npmjs.com/trusted-publishers): npm accepts a short-lived OIDC token from this workflow in the `npm-publish` environment. No npm token is stored in the repository.

## Cutting a release

1. On `dev`, bump the version in `tools/package.json`, `.claude-plugin/plugin.json` and both versions in `.claude-plugin/marketplace.json`, and date the CHANGELOG section.
2. Merge `dev` into `main` through a pull request.
3. Tag `main` and push the tag:

   ```sh
   git checkout main && git pull
   git tag -a vX.Y.Z -m "awesome-writing-styles X.Y.Z"
   git push origin vX.Y.Z
   ```

## One-time maintainer setup

### GitHub

The repository has an environment named `npm-publish` that only `v*` tags can deploy to (Settings, Environments).

### npm

npm can only trust a workflow for a package that exists. `1.0.0` was published by hand, so it has no provenance; every later version is published by the workflow.

Run this once, in an interactive terminal, because npm waits there for the browser two-factor approval:

```sh
sh tools/scripts/npm-trust.sh
```

It logs in through the browser when needed and adds this trusted publisher. By hand, the same step is: on npmjs.com, package `awesome-writing-styles`, Settings, Trusted publishing, add a GitHub Actions publisher with user `aiagentpro`, repository `awesome-writing-styles`, workflow `release.yml` and environment `npm-publish`.

Then, in the same settings, set publishing access to require two-factor authentication and disallow tokens. Trusted publishing keeps working; tokens stop.

The publisher, the environment name in `release.yml` and the values in `npm-trust.sh` must match. `tools/test/release.test.ts` checks that they do.
