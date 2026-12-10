---
tagline: Self-hosted AI gateway with one key and fallback across providers.
category: ai
alternativeTo: [openrouter]
ease: some-setup
easeNote: Sign in with the password Cloudgate generates, connect at least one AI provider account, then create an API key for your tools.
license: MIT
goodFor: Developers and small teams using several AI providers and coding tools who want one key with automatic fallback
features:
  - title: One address for every AI tool
    text: Point coding tools, chat apps and scripts at one OpenAI-compatible address and one key, instead of setting up each provider in each tool.
  - title: Use the AI accounts you already have
    text: Connect your own API keys, subscriptions and providers' free tiers from OpenAI, Anthropic, Google, Groq and many more.
  - title: Keep working when a provider fails
    text: When a provider is down, rate-limited or out of quota, requests move to the next one you allowed, automatically.
  - title: Choose how requests are routed
    text: Let the auto mode pick a model, or save your own list with a rule such as cheapest first, fastest first or your fixed order.
  - title: See usage and estimated cost
    text: The dashboard shows requests, tokens, an estimated cost, provider speed and quota left, for every key and model.
  - title: Give each person or app its own key
    text: Create separate API keys for your team and tools, with rate limits, and revoke one without touching the others.
  - title: Works with coding agents
    text: Claude Code, Codex, Cursor, Cline, OpenCode and VS Code's Copilot Chat can all send their requests through it.
switching:
  gain:
    - No platform fee on top of what the AI providers charge
    - You decide which providers and fallbacks each request may use
    - Prompts go straight from your server to the provider you chose, not through a hosted middleman
    - Provider keys are stored encrypted on your own server
  different:
    - You open an account and get a key with each AI provider yourself, instead of one bill
    - Many settings to learn, and new releases arrive often
    - The cost shown is an estimate from price lists, not your providers' invoices
    - "Nothing to import: you point your tools at a new address and key"
faq:
  - q: Is OmniRoute free?
    a: "Yes, OmniRoute is free and open source under the MIT licence, with no paid features in the self-hosted app. You pay for your server, and each AI provider bills you directly for what you use beyond its free tier."
  - q: Is OmniRoute a good alternative to OpenRouter?
    a: "Yes, if you want to run the router yourself and use your own provider accounts with no platform fee. OpenRouter gives you one account and one bill for many models and charges a fee when you buy credits; with OmniRoute you sign up with each provider yourself, then get one address, one key and automatic fallback across all of them."
  - q: Does OmniRoute give me free AI models?
    a: "No, OmniRoute does not provide models or tokens itself. It connects the provider accounts you add, including providers' own free tiers, each with its own limits and terms, and routes your requests between them."
  - q: How do I sign in to OmniRoute the first time?
    a: "OmniRoute signs in with a password only, with no username. Cloudgate generates that password and shows it when the app is ready; you can change it later under Settings, then Security, in the dashboard."
  - q: How do I connect Claude Code, Cursor or another tool to OmniRoute?
    a: "Connect a provider in the dashboard, create an API key under API Keys, then set your tool's OpenAI-compatible base address to your OmniRoute address ending in /v1 and use that key. Use auto as the model name, or the name of a combo you saved."
  - q: What server size do I need for OmniRoute?
    a: "A medium server is enough for the dashboard and everyday chat requests, and Cloudgate sets OmniRoute up that way. The project recommends a server with about 10 GB of memory if coding agents send it very long conversations."
  - q: How do I back up self-hosted OmniRoute?
    a: "Back up the omniroute-data volume, which holds the database with your settings, connected providers, API keys and usage history, and the redis-data volume. Keep a copy of the STORAGE_ENCRYPTION_KEY, API_KEY_SECRET and JWT_SECRET variables too: without them a restored copy can't read your saved provider keys or check your API keys. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
  - q: "Can I move from OpenRouter to OmniRoute?"
    a: "There is no data to import: OmniRoute has no importer for OpenRouter. Connect your own provider accounts in OmniRoute's dashboard, then change the API address and key in your tools from OpenRouter to your OmniRoute address and an OmniRoute key. Your OpenRouter credits and usage history stay with OpenRouter."
screenshots:
  - src: screenshots/usage-analytics.webp
    alt: "The OmniRoute dashboard's Usage page for the last 30 days, with cards for total, input and output tokens and an estimated cost, highlights naming the top model and top provider, a year-long activity heatmap, and a sidebar with Analytics, Costs, Monitoring and Configuration sections"
    caption: "Usage analytics: tokens, estimated cost and the busiest models and providers across every connected account."
    credit: { text: "OmniRoute · MIT", url: "https://github.com/cheaper-inference/OmniRoute/blob/v3.8.55/docs/screenshots/MainOmniRoute.png" }
---

Self-hosted OmniRoute is a free, open-source AI gateway: it gives all your AI tools one address and one key, and routes each request to the AI provider accounts you connect, an alternative to hosted routers such as OpenRouter. When one provider is down, slow or out of quota, it moves the request to the next one you allowed.

It suits teams that pay for several AI services and lose time juggling keys, limits and bills. A small web agency, for example, could connect its Anthropic and OpenAI accounts plus a free tier, give each developer their own key for Claude Code or Cursor, and see each month which models were used and roughly what they cost, all on one dashboard.

OmniRoute speaks the same request format as OpenAI's API and also accepts Claude and Gemini formats, so most apps and coding tools that let you change the API address work with it. You can pick the routing yourself, such as cheapest first or a fixed order, or let its auto mode choose.

Cloudgate installs OmniRoute on a server Cloudgate provides or one you connect, with a secure web address and a generated sign-in password. Your provider keys are stored encrypted on your server.
