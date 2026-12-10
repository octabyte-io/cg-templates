---
tagline: Self-hosted AI agents you describe in a chat or build from blocks.
category: ai
alternativeTo: [zapier, lindy, relevance-ai, make]
ease: some-setup
easeNote: You sign up with the owner email you gave at setup, then add an AI provider's API key so AutoPilot and the AI blocks can work.
license: PolyForm-Shield-1.0.0
goodFor: Small teams that want an AI assistant to build and run automation agents, on their own server
features:
  - title: Describe the job in a chat
    text: Tell AutoPilot, the built-in AI assistant, what you need, and it builds the agent, asks for anything missing, then runs or schedules it.
  - title: Build agents from blocks
    text: Drag AI, logic and app blocks onto a canvas, connect them and check what each block returned, or put one agent inside another.
  - title: Connect your everyday apps
    text: More than 200 ready-made blocks cover tools such as Gmail, Google Sheets, Notion, HubSpot, Airtable, GitHub and Linear, plus web search and website scraping.
  - title: Run on a schedule or a trigger
    text: Start an agent on a timer in your time zone, from a webhook, from a GitHub event, or by hand.
  - title: Bring your Zapier, Make or n8n workflows
    text: Import automations you already built in Zapier, Make or n8n and turn them into AutoGPT agents.
  - title: Use the AI model you choose
    text: Pick models from OpenAI, Anthropic, Google and others with your own API keys, or run local models through Ollama.
  - title: See what each run costs
    text: Every task shows its result and the AI cost of each block, so a busy agent never surprises you.
switching:
  gain:
    - An AI assistant that builds the automation for you from a plain description
    - No per-task fee from AutoGPT, only what your AI provider charges
    - Your agents, files, run history and app logins stay on your own server
    - Existing Zapier, Make and n8n workflows can be imported
  different:
    - You bring and pay for your own AI provider keys; the hosted plan's ready-made keys and credits are not included
    - It needs a large server, about 9 GB of memory before any agent runs
    - It is source-available, not open source, so you cannot sell it as a competing service
    - The hosted version's newest features, such as its ready-made AI Experts, are made for the paid cloud first
faq:
  - q: Is AutoGPT free?
    a: Yes, the AutoGPT Platform is free to self-host for your own business, and you pay only for your server and the AI provider you connect. It is source-available under the PolyForm Shield licence, not open source, which means you may use and change it but not build a product that competes with AutoGPT.
  - q: Is AutoGPT a good alternative to Zapier or Lindy?
    a: Yes, if you want AI agents that a chat assistant builds for you, running on your own server with your own AI keys. It suits AI-heavy jobs like research, writing and lead lists; for plain app-to-app automation with no AI, n8n or Activepieces are lighter and need a much smaller server.
  - q: Can I bring my Zapier, Make or n8n workflows into AutoGPT?
    a: Yes, AutoGPT can import workflows from n8n, Make and Zapier and convert them into AutoGPT agents. Check each imported agent and connect its app logins before you switch the old automation off.
  - q: Which AI models can I use with self-hosted AutoGPT?
    a: AutoGPT works with models from OpenAI, Anthropic, Google, xAI, Mistral, Cohere and others through your own API keys, and AutoPilot uses OpenRouter by default. You can also point it at a local model server such as Ollama, so prompts never leave your own machines.
  - q: How do I sign in to AutoGPT the first time?
    a: You create the first account yourself at /signup on your AutoGPT address, with the owner email you gave during setup; only that address can sign up, and the password needs at least 12 characters. There is no password-reset email unless you set up email sending, so keep the password safe.
  - q: What server size does AutoGPT need?
    a: AutoGPT needs a large server, with about 9 GB of memory in use before any agent runs, because one install bundles the app, its database, queue and memory store. Cloudgate picks a 2xlarge server for it; the first start takes a few minutes.
  - q: How do I back up self-hosted AutoGPT?
    a: "Back up its one data volume (autogpt-data), which holds your agents, run history, files, AI memory and the secret keys the app generated on its first start; without those keys, a restored copy can't read your saved app logins. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies the volume to S3-compatible storage on a schedule, and Restore puts it back."
screenshots:
  - src: screenshots/home-chat.webp
    alt: "The AutoGPT home screen greeting the user with 'Tell me about your work, I'll find what to automate', a row of recently completed agent runs such as a flight price drop alert and a weekly sourcing report, a chat box asking what eats up most of your day, and Learn, Create, Automate and Organize buttons"
    caption: "Home: tell AutoPilot about your work and see how your agents' latest runs went."
    credit:
      text: "AutoGPT · MIT"
      url: https://github.com/Significant-Gravitas/AutoGPT/blob/autogpt-platform-beta-v0.12.3/docs/platform/.gitbook/assets/agent-brief-homescreen-hero.png
  - src: screenshots/agent-builder.webp
    alt: "The AutoGPT agent builder canvas with input, word count, condition, text pattern, website extraction and AI text generator blocks wired together into two outputs, a block toolbar on the left and run and schedule buttons at the bottom"
    caption: "The agent builder: connect blocks into an agent and run it from the canvas (shown in an earlier version's design)."
    credit:
      text: "AutoGPT · MIT"
      url: https://github.com/Significant-Gravitas/AutoGPT/blob/autogpt-platform-beta-v0.12.3/docs/content/imgs/readme/build_screen.jpg
---

Self-hosted AutoGPT is the AutoGPT Platform on your own server: an AI agent builder, and an alternative to Zapier, Lindy and Relevance AI, where you describe a job in a chat or connect blocks on a canvas, and the agent then runs on a schedule, a trigger or on demand. Its built-in assistant, AutoPilot, builds the agent from your description and runs it for you.

A small marketing agency, for example, could ask AutoPilot for an agent that reads a client's website every Monday, drafts three social posts in the client's voice and adds them to a Google Sheet for review, then fine-tune any step in the builder.

AutoGPT connects to more than 200 services, including Gmail, Google Sheets, Notion, HubSpot and GitHub, and can import workflows you already built in Zapier, Make or n8n. It works with the AI provider you choose, such as OpenRouter, OpenAI or Anthropic, or with local models through Ollama; you pay that provider for what you use. There is no phone app, but the web app works in a phone's browser.

Cloudgate installs AutoGPT on a server Cloudgate provides or one you connect, gives it a secure web address, and lets only your email address create the first account. Choose a server with at least 16 GB of memory.
