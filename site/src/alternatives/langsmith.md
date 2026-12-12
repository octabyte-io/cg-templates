---
apps:
  langfuse:
    fit: "Does LangSmith's main jobs: traces of every AI call, retrieval and agent step with cost, speed and tokens, versioned prompts, a playground, LLM-as-a-judge and human scoring, and datasets for testing new prompts. It works with LangChain and LangGraph and also with the OpenAI SDK, LlamaIndex, the Vercel AI SDK and any language through OpenTelemetry. LangSmith's LangChain support goes deepest, a few governance features such as audit logs and data retention policies need a paid Langfuse licence, and it needs a large server."
    import: partly
  mlflow:
    fit: "Traces AI apps and agents through OpenTelemetry, with one-line tracing for LangChain, LangGraph, the OpenAI SDK, LlamaIndex and over 60 other frameworks, runs evaluations with LLM judges against a baseline, and keeps a versioned prompt registry, under the Apache-2.0 licence with nothing behind a paid edition. It also tracks classic machine-learning experiments and models, but its screens for AI tracing are less focused than LangSmith's or Langfuse's, and it cannot import your LangSmith traces."
    import: no
  opik:
    fit: "Traces every model call, tool call and retrieval step with tokens, timing and estimated cost, and leans towards evaluation: datasets, experiments, test suites with pass rates, LLM-as-a-judge metrics, scoring of live traffic and a prompt optimizer, with the whole platform free to self-host under Apache-2.0. It works with LangChain, LangGraph, the OpenAI SDK, LlamaIndex and many other frameworks, and through OpenTelemetry. The self-hosted edition has no user accounts, so the team shares one sign-in, it cannot import LangSmith traces, and it needs a large server."
    import: partly
  latitude:
    fit: "Traces every model call, tool call and agent step, groups them into conversations with cost, tokens and errors, and goes further than LangSmith on failures: it groups failing answers into tracked signals and can hand one, with its evidence, to Claude Code, Cursor, Linear or a webhook. It imports your LangSmith run history and is MIT-licensed with nothing held back when self-hosted. It has no prompt management or playground, tests over a dataset run in your own scripts rather than inside Latitude, and it needs a large server and an email server."
    import: partly
  laminar:
    fit: "Traces every agent run with each model call, tool call and sub-agent, shows it as a readable transcript, and adds full-text search, SQL over your traces, dashboards, evaluations on datasets and screen recordings for browser agents, under Apache-2.0. It suits long-running agents more than prompt work, and its plain-English failure detection (Signals) and Slack and email alerts need a paid enterprise licence. It cannot import LangSmith history and needs a large server."
    import: no
  pezzo:
    fit: "Covers a small part of LangSmith: it keeps your prompts outside the code with numbered versions you publish to Production or a test environment, and logs every AI request with its tokens, cost and duration. It works with OpenAI only, has no evaluations, datasets or step-by-step agent traces, and has had no release since May 2024, so most teams are better served by Langfuse."
    import: no
moving: |
  Langfuse cannot import your LangSmith trace history, so old traces stay in LangSmith while new ones go to Langfuse. Sign in with the admin email you gave at setup and the generated password, create an API key in the project's settings, and add it to your app with Langfuse's SDK or its LangChain integration, or send OpenTelemetry traces to your Langfuse address. During the switch you can send traces to both services at once and compare them. Bring datasets across by exporting them and uploading them as CSV or through Langfuse's SDK or API, and recreate your prompts and evaluators in Langfuse. Add an AI provider key in the settings before you use the playground or LLM-as-a-judge evaluators.

  MLflow cannot import LangSmith traces either. Sign in as admin with the generated password, create a user for your app, and set MLFLOW_TRACKING_URI to MLflow's web address with that username and password. Then turn on MLflow's automatic tracing for LangChain or your framework with one line of code, recreate your prompts in its prompt registry, and rebuild your evaluations with its LLM judges.

  Opik cannot import LangSmith traces either. Point Opik's Python or TypeScript SDK at your Opik address, using the admin sign-in Cloudgate shows as its key, then turn on its LangChain integration or your framework's, or send OpenTelemetry traces to Opik. Upload your datasets as CSV in the browser, up to 1,000 rows at a time, or add them through the SDK, recreate your prompts in its prompt library, and rebuild your evaluations with its LLM-as-a-judge metrics. Add an AI provider key before you use the playground or judge metrics.

  Latitude can import your LangSmith run history. Sign in with the link Latitude emails you, create a project and an API key, then go to Project settings, Imports, choose LangSmith and enter a LangSmith API key to copy your past runs across. The import reads from LangSmith's cloud and changes nothing there. Then add Latitude's TypeScript or Python telemetry SDK to your app, or send OpenTelemetry traces to it. Your prompts stay in your code, and dataset tests run from your own scripts. Add an AI provider key before you turn on its AI-powered checks.

  Laminar cannot import LangSmith traces. Pass the shared sign-in Cloudgate generated, sign in to Laminar with your email and create a project API key. Point Laminar's TypeScript or Python SDK at the stack's API address, and upload your test data as JSONL, JSON or CSV files to build datasets.

  Pezzo cannot import from LangSmith either. Sign up at its console address, add an OpenAI key in the project settings, copy each prompt across by hand, and connect your app with Pezzo's Node.js or Python client.
faq:
  - q: "Does Langfuse work with LangChain and LangGraph?"
    a: "Yes. Langfuse has an integration for LangChain and LangGraph that traces each chain, tool and model call, and it works the same way with the OpenAI SDK, LlamaIndex, the Vercel AI SDK and other frameworks."
  - q: "Can LangSmith be self-hosted?"
    a: "Only on LangSmith's Enterprise plan; its Developer and Plus plans are cloud-hosted. Langfuse's open-source core self-hosts for free on any server, with no limit on traces, users or projects."
  - q: "Should I choose Langfuse, MLflow or Opik instead of LangSmith?"
    a: "Choose Langfuse if you need tracing, prompts and evaluations for AI apps, with user accounts and screens built for that job. Choose MLflow if the same team also trains machine-learning models and wants experiments, a model registry and AI traces in one Apache-2.0 tool. Choose Opik if testing answers is the main job, with test suites, LLM judges and a prompt optimizer in one Apache-2.0 platform, and one shared sign-in is enough for your team."
  - q: "Does self-hosted Opik have user accounts like LangSmith?"
    a: "No. Opik's open-source edition has no user accounts, roles or per-user API keys, so Cloudgate puts it behind one sign-in that everyone on the team shares. Langfuse and MLflow have their own user accounts."
  - q: "Is Langfuse fully open source?"
    a: "Its core is open source under the MIT licence and covers tracing, prompts, evaluations, datasets and single sign-on. A few enterprise features, such as audit logs, data retention policies, project-level roles and SCIM, need a paid licence key."
  - q: "Which LangSmith alternative can import my LangSmith traces?"
    a: "Latitude. It imports your LangSmith run history, so past traces sit next to new ones. Langfuse, MLflow, Opik, Laminar and Pezzo start with new traces only, though Langfuse and Opik can take your datasets."
  - q: "Which LangSmith alternative is built for AI agents?"
    a: "Laminar and Latitude. Laminar shows each agent run as a transcript with full-text search, SQL and browser recordings; Latitude groups failing conversations into tracked signals you can hand to a coding agent. Langfuse traces agents too, and adds prompt management, which neither of them has."
developer: "Yes, once. Cloudgate installs the app you choose and gives it a secure web address, but a developer adds the app's SDK, integration or OpenTelemetry settings to your AI app so it sends traces. After that, anyone on the team reviews traces, prompts and scores in the browser."
---

LangSmith is LangChain's hosted platform for watching and testing apps built on large language models. It records each step of a chatbot or agent as a trace, keeps prompts, and runs evaluations against test datasets.

Teams look for an alternative because LangSmith is priced per seat plus per trace beyond a monthly allowance, so the bill grows with both the team and the traffic, and self-hosting is only offered on its Enterprise plan. Some also want prompts, answers and user data from their AI app kept on their own servers. Self-hosted Langfuse does the same tracing, prompt and evaluation work on your own server, with no per-trace bill, whichever framework your app uses. MLflow does tracing, evaluations and prompts too, alongside experiment tracking and a model registry for teams that also train models. Opik traces AI apps as well but is strongest at testing them, with datasets, experiments, LLM judges and test suites. Latitude and Laminar are built around AI agents in production: Latitude turns repeated failures into tracked signals and can import your LangSmith history, and Laminar makes every agent run searchable. Pezzo only versions prompts and logs requests, for OpenAI apps.
