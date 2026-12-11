---
app: honcho
vs: zep
vsUrl: https://www.getzep.com
title: "Honcho vs Zep: agent memory, price, hosting"
description: "Honcho vs Zep: Honcho is free, open-source agent memory on your own server; Zep is a hosted context service billed in credits for the data you send it."
lede: "Honcho or Zep comes down to hosting and billing: Honcho is a free, open-source memory server that runs on your own server and learns about each user in the background, while Zep is a hosted service that builds temporal knowledge graphs from your agents' data and bills credits for what you send it. Honcho suits developers who want agent memory in their own database. Zep suits teams that want a managed service with business-data connectors and enterprise compliance."
checked: 2026-12
glance:
  - label: Price
    app: "Free; you pay for the server and the OpenAI usage its background reasoning takes"
    vs: "Free with 10,000 credits a month; Flex $125 and Flex Plus $375 a month; Enterprise by quote"
  - label: Hosting
    app: "On your own server; Plastic Labs also sells a hosted Honcho"
    vs: "Zep's cloud; your own cloud (BYOC) on Enterprise only"
  - label: Source code
    app: "Open source, AGPL-3.0"
    vs: "Proprietary service; its graph engine, Graphiti, is open source"
  - label: How memory works
    app: "Background reasoning keeps a picture of each user and agent, plus conversation summaries"
    vs: "A temporal knowledge graph that tracks facts and how they change over time"
  - label: What you send it
    app: "Conversations between users and agents, and documents"
    vs: "Chat messages, JSON and text, plus connectors for Slack, Gmail, Google Drive, Notion and data warehouses"
  - label: SDKs and tools
    app: "Python and TypeScript SDKs, a command-line tool, MCP and plugins for coding agents"
    vs: "Python, TypeScript and Go SDKs, and MCP"
  - label: Dashboard
    app: "None when self-hosted; you work through the API"
    vs: "A web dashboard with activity review"
  - label: Compliance
    app: "Your own server, under your own controls"
    vs: "SOC 2 Type II, HIPAA BAA, SSO and SCIM on Enterprise"
chooseApp:
  - "You want your users' conversations and what the AI learns about them in your own database."
  - "You don't want a bill that grows with every message you send to a memory provider."
  - "You want open-source code (AGPL-3.0) that you can read and keep running."
  - "You want plain-language answers about a user, such as what they prefer, built by background reasoning."
  - "You use coding agents such as Claude Code, Codex or Cursor and want one shared memory for them."
chooseVs:
  - "You want a managed service with nothing to run, and a web dashboard."
  - "Your agents need company data from Slack, Google Drive, Notion or a data warehouse, which Zep's connectors sync in."
  - "You need facts tracked over time in a knowledge graph, which Honcho has only as an experimental feature."
  - "You need SOC 2 Type II, a HIPAA BAA, SSO or an SLA, which Zep offers on Enterprise."
  - "You build in Go, which has an official Zep SDK."
moving: "There is no import from Zep, so Honcho starts with an empty memory. Copy the admin token from the honcho-admin-token container's logs in Cloudgate, install Honcho's Python or TypeScript SDK and point it at your Honcho address. Change your app to send each conversation to Honcho, with users and your agent as participants, and to ask Honcho for context where it asked Zep. To give Honcho some history, replay past conversations you still have into it; it learns from them in the background. Zep's graph, connectors and agent skills don't carry over, so run both side by side on a few users before switching."
faq:
  - q: Is Honcho better than Zep?
    a: "Honcho is better than Zep if you want agent memory on your own server, in your own database, with no usage fee to a memory provider. Zep is better if you want a managed service with a dashboard, connectors to business data, a temporal knowledge graph and enterprise compliance."
  - q: Is Honcho free?
    a: "Yes. Honcho is free and open source under the AGPL-3.0 licence, with no server feature held back for a paid plan, while Zep's free plan stops at 10,000 credits a month. Honcho's background reasoning spends tokens on your own OpenAI key. To run Honcho you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does Zep cost compared with Honcho?
    a: "As of December 2026, Zep is free for 10,000 credits a month, Flex costs $125 a month for 50,000 credits and Flex Plus $375 a month for 200,000, with Enterprise priced by quote. One credit covers a piece of data up to 350 bytes, and retrieval is free. Self-hosted Honcho has no fee to Plastic Labs."
  - q: Can I self-host Zep instead?
    a: "Not as a product for most teams. Zep's open-source Community Edition is deprecated, Zep points developers to Zep Cloud or to Graphiti, its open-source knowledge graph engine, and running Zep in your own cloud is an Enterprise option. Honcho can be self-hosted today."
  - q: Can I move my Zep memory to Honcho?
    a: "No. Honcho has no importer for Zep. Point your app at Honcho, and replay past conversations you still have into it so Honcho can learn from them in the background."
sources:
  - title: Zep pricing
    url: https://www.getzep.com/pricing
  - title: Zep website
    url: https://www.getzep.com/
  - title: Zep documentation
    url: https://help.getzep.com/
  - title: Zep repository README
    url: https://github.com/getzep/zep
  - title: Graphiti
    url: https://github.com/getzep/graphiti
  - title: Honcho website and pricing
    url: https://honcho.dev/
  - title: Honcho README
    url: https://github.com/plastic-labs/honcho/blob/v3.8.0/README.md
---

### Honcho and Zep pricing

As of December 2026, Zep bills in credits, and one credit covers a piece of data you send it, such as a chat message, of up to 350 bytes:

- **Free**: 10,000 credits a month, 2 projects and lower-priority processing.
- **Flex**: $125 a month, with 50,000 credits and $25 for each further 10,000.
- **Flex Plus**: $375 a month, with 200,000 credits, webhooks and analytics, and $75 for each further 40,000.
- **Enterprise**: priced by Zep's sales team.

Retrieval and storage cost no credits, so the bill grows with what you send, not what you read.

Self-hosted Honcho has no fee. You pay for the server and for the OpenAI usage its background reasoning spends on every message. Plastic Labs also sells a hosted Honcho, billed at $2.00 per million tokens stored plus a fee per question, with $5 of free credit for new accounts.

### How each one remembers

Honcho treats users, agents and groups as participants. After each message arrives, an AI model reads it in the background, draws conclusions about each person and keeps conversation summaries. Your app then asks for prompt-ready context, searches past messages, or asks a question in plain words, such as "what does this user prefer?". New messages take a moment to show up, because the learning happens after they arrive.

Zep builds temporal knowledge graphs, which track facts and how they change over time, and combines conversations with structured business data. Its connectors sync Slack, Gmail, Google Drive, Notion and data warehouses such as Snowflake and BigQuery, and policies decide what each agent may retrieve.

### Hosting and open source

Zep's open-source Community Edition is deprecated, and its repository now holds examples for Zep Cloud. The graph engine behind Zep, Graphiti, is open source, but it is a library you build your own memory on. Running Zep inside your own cloud is part of its Enterprise plan.

Honcho is open source under AGPL-3.0, and the server you host is the same API as Plastic Labs' hosted service, so the official SDKs point at your address. Its makers also publish memory plugins for coding agents such as Claude Code, Codex, [OpenClaw](../../templates/openclaw/) and [Hermes Agent](../../templates/hermes-agent/). It needs PostgreSQL, which Cloudgate installs with it.

### What Zep has that self-hosted Honcho lacks

- **A dashboard.** Zep has one. Self-hosted Honcho has no web screen; the hosted Honcho dashboard is not part of the server.
- **Business-data connectors.** Zep syncs company tools and data warehouses. Honcho's connectors are experimental.
- **Compliance.** Zep offers SOC 2 Type II, a HIPAA BAA, SSO and SCIM on Enterprise.
- **A Go SDK.** Zep has Python, TypeScript and Go SDKs; Honcho has Python and TypeScript.
