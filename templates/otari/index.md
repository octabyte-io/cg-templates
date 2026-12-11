---
tagline: Self-hosted AI gateway with team API keys, budgets and usage.
category: ai
alternativeTo: [openrouter, portkey]
ease: some-setup
easeNote: Sign in with the master key Cloudgate generates, name a workspace and connect an AI provider key or an otari.ai account, then hand out API keys.
license: Apache-2.0
goodFor: Teams using AI models from several apps and coding tools who want one place for keys, budgets and usage
features:
  - title: One address for every AI provider
    text: Apps and coding tools send OpenAI- or Anthropic-style requests to one address, and Otari passes them to any of 40+ model providers.
  - title: A key for each person and app
    text: Give each person or app its own API key, limited to the models and workspace you choose, and revoke one without touching the rest.
  - title: Budgets that stop overspending
    text: Set a spend limit for the whole team, a workspace, a person or a single key, and Otari checks it before a request goes out.
  - title: See every request and what it cost
    text: Activity and Traces show requests, tokens, cost, speed and errors by person, key, model and provider.
  - title: Fall back when a model fails
    text: A routing policy tries backup models in order when the main one is down, rate-limited or refuses the request.
  - title: Try and compare models
    text: The Playground sends a prompt to any model in your workspace, or to two at once, with tokens and cost shown.
  - title: Connect coding tools in one step
    text: Otari's command-line helper sets up Claude Code, Codex, OpenCode and pi, and guides cover Cursor, LangChain and more.
  - title: Teams, roles and single sign-on
    text: Organize people into workspaces with roles, and let them sign in through your company's OpenID Connect provider.
switching:
  gain:
    - No platform fee on top of what your AI providers charge
    - Your provider keys stay on your server, and apps only ever see Otari keys
    - Budgets per team, workspace, person or key, checked before each request
    - Prompts and usage records stay on your own server
  different:
    - You open an account and get an API key with each AI provider yourself, or use otari.ai's paid hosted models
    - Someone changes the address and key in each app or tool that calls AI today
    - Costs shown come from price lists, not your providers' invoices
    - "Nothing to import: your old usage history stays with the service you leave"
faq:
  - q: Is Otari free?
    a: "Yes, Otari is free and open source under the Apache-2.0 licence, made by Mozilla.ai. You pay for your server and for the AI models you use: your own provider keys are billed by each provider, and otari.ai's hosted models are paid from an otari.ai balance."
  - q: Is Otari a good alternative to OpenRouter?
    a: "Yes, if you want to run the gateway yourself with your own provider keys and no platform fee. OpenRouter gives you one hosted account and bill for many models; Otari gives your team one address, per-person keys, budgets and a record of every request on your own server, but you sign up with each provider yourself."
  - q: Is Otari a good alternative to Portkey?
    a: "Yes, for a team that wants an AI gateway with API keys, budgets, fallback routing, guardrails and request traces on its own server. Portkey is mainly a hosted platform with paid plans; Otari has no plans or limits of its own, though you look after the server yourself."
  - q: How do I sign in to Otari the first time?
    a: "Sign in with the master key Cloudgate generates, shown on the stack's Variables page ([how it works](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file)). Otari then asks you to name a workspace and connect a provider key or an otari.ai account; later you can claim the account with an email and password under Account settings."
  - q: Do I need an AI provider account to use Otari?
    a: "Yes, Otari does not answer requests on its own. Add an API key from a provider such as OpenAI or Anthropic, or connect an otari.ai account to use its hosted open-weight models."
  - q: Which tools work with Otari?
    a: "Any app or library that lets you change the OpenAI or Anthropic base address works with Otari. Its command-line helper connects Claude Code, Codex, OpenCode and pi in one step, and its guides cover Cursor, Junie, LangChain, LangGraph and Pydantic AI."
  - q: How do I back up self-hosted Otari?
    a: "Back up the PostgreSQL volume (otari-db-data), which holds your workspaces, keys, budgets and usage, and the otari-data volume. Keep a copy of the OTARI_SECRET_KEY, OTARI_MASTER_KEY and OTARI_PROVIDER_ACCOUNT_PEPPER variables too: without the secret key a restored copy can't read your saved provider keys. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/traces.webp
    alt: "The Otari Traces page, Requests tab, with filters for time range, status, API key, user, model and provider, a bar chart of 39 requests per hour with 3 failed, and a table of requests showing user, model, input and output tokens, cost, total time and Success or Error status"
    caption: "Traces: every request through the gateway, with its tokens, cost, speed and result."
    credit: { text: "Otari · Apache-2.0", url: "https://github.com/mozilla-ai/otari/blob/v0.73.0/docs/assets/screenshots/quickstart-requests.png" }
  - src: screenshots/spend-and-budgets.webp
    alt: "The Otari Spend and budgets page with an Engineering monthly budget of 500 dollars that resets on the 1st of each month, and a spend ceiling capping the whole organization at 500 dollars across every provider"
    caption: "Budgets and spend ceilings for the organization, a workspace, a person or a key."
    credit: { text: "Otari · Apache-2.0", url: "https://github.com/mozilla-ai/otari/blob/v0.73.0/docs/assets/screenshots/budgets-spend-and-budgets.png" }
  - src: screenshots/routing-fallback.webp
    alt: "The Otari New fallback form, naming a policy production-chat with openai:gpt-5-mini as the main model and anthropic:claude-haiku-4-5 as the first backup"
    caption: "A fallback policy: backup models tried in order when the main model fails."
    credit: { text: "Otari · Apache-2.0", url: "https://github.com/mozilla-ai/otari/blob/v0.73.0/docs/assets/screenshots/routing-policy-fallback.png" }
  - src: screenshots/playground.webp
    alt: "The Otari Playground with a Try a prompt box, a Tools button and model picker, Single and Compare modes, History and Files buttons, and suggested starting prompts"
    caption: "The Playground: try a prompt on any model in the workspace, or compare two."
    credit: { text: "Otari · Apache-2.0", url: "https://github.com/mozilla-ai/otari/blob/v0.73.0/docs/assets/screenshots/playground-single.png" }
---

Self-hosted Otari is a free, open-source AI gateway from Mozilla.ai: one address on your own server that your apps and coding tools use to reach 40+ AI model providers, an alternative to hosted services such as OpenRouter and Portkey. It hands out API keys, enforces budgets and records every request and its cost.

It suits teams whose AI use has spread across tools, people and provider accounts. A small software studio, for example, could add its OpenAI and Anthropic keys once, give each developer their own Otari key for Claude Code or Cursor with a monthly limit, and see on one page which models were used, by whom and at what cost. If a model goes down, a fallback policy sends the request to a backup.

Otari accepts the same requests as OpenAI's and Anthropic's APIs, so most apps and libraries work after changing their base address and key. It can also use otari.ai's hosted open-weight models if you connect an otari.ai account.

Cloudgate installs Otari on a server Cloudgate provides or one you connect, together with its database, and gives it a secure web address and a generated master key to sign in with. Your provider keys and usage records stay on your server.
