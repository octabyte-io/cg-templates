---
app: local-deep-research
vs: chatgpt-deep-research
vsUrl: https://chatgpt.com
title: "Local Deep Research vs ChatGPT deep research"
description: "Local Deep Research vs ChatGPT deep research: both write cited reports. Local Deep Research is free, self-hosted and private; ChatGPT's comes with its plans."
lede: "Local Deep Research or ChatGPT deep research comes down to privacy and control: Local Deep Research is free, open-source software that runs on your server with a local or hosted AI model and keeps each user's research encrypted, while ChatGPT deep research runs in OpenAI's cloud with limits set by your plan. Local Deep Research suits researchers and private teams. ChatGPT suits people who want fast, polished reports with no setup and phone apps."
checked: 2026-12
glance:
  - label: Price
    app: "Free software; you pay for the server and any hosted AI model or paid search engine you use"
    vs: "Limited on Free and Go; expanded on Plus at $20 a month; maximum on Pro from $100 a month"
  - label: Hosting
    app: "On your own server"
    vs: "OpenAI's cloud only, in ChatGPT on the web, desktop and phones"
  - label: Source code
    app: "Open source, MIT"
    vs: "Proprietary"
  - label: AI models
    app: "Local models through Ollama, LM Studio or llama.cpp, or OpenAI, Anthropic, Gemini and OpenRouter"
    vs: "OpenAI's own models"
  - label: Where it searches
    app: "The web through a private search engine, arXiv, PubMed, Semantic Scholar, Wikipedia and your documents"
    vs: "The public web or specific sites, uploaded files and connected apps such as Google Drive"
  - label: Accounts and privacy
    app: "An encrypted database for each user, unlocked by their password; no telemetry"
    vs: "Your ChatGPT account; workspace controls on Business and Enterprise"
  - label: Report formats
    app: "PDF, Markdown, HTML, JSON or plain text"
    vs: "PDF, Word or Markdown"
  - label: Mobile apps
    app: "None; works in a phone's browser"
    vs: "ChatGPT's mobile apps"
chooseApp:
  - "You want your questions, reports and sources on your own server, in an encrypted account for each person."
  - "You want to run research on a local AI model, or choose and change the hosted provider yourself."
  - "You research academic topics and want arXiv, PubMed and Semantic Scholar searched alongside the web."
  - "You want a library of saved papers, pages and your own documents to research again later."
  - "You would rather pay for a server and your own AI usage than a monthly plan with research limits."
chooseVs:
  - "You want reports straight away, with no server, model or search engine to set up."
  - "You want faster, more polished reports than a local model on a server without a graphics card can give."
  - "You want deep research to read your Google Drive or SharePoint through ChatGPT's connectors."
  - "You research on your phone and want ChatGPT's mobile apps."
  - "You want to keep chatting with ChatGPT about the report and the rest of your work in one place."
moving: "There is nothing to import: Local Deep Research starts empty, so download any ChatGPT deep research reports you want to keep as PDF, Word or Markdown first. Register your account, and keep the password safe, because it unlocks your encrypted data and can't be reset. In Settings, pick a local model or enter a key for a hosted provider such as OpenAI, Anthropic or Gemini; web search goes through the private search engine installed with it, so no search key is needed. Run a Quick Summary first, then a Detailed Report. You can add files you used in ChatGPT to the library. ChatGPT connectors, projects and chat history do not carry over."
faq:
  - q: Is Local Deep Research better than ChatGPT deep research?
    a: "Local Deep Research is better than ChatGPT deep research if you want private reports on your own server, your choice of AI model including a local one, academic search engines and a library of your own sources. ChatGPT deep research is better if you want no setup, faster and more polished reports, phone apps and connectors to your work files."
  - q: Is Local Deep Research free?
    a: "Yes. Local Deep Research is free and open source under the MIT licence, with no paid edition or hosted plan, while ChatGPT deep research comes with ChatGPT's plans. You pay for a hosted AI model or paid search engine only if you use one. To run Local Deep Research you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does ChatGPT deep research cost compared with Local Deep Research?
    a: "As of December 2026, ChatGPT deep research is limited on the Free and Go plans, expanded on Plus at $20 a month and at its maximum on Pro, from $100 a month. Local Deep Research has no subscription; its cost is your server plus any hosted AI usage, or nothing extra with a local model."
  - q: Can Local Deep Research run without sending data to OpenAI?
    a: "Yes. Local Deep Research can use a local model through the Ollama runner Cloudgate installs with it, so prompts never reach OpenAI. Web searches still go out to the search engines you use, and its private-only scope keeps a run on local sources on a best-effort basis. ChatGPT deep research always runs on OpenAI's models."
  - q: Can I move my ChatGPT deep research reports to Local Deep Research?
    a: "No. Local Deep Research has no importer for ChatGPT deep research reports. Download the ChatGPT reports you want to keep as PDF, Word or Markdown, and start new research in Local Deep Research."
  - q: How is Local Deep Research different from GPT Researcher?
    a: "Both are open-source alternatives to ChatGPT deep research that write cited reports. Local Deep Research adds an encrypted account for each user, academic search engines, a library of saved sources and topic subscriptions, while [GPT Researcher](../../templates/gpt-researcher/) focuses on report types and tones and uses one shared sign-in."
sources:
  - title: ChatGPT plans and pricing
    url: https://chatgpt.com/pricing
  - title: ChatGPT plan prices
    url: https://learn.chatgpt.com/docs/pricing
  - title: Deep research in ChatGPT
    url: https://help.openai.com/en/articles/10500283-deep-research-in-chatgpt
  - title: Local Deep Research README
    url: https://github.com/LearningCircuit/local-deep-research/blob/v2.0.6/README.md
  - title: Local Deep Research features
    url: https://github.com/LearningCircuit/local-deep-research/blob/v2.0.6/docs/features.md
  - title: Local Deep Research FAQ
    url: https://github.com/LearningCircuit/local-deep-research/blob/v2.0.6/docs/faq.md
---

### Local Deep Research and ChatGPT deep research pricing

As of December 2026, deep research comes with ChatGPT's plans, and OpenAI's pricing page gives each plan a different amount:

- **Free** ($0) and **Go** ($8 a month): limited deep research.
- **Plus** ($20 a month): expanded deep research, with limits.
- **Pro** (plans at $100, $200 or $500 a month): maximum deep research.
- **Business** ($20 per user a month billed yearly, or $25 monthly) and **Enterprise**, which is priced by OpenAI's sales team.

Local Deep Research has no plan, no subscription and no limit on research runs. With a local model, your only cost is the server. With a hosted model such as OpenAI, Anthropic or Gemini, or a paid search engine such as Brave or Tavily, you also pay those services for what each run uses.

### Privacy and hosting

ChatGPT deep research runs in OpenAI's cloud, and your questions and reports live in your ChatGPT account. Local Deep Research runs on your own server. Each person gets an account whose reports, library and API keys sit in their own encrypted database, unlocked by their password, and the app has no telemetry. The catch: a forgotten password can't be reset, so that account's data is lost.

Web searches still leave your server. With a hosted AI model, so do your questions and the pages it reads. A per-run privacy scope, such as private sources only, keeps a run away from public search on a best-effort basis.

### How the research works

Both read many sources and write a report with citations. Local Deep Research has a Quick Summary, which returns a cited answer in about 30 seconds to 3 minutes depending on the model, and a Detailed Report with several sections and a table of contents. It searches the web through the private search engine Cloudgate installs with it, plus arXiv, PubMed, Semantic Scholar and Wikipedia, and can search your own documents too. Sources it finds can go into a searchable library, and you can subscribe to a topic for scheduled research digests.

ChatGPT deep research proposes a research plan you can edit, then searches the public web or specific sites, files you upload and, depending on your plan, connected apps such as Google Drive or SharePoint.

### AI models and speed

ChatGPT deep research uses OpenAI's models only. Local Deep Research has no model until you pick one: a local model through [Ollama](../../templates/ollama/), LM Studio or llama.cpp, or a hosted one from OpenAI, Anthropic, Google Gemini, OpenRouter or any OpenAI-compatible service. Report quality and speed depend on that choice. Local models on a server without a graphics card are slow, and the project recommends at least 8 GB of memory, 16 GB for larger models.

### What ChatGPT has that Local Deep Research lacks

- **No setup.** ChatGPT works straight away in the browser and its apps.
- **Phone apps.** ChatGPT has mobile apps. Local Deep Research works in a browser.
- **Connectors.** ChatGPT deep research can read connected work apps such as Google Drive and SharePoint.
- **Conversation.** You can keep talking to ChatGPT about a report. Local Deep Research has a chat mode, but it is experimental.
