---
tagline: "Self-hosted Laminar: trace, search and test your AI agents' runs."
category: ai
alternativeTo: [langsmith, braintrust]
ease: some-setup
easeNote: You pass the admin sign-in Cloudgate generated, sign in to Laminar with your email, create a project API key, then point Laminar's SDK at the stack's API address.
license: Apache-2.0
goodFor: Developers and small teams building AI agents who want to trace, search and test every agent run on their own server
features:
  - title: Read every agent run as a transcript
    text: Each run becomes a trace showing every model call, tool call and sub-agent with its input, output, timing, tokens and cost, on a timeline and as a readable transcript.
  - title: Search the full text of every step
    text: Find any run by what was said in it, its tags or its tokens, and filter traces, spans and sessions by date and status.
  - title: Test changes with evaluations
    text: Run evaluations on datasets from code or your build pipeline, then compare the scores of each version side by side.
  - title: Build datasets and label runs
    text: Turn real runs into datasets, upload datapoints from JSONL, JSON or CSV files, and review them in labeling queues.
  - title: Dashboards and SQL over your traces
    text: Chart traces, costs and errors on custom dashboards, or ask questions in the SQL editor, with optional AI help when you add your own AI provider key.
  - title: Watch browser agents at work
    text: Agents built on Browser Use, Stagehand or Playwright get a screen recording of the browser session next to their trace.
  - title: Let a coding agent debug for you
    text: Laminar's CLI and MCP server let a coding agent query your traces with SQL to find and check a fix.
  - title: Works with the tools you already use
    text: TypeScript and Python SDKs built on OpenTelemetry trace OpenAI, Anthropic, Gemini, LangChain, Vercel AI SDK, OpenAI Agents SDK, Claude Agent SDK, Mastra, LiteLLM and more with one line of code.
switching:
  gain:
    - The self-hosted edition is open source under Apache-2.0 and free, while LangSmith and Braintrust offer self-hosting only on Enterprise plans
    - No fee per seat or per trace, and no data cap like the hosted plans have
    - Every prompt, answer and customer message stays on your server
    - Built for long-running agents, with full-text search, SQL over traces and browser session recordings
  different:
    - Signals, which spot failures in plain English, and Slack and email alerts need Laminar's paid enterprise licence
    - Old LangSmith or Braintrust history doesn't move across; datasets can be uploaded as JSONL, JSON or CSV files
    - Everyone passes one shared admin sign-in first, then signs in to Laminar with their own email
    - It needs a large server, and you look after it and its updates
faq:
  - q: Is Laminar free and open source?
    a: "Yes, self-hosted Laminar is free and open source under the Apache-2.0 licence. Tracing, full-text search, dashboards, the SQL editor, evaluations, datasets, labeling, browser session recordings and the MCP server are all included. Signals, signal clusters and Slack and email alerts need Laminar's paid enterprise licence, and the AI helpers need your own AI provider key. You pay only for your server and the AI provider your app already uses."
  - q: Is Laminar a good alternative to LangSmith?
    a: "Yes, for teams who want to trace and test AI agents on their own server: Laminar records every model and tool call, searches the full text of each run and runs evaluations on datasets, and it is free to self-host, while LangSmith offers self-hosting only on its Enterprise plan. Laminar is built for long-running agents and works with LangChain and many other frameworks. There is no tool to import your LangSmith trace history."
  - q: How is Laminar different from Langfuse?
    a: "Laminar and Langfuse are both open-source tools for tracing and testing AI apps on your own server. Laminar is built around AI agents, with transcripts of long runs, full-text search, SQL over traces, browser session recordings and a CLI and MCP server for coding agents. [Langfuse](/templates/langfuse/) covers a wider range of AI apps and adds a versioned prompt library. [Opik](/templates/opik/) is another open-source choice that leans towards evaluation."
  - q: How do I sign in to Laminar the first time?
    a: "First pass the browser sign-in with the username admin and the password Cloudgate generated, which it shows with the app's sign-in details. Then type your email on Laminar's sign-in page; Laminar sets up your workspace and first project, where you create a project API key. Self-hosted Laminar signs in anyone who types an email, so Cloudgate keeps the whole web address behind this shared password. Teammates use the same password, then their own email."
  - q: How does my AI app send traces to self-hosted Laminar?
    a: "Through Laminar's TypeScript or Python SDK, set to the stack's API address rather than the web app's. Give the SDK your project API key, set its base URL to the API address with HTTP port 443, and turn on HTTP export (forceHttp in TypeScript, force_http=True in Python), because the default gRPC export isn't reachable. Each run your app makes then shows up as a trace."
  - q: What server size do I need for Laminar?
    a: "Laminar needs a large server: it runs seven parts, including PostgreSQL, ClickHouse and Quickwit for search, so Cloudgate gives it a large (4 GB) server. The trace store grows with your agents' traffic, and for heavy production use Laminar recommends its Kubernetes setup."
  - q: How do I back up self-hosted Laminar?
    a: "Back up its PostgreSQL volume (laminar-db-data), which holds your workspaces, projects, API keys, datasets and evaluations; its ClickHouse volume (laminar-clickhouse-data), which holds traces and spans; and its Quickwit volume (laminar-quickwit-data), which holds the search index. Keep a copy of the stack's AEAD_SECRET_KEY and password variables too. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together. See also [backup and restore](/guides/backup-and-restore/)."
screenshots:
  - src: screenshots/traces.webp
    alt: "The Laminar traces page in dark mode, with a sidebar for dashboards, traces, evaluations, datasets, labeling, SQL editor, playgrounds, debugger and settings, a bar chart of 991 agent runs from May 3 to May 10 split into successes and errors, a search box for span names, tokens, tags and full text, and a table of runs with their ID, root span, input and time"
    caption: "The traces page: every agent run with its status over time, searchable by what was said in it."
    credit: { text: "Laminar · Apache-2.0", url: "https://github.com/lmnr-ai/lmnr/blob/v0.3.5/images/trace-screenshot.png" }
---

Self-hosted Laminar is an open-source observability platform for AI agents, and a free alternative to LangSmith and Braintrust that runs on your own server. Your agent sends Laminar a record of every run, and Laminar shows each model call, tool call and sub-agent with its cost and timing, lets you search what was said, and tests new versions against saved examples.

Teams use it to find out why an agent went wrong, what each run costs and whether a change made things better. An online shop with a customer-service agent, for example, could search for the conversation where a customer was told the wrong delivery date, read the run to see which tool gave the bad answer, fix it, and run the new version against a dataset of real questions before switching it on.

Laminar works with OpenAI, Anthropic, Gemini, LangChain, the Vercel AI SDK, Browser Use and other tools through its TypeScript and Python SDKs and OpenTelemetry. By default it sends its makers a usage report every six hours with counts and users' email domains, never traces or prompts.

Cloudgate installs Laminar on a server Cloudgate provides or one you connect, together with the databases it needs, and gives it a secure web address behind a sign-in. Your prompts, answers and customer messages stay on your server.
