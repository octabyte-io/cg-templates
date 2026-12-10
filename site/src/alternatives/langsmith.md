---
apps:
  langfuse:
    fit: "Does LangSmith's main jobs: traces of every AI call, retrieval and agent step with cost, speed and tokens, versioned prompts, a playground, LLM-as-a-judge and human scoring, and datasets for testing new prompts. It works with LangChain and LangGraph and also with the OpenAI SDK, LlamaIndex, the Vercel AI SDK and any language through OpenTelemetry. LangSmith's LangChain support goes deepest, a few governance features such as audit logs and data retention policies need a paid Langfuse licence, and it needs a large server."
    import: partly
moving: |
  Langfuse cannot import your LangSmith trace history, so old traces stay in LangSmith while new ones go to Langfuse. Sign in with the admin email you gave at setup and the generated password, create an API key in the project's settings, and add it to your app with Langfuse's SDK or its LangChain integration, or send OpenTelemetry traces to your Langfuse address. During the switch you can send traces to both services at once and compare them. Bring datasets across by exporting them and uploading them as CSV or through Langfuse's SDK or API, and recreate your prompts and evaluators in Langfuse. Add an AI provider key in the settings before you use the playground or LLM-as-a-judge evaluators.
faq:
  - q: "Does Langfuse work with LangChain and LangGraph?"
    a: "Yes. Langfuse has an integration for LangChain and LangGraph that traces each chain, tool and model call, and it works the same way with the OpenAI SDK, LlamaIndex, the Vercel AI SDK and other frameworks."
  - q: "Can LangSmith be self-hosted?"
    a: "Only on LangSmith's Enterprise plan; its Developer and Plus plans are cloud-hosted. Langfuse's open-source core self-hosts for free on any server, with no limit on traces, users or projects."
  - q: "Is Langfuse fully open source?"
    a: "Its core is open source under the MIT licence and covers tracing, prompts, evaluations, datasets and single sign-on. A few enterprise features, such as audit logs, data retention policies, project-level roles and SCIM, need a paid licence key."
developer: "Yes, once. Cloudgate installs Langfuse and gives it a secure web address, but a developer adds Langfuse's SDK, integration or OpenTelemetry settings to your AI app so it sends traces. After that, anyone on the team reviews traces, prompts and scores in the browser."
---

LangSmith is LangChain's hosted platform for watching and testing apps built on large language models. It records each step of a chatbot or agent as a trace, keeps prompts, and runs evaluations against test datasets.

Teams look for an alternative because LangSmith is priced per seat plus per trace beyond a monthly allowance, so the bill grows with both the team and the traffic, and self-hosting is only offered on its Enterprise plan. Some also want prompts, answers and user data from their AI app kept on their own servers. Self-hosted Langfuse does the same tracing, prompt and evaluation work on your own server, with no per-trace bill, whichever framework your app uses.
