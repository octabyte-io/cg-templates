---
app: langfuse
vs: langsmith
vsUrl: https://www.langchain.com/langsmith
title: "Langfuse vs LangSmith: price, hosting, features"
description: "Langfuse vs LangSmith: free, self-hosted AI tracing and evals with an open-source core, against LangSmith's per-seat, per-trace cloud plans."
lede: "Langfuse and LangSmith both trace, test and cost the AI calls in your chatbots and agents; the difference is that Langfuse's open-source core self-hosts for free with no seat or trace fees, while LangSmith is a paid cloud service that offers self-hosting only on its Enterprise plan. Langfuse suits teams that want their AI data on their own server and use several frameworks; LangSmith suits LangChain and LangGraph teams who want a managed service."
checked: 2026-12
glance:
  - label: Price
    app: "Free to self-host, with no limit on users, projects or traces; you pay only for the server"
    vs: "Developer free for 1 seat and 5k traces a month; Plus $39 per seat a month with 10k traces, then pay as you go"
  - label: Hosting
    app: "Your own server, or Langfuse Cloud"
    vs: "LangChain's cloud; self-hosted on Kubernetes only as an Enterprise add-on"
  - label: Source code
    app: "MIT-licensed core; a few enterprise features need a paid licence key"
    vs: "Proprietary platform; the client SDKs are open source"
  - label: Tracing
    app: "Every model call, retrieval, tool call and agent step, with cost, tokens and timing"
    vs: "Every step of a run, with the deepest support for LangChain and LangGraph"
  - label: Prompts and playground
    app: "Versioned prompts with labels such as production, and a playground"
    vs: "Prompt Hub with versioned prompts, and a playground"
  - label: Evaluations
    app: "LLM-as-a-judge, code evaluators, user feedback, human annotation queues and datasets"
    vs: "Evaluators, human feedback, datasets and experiments, plus LangChain-trained Tuned Evaluators"
  - label: Frameworks
    app: "Python and JS/TS SDKs, OpenTelemetry and 100+ integrations, LangChain included"
    vs: "LangChain and LangGraph through environment variables; other frameworks through SDK wrappers and OpenTelemetry"
  - label: Trace retention
    app: "As long as you keep it on your server"
    vs: "Base traces 14 days; extended traces 180 days, for an extra fee"
chooseApp:
  - "You want self-hosting without an Enterprise contract, and prompts, answers and customer messages kept on your own server."
  - "You don't want a bill that grows per seat and per trace: self-hosted Langfuse has no usage limits."
  - "Your app uses the OpenAI SDK, LlamaIndex, the Vercel AI SDK or several frameworks, not only LangChain."
  - "You want single sign-on and organization roles without paying: both are in the free self-hosted edition."
chooseVs:
  - "Your app is built on LangChain or LangGraph and you want the deepest integration, set up with one environment variable."
  - "You want a managed service, with no server, database or backups to look after."
  - "You want LangChain's agent tools from one vendor: Deployment for hosting agents, Studio for replaying LangGraph runs and Fleet for no-code agents."
  - "You need a support SLA and enterprise features such as attribute-based access control from one contract."
moving: "Langfuse cannot import your LangSmith trace history, so old traces stay readable in LangSmith for its retention window while new ones go to Langfuse. Create an API key in your Langfuse project's settings, then either swap LangSmith's environment variables for Langfuse's LangChain callback handler or point an OpenTelemetry exporter at your Langfuse address. LangSmith's OpenTelemetry mode can send traces to both services during the switch, so you can compare them. Datasets come across as CSV uploads or through Langfuse's SDK or API; prompts and evaluators are recreated by hand. Add an AI provider key in Langfuse's settings before you use the playground or LLM-as-a-judge evaluators."
faq:
  - q: Is Langfuse better than LangSmith?
    a: "Langfuse is the better fit if you want to self-host for free, avoid per-seat and per-trace fees, or use frameworks besides LangChain. LangSmith is the better fit for LangChain and LangGraph teams who want a managed service with LangChain's deepest integration and its agent deployment tools."
  - q: Is Langfuse free?
    a: "Yes. Langfuse's open-source core is free to self-host under the MIT licence, with no limit on users, projects or traces, and it includes tracing, prompts, evaluations, datasets and single sign-on. Audit logs, data retention policies, project-level roles and SCIM need a paid Langfuse licence. LangSmith, by contrast, is free only for one seat and 5,000 traces a month. To run Langfuse you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: Can I import my LangSmith data into Langfuse?
    a: "Partly. Langfuse cannot import LangSmith trace history, but LangSmith datasets can be brought into Langfuse as CSV files or through Langfuse's SDK or API. Prompts and evaluators are recreated in Langfuse by hand."
  - q: Can LangSmith be self-hosted?
    a: "Only on LangSmith's Enterprise plan, as an add-on that runs on Kubernetes and needs a licence key from LangChain's sales team. LangSmith's Developer and Plus plans are cloud only. Langfuse can be self-hosted for free on any plan."
  - q: Does Langfuse work with LangChain and LangGraph?
    a: "Yes. Langfuse has a LangChain and LangGraph integration that traces each chain, tool and model call, so a LangChain app can move from LangSmith to Langfuse by swapping LangSmith's environment variables for Langfuse's callback handler."
sources:
  - title: LangSmith pricing
    url: https://www.langchain.com/pricing
  - title: Self-hosted LangSmith
    url: https://docs.langchain.com/langsmith/self-hosted
  - title: Langfuse vs LangSmith (Langfuse)
    url: https://langfuse.com/compare/langsmith
  - title: Langfuse self-hosted pricing
    url: https://langfuse.com/pricing-self-host
  - title: Langfuse Cloud pricing
    url: https://langfuse.com/pricing
  - title: Langfuse licence
    url: https://github.com/langfuse/langfuse/blob/v4.97.0/LICENSE
  - title: Langfuse Docker Compose deployment
    url: https://langfuse.com/self-hosting/deployment/docker-compose
---

### Langfuse and LangSmith pricing

As of December 2026, LangSmith has three plans, billed monthly:

- **Developer**: $0 for one seat, with up to 5,000 base traces a month, then pay as you go.
- **Plus**: $39 per seat a month, with unlimited seats and up to 10,000 base traces a month, then pay as you go.
- **Enterprise**: custom pricing on an annual invoice, with self-hosted and hybrid options.

LangSmith's pricing page does not list the price of traces beyond the allowance. Base traces are kept for 14 days; extended traces are kept for 180 days for an extra fee.

Self-hosted Langfuse has no licence fee and no limit on users, projects or traces. Your cost is the server, and it needs a large one: Langfuse asks for at least 4 CPU cores, 16 GiB of memory and 100 GiB of disk. Langfuse also sells a cloud service, from a free Hobby plan to Core at $29 a month and Pro at $199 a month, each with 100,000 units included and $8 per extra 100,000.

### Hosting and where your data lives

LangSmith runs in LangChain's cloud on the Developer and Plus plans. Self-hosting is an add-on to the Enterprise plan, installed on Kubernetes with a licence key from sales.

Langfuse runs on any server you choose, so prompts, answers and the customer messages inside them stay with you. The same open-source core runs in the cloud and self-hosted. The trade-off is that you look after the server, its updates and its backups. Langfuse calls its Docker Compose setup a single-machine install without high availability, and recommends Kubernetes for large production use.

### Frameworks and tracing

Both tools record each request as a trace with its model calls, tool calls and timing. LangSmith goes deepest with LangChain and LangGraph, where one environment variable turns tracing on; other frameworks use its SDK wrappers or OpenTelemetry.

Langfuse is built on OpenTelemetry and does not tie you to a framework. It has Python and JavaScript SDKs and over 100 integrations, including OpenAI, LangChain and LangGraph, LlamaIndex, the Vercel AI SDK, LiteLLM, Dify and Flowise. Its dashboards break down cost and tokens by model and user.

### What LangSmith has that Langfuse lacks

- **An agent platform.** LangSmith Deployment hosts agents, Studio inspects and replays LangGraph state, and Fleet builds agents without code. Langfuse watches and tests apps; it does not host them.
- **Engine and Tuned Evaluators.** LangSmith's Engine watches production traces and proposes fixes, and Tuned Evaluators attach judges trained by LangChain (in public beta, US cloud only).
- **A managed service.** LangChain runs LangSmith for you. Self-hosted Langfuse is yours to run.

### What self-hosted Langfuse keeps for its paid licence

Most of Langfuse is free, including single sign-on with Okta or Entra ID and organization roles. LangSmith keeps custom single sign-on and role-based access control for Enterprise. Audit logs, data retention policies, project-level roles, SCIM and the admin API need a paid Langfuse Enterprise licence.
