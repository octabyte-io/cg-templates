---
app: tracecat
vs: tines
vsUrl: https://www.tines.com
title: "Tracecat vs Tines: price, hosting and features"
description: "Tracecat vs Tines: Tracecat is open source with unlimited workflows on your server; Tines is hosted and priced on request. Compare price, cases and AI agents."
lede: "Tracecat or Tines comes down to cost and control: Tracecat's free edition is open source and runs unlimited security workflows, cases and AI agents on your own server, while Tines' free edition allows 3 live workflows and its paid editions are priced on request. Tracecat suits security teams and MSSPs that want to own their automation. Tines suits teams that want a managed service with vendor support and a polished builder."
checked: 2026-12
glance:
  - label: Price
    app: "Free open-source edition; paid Team edition $50,000 a year; Enterprise priced on request"
    vs: "Free edition with 3 live workflows; paid editions priced on request"
  - label: Hosting
    app: "Your own server with Docker Compose; Tracecat's cloud is a paid option"
    vs: "Hosted by Tines; self-hosted deployment arranged through Tines' sales team"
  - label: Source code
    app: "Open source core, AGPL-3.0; paid features under Tracecat's Enterprise licence"
    vs: "Proprietary"
  - label: Workflows
    app: "Unlimited in the free edition; step-by-step builder, Python and Bash scripts, YAML"
    vs: "Stories built on a drag-and-drop storyboard; unlimited on paid editions"
  - label: Case management
    app: "Included free: status, priority, severity, assignee, custom fields, comments, attachments"
    vs: "Cases is a paid add-on, which also brings records and dashboards"
  - label: AI agents
    app: "Agents with tools, MCP servers and approvals, using the model you choose"
    vs: "AI Agent actions and Workbench; free edition has a one-time $50 AI allowance"
  - label: Integrations
    app: "Over 100 ready-made connectors and 50+ hosted MCP servers"
    vs: "Unlimited connectors on every edition, plus a library of story templates"
  - label: Support
    app: "Community on Discord and GitHub; paid support on Team and Enterprise"
    vs: "Tines Community and docs; account team on paid editions"
chooseApp:
  - "You want no limit on workflows, cases, agents or runs without a sales contract."
  - "You want alerts, cases and the logins to your security tools kept on your own server."
  - "You want case management, single sign-on and audit logs without paying for an add-on."
  - "You want to choose your AI model, including one you run yourself."
  - "You want an open-source (AGPL-3.0) core you can read and audit."
chooseVs:
  - "You want a managed service, with no server to run, update and back up."
  - "You want vendor support and an account team, which Tracecat's free edition does not have."
  - "You want a mature drag-and-drop builder with a large library of ready-made story templates."
  - "You need features Tracecat keeps for paid editions, such as several workspaces, API keys, Git sync or Slack and Teams channels."
  - "You only need a few workflows: Tines' free edition runs 3 live workflows at no cost and without a server."
moving: "Tracecat cannot import Tines stories, so you rebuild them. Tines can export a story, which gives you a record of its steps to work from. In Tracecat, sign up with the admin email you gave at setup, add an AI provider key and the logins for the security tools you connect, such as CrowdStrike, SentinelOne or VirusTotal. Rebuild your most-used stories first as Tracecat workflows, started by a webhook from your alerting tool or on a schedule, and set risky agent actions, such as isolating a host, to ask for approval. Open cases in Tracecat from then on; past Tines cases stay in Tines. Run both side by side on the same alerts until the results match. Tracecat's team also offers paid migration help."
faq:
  - q: Is Tracecat better than Tines?
    a: "Tracecat is better than Tines for security teams that want unlimited workflows, cases and AI agents on their own server with no licence fee. Tines is better for teams that want a managed service, vendor support and a larger library of ready-made story templates."
  - q: Is Tracecat free?
    a: "Yes. Tracecat's core is free and open source under the AGPL-3.0 licence, with unlimited workflows, agents, cases and runs, while Tines' free edition allows 3 live workflows. To run Tracecat you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does Tines cost compared with Tracecat?
    a: "As of December 2026, Tines' free edition allows 3 live workflows with a one-time $50 AI allowance, and its paid editions are priced on request. Tracecat's open-source edition is free; its paid Team edition is $50,000 a year and Enterprise is priced on request."
  - q: Can I import my Tines stories into Tracecat?
    a: "No. Tracecat has no importer for Tines stories, so you rebuild them as Tracecat workflows and agents. Tracecat's team offers paid migration help from other security automation tools."
  - q: Can Tines be self-hosted?
    a: "Yes, but you arrange it with Tines' sales team; Tines runs as Docker images on cloud services, Kubernetes, Docker Compose or VMware. Tracecat's free edition self-hosts on your own server with Docker Compose, with no sales contact needed."
  - q: What server does Tracecat need?
    a: "Tracecat's smallest recommended setup is 8 CPU cores and 16 GB of memory, for up to about 10 users. Tines' hosted service needs no server of your own."
sources:
  - title: Tines pricing
    url: https://www.tines.com/pricing/
  - title: Tines Cases
    url: https://www.tines.com/docs/cases/
  - title: Tines stories
    url: https://www.tines.com/docs/stories/
  - title: Tines self-hosted, before you begin
    url: https://www.tines.com/docs/self-hosted/before-you-begin/
  - title: AI for self-hosted Tines
    url: https://www.tines.com/whats-new/ai-for-self-hosted
  - title: Tracecat pricing
    url: https://www.tracecat.com/pricing
  - title: Tracecat README
    url: https://github.com/TracecatHQ/tracecat/blob/1.5.2/README.md
  - title: Tracecat Docker Compose requirements
    url: https://docs.tracecat.com/self-hosting/docker-compose
---

### Tracecat and Tines pricing

As of December 2026, Tines has two editions:

- **Free**: unlimited users, spaces and connectors, 3 live workflows and a one-time $50 AI allowance.
- **Paid**: unlimited workflows, flexible deployment options and your own AI model. Tines shows no price; you ask its sales team.

Cases is a separate add-on for Tines' paid plans.

Tracecat's open-source edition is free, with unlimited workflows, agents, cases and runs in one workspace. Your cost is the server. Tracecat's paid Team edition is $50,000 a year, including 150,000 runs a month, and adds more workspaces, custom roles, API keys, Git sync, forms and Slack and Teams channels. Enterprise, priced on request, adds air-gapped installs, SCIM and external secret stores.

### Hosting: your own server or Tines' cloud

Tines is a hosted service by default. Self-hosted Tines exists, delivered as Docker images for AWS, Azure, Google Cloud, Kubernetes or VMware, but you start by contacting your Tines account team.

Tracecat's free edition runs on your server with Docker Compose, so alerts, cases and the logins to your security tools stay with you, and self-hosted Tracecat sends no telemetry. The trade-off is a large server, at least 8 cores and 16 GB of memory, and the updates and backups that come with it.

### Workflows and AI agents

Both build security workflows in the browser. Tines calls them stories, built from actions on a drag-and-drop storyboard, with a library of pre-built examples. Tracecat builds workflows step by step with conditions, loops and parallel subflows, lets you write steps in Python or Bash, and can define workflows in YAML. Its MCP server lets Claude Code, Codex or Copilot build workflows for you.

Both have AI agents. Tines has AI Agent actions in stories and Workbench, an assistant inside cases. Tracecat's agents take instructions, tools and MCP servers, can ask for approval before a sensitive tool call, and use the model you choose: OpenAI, Anthropic or one you run with Ollama.

### Case management

Tracecat includes case management in the free edition: status, priority, severity, assignee, tags, custom fields, comments and attachments, with agents writing verdicts and timelines into a case. Tines Cases is an add-on for paid plans that also brings records and dashboards.

### What Tines has that free Tracecat lacks

- **A managed service.** Tines runs the platform for you; free Tracecat is yours to run.
- **Vendor support.** Free Tracecat has community support only.
- **Several workspaces, API keys and Git sync.** These are in Tracecat's paid editions.
- **Slack and Teams channels.** Paid in Tracecat.
