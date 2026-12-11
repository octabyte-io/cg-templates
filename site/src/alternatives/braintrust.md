---
apps:
  opik:
    fit: "Does Braintrust's main jobs: datasets and experiments that score each version of a prompt or AI app with code metrics and LLM-as-a-judge metrics, test suites with pass rates, a prompt library and playground, and traces of every model call, tool call and retrieval step with tokens, timing and estimated cost. The whole platform is free to self-host under Apache-2.0, with no limit on traces or how long they are kept. It cannot import Braintrust data, the self-hosted edition has no user accounts, so the team shares one sign-in, and it needs a large server."
    import: no
moving: |
  Opik has no importer for Braintrust, so your past experiments and traces stay in Braintrust while new ones go to Opik. Point Opik's Python or TypeScript SDK at your Opik address, using the admin sign-in Cloudgate shows as its key, and turn on the integration for your framework, such as LangChain, LlamaIndex or the OpenAI SDK, or send OpenTelemetry traces to Opik. Rebuild your test data as Opik datasets, uploaded as CSV in the browser, up to 1,000 rows at a time, or added through the SDK, recreate your prompts in its prompt library, and set up your scorers again with its LLM-as-a-judge and code metrics. Add an AI provider key before you use the playground or judge metrics, and run both tools side by side until your experiments give the results you expect.
faq:
  - q: "Can Braintrust be self-hosted?"
    a: "Only on Braintrust's Enterprise plan, which is custom-priced; its Starter and Pro plans are cloud-hosted. Opik's whole platform self-hosts for free under the Apache-2.0 licence."
  - q: "Does Opik run evaluations like Braintrust?"
    a: "Yes. Opik keeps datasets and runs experiments that score each version of a prompt or app with code metrics and LLM-as-a-judge metrics, shows pass rates in test suites, and can score live traffic with online evaluation rules. Judge metrics call the AI provider you choose, with your own key."
  - q: "Can I import my Braintrust experiments into Opik?"
    a: "No. There is no importer from Braintrust, so past experiments and traces stay there. You bring test data across by uploading it to an Opik dataset as CSV or adding it through Opik's SDK."
  - q: "Does self-hosted Opik have user accounts?"
    a: "No. Opik's open-source edition has no user accounts, roles or per-user API keys, so Cloudgate puts it behind one sign-in that everyone on the team shares, and the SDK uses the same sign-in as its key."
developer: "Yes, once. Cloudgate installs Opik and gives it a secure web address, but a developer adds Opik's SDK, an integration or OpenTelemetry settings to your AI app so it sends traces and runs experiments. After that, anyone on the team reviews traces, scores and experiments in the browser."
---

Braintrust is a hosted platform for evaluating and tracing apps built on large language models: it runs experiments that score prompts and models against datasets, records traces of production traffic, and stores that data. When we checked its pricing page in December 2026, the free Starter plan included 1 GB of processed data, 10,000 scores and 14 days of data retention; Pro cost $249 a month with 5 GB, 50,000 scores and 30 days, with more data and scores billed on top; and on-premises or hosted deployment was offered only on the custom-priced Enterprise plan.

Teams look for a Braintrust alternative when the bill grows with the data and scores their AI app produces, when they want traces kept longer than a plan allows, or when prompts, answers and user data should stay on their own servers without an Enterprise contract. Self-hosted Opik does the same testing and tracing work on your own server, with datasets, experiments, LLM judges and test suites, and no usage bill. It trades away user accounts in the self-hosted edition and needs a large server.
