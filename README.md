<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="logo/dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="logo/light.svg" />
  <img src="logo/dark.svg" width="200" alt="agentsfleet" />
</picture>

# Documentation for agentsfleet

A fleet is a personal agent with an ongoing job. It can run when you send a message, on a schedule, or when a connected app sends an event.

[Create your first fleet](https://docs.agentsfleet.net/quickstart) or [send work through the API](https://docs.agentsfleet.net/api-reference/introduction).
In the dashboard, [review tool access](https://docs.agentsfleet.net/fleets/approvals) in the fleet's conversation and [see spending by fleet](https://docs.agentsfleet.net/billing/budgets) under **Usage**.

<img src="images/guffy.webp" alt="An ivory and mint folded bird leads a flock of smaller paper birds." width="540" />

Meet Guffy, the agentsfleet paper bird.

[![Docs](https://img.shields.io/badge/agentsfleet-Docs-B8F0CE?style=for-the-badge)](https://docs.agentsfleet.net)
[![Get in touch with the team](https://img.shields.io/badge/agentsfleet-Get_in_touch_with_the_team-B8F0CE?style=for-the-badge)](https://accounts.agentsfleet.net/waitlist)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

</div>

---

## Read the docs with an agent

Open the [Markdown index](https://docs.agentsfleet.net/llms.txt) to find a guide by title and read that page on its own.
The [full Markdown guide](https://docs.agentsfleet.net/llms-full.txt) includes the guides and API reference in one file.

If your client cannot open those links, use the [public navigation file](https://raw.githubusercontent.com/agentsfleet/docs/main/docs.json). Its guide paths correspond to `.mdx` files in [the docs repository](https://github.com/agentsfleet/docs). The API tab links to the OpenAPI file.

## Development

Before editing, read `AGENTS.md`, `.orly/standards/docs.md` and `.orly/standards/docs-pages.md`. For changelog edits, also read `.orly/standards/changelog.md`.

1. Use Bun 1.4.5, then install the pinned documentation tools. Repository scripts run Mintlify with Bun.

```bash
bun install --frozen-lockfile
```

```text
bun install v1.4.5 (<varies>)
<varies>
```

2. Enable the repository's pre-commit checks.

```bash
make install-hooks
```

```text
Git hooks enabled from .githooks
```

3. Start the local preview.

```bash
make dev
```

```text
Local: http://localhost:3000
```

View your local preview at `http://localhost:3000`.

4. Check changed prose, page metadata, site configuration, and links before pushing.

```bash
bun run orly gate verify
```

```text
🔆 gate verify
  🟢 repo.config: <varies>
  🟢 docs.language: <varies>
  🟢 cmd.verify.docs: <varies>
```

Orly keeps the writing rules in this checkout, at the version `package.json` pins. Reinstall dependencies after cloning; `make install-hooks` enables checks at commit and push.

## Publishing

The [Mintlify GitHub app](https://dashboard.mintlify.com/settings/organization/github-app) deploys every change pushed to the default branch.

## License

MIT — Copyright (c) 2026 agentsfleet
