---
tagline: "Self-hosted Langfuse: trace, test and cost your AI app's calls."
category: ai
alternativeTo: [langsmith]
ease: some-setup
easeNote: You sign in with the admin email you gave at setup and the generated password, create an API key in the project's settings, then add it to your AI app with one of Langfuse's SDKs or integrations.
license: MIT
goodFor: Teams building chatbots or AI agents who want to trace, test and cost every AI call
features:
  - title: Follow every step of an answer
    text: Each request your AI app handles becomes a trace, showing every model call, document search and agent step with its input, output and timing.
  - title: Know what each AI call costs
    text: Dashboards break down tokens and spend by model, user and feature, and show response times and errors over time.
  - title: Manage prompts outside your code
    text: Keep prompts in Langfuse with numbered versions and labels such as production, so you can change or roll back a prompt without a new release.
  - title: Score the quality of answers
    text: Rate answers automatically with an AI judge or your own code, collect thumbs-up feedback from users, or have your team label them by hand.
  - title: Test changes before they go live
    text: Build test sets of real questions with the answers you expect, then run new prompts or models against them and compare the results.
  - title: Try prompts in a playground
    text: Test a prompt against different models and settings side by side, using your own AI provider's key.
  - title: Works with the tools you already use
    text: Python and JavaScript SDKs, OpenTelemetry and ready-made integrations for OpenAI, LangChain, LlamaIndex, the Vercel AI SDK, LiteLLM, Dify, Flowise and more.
switching:
  gain:
    - Self-hosting is free; LangSmith offers it only as an Enterprise add-on
    - No fee per seat or per trace, and no limit on users or projects
    - Every prompt, answer and customer message stays on your server
    - Works with any framework through OpenTelemetry, not just LangChain
  different:
    - LangSmith has the deepest built-in support for LangChain and LangGraph
    - Your trace history doesn't move across; datasets can be imported, and prompts and evaluators are set up again
    - Audit logs, data retention rules and per-project roles need a paid Langfuse licence
    - It needs a large server, and you look after it and its updates
faq:
  - q: Is Langfuse free?
    a: "Yes, self-hosted Langfuse is free: its core is open source under the MIT licence, with no limit on users, projects or traces, and tracing, prompt management, evaluations, datasets and the playground are all included. A few enterprise features, such as audit logs, data retention rules, per-project roles and SCIM user provisioning, need a paid licence key. You pay for your server and for the AI provider your app already uses."
  - q: Is Langfuse a good alternative to LangSmith?
    a: "Yes, for teams who want to run it on their own server: Langfuse covers tracing, prompt management, evaluations and test datasets, and self-hosting is free, while LangSmith's backend is closed and its self-hosted version needs an Enterprise contract. LangSmith still has the deepest support for LangChain and LangGraph; Langfuse works with those too, and with any other framework through OpenTelemetry."
  - q: Can I move from LangSmith to Langfuse?
    a: "Partly. You can import datasets from a CSV file or through the API, and LangChain or LangGraph apps switch by using Langfuse's callback handler. Old trace history does not move across, and prompts and evaluators are set up again in Langfuse. LangSmith's OpenTelemetry mode can send new traces to both while you compare."
  - q: How do I sign in to Langfuse the first time?
    a: "Sign in with the admin email you gave at setup and the generated password, which Cloudgate shows on the service's Variables page. That account owns the first organization and project. Public sign-up is turned off, so strangers can't create accounts, and no email server is set up, so password-reset and invite emails are not sent until you add one."
  - q: How does my AI app send data to Langfuse?
    a: "Through an API key: create a public and secret key pair in your project's settings, then point Langfuse's Python or JavaScript SDK, an OpenTelemetry exporter or an integration such as OpenAI, LangChain or LlamaIndex at your Langfuse web address. Each request your app handles then shows up as a trace."
  - q: What server size do I need for Langfuse?
    a: "A large one. Langfuse runs six parts, including PostgreSQL and ClickHouse databases, and uses about 2 GB of memory while idle, so Cloudgate gives it a large (4 GB) server. Langfuse itself recommends at least 4 CPU cores and 16 GB of memory for steady production use, because the trace database grows with traffic."
  - q: How do I back up self-hosted Langfuse?
    a: "Back up its PostgreSQL volume (langfuse-db-data), which holds your users, projects, prompts, datasets and scores; its ClickHouse volume (langfuse-clickhouse-data), which holds traces; and its MinIO volume (langfuse-minio-data), which holds raw events and media. Keep a copy of the ENCRYPTION_KEY and SALT variables too: without them a restored copy can't read your saved AI provider keys or check your API keys. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/dashboard.webp
    alt: "The Langfuse home dashboard for a bakery's support chatbot, with counters of 450 observations and 150 traces, a line chart of observations by level over the past day, and a bar chart of trace names: order-assistant, support-chat and menu-faq"
    caption: "The home dashboard: how much your AI app is used, which features are busiest and where errors appear."
  - src: screenshots/tracing.webp
    alt: "The Langfuse tracing list with a chart of requests over time, filters by name, type and environment, and rows of agent, document-search and model-call steps with customer questions such as 'Do you deliver to Riverside?' and the chatbot's replies"
    caption: "Every step your AI app ran, with its input and output, searchable and filterable."
  - src: screenshots/trace-detail.webp
    alt: "One Langfuse trace of a bakery order assistant: a tree with a menu search taking 0.33 seconds and an answer taking 2.86 seconds, and the answer open showing the gpt-4o-mini model, about 1,000 tokens, the system prompt, the customer's question and the assistant's reply"
    caption: "One trace opened up: each step's timing, cost, model and the exact messages sent."
  - src: screenshots/prompt-management.webp
    alt: "The Langfuse prompt bakery-support-assistant with versions 1 and 2, version 2 labelled production and latest, its system and user messages, and the variables shop_name and question"
    caption: "Prompt management: numbered versions, a production label and variables your app fills in."
---

Self-hosted Langfuse is an open-source platform for watching, testing and improving the AI features you build, and a free alternative to LangSmith that runs on your own server. Your app sends Langfuse a record of every AI call it makes, and Langfuse shows each step with its cost, speed and result.

Teams use it to answer everyday questions about a chatbot or AI agent: why it gave a wrong answer, which feature costs the most, and whether a new prompt is better than the old one. A bakery with a website chatbot, for example, could open the conversation where a customer asked about allergens, see the exact prompt and reply, fix the prompt in Langfuse, and check the new version against a set of real customer questions before switching it on.

Langfuse works with the OpenAI SDK, LangChain, LlamaIndex, the Vercel AI SDK, Dify, Flowise and other tools through its SDKs and OpenTelemetry. Its core is MIT-licensed; a few enterprise features, such as audit logs, need a paid licence.

Cloudgate installs Langfuse on a server Cloudgate provides or one you connect, together with the databases and storage it needs, and gives it a secure web address. Your prompts, answers and customer messages stay on your server.
