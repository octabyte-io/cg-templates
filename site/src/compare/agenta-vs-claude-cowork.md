---
app: agenta
vs: claude-cowork
vsUrl: https://claude.com/product/cowork
title: "Agenta vs Claude Cowork: price, models, hosting"
description: "Agenta vs Claude Cowork: Agenta is a free, open-source agent workspace on your own server; Cowork comes with paid Claude plans. Compare price and models."
lede: "Agenta or Claude Cowork comes down to who runs it and which AI does the work: Agenta is a free, open-source workspace for AI agents that runs on your own server with the model provider you choose, while Claude Cowork is Anthropic's hosted agent, included in paid Claude plans and built on Claude models. Agenta suits teams that want shared agents, their own data and no seat fee. Claude Cowork suits people who want a polished agent with nothing to set up."
checked: 2026-12
glance:
  - label: Price
    app: "Free to self-host with no seat fee; you pay for the server and the AI provider you use"
    vs: "In paid Claude plans: Pro $20 a month ($17 billed yearly), Max $100, Ultra $200, Team from $20 per seat"
  - label: Hosting
    app: "On your own server; Agenta also sells a hosted cloud"
    vs: "Anthropic's cloud only; sessions and files live with your Claude account"
  - label: Source code
    app: "Open source (MIT); SSO, extra roles and an audit log need a paid Enterprise key"
    vs: "Proprietary"
  - label: AI models
    app: "Your own key for OpenAI, Anthropic, Gemini, Mistral, OpenRouter and others, or local models through Ollama"
    vs: "Anthropic's Claude models only"
  - label: Where agents work
    app: "Each agent has its own sandboxed browser and files on the server"
    vs: "Your local files through the desktop app, plus a built-in browser and computer use"
  - label: Sharing with a team
    app: "A shared workspace; agents can be used from Slack, Telegram or WhatsApp Business"
    vs: "Sessions can't be shared with others; you can share individual artifacts"
  - label: Scheduled tasks
    app: "Automations on a schedule or on an event in a connected app"
    vs: "Scheduled tasks that run in Anthropic's cloud"
  - label: Apps
    app: "Web app, usable in a phone's browser; no desktop or phone apps"
    vs: "Desktop app for macOS, Windows and Linux (beta), web and phone"
chooseApp:
  - "You want no seat fee: self-hosted Agenta has no limit on members, agents, automations or runs."
  - "You want to choose the AI model and pay the provider directly, or run models yourself with Ollama."
  - "Your team should share the same agents and use them from Slack, Telegram or WhatsApp Business."
  - "You want agent conversations, files and run history on your own server."
  - "You want to see and change each agent's instructions, tools and permissions, with every run traced and its cost recorded."
chooseVs:
  - "You want nothing to install: Claude Cowork is part of a Claude plan you may already pay for."
  - "You want an agent that works on the files and apps on your own computer, which Agenta does not do."
  - "You work from a phone or the desktop: Cowork has a desktop app and runs on web and mobile."
  - "You want ready-made plugins for areas such as legal and finance, and Anthropic's connectors."
  - "You prefer Anthropic's polish and support to looking after a server and Agenta's weekly updates."
moving: "Nothing moves across from Claude Cowork to Agenta, so you rebuild the tasks you rely on. Add an API key for your AI provider in Agenta; use an Anthropic key if you want to keep working with Claude models. For each recurring Cowork task, describe the job to Agenta's builder, connect the apps it needs through MCP servers or Composio, and set which tools the agent may use and which actions need your approval. Upload the files it works from to the shared drive and turn Cowork's scheduled tasks into Agenta automations. Cowork plugins, your session history and work on files on your own computer do not carry over."
faq:
  - q: Is Agenta better than Claude Cowork?
    a: "Agenta is better than Claude Cowork for teams that want shared AI agents on their own server, with the model of their choice and no seat fee. Claude Cowork is better for people who want a polished agent with nothing to run, one that works on the files on their own computer and on a phone."
  - q: Is Agenta free?
    a: "Yes. Self-hosted Agenta is free and open source under the MIT licence, with no limit on members, agents or runs; Claude Cowork needs a paid Claude plan. Agenta's single sign-on, extra roles and audit log need a paid Enterprise key. To run Agenta you need Cloudgate and a server, which hosted Cloudgate can provide, plus an AI provider."
  - q: How much does Claude Cowork cost compared with Agenta?
    a: "As of December 2026, Claude Cowork comes with paid Claude plans: Pro at $20 a month ($17 billed yearly), Max at $100, Ultra at $200 and Team from $20 per seat billed yearly. Self-hosted Agenta has no licence fee; you pay for the server and the AI provider you use."
  - q: Can Agenta use Claude models?
    a: "Yes. In Agenta you add an Anthropic API key and choose a Claude model, and Anthropic bills you for what the agents use. Claude Cowork uses Claude models through your Claude plan, while Agenta can also use OpenAI, Gemini, Mistral or local models through Ollama."
  - q: Can I import my Claude Cowork tasks into Agenta?
    a: "No. Agenta has no importer for Claude Cowork, so you describe each task again to Agenta's builder and turn Cowork's scheduled tasks into Agenta automations."
  - q: Can I self-host Claude Cowork?
    a: "No. Claude Cowork runs in Anthropic's cloud, and your sessions and files live with your Claude account. Agenta is an open-source alternative you can self-host, so agents, files and run history stay on your server."
sources:
  - title: Claude pricing
    url: https://claude.com/pricing
  - title: Claude Cowork
    url: https://claude.com/product/cowork
  - title: Get started with Claude Cowork
    url: https://support.claude.com/articles/13345190
  - title: Agenta on GitHub
    url: https://github.com/agenta-ai/agenta
  - title: Agenta pricing
    url: https://agenta.ai/pricing
  - title: Agenta self-hosting overview
    url: https://agenta.ai/docs/self-host/overview
---

### Agenta and Claude Cowork pricing

As of December 2026, Claude Cowork is not sold on its own. It comes with paid Claude plans, and the free Claude plan does not include it:

- **Pro**: $20 a month billed monthly, or $17 a month billed yearly ($200 up front).
- **Max**: $100 a month, with five times Pro's usage.
- **Ultra**: $200 a month, for the longest tasks.
- **Team**: for 2 to 150 people, a standard seat is $20 a month billed yearly or $25 monthly, and a premium seat $100 yearly or $125 monthly.
- **Enterprise**: through Anthropic's sales team.

Anthropic notes that Cowork uses up a plan's usage limits faster than chat.

Self-hosted Agenta has no licence fee and no limit on members, agents, automations or runs. Without a key it has one organization with one project; a free registration key removes the project limit. A paid Enterprise key adds single sign-on, extra roles, an audit log and more organizations. Your costs are the server, which needs at least 4 GB of memory, and the AI provider whose key you add. Agenta also sells a hosted cloud, free on its Hobby plan and $29 or $299 a month on Starter and Business.

### Hosting and your data

Claude Cowork runs your sessions in Anthropic's cloud, so your sessions and files live with your Claude account. Scheduled tasks run there too, so they don't need your computer to be on.

Agenta runs on a server you choose. Agent conversations, the shared drive and every run's history stay with you. The trade-off is that you look after the server, its backups and Agenta's frequent releases.

### AI models

Claude Cowork works with Anthropic's Claude models. Agenta uses your own API key for OpenAI, Anthropic, Gemini, Mistral, xAI, Groq, OpenRouter, Amazon Bedrock, Azure OpenAI, Vertex AI or any OpenAI-compatible service, or models you run yourself with Ollama. Agenta's own README puts it this way: Claude Cowork is a workspace built around Claude, while Agenta lets you choose your harness (Claude Code, Codex or Pi) and model.

### One person's agent or a team's agents

Claude Cowork is built for one person working through a goal: sessions can't be shared with others, though you can share individual artifacts. On a Team plan it has a Slack connector.

Agenta is a shared workspace. A team builds agents by describing the job, then uses them from the web app, Slack, Telegram or WhatsApp Business. Each agent has its own sandboxed browser and files, per-tool read or write permissions, and approvals for actions you want to check. Every run is traced with its cost, and you can compare agent versions and run evaluations before a change.

### What Claude Cowork has that Agenta lacks

- **Your own computer.** On desktop, Cowork reads and writes your local files and can use apps through computer use. Agenta agents work only on the server.
- **Apps.** Cowork has a desktop app for macOS, Windows and Linux (beta) and runs on web and phone. Agenta is a web app with no desktop or phone apps.
- **Plugins.** Cowork plugins bundle skills, connectors and sub-agents for areas such as legal, finance and brand voice.
- **No server.** Cowork needs nothing set up beyond a Claude plan.
