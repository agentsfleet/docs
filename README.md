<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="logo/dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="logo/light.svg" />
  <img src="logo/dark.svg" width="200" alt="agentsfleet" />
</picture>

# Documentation for agentsfleet

A fleet is an agent with its own conversation. Send the first message to create one.

[Sign up](https://app.agentsfleet.net) · [Create your first fleet](https://docs.agentsfleet.net/quickstart) · [Connect your AI app](https://docs.agentsfleet.net/ai-apps)

[Give a fleet access to apps](https://docs.agentsfleet.net/fleets/connectors) · [Review access requests](https://docs.agentsfleet.net/fleets/approvals) · [Check costs](https://docs.agentsfleet.net/billing/budgets)

<img src="images/guffy.webp" alt="Guffy, the ivory bird with mint wings and a headset." width="148" height="148" />

In the [release demo](https://agentsfleet.net/#how-it-works), Guffy asks one agent to fix a failed export and another to test the fix.

[![Docs](https://img.shields.io/badge/agentsfleet-Docs-B8F0CE?style=for-the-badge)](https://docs.agentsfleet.net)
[![Sign up](https://img.shields.io/badge/agentsfleet-Sign_up-B8F0CE?style=for-the-badge&labelColor=151716)](https://app.agentsfleet.net)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

</div>

---

## Connect your AI app

<img src="images/ai-apps.svg" width="76" height="34" alt="Claude, ChatGPT and Grok Build" />

For the hosted service, paste this prompt into your app. If you host `agentsfleet` yourself, copy the prompt from your dashboard.

```text
Connect me to agentsfleet in this app using https://agentsfleet.net/agents. Let me approve access and choose a fleet. Then ask it “What can you help me with?” and show me its reply.
```

Before you approve access, [check the app and its permissions](https://docs.agentsfleet.net/ai-apps#check-the-request).
Choosing a fleet in chat doesn't limit the app to that fleet.

[Manual setup](https://docs.agentsfleet.net/ai-apps#set-up-an-app-by-hand) · [Use the terminal](https://agentsfleet.net/agents#terminal) · [Send work through the API](https://docs.agentsfleet.net/api-reference/introduction)

## Read the docs with an agent

Use the [Markdown index](https://docs.agentsfleet.net/llms.txt) to find a single page.
For all guides and the API reference, use the [full Markdown file](https://docs.agentsfleet.net/llms-full.txt).

You can also look up a page in [`docs.json`](docs.json). For example, `fleets/running` maps to [`fleets/running.mdx`](fleets/running.mdx).

## Development

Before editing, read `AGENTS.md`, `.orly/standards/docs.md` and `.orly/standards/docs-pages.md`. For changelog edits, also read `.orly/standards/changelog.md`.

1. Install the documentation tools with Bun 1.5.0.

```bash
bun install --frozen-lockfile
```

```text
bun install v1.5.0 (<varies>)
<varies>
```

2. Enable the checks that run before you commit and push.

```bash
make install-hooks
```

```text
Git hooks enabled from .githooks
```

3. Start the preview and open `http://localhost:3000`.

```bash
make dev
```

```text
Local: http://localhost:3000
```

4. Check your prose, page metadata, API routes, site configuration and links.

```bash
bun run orly gate verify
```

```text
🔆 gate verify
   🟢 repo.config [passed]: <varies>
   🟢 docs.language [passed]: <varies>
   🟢 cmd.verify.docs [passed]: <varies>
```

## Publishing

The [Mintlify GitHub app](https://dashboard.mintlify.com/settings/organization/github-app) deploys every change pushed to the default branch.

## License

MIT · Copyright (c) 2026 agentsfleet
