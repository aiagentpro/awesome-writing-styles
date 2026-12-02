# Security policy

## Supported versions

| Version | Supported |
| --- | --- |
| Latest release of the `awesome-writing-styles` CLI | Yes |
| Older releases | No, please upgrade |

The style files are plain Markdown. Security reports are most likely to concern the CLI and scripts in [`tools/`](tools/), for example the `init` command that fetches web pages.

## Reporting a vulnerability

Please do not open a public issue for a security problem.

Report it privately through GitHub: open the repository's **Security** tab and choose **Report a vulnerability**. This creates a private advisory that only the maintainers can see.

Include what you found, how to reproduce it and what impact you expect.

## What to expect

- We acknowledge a report within 3 working days.
- We send an assessment and a plan within 10 working days.
- We credit reporters in the release notes unless you ask us not to.

## Scope notes

- API keys are read only from environment variables. If you find a path where a key could be written to disk, logged or sent anywhere other than the configured model provider, please report it.
- `init` only fetches public `http` and `https` addresses and refuses private, loopback and link-local addresses. A way around that check is in scope.
