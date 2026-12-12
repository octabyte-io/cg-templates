---
tagline: "Self-hosted Latitude: find and fix where your AI agent goes wrong."
category: ai
alternativeTo: [langsmith, braintrust]
ease: some-setup
easeNote: You give an email server at setup, sign in with the link Latitude emails you, create a project and an API key, then add Latitude's telemetry to your AI app.
license: MIT
goodFor: Teams running AI agents in production who want failures found, grouped and tracked
features:
  - title: Follow every conversation
    text: Each request your AI app handles becomes a trace of its model calls, tool calls and agent steps, grouped into whole conversations.
  - title: See what your AI costs
    text: A cost dashboard shows spend per day, per conversation and per model, with tokens, response times and errors alongside.
  - title: Spot repeated failures
    text: Latitude groups failing answers into signals, each with example conversations, a trend and a status your team can assign and resolve.
  - title: Score answers automatically
    text: Evaluations check conversations with rules, an AI judge or your own script, and your team can add thumbs-up or thumbs-down notes by hand.
  - title: Compare releases with real traffic
    text: Experiments set two slices of your traffic side by side, such as last week's release against this week's, across every metric.
  - title: Build test sets from real conversations
    text: Save conversations to a dataset with the answers you expect, and import or export it as CSV.
  - title: Get alerts and hand fixes to coding agents
    text: Monitors alert you by email or Slack, and a signal can be sent with its evidence to Claude Code, Cursor, Linear or a webhook.
  - title: Works with the tools you already use
    text: TypeScript and Python SDKs and OpenTelemetry, for OpenAI, Anthropic, Amazon Bedrock, LangChain, LlamaIndex, the Vercel AI SDK and more.
switching:
  gain:
    - Self-hosting is free under the MIT licence, with no cap on traces and no paid features held back
    - No fee per seat or per trace
    - Your prompts, answers and customer messages stay on your server
    - Your LangSmith or Braintrust history can be imported
  different:
    - Latitude doesn't manage prompts or offer a playground; your prompts stay in your code
    - It focuses on live traffic; tests over a dataset run in your own scripts, not inside Latitude
    - Its AI-powered checks need a key from an AI provider, added after setup
    - It needs a large server and an email server, and you look after its updates
faq:
  - q: Is Latitude free?
    a: "Yes, self-hosted Latitude is free and open source under the MIT licence. Self-hosted, it has no cap on traces and no features held back for a paid plan. You pay for your server, and for an AI provider if you switch on its AI-powered checks."
  - q: Is Latitude a good alternative to LangSmith?
    a: "Yes, if you want to trace and score your AI agent on your own server: Latitude covers traces, conversations, costs, evaluations, datasets and alerts, and self-hosting is free, while LangSmith is closed source and offers self-hosting only on its Enterprise plan. Latitude does not manage prompts or run a playground, which LangSmith does."
  - q: Can I import my LangSmith or Braintrust history into Latitude?
    a: "Yes, Latitude can import past runs from a LangSmith project and project logs from Braintrust, and traces from Langfuse Cloud, from a project's Imports settings. The import only reads from the old tool. New traffic then comes in through Latitude's SDKs or OpenTelemetry."
  - q: How do I sign in to Latitude the first time?
    a: "Open your Latitude web address, enter your email, and click the sign-in link Latitude emails you; that creates your account, and then you create your organization. There is no password and no default admin, so Latitude needs the email server you give at setup. Anyone who can reach the address can sign up the same way."
  - q: Does Latitude still manage prompts?
    a: "No, the current Latitude watches and scores the AI agents you run yourself, and your prompts live in your own code. The older Latitude prompt manager, playground and gateway were removed and shut down on 30 October 2026."
  - q: Does Latitude need an AI provider key?
    a: "No, not for tracing: traces, conversations, costs and alerts work without one. AI-powered features, such as AI-judge evaluations, signal summaries and search by meaning, need a key from a provider such as Amazon Bedrock, Anthropic or OpenAI, added after setup."
  - q: How do I back up self-hosted Latitude?
    a: "Back up its PostgreSQL volume (latitude-db-data), which holds accounts, projects, signals and datasets; its ClickHouse volume (latitude-clickhouse-data), which holds your traces; its file storage volume (latitude-s3-data); and its queue volume (latitude-bullmq-data). Keep a copy of the MASTER_ENCRYPTION_KEY variable too: without it a restored copy can't read the provider keys and secrets you saved. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/sessions.webp
    alt: "The Latitude Sessions view for June 1 to 19, with counters of 1.6K sessions, $13.44 cost, a 16.71 second median duration and 48M tokens, a daily bar chart marked with incidents, and a table of agent conversations tagged success or failure with their duration and cost"
    caption: "Every conversation your AI agent had, with its cost, duration and outcome."
    credit: { text: "Latitude · MIT", url: https://github.com/latitude-dev/latitude-llm }
  - src: screenshots/signals.webp
    alt: "The Latitude Signals list with counters of 115 ongoing, 2 regressed and 7 resolved signals and 456 occurrences, a chart over time, and rows such as 'Premature human transfer: agent skips required' with status Ongoing, an assignee column and a trend"
    caption: "Signals: the failures that keep coming back, grouped and tracked."
    credit: { text: "Latitude · MIT", url: https://github.com/latitude-dev/latitude-llm }
  - src: screenshots/cost-dashboard.webp
    alt: "The Latitude cost dashboard with total spend of $16.03, $0.54 per day and $0.02 per trace, the top-spending model, a chart of cost over time from July 19 to August 17, and cost per session"
    caption: "The cost dashboard: where your AI spend goes, by day, conversation and model."
    credit: { text: "Latitude · MIT", url: https://github.com/latitude-dev/latitude-llm }
  - src: screenshots/dataset.webp
    alt: "A Latitude dataset called Warranty Coverage Guardrails, listing twelve customer questions with the agent's answers and a column for the expected answer, with Import, Export and Add row buttons"
    caption: "A dataset of real conversations, ready to test a change against."
    credit: { text: "Latitude · MIT", url: https://github.com/latitude-dev/latitude-llm }
---

Self-hosted Latitude is an open-source tool that finds where the AI agents and chatbots you run go wrong: it groups repeated failures into signals, tracks each one until it's resolved and alerts you when failures spike. It's a free alternative to LangSmith and Braintrust on your own server. Your app sends Latitude a record of every AI call and conversation, and Latitude shows what each one cost and how long it took.

Its focus is the failures that keep coming back. Latitude groups failing answers into signals, scores conversations with rules or an AI judge, and alerts you by email or Slack when something spikes. A shop with an AI support agent, for example, could see that the agent keeps handing customers to a person too early, open the conversations behind it, assign the problem to a developer, and check next week that it stopped.

Latitude works with OpenAI, Anthropic, Amazon Bedrock, LangChain, LlamaIndex, the Vercel AI SDK and any app that sends OpenTelemetry traces, and it can import your history from LangSmith, Braintrust or Langfuse Cloud. It is MIT-licensed; tracing works without an AI provider key, and its AI-powered checks need one.

Cloudgate installs Latitude on a server Cloudgate provides or one you connect, together with the databases and storage it needs, and gives it secure web addresses. Your prompts, answers and customer messages stay on your server.
