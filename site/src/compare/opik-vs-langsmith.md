---
app: opik
vs: langsmith
vsUrl: https://www.langchain.com/langsmith
title: "Opik vs LangSmith: price, hosting, features"
description: "Opik vs LangSmith: Opik is free, Apache-2.0 and self-hosted with no trace limits; LangSmith is a per-seat, per-trace cloud. Compare price, evals and moving."
lede: "Opik and LangSmith both trace, score and test the AI calls in your chatbots and agents; the difference is that Opik's whole platform is open source under Apache-2.0 and self-hosts for free with no seat or trace limits, while LangSmith is a paid cloud service that offers self-hosting only on its Enterprise plan. Opik suits teams that want their AI data on their own server and lean on evaluations; LangSmith suits LangChain teams who want a managed service with user accounts."
checked: 2026-12
glance:
  - label: Price
    app: "Free to self-host, with no limit on traces or how long you keep them; you pay only for the server"
    vs: "Developer free for 1 seat and 5k traces a month; Plus $39 per seat a month with 10k traces, then pay as you go"
  - label: Hosting
    app: "Your own server, or Comet's paid Opik cloud"
    vs: "LangChain's cloud; self-hosted on Kubernetes only as an Enterprise add-on"
  - label: Source code
    app: "Apache-2.0, the whole platform, backend included"
    vs: "Proprietary platform; the client SDKs are open source"
  - label: Users and sign-in
    app: "No user accounts or roles when self-hosted; a team shares one sign-in"
    vs: "User accounts and seats; custom single sign-on and access control on Enterprise"
  - label: Tracing
    app: "Every model call, tool call and retrieval, with tokens, cost, timing and an agent graph"
    vs: "Every step of a run, with the deepest support for LangChain and LangGraph"
  - label: Evaluations
    app: "AI-judge and code metrics, datasets, experiments, test suites, online rules and an agent optimizer"
    vs: "Evaluators, human feedback, datasets and experiments, plus LangChain-trained Tuned Evaluators"
  - label: Frameworks
    app: "Python and TypeScript SDKs, OpenTelemetry and integrations including LangChain, LlamaIndex and CrewAI"
    vs: "LangChain and LangGraph through environment variables; other frameworks through SDK wrappers and OpenTelemetry"
  - label: Trace retention
    app: "As long as you keep it on your server"
    vs: "Base traces 14 days; extended traces 180 days, for an extra fee"
chooseApp:
  - "You want self-hosting without an Enterprise contract, with prompts, answers and customer messages kept on your own server."
  - "You don't want a bill that grows per seat and per trace: self-hosted Opik has no trace or retention limits."
  - "You test a lot: test suites with pass rates, AI-judge metrics, online evaluation rules and a prompt optimizer are all in the free edition."
  - "Your app uses OpenAI, Anthropic, LlamaIndex, CrewAI or several frameworks, not only LangChain."
chooseVs:
  - "You need user accounts, seats and roles: self-hosted Opik has none, so everyone shares one sign-in."
  - "Your app is built on LangChain or LangGraph and you want the deepest integration, set up with one environment variable."
  - "You want a managed service, with no server, database or backups to look after."
  - "You want LangChain's agent tools from one vendor: Deployment for hosting agents, Studio for replaying LangGraph runs and Fleet for no-code agents."
moving: "Opik cannot import your LangSmith trace history, so old traces stay readable in LangSmith for its retention window while new ones go to Opik. Point Opik's Python or TypeScript SDK at your Opik web address, then either pass Opik's OpikTracer as a callback in your LangChain or LangGraph code in place of LangSmith's environment variables, or send traces through OpenTelemetry. Datasets come across as CSV uploads in Opik's web app (up to 1,000 rows) or through the SDK from pandas or JSONL; prompts and evaluators are recreated by hand. Add your AI provider key in Opik before you use the playground or AI-judge rules."
faq:
  - q: Is Opik better than LangSmith?
    a: "Opik is the better fit if you want to self-host for free, avoid per-seat and per-trace fees, or rely on evaluations such as test suites and AI-judge metrics. LangSmith is the better fit for LangChain and LangGraph teams who want a managed service with user accounts, the deepest LangChain integration and its agent deployment tools."
  - q: Is Opik free?
    a: "Yes. Self-hosted Opik is free and open source under the Apache-2.0 licence, with no limit on traces or retention, and it includes tracing, evaluations, experiments, the prompt library, the playground, dashboards and alerts. It leaves out user management and Comet's cloud-only AI assistant, Ollie. LangSmith, by contrast, is free only for one seat and 5,000 traces a month. To run Opik you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: Can I import my LangSmith data into Opik?
    a: "Partly. Opik has no importer for LangSmith trace history, but LangSmith datasets can be brought into Opik as CSV uploads of up to 1,000 rows or through Opik's SDK. Prompts and evaluators are recreated in Opik by hand."
  - q: Can LangSmith be self-hosted?
    a: "Only on LangSmith's Enterprise plan, as an add-on that runs on Kubernetes and needs a licence key from LangChain's sales team. LangSmith's Developer and Plus plans are cloud only. Opik's whole platform can be self-hosted for free."
  - q: Does Opik work with LangChain and LangGraph?
    a: "Yes. Opik traces LangChain and LangGraph apps when you pass its OpikTracer as a callback, logging each step's input, output and cost, so a LangChain app can move from LangSmith to Opik with a small code change."
  - q: Does self-hosted Opik have user accounts like LangSmith?
    a: "No. Self-hosted Opik has no user accounts, roles or per-user API keys; Comet keeps user management for its cloud and Enterprise plans. On Cloudgate, Opik sits behind one sign-in that the whole team shares, and that sign-in is also the SDK's key. LangSmith has user accounts and seats on every plan."
sources:
  - title: LangSmith pricing
    url: https://www.langchain.com/pricing
  - title: Self-hosted LangSmith
    url: https://docs.langchain.com/langsmith/self-hosted
  - title: Opik README and comparison
    url: https://github.com/comet-ml/opik/blob/2.4.15/README.md
  - title: Opik self-hosting overview
    url: https://www.comet.com/docs/opik/self-host/overview
  - title: Opik pricing
    url: https://www.comet.com/site/pricing/
  - title: Opik LangChain integration
    url: https://www.comet.com/docs/opik/integrations/langchain
  - title: Opik datasets
    url: https://www.comet.com/docs/opik/evaluation/advanced/manage_datasets
---

### Opik and LangSmith pricing

As of December 2026, LangSmith has three plans, billed monthly:

- **Developer**: $0 for one seat, with up to 5,000 base traces a month, then pay as you go.
- **Plus**: $39 per seat a month, with unlimited seats and up to 10,000 base traces a month, then pay as you go.
- **Enterprise**: custom pricing on an annual invoice, with self-hosted and hybrid options.

LangSmith's pricing page does not list the price of traces beyond the allowance. Base traces are kept for 14 days; extended traces are kept for 180 days for an extra fee.

Self-hosted Opik has no licence fee and no limit on traces or how long you keep them. Comet calls it the same codebase as its hosted version. Your cost is the server, and it needs a large one: Opik runs MySQL and ClickHouse databases and uses about 2.5 GB of memory right after it starts. Comet also sells Opik as a cloud service, and keeps single sign-on for its Enterprise plan.

### Hosting and where your data lives

LangSmith runs in LangChain's cloud on the Developer and Plus plans. Self-hosting is an add-on to the Enterprise plan, installed on Kubernetes with a licence key from sales.

Opik runs on any server you choose, so prompts, answers and the customer messages inside them stay with you. The trade-off is that you look after the server, its updates and its backups. Comet says its local install is not meant for production and recommends its Kubernetes setup for heavy use.

### Accounts and teams

This is the biggest practical difference. LangSmith has user accounts and seats on every plan. Self-hosted Opik has no user management: no accounts, roles or per-user API keys. On Cloudgate, the whole Opik address sits behind one sign-in that your team shares, and the same sign-in is the SDK's key. That works for a small team; a larger one that needs to know who did what may prefer LangSmith or Comet's paid Opik plans.

### Evaluations and frameworks

Both tools record each request as a trace with its model calls, tool calls and timing, and both score answers against datasets. LangSmith goes deepest with LangChain and LangGraph, where one environment variable turns tracing on.

Opik leans towards testing. Its free edition has ready-made AI-judge metrics for hallucination, moderation and how well an answer uses your documents, test suites with pass rates, online evaluation rules that score live traffic, alerts to Slack, PagerDuty or a webhook, and an agent optimizer. It has Python and TypeScript SDKs, OpenTelemetry and integrations for OpenAI, Anthropic, LangChain, LangGraph, LlamaIndex, CrewAI, LiteLLM, Ollama, Dify, n8n and more.

### What LangSmith has that Opik lacks

- **An agent platform.** LangSmith Deployment hosts agents, Studio inspects and replays LangGraph state, and Fleet builds agents without code. Opik watches and tests apps; it does not host them.
- **Tuned Evaluators.** LangSmith can attach judges trained by LangChain (in public beta, US cloud only).
- **A managed service with accounts.** LangChain runs LangSmith for you, with user seats and roles. Self-hosted Opik is yours to run, with one shared sign-in.
