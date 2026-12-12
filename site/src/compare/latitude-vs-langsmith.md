---
app: latitude
vs: langsmith
vsUrl: https://www.langchain.com/langsmith
title: "Latitude vs LangSmith: price, hosting, features"
description: "Latitude vs LangSmith: free, MIT-licensed AI agent tracing and failure tracking on your server, against LangSmith's per-seat, per-trace cloud plans."
lede: "Latitude and LangSmith both trace the AI calls and agent runs in your app; the difference is that Latitude is MIT-licensed and self-hosts for free with no seat or trace fees, while LangSmith is a paid cloud service that offers self-hosting only on its Enterprise plan. Latitude suits teams that want agent failures found and tracked on their own server; LangSmith suits LangChain teams who want prompts, a playground and a managed service."
checked: 2026-12
glance:
  - label: Price
    app: "Free to self-host, with no cap on traces and no paid features held back; you pay only for the server"
    vs: "Developer free for 1 seat and 5k traces a month; Plus $39 per seat a month with 10k traces, then pay as you go"
  - label: Hosting
    app: "Your own server, or Latitude Cloud"
    vs: "LangChain's cloud; self-hosted on Kubernetes only as an Enterprise add-on"
  - label: Source code
    app: "Open source under the MIT licence"
    vs: "Proprietary platform; the client SDKs are open source"
  - label: Tracing
    app: "Model calls, tool calls and agent steps grouped into conversations, with cost, tokens, timing and errors"
    vs: "Every step of a run, with the deepest support for LangChain and LangGraph"
  - label: Failure tracking
    app: "Signals group recurring failures with a status, trend and assignee, and can be sent to Claude Code, Cursor or Linear"
    vs: "Engine watches production traces and proposes fixes (Plus and Enterprise)"
  - label: Prompts and playground
    app: "None; your prompts stay in your code"
    vs: "Prompt Hub with versioned prompts, and a playground"
  - label: Evaluations
    app: "Rules, AI-judge and script evaluations on live conversations, human annotations, datasets from traces"
    vs: "Evaluators, human feedback, datasets and experiments, plus LangChain-trained Tuned Evaluators"
  - label: Trace retention
    app: "As long as you keep it on your server"
    vs: "Base traces 14 days; extended traces 180 days, for an extra fee"
chooseApp:
  - "You want self-hosting without an Enterprise contract, with prompts, answers and customer messages kept on your own server."
  - "You don't want a bill that grows per seat and per trace: self-hosted Latitude has no cap on traces and nothing held back for a paid plan."
  - "Your main job is finding the failures that keep coming back in a live agent, tracking them to resolved and handing them to a coding agent."
  - "You want to bring your LangSmith run history with you instead of starting from an empty project."
chooseVs:
  - "You manage prompts outside your code and want versioned prompts and a playground: Latitude no longer has either."
  - "Your app is built on LangChain or LangGraph and you want the deepest integration, set up with one environment variable."
  - "You want a managed service, with no server, databases, email server or backups to look after."
  - "You want LangChain's agent tools from one vendor: Deployment for hosting agents, Studio for replaying LangGraph runs and Fleet for no-code agents."
  - "You want to run evaluations over a dataset inside the tool; in Latitude, dataset tests run from your own scripts."
moving: "Latitude can import your LangSmith history. Sign in with the link Latitude emails you, create a project and an API key, then open Project settings, Imports, choose LangSmith and your region, and enter a LangSmith API key. Latitude copies runs from your LangSmith cloud project, with their messages, tool calls, tokens, cost, tags and metadata, and changes nothing in LangSmith. Scores, annotations, datasets, evaluations and prompts do not come across: datasets can be uploaded as CSV, evaluations are rebuilt, and prompts stay in your code. One import takes up to 100,000 traces, newest first, and covers the last 90 days unless you change it. Then add Latitude's TypeScript or Python telemetry SDK, which has a LangChain integration, or send OpenTelemetry traces to it, and keep LangSmith running until you see traces arriving in Latitude."
faq:
  - q: Is Latitude better than LangSmith?
    a: "Latitude is the better fit if you want to self-host for free, avoid per-seat and per-trace fees, and track recurring agent failures through to a fix. LangSmith is the better fit if you need prompt management and a playground, want a managed service, or build on LangChain and LangGraph and want LangChain's agent deployment tools."
  - q: Is Latitude free?
    a: "Yes. Self-hosted Latitude is free and open source under the MIT licence, with no cap on traces and no features held back for a paid plan. LangSmith, by contrast, is free only for one seat and 5,000 traces a month. To run Latitude you need Cloudgate and a server, which hosted Cloudgate can provide, plus an AI provider key if you turn on its AI-powered checks."
  - q: Can I import my LangSmith data into Latitude?
    a: "Yes, for trace history. Latitude imports runs from a LangSmith cloud project, with messages, tool calls, tokens, cost and metadata, up to 100,000 traces per import. LangSmith scores, annotations, datasets, evaluations and prompts are not imported, and self-hosted LangSmith is not supported as a source yet."
  - q: Does Latitude have prompt management like LangSmith?
    a: "No. The current Latitude watches and scores the AI agents you run, and your prompts live in your own code. The older Latitude prompt manager, playground and gateway were removed and shut down on 30 October 2026. LangSmith has versioned prompts in its Prompt Hub and a playground."
  - q: Can LangSmith be self-hosted?
    a: "Only on LangSmith's Enterprise plan, as an add-on that runs on Kubernetes and needs a licence key from LangChain's sales team. LangSmith's Developer and Plus plans are cloud only. Latitude can be self-hosted for free with Docker on a single server."
  - q: Does Latitude work with LangChain?
    a: "Yes. Latitude's telemetry SDK has a LangChain integration that observes your LangChain calls without changing them, and it also works with LlamaIndex, the Vercel AI SDK, the OpenAI Agents SDK and any app that sends OpenTelemetry traces. LangSmith's LangChain and LangGraph support is still the deepest, turned on with one environment variable."
sources:
  - title: LangSmith pricing
    url: https://www.langchain.com/pricing
  - title: Self-hosted LangSmith
    url: https://docs.langchain.com/langsmith/self-hosted
  - title: Latitude README and licence
    url: https://github.com/latitude-dev/latitude-llm/blob/v0.3.130/README.md
  - title: Latitude introduction
    url: https://docs.latitude.so/getting-started/introduction
  - title: Import traces into Latitude
    url: https://docs.latitude.so/telemetry/imports/overview
  - title: Import from LangSmith
    url: https://docs.latitude.so/telemetry/imports/langsmith
  - title: Migrate from Latitude V1
    url: https://docs.latitude.so/getting-started/migrate-from-v1
---

### Latitude and LangSmith pricing

As of December 2026, LangSmith has three plans, billed monthly:

- **Developer**: $0 for one seat, with up to 5,000 base traces a month, then pay as you go.
- **Plus**: $39 per seat a month, with unlimited seats and up to 10,000 base traces a month, then pay as you go.
- **Enterprise**: custom pricing on an annual invoice, with self-hosted and hybrid options.

LangSmith's pricing page does not list the price of traces beyond the allowance. Base traces are kept for 14 days; extended traces are kept for 180 days for an extra fee.

Self-hosted Latitude has no licence fee and no cap on traces, and by default it keeps them for ten years. Your cost is the server, and it needs a large one: Latitude runs PostgreSQL, ClickHouse, Redis, Temporal and file storage alongside its own services, and on Cloudgate it needs at least 4 GB of memory. It also needs an email server, because you sign in with a link it emails you. Latitude sells a cloud service too, with a free tier of 20,000 credits a month, 30 days of retention and unlimited seats.

### Hosting and where your data lives

LangSmith runs in LangChain's cloud on the Developer and Plus plans. Self-hosting is an add-on to the Enterprise plan, installed on Kubernetes with a licence key from sales.

Latitude runs on any server you choose, so prompts, answers and the customer messages inside them stay with you. The trade-off is that you look after the server, its updates and its backups. Self-hosted Latitude sends an anonymous usage heartbeat to Latitude by default, which you can switch off.

### Tracking agent failures

Both tools record each request as a trace with its model calls, tool calls and timing, and both score answers. Where they differ is what happens next.

Latitude is built around failures in live traffic. It groups failing answers into signals, each with example conversations, a trend and a status such as ongoing, regressed or resolved, which your team can assign. Monitors alert you by email or Slack when something spikes, and a signal can be sent with its evidence to Claude Code, Cursor, Linear or a webhook. Experiments compare two slices of real traffic, such as last week's release against this week's.

LangSmith's answer is Engine, on its Plus and Enterprise plans, which watches production traces and proposes fixes.

### Prompts and testing

This is the biggest gap. Latitude used to be a prompt manager, but the current version removed its prompt editor, playground and gateway; your prompts stay in your code. Latitude builds datasets from real conversations, but tests over a dataset run in your own scripts or CI, not inside Latitude.

LangSmith keeps versioned prompts in its Prompt Hub, has a playground, and runs experiments over datasets inside the product.

### What LangSmith has that Latitude lacks

- **Prompt Hub and a playground**, for editing and testing prompts outside your code.
- **An agent platform.** LangSmith Deployment hosts agents, Studio inspects and replays LangGraph state, and Fleet builds agents without code. Latitude watches agents; it does not host them.
- **Tuned Evaluators**: judges trained by LangChain (in public beta, US cloud only).
- **A managed service.** LangChain runs LangSmith for you. Self-hosted Latitude is yours to run.
