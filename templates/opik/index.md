---
tagline: "Self-hosted Opik: trace, score and test your AI app's answers."
category: ai
alternativeTo: [langsmith, braintrust]
ease: some-setup
easeNote: You sign in as admin with the generated password, then point Opik's Python or TypeScript SDK at your Opik web address, using the same sign-in as its key.
license: Apache-2.0
goodFor: Teams building chatbots, RAG apps or AI agents who want to trace, score and test every answer on their own server
features:
  - title: Follow every step of an answer
    text: Each request your AI app handles becomes a trace, showing every model call, tool call and document search with its input, output and timing, plus a graph of your agent's steps.
  - title: See cost, speed and errors
    text: Dashboards show trace volume, errors, response times and estimated cost per day, and every model call lists its tokens and cost.
  - title: Score answers with an AI judge
    text: Ready-made metrics check answers for hallucinations, moderation and how well they use your documents, or you write your own rules in code.
  - title: Test changes before they go live
    text: Build test sets of real questions with the answers you expect, run each new prompt or model against them as an experiment, and compare pass rates side by side.
  - title: Check live traffic automatically
    text: Online evaluation rules score your app's real conversations as they come in, and alerts can notify Slack, PagerDuty or a webhook.
  - title: Version and try your prompts
    text: Keep prompts in a prompt library with every version saved, and test them against different models in the playground with your own AI provider's key.
  - title: Works with the tools you already use
    text: Python and TypeScript SDKs, OpenTelemetry and integrations for OpenAI, Anthropic, LangChain, LangGraph, LlamaIndex, CrewAI, LiteLLM, Ollama, Dify, Flowise, n8n and more.
switching:
  gain:
    - The whole platform is open source under Apache-2.0 and free to self-host; LangSmith and Braintrust offer self-hosting only on Enterprise plans
    - No fee per seat or per trace, and no limit on traces or how long you keep them
    - Every prompt, answer and customer message stays on your server
    - Works with any framework through its SDKs and OpenTelemetry, not just LangChain
  different:
    - The self-hosted edition has no user accounts or roles; everyone shares one sign-in, which also acts as the SDK's key
    - Old trace history doesn't move across; test sets can be uploaded from a CSV file or loaded with the SDK
    - Comet's AI assistant, Ollie, and single sign-on are only in Comet's paid cloud and Enterprise plans
    - It needs a large server, and you look after it and its updates
faq:
  - q: Is Opik free?
    a: "Yes, self-hosted Opik is free and open source under the Apache-2.0 licence, and Comet describes it as the same codebase as its hosted version. Tracing, evaluations, experiments, the prompt library, the playground, dashboards and alerts are included, with no limit on traces or how long you keep them. What it leaves out is user management and Comet's cloud-only AI assistant, Ollie. You pay for your server and for the AI provider your app already uses."
  - q: Is Opik a good alternative to LangSmith?
    a: "Yes, for teams who want LLM tracing and evaluation on their own server: Opik traces every model and tool call, scores answers with AI-judge metrics, runs experiments on test sets and versions prompts, and the full platform is free to self-host, while LangSmith offers self-hosting only on its Enterprise plan. LangSmith is built around LangChain; Opik works with LangChain and LangGraph and with any other framework. There is no tool to import your LangSmith trace history."
  - q: How is Opik different from Langfuse?
    a: "Opik and Langfuse are both open-source tools for tracing and evaluating AI apps that run on your own server. Self-hosted Opik puts its whole platform under Apache-2.0 but has no user accounts, so a team shares one sign-in; [Langfuse](/templates/langfuse/) has accounts, organizations and per-project API keys, with a few enterprise features such as audit logs behind a paid licence. Opik leans towards evaluation, with test suites, AI-judge metrics and a prompt optimizer."
  - q: How do I sign in to Opik the first time?
    a: "Sign in with the username admin and the password Cloudgate generated, which it shows with the app's sign-in details. Opik's open-source edition has no accounts of its own, so Cloudgate puts the whole web address behind this browser sign-in, and strangers can't see your traces. Opik then opens with a Default Project, ready for your app's first traces."
  - q: How does my AI app send traces to self-hosted Opik?
    a: "Through Opik's Python or TypeScript SDK, one of its integrations or OpenTelemetry. Set the SDK's address to your Opik web address followed by /api, its workspace to default, and its API key to the word Basic followed by your admin username and password encoded together in base64. Then wrap your functions with Opik's track decorator or turn on an integration such as OpenAI or LangChain, and each request shows up as a trace."
  - q: What server size do I need for Opik?
    a: "Opik needs a large server: it runs eight parts, including MySQL and ClickHouse databases, and uses about 2.5 GB of memory right after it starts, so Cloudgate gives it a large (4 GB) server. The trace database grows with your app's traffic, and for heavy production use Opik recommends its Kubernetes setup."
  - q: How do I back up self-hosted Opik?
    a: "Back up its MySQL volume (opik-mysql-data), which holds your projects, datasets and prompts; its ClickHouse volume (opik-clickhouse-data), which holds traces, spans, experiments and feedback scores; and its MinIO volume (opik-minio-data), which holds attachments and uploaded files. Keep a copy of the stack's ADMIN_PASSWORD and database password variables too. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together. See also [backup and restore](/guides/backup-and-restore/)."
screenshots:
  - src: screenshots/dashboard.webp
    alt: "The Opik project overview dashboard for a Travel Assistant app over the past 30 days, with tiles for 2,731 traces, 98 errors, 2.2 second median and 4.4 second p99 latency and $6.66 total estimated cost, a bar chart of daily trace volume and a line chart of trace duration"
    caption: "A project's dashboard: how much your AI app is used, how fast it answers, what it costs and where it fails."
    credit: { text: "Opik · Apache-2.0", url: "https://github.com/comet-ml/opik/blob/2.4.15/apps/opik-documentation/documentation/fern/img/production/dashboard_example.png" }
  - src: screenshots/trace.webp
    alt: "One Opik trace of a travel assistant: the spans route_request, search_destinations and a gpt-4o chat completion taking 1.6 seconds and 148 tokens, the system prompt and a conversation about visiting Kyoto with the assistant suggesting Fushimi Inari Shrine and Arashiyama Bamboo Forest, and an agent graph from Route Request to Compose Answer"
    caption: "One trace opened up: each step's timing, tokens and cost, the exact messages and the agent's path."
    credit: { text: "Opik · Apache-2.0", url: "https://github.com/comet-ml/opik/blob/2.4.15/apps/opik-documentation/documentation/fern/img/tracing/introduction.png" }
  - src: screenshots/experiments.webp
    alt: "Opik experiments for a Support Agent on the Test suites tab, with pass-rate charts for shipping questions, escalation handling and refund policy, and a table of nine experiments from v1-baseline to v3-tool-calls with pass rates between 33% and 100%"
    caption: "Experiments: run each new version against your test suites and compare pass rates."
    credit: { text: "Opik · Apache-2.0", url: "https://github.com/comet-ml/opik/blob/2.4.15/apps/opik-documentation/documentation/fern/img/changelog/2026-11-16/experiments_tabs.png" }
---

Self-hosted Opik is an open-source LLM observability and evaluation platform from Comet for tracing, scoring and testing the AI features you build, and a free alternative to LangSmith and Braintrust that runs on your own server. Your app sends Opik a record of every AI call, and Opik shows each step with its cost, speed and result, and scores whether the answers are any good.

Teams use it to find out why a chatbot or AI agent gave a wrong answer, which feature costs the most, and whether a new prompt beats the old one. A travel agency with a booking assistant, for example, could open the conversation where a customer got the wrong check-in time, see which step went wrong, fix the prompt, and run the new version against a set of real customer questions before switching it on.

Opik works with OpenAI, Anthropic, LangChain, LlamaIndex, Dify, n8n and other tools through its Python and TypeScript SDKs and OpenTelemetry. By default it sends Comet a daily anonymous count of traces and experiments, never their content.

Cloudgate installs Opik on a server Cloudgate provides or one you connect, together with the databases and storage it needs, and gives it a secure web address behind a sign-in. Your prompts, answers and customer messages stay on your server.
