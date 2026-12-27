<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="logo/dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="logo/light.svg" />
  <img src="logo/dark.svg" width="200" alt="agentsfleet" />
</picture>

# Documentation for agentsfleet

Give a fleet a task in chat. Return to the same conversation to check the result or change the task.

[Sign up](https://app.agentsfleet.net) · [Create your first fleet](https://docs.agentsfleet.net/quickstart) · [Connect your AI app](https://docs.agentsfleet.net/ai-apps)

[Give a fleet access to apps](https://docs.agentsfleet.net/fleets/connectors) · [Review access requests](https://docs.agentsfleet.net/fleets/approvals) · [Check costs](https://docs.agentsfleet.net/billing/budgets)

<img src="images/guffy.webp" alt="Guffy, the ivory bird with mint wings and a headset." width="148" height="148" />

Meet Guffy, your fleet coordinator. In the [release demo](https://agentsfleet.net/#how-it-works), Guffy asks one agent to fix a failed export and another to test it.

[![Docs](https://img.shields.io/badge/agentsfleet-Docs-B8F0CE?style=for-the-badge)](https://docs.agentsfleet.net)
[![Sign up](https://img.shields.io/badge/agentsfleet-Sign_up-B8F0CE?style=for-the-badge&labelColor=151716)](https://app.agentsfleet.net)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

</div>

---

## Connect your AI app

<img src="images/ai-apps.svg" width="76" height="34" alt="Claude, ChatGPT and Grok Build" />

Copy this prompt into your app to ask a fleet a question.

```text
Connect me to agentsfleet in this app using https://agentsfleet.net/agents. Let me approve access and choose a fleet. Then ask it “What can you help me with?” and show me its reply.
```

[Manual setup](https://docs.agentsfleet.net/ai-apps#set-up-an-app-by-hand) · [Use the terminal](https://agentsfleet.net/agents#terminal) · [Send work through the API](https://docs.agentsfleet.net/api-reference/introduction)

## Read the docs with an agent

Open the [Markdown index](https://docs.agentsfleet.net/llms.txt) to find a guide by title and read that page on its own.
The [full Markdown guide](https://docs.agentsfleet.net/llms-full.txt) includes the guides and API reference in one file.

If those links fail, open the [navigation file](https://raw.githubusercontent.com/agentsfleet/docs/main/docs.json). Each guide path matches an `.mdx` file in [this repository](https://github.com/agentsfleet/docs). The API tab links to the OpenAPI file.

## Development

Before editing, read `AGENTS.md`, `.orly/standards/docs.md` and `.orly/standards/docs-pages.md`. For changelog edits, also read `.orly/standards/changelog.md`.

1. Use Bun 1.5.0, then install the pinned documentation tools. Repository scripts run Mintlify with Bun.

```bash
bun install --frozen-lockfile
```

```text
bun install v1.5.0 (<varies>)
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
   🟢 repo.config [passed]: <varies>
   🟢 docs.language [passed]: <varies>
   🟢 cmd.verify.docs [passed]: <varies>
```

After cloning, install the dependencies and enable the hooks. The hooks check your changes before you commit and push.

## Publishing

The [Mintlify GitHub app](https://dashboard.mintlify.com/settings/organization/github-app) deploys every change pushed to the default branch.

## License

MIT · Copyright (c) 2026 agentsfleet
