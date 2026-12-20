# Documentation project instructions

## About this project

- This is the agentsfleet documentation site built on [Mintlify](https://mintlify.com)
- Pages are MDX files with YAML frontmatter
- Configuration lives in `docs.json`
- Use Bun 1.5.0 for package installation and scripts, including the Mintlify CLI
- Run `bun install --frozen-lockfile` to install the pinned documentation tools
- Run `make dev` to preview locally on port 3000
- Run `bun run broken-links` to check links
- Run `make lint` for the full validation bundle (schema, broken links, markdown link check)
- Run `bun run orly gate verify` to check changed prose and validate the site
- Deploys automatically on push to the default branch (Mintlify GitHub integration)

## Terminology

- Use "fleet" (lowercase) for the product noun: the long-lived agent in a workspace (`fleet_id`, `/fleets/`). Use "child agent" or "subagent" only for delegated helpers inside a fleet.
- Use "account" in user prose and explain `tenant` only when naming API paths (`/v1/tenants/me/...`).
- Use "workspace" not "project".
- Use "tool" for a named action a fleet can invoke (`http_request`, `web_search`, `notify`, `schedule`, and enabled remote MCP tools).
- Use "trigger" for how a fleet wakes on outside events (webhooks, connected app events, or Slack mentions).
- Use "credential firewall" for the network-layer guard that attaches bound sign-ins outside the sandbox.
- Use "run" for one fleet attempt on one turn, and "runner" for the Linux Firecracker host process.
- Use "Dashboard" in headings and lowercase "dashboard" in body prose for the web app at `app.agentsfleet.net`.
- Use `agentsfleet` in code formatting for CLI commands, `agentsfleetd` for the server, and `agentsfleet-runner` for the runner.
- Use American English spelling (`catalog`, `authorization`, `color`) consistently across all pages.

Forbidden terminology: `spec`, `stage`, `gate loop`, `scorecard`, `lease`, `bubblewrap`. These refer to retired terms. Do not introduce them into new pages.

## Style preferences

- Use active voice, second person ("you"), and plain words with minimal jargon.
- Keep sentences short and purposeful (at most 25 words per sentence and 3 sentences per paragraph).
- Before editing docs, read `.orly/standards/docs.md` and `.orly/standards/docs-pages.md`. For changelog edits, also read `.orly/standards/changelog.md`.
- Answer first, remove repetition, and keep required actions and exact facts.
- Keep new changelog entries within five bullets and 120 prose words by default.
- Keep necessary upgrade or safety instructions inline, and explain any budget exception in PR notes.
- Use sentence case for headings, bold for UI elements, and code formatting for commands, paths, and identifiers.
- Use Mermaid for sequence and architecture diagrams.
- Do not use time estimates or effort ratings in user-facing docs.

## Content boundaries

- Do not document internal deployment playbooks (those live in the main repo).
- Do not expose credential values, vault paths, or 1Password references.
- Do not document internal daemon or runner wire protocol details on user pages. Keep operator docs at the operational level.
- Do not reference specific cloud provider pricing or account details.

## Companion docs flow

A change in the main `agentsfleet` repository often updates user-facing behavior. Before the main PR is ready for review:

1. **Review changed public surfaces.** Check HTTP routes, CLI commands and flags, error codes, environment variables, defaults, billing rules, and dashboard flows.
2. **Update drifted `.mdx` pages.** Check `quickstart.mdx`, `cli/*.mdx`, `fleets/*.mdx`, `workspaces/*.mdx`, `runners/*.mdx`, `api-reference/*.mdx`, `billing/*.mdx`, and `concepts/*.mdx`. Preserve exact error codes, endpoints, and flags, and do not rewrite past changelog entries.
3. **Add a top `changelog.mdx` `<Update>` entry** right after `<Tip>`. Use fixed section order (`Upgrading`, `What's new`, `API reference`, `Bug fixes`, `CLI`), date-only label (`MMM DD, YYYY`), and canonical tags. Keep hype, milestone IDs, and internal rule IDs out.
4. **Land on a dedicated docs branch** off `main` and cross-link the docs PR with the main PR.

## Design system colors

Mirror `ui/packages/design-system/src/tokens.css` from the matching product branch when changing `docs.json` or `style.css`.

- Page: `#08121f` dark and `#e3eef3` light.
- Primary accents: `#8aeacf` dark and `#006b63` light.
- Typography: Manrope for headings and body text, Commit Mono for code and technical values.
- Keep shipped fonts local and preserve their licenses.
- Mirror `branding/agentsfleet-{dark,light}.svg`, `branding/agentsfleet-mark-glow.svg`, and `branding/favicon.{svg,ico}` into `logo/{dark,light,mark-glow}.svg` and `favicon.{svg,ico}`.

<!-- orly:begin -->
**Engineering harness:** read [`.orly/AGENTS.md`](.orly/AGENTS.md) for safety rules, required reading, and lifecycle gates.
This repository's own rules take precedence.

The import below loads those rules in runtimes that support imports.
Other runtimes can follow the link above.

@.orly/AGENTS.md
<!-- orly:end -->
