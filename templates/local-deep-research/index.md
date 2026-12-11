---
tagline: Self-hosted deep research that writes cited reports, privately.
title: "Local Deep Research: private AI research reports"
category: ai
alternativeTo: [chatgpt-deep-research, perplexity]
ease: some-setup
easeNote: Register the first account, then pick an AI model in Settings, either a local one or a hosted one such as OpenAI or Anthropic, before your first research run.
license: MIT
goodFor: Researchers and privacy-minded teams who want cited reports from the web, papers and their own documents
features:
  - title: Get a quick cited answer
    text: Quick Summary searches several sources and returns a short answer with citations, in about 30 seconds to 3 minutes depending on the model.
  - title: Write a full report
    text: Detailed Report plans the research, reads many sources and writes a multi-section report with a table of contents and citations.
  - title: Search the web and academic papers
    text: Use the built-in private search engine plus arXiv, PubMed, Semantic Scholar, Wikipedia and more, or paid engines such as Brave and Tavily.
  - title: Build your own library
    text: Save the papers and pages it finds into a searchable library, add your own documents, and research them together with the web.
  - title: Use any AI model
    text: Run a local model on your server, or connect OpenAI, Anthropic, Google Gemini, OpenRouter or any OpenAI-compatible service.
  - title: Keep research on your side
    text: Choose a privacy scope per run, such as private sources only, to keep a run away from public search on a best-effort basis.
  - title: Follow topics over time
    text: Subscribe to a topic and get scheduled research digests on it.
  - title: Export and reuse
    text: Download reports as PDF, Markdown, HTML, JSON or plain text, and find every past run in your history.
switching:
  gain:
    - Your questions, reports and library stay on your own server, in an encrypted database for each user
    - Use a local model, or any AI provider you choose, and switch later
    - No subscription or research-run limits, only your server and any AI usage you pay for
    - Academic search engines and your own documents in the same research run
  different:
    - Reports are slower, especially with a local model on a server without a graphics card
    - You pick and set up the AI model yourself; no model is ready on the first start
    - A forgotten password can't be reset, because it unlocks that person's encrypted data
    - No phone apps; you use it in a web browser
faq:
  - q: Is Local Deep Research free?
    a: Yes, Local Deep Research is free and open source under the MIT licence, with no paid edition, hosted plan or tracking. You pay for your server and, if you choose a hosted AI model or a paid search engine, for what those services charge.
  - q: Is Local Deep Research a good alternative to ChatGPT deep research?
    a: Yes, if you want cited research reports on your own server with the AI model you choose, including a fully local one. ChatGPT's deep research is faster and more polished; Local Deep Research adds academic search engines, your own documents and an encrypted library of sources, and its quality depends on the model you connect.
  - q: How do I sign in to Local Deep Research the first time?
    a: Open the app's web address and register an account with a username and password; there is no default admin or password. Registration stays open, so each colleague can register their own private account, and anyone with the address can sign up too.
  - q: Which AI model does Local Deep Research use?
    a: None until you choose one. In Settings, pick a local model, which the built-in Ollama downloads the first time it is used, or enter a key for OpenAI, Anthropic, Google Gemini, OpenRouter or another OpenAI-compatible service. Local models run on the server's processor here, so they are slow; a hosted model is faster.
  - q: Is my data private with Local Deep Research?
    a: Yes, each user's research, library and API keys are kept in their own encrypted database, unlocked by their password, and the app has no telemetry. Web searches and any hosted AI model still send your queries out; the private-only scope keeps a run on local sources on a best-effort basis.
  - q: What happens if I forget my Local Deep Research password?
    a: That account's data can't be recovered, because the password is the key to its encrypted database and is never stored. Keep your password in a password manager.
  - q: How is Local Deep Research different from GPT Researcher?
    a: Both write cited reports from web research. Local Deep Research adds separate encrypted accounts for each user, academic search engines, a library of your saved sources and documents, topic subscriptions and a built-in local model option, while GPT Researcher uses one shared sign-in.
  - q: What server size do I need for Local Deep Research?
    a: Cloudgate gives it a large server with 4 GB of memory, which fits small local models or a hosted AI model. The project recommends at least 8 GB of memory and 16 GB for larger models, so choose an extra-large server to run 7B to 12B models locally, and plan 5 to 15 GB of disk for each model.
  - q: How do I back up self-hosted Local Deep Research?
    a: "Back up the app's data volume (ldr-data), which holds every user's encrypted database with their reports, library and settings. The Ollama volume (ollama-data) holds downloaded models, which can be downloaded again, and the search volume (searxng-data) holds search settings; keep a copy of the SEARXNG_SECRET variable too. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back."
screenshots:
  - src: screenshots/research-form.webp
    alt: "The Local Deep Research Start New Research page in a dark theme: a sidebar with New Research, Chat, History, the Knowledge Base (Library, Collections, Downloads, Notes, Search, Zotero), News and Metrics; a question box asking about the trade-offs between heat pumps and gas boilers for a small bakery in a cold climate; Quick Summary, Detailed Report and Chat Mode cards; a Start Research button; and a Privacy and Egress panel with the egress scope and local-model options"
    caption: "Ask a question, pick Quick Summary, Detailed Report or Chat Mode, and choose how private the run should be."
  - src: screenshots/search-engine-settings.webp
    alt: "The Local Deep Research Settings page with the Search Engines tab open, beside tabs for All Settings, Language Models, Reports, Application, Notifications and Domain Classification, listing search parameters, journal quality filter settings, and the arXiv and Brave engines"
    caption: "Settings: choose the search engines and the AI model each user researches with."
---

Local Deep Research is a free, open-source AI research assistant that you host yourself, an alternative to ChatGPT deep research and Perplexity: you ask a hard question, and it searches the web, academic papers and your own documents, then writes a summary or a full report with citations.

It runs with a local AI model on your own server or with a hosted one such as OpenAI, Anthropic or Google Gemini. Each person gets a private account whose reports and saved sources are kept in an encrypted database, and the sources it finds can go into a searchable library you research again later. A small consultancy, for example, could ask it to compare heat pumps and gas boilers for a client's bakery, get a report citing the studies and articles it read, and keep those papers in the library for the next client.

It works in any web browser and exports reports as PDF, Markdown or HTML. Quality and speed depend on the model you pick; local models without a graphics card are slow.

Cloudgate installs Local Deep Research on a server Cloudgate provides or one you connect, together with its private search engine and a local model runner, and gives it a secure web address. Register the first account, then choose your AI model in Settings.
