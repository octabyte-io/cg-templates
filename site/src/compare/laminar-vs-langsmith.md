---
app: laminar
vs: langsmith
vsUrl: https://www.langchain.com/langsmith
title: "Laminar vs LangSmith: price, hosting, features"
description: "Laminar vs LangSmith: free, Apache-2.0 agent tracing you self-host, against LangSmith's per-seat, per-trace cloud. Compare price, features and moving."
lede: "Laminar and LangSmith both trace and test the runs of your AI agents; the difference is that Laminar is open source under Apache-2.0 and self-hosts for free with no seat or trace fees, while LangSmith is a paid cloud service that offers self-hosting only on its Enterprise plan. Laminar suits teams running long agents who want their data on their own server; LangSmith suits LangChain teams who want a managed service with prompt tools."
checked: 2026-12
glance:
  - label: Price
    app: "Free to self-host, with no limit on users or traces; you pay only for the server"
    vs: "Developer free for 1 seat and 5k traces a month; Plus $39 per seat a month with 10k traces, then pay as you go"
  - label: Hosting
    app: "Your own server, or Laminar's cloud"
    vs: "LangChain's cloud; self-hosted on Kubernetes only as an Enterprise add-on"
  - label: Source code
    app: "Apache-2.0; Signals and Slack and email alerts need a paid enterprise licence"
    vs: "Proprietary platform; the client SDKs are open source"
  - label: Tracing
    app: "Every model call, tool call and sub-agent as a transcript and timeline, with full-text search"
    vs: "Every step of a run, with the deepest support for LangChain and LangGraph"
  - label: Built for agents
    app: "Full-text search, SQL over traces, browser session recordings, and a CLI and MCP server for coding agents"
    vs: "LangGraph Studio replays agent state; Deployment hosts agents"
  - label: Evaluations
    app: "Evals from code or CI on datasets, side-by-side results and labeling queues"
    vs: "Evaluators, human feedback, datasets and experiments, plus LangChain-trained Tuned Evaluators"
  - label: Prompts
    app: "Playgrounds; no versioned prompt library"
    vs: "Prompt Hub with versioned prompts, and a playground"
  - label: Trace retention
    app: "As long as you keep it on your server"
    vs: "Base traces 14 days; extended traces 180 days, for an extra fee"
chooseApp:
  - "You want self-hosting without an Enterprise contract, with prompts, answers and customer messages kept on your own server."
  - "You don't want a bill that grows per seat and per trace: self-hosted Laminar has no usage limits."
  - "You run long agents and want to search the full text of every run, query traces with SQL, or watch browser agents in screen recordings."
  - "You want a coding agent to debug for you through Laminar's CLI and MCP server."
chooseVs:
  - "Your app is built on LangChain or LangGraph and you want the deepest integration, set up with one environment variable."
  - "You manage prompts as versioned assets: LangSmith's Prompt Hub does that, and Laminar has no prompt library."
  - "You want a managed service, with no server, database or backups to look after."
  - "You want LangChain's agent tools from one vendor: Deployment for hosting agents, Studio for replaying LangGraph runs and Fleet for no-code agents."
moving: "Laminar cannot import your LangSmith trace history, so old traces stay readable in LangSmith for its retention window while new ones go to Laminar. On Cloudgate, pass the shared sign-in, sign in to Laminar with your email and create a project API key. Then add Laminar's Python or TypeScript SDK to your app in place of LangSmith's environment variables: for LangChain and LangGraph it hooks into LangChain's own callbacks, so your chain code does not change. Set the SDK's base URL to the stack's API address and turn on HTTP export. Datasets come across as JSONL, JSON or CSV uploads; prompts and evaluators are recreated by hand."
faq:
  - q: Is Laminar better than LangSmith?
    a: "Laminar is the better fit if you want to self-host for free, avoid per-seat and per-trace fees, or debug long-running agents with full-text search, SQL over traces and browser session recordings. LangSmith is the better fit for LangChain and LangGraph teams who want a managed service, a versioned prompt library and LangChain's agent deployment tools."
  - q: Is Laminar free?
    a: "Yes. Self-hosted Laminar is free and open source under the Apache-2.0 licence, with no limit on users or traces, and it includes tracing, full-text search, dashboards, the SQL editor, evaluations, datasets and labeling. Signals and Slack and email alerts need Laminar's paid enterprise licence. LangSmith, by contrast, is free only for one seat and 5,000 traces a month. To run Laminar you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: Can I import my LangSmith data into Laminar?
    a: "Partly. Laminar has no importer for LangSmith trace history, so old traces stay in LangSmith. LangSmith datasets can be exported and uploaded to Laminar as JSONL, JSON or CSV files. Prompts and evaluators are recreated in Laminar by hand."
  - q: Can LangSmith be self-hosted?
    a: "Only on LangSmith's Enterprise plan, as an add-on that runs on Kubernetes and needs a licence key from LangChain's sales team. LangSmith's Developer and Plus plans are cloud only. Laminar can be self-hosted for free under Apache-2.0."
  - q: Does Laminar work with LangChain and LangGraph?
    a: "Yes. Laminar traces LangChain and LangGraph apps through LangChain's own callbacks, recording each node, tool call, retriever query and model call with its tokens and cost. In Python it takes one Laminar.initialize() call, so a LangChain app can move from LangSmith to Laminar without changing its chain code."
  - q: Does self-hosted Laminar include Signals and alerts?
    a: "No. Laminar's Signals, which describe failures in plain English, signal clusters and Slack and email alerts need an enterprise licence key, or Laminar's paid cloud. Everything else, including tracing, search, dashboards, SQL and evaluations, is in the free self-hosted edition, while LangSmith has no free self-hosted edition at all."
sources:
  - title: LangSmith pricing
    url: https://www.langchain.com/pricing
  - title: Self-hosted LangSmith
    url: https://docs.langchain.com/langsmith/self-hosted
  - title: Laminar hosting options
    url: https://laminar.sh/docs/hosting-options
  - title: Laminar pricing
    url: https://laminar.sh/pricing
  - title: Laminar LangChain integration
    url: https://laminar.sh/docs/tracing/integrations/langchain
  - title: Laminar README and licence
    url: https://github.com/lmnr-ai/lmnr/tree/v0.3.5
---

### Laminar and LangSmith pricing

As of December 2026, LangSmith has three plans, billed monthly:

- **Developer**: $0 for one seat, with up to 5,000 base traces a month, then pay as you go.
- **Plus**: $39 per seat a month, with unlimited seats and up to 10,000 base traces a month, then pay as you go.
- **Enterprise**: custom pricing on an annual invoice, with self-hosted and hybrid options.

LangSmith's pricing page does not list the price of traces beyond the allowance. Base traces are kept for 14 days; extended traces are kept for 180 days for an extra fee.

Self-hosted Laminar has no licence fee and no limit on users or traces. Your cost is the server, and it needs a large one: Laminar runs seven parts, including PostgreSQL, ClickHouse and Quickwit for search. Laminar also sells a cloud service: Free with 1 GB of data and 7 days of access, Pro at $30 a month with 3 GB and then $2 per GB, Scale at $250 a month, and custom Enterprise plans.

### Hosting and where your data lives

LangSmith runs in LangChain's cloud on the Developer and Plus plans. Self-hosting is an add-on to the Enterprise plan, installed on Kubernetes with a licence key from sales.

Laminar runs on any server you choose, so prompts, answers and the customer messages inside them stay with you. The trade-off is that you look after the server, its updates and its backups. For heavy production use Laminar recommends its Kubernetes setup or its cloud. By default, self-hosted Laminar sends its makers a usage report every six hours with counts and users' email domains, never traces or prompts.

### Tracing agents in Laminar and LangSmith

Both tools record each run as a trace with its model calls, tool calls and timing. Laminar is built around long-running agents:

- **Transcripts and full-text search.** Each run reads as a transcript and a timeline, and you can search what was said in every step.
- **SQL and dashboards.** Query traces, spans and costs in a SQL editor and chart them on custom dashboards.
- **Browser recordings.** Agents built on Browser Use, Stagehand or Playwright get a screen recording next to their trace.
- **A CLI and MCP server**, so a coding agent can query your traces and check a fix.

Laminar's SDKs are built on OpenTelemetry and trace OpenAI, Anthropic, Gemini, LangChain, the Vercel AI SDK, the OpenAI Agents SDK, the Claude Agent SDK, Mastra and more. LangSmith goes deepest with LangChain and LangGraph, where one environment variable turns tracing on.

### What LangSmith has that Laminar lacks

- **A prompt library.** LangSmith's Prompt Hub versions prompts. Laminar has playgrounds but no versioned prompt library.
- **An agent platform.** LangSmith Deployment hosts agents, Studio inspects and replays LangGraph state, and Fleet builds agents without code. Laminar watches and tests agents; it does not host them.
- **Tuned Evaluators.** LangSmith can attach judges trained by LangChain (in public beta, US cloud only).
- **A managed service.** LangChain runs LangSmith for you. Self-hosted Laminar is yours to run.

### What self-hosted Laminar keeps for its paid licence

Laminar's homepage leads with Signals, which watch every run for failures you describe in plain English. On your own server, Signals, signal clusters and Slack and email alerts need an enterprise licence key. Chat with a trace and SQL with AI are free but need your own AI provider key.
