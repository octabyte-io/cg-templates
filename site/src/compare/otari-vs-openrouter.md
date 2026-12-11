---
app: otari
vs: openrouter
vsUrl: https://openrouter.ai
title: "Otari vs OpenRouter: price, team keys, hosting"
description: "Otari vs OpenRouter: Otari is a free, self-hosted AI gateway for your own provider keys; OpenRouter is a hosted API with a fee on credits."
lede: "Otari or OpenRouter comes down to who runs the gateway and whose accounts pay: Otari is a free, open-source AI gateway from Mozilla.ai on your own server, using your own provider keys, while OpenRouter is a hosted API that sells hundreds of models through one account and adds a fee when you buy credits. Otari suits teams that want a key and a budget per person. OpenRouter suits those who want one bill and no server."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no platform fee; you pay for the server and each provider bills you directly"
    vs: "Providers' list prices, plus 5.5% on credit purchases on Standard, or 8% on Business"
  - label: Hosting
    app: "On your own server; Mozilla.ai also runs a hosted service at otari.ai"
    vs: "OpenRouter's hosted service only"
  - label: Source code
    app: "Open source, Apache-2.0"
    vs: "Proprietary"
  - label: Models and accounts
    app: "40+ providers through your own API keys, or otari.ai's hosted models paid from a balance"
    vs: "700+ models from 100+ providers through one OpenRouter account and credit balance"
  - label: Team keys and budgets
    app: "A revocable key per person or app; budgets per organization, workspace, member or key"
    vs: "Workspaces and budgets on paid plans: 5 workspaces on Standard, 1,000 on Business"
  - label: Fallback and routing
    app: "Routing policies: backup models in order, traffic splitting, spill-over past a rate limit"
    vs: "Falls back to the next provider on errors; a models list sets fallback models in order"
  - label: API format
    app: "OpenAI-compatible and Anthropic-compatible addresses"
    vs: "OpenAI-compatible /api/v1 address and an Anthropic-compatible address"
  - label: Sign-in and support
    app: "Four roles and single sign-on through OpenID Connect; community support"
    vs: "Email support on paid plans; SSO with SAML and a dedicated team on Enterprise"
chooseApp:
  - "A team shares AI models and you want each person or app on its own key, revocable without touching the rest."
  - "You want budgets checked before a request goes out, for the whole team, a workspace, a person or one key."
  - "You already pay OpenAI, Anthropic or other providers and want no platform fee on top: Otari is free under the Apache-2.0 licence."
  - "You want prompts, provider keys and usage records to stay on your own server."
  - "You want single sign-on through your company's OpenID Connect provider without an enterprise contract."
chooseVs:
  - "You want one account and one bill for hundreds of models, without signing up with each provider."
  - "You don't want to run or update a server: OpenRouter is a managed service."
  - "You want EU or US in-region routing, which OpenRouter includes on Business and Enterprise."
  - "You need SSO with SAML, contractual SLAs and a dedicated support team, which OpenRouter sells on Enterprise."
  - "You want invoices that show real billed usage, where Otari shows costs from price lists."
moving: "There is nothing to import: OpenRouter is an API, so moving means pointing your tools at a new address. On Cloudgate, deploy Otari and sign in with the master key Cloudgate generates. Name a workspace and add your own provider API keys, which you need to open first if you only had OpenRouter, or connect an otari.ai account. Set budgets and a fallback policy, then create an Otari API key for each person or app. Change each tool's base address and key from OpenRouter's to Otari's; the otari command-line helper does this in one step for Claude Code, Codex, OpenCode and pi. Model names differ from OpenRouter's, so check each tool's model setting. Unused OpenRouter credits stay in OpenRouter, and its usage history does not carry over."
faq:
  - q: Is Otari better than OpenRouter?
    a: "Otari is better than OpenRouter for a team that wants its own AI gateway, with a key and a budget for each person or app, single sign-on and no platform fee, on its own server. OpenRouter is better for people who want hundreds of models through one hosted account and one bill, with no server to run."
  - q: Is Otari free?
    a: "Yes. Otari is free and open source under the Apache-2.0 licence, made by Mozilla.ai, while OpenRouter adds a fee when you buy credits. With Otari each AI provider bills you directly for your own keys. To run Otari you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does OpenRouter cost compared with Otari?
    a: "As of December 2026, OpenRouter bills models at the providers' list prices and charges 5.5% on credit purchases on its Standard plan and 8% on Business. Its own-key (BYOK) use is free up to $25,000 a month of list-price usage, then 5%. Self-hosted Otari charges no fee; you pay for your server and your providers."
  - q: Does Otari give me AI models like OpenRouter does?
    a: "Not on its own. Unlike OpenRouter, which sells models through one account, a self-hosted Otari routes requests to provider keys you add, from OpenAI, Anthropic and 40+ other providers. Otari can also use otari.ai's hosted models, paid from a prepaid otari.ai balance with a 4.5% fee on each top-up, which is closer to how OpenRouter's credits work."
  - q: Can I use Claude Code with Otari instead of OpenRouter?
    a: "Yes. Otari accepts both OpenAI-style and Anthropic-style requests, and its command-line helper connects Claude Code, Codex, OpenCode and pi to Otari in one step. Other tools, such as Cursor, work once you change their base address from OpenRouter's to Otari's and use an Otari API key."
  - q: Can I self-host OpenRouter?
    a: "No. OpenRouter is a hosted service, and every OpenRouter plan runs on OpenRouter's own platform. Otari is a self-hosted alternative to OpenRouter: it runs on your own server, and Cloudgate can install it."
sources:
  - title: OpenRouter pricing
    url: https://openrouter.ai/pricing
  - title: OpenRouter FAQ
    url: https://openrouter.ai/docs/faq
  - title: OpenRouter model fallbacks
    url: https://openrouter.ai/docs/guides/routing/model-fallbacks
  - title: Otari README (v0.73.0)
    url: https://github.com/mozilla-ai/otari/blob/v0.73.0/README.md
  - title: Otari access control
    url: https://github.com/mozilla-ai/otari/blob/v0.73.0/docs/access-control.md
  - title: Otari billing on otari.ai
    url: https://github.com/mozilla-ai/otari/blob/v0.73.0/docs/billing.md
  - title: Otari integrations
    url: https://github.com/mozilla-ai/otari/blob/v0.73.0/docs/integrations.md
  - title: Otari licence (Apache-2.0)
    url: https://github.com/mozilla-ai/otari/blob/v0.73.0/LICENSE
---

### Otari and OpenRouter pricing

As of December 2026, OpenRouter bills every model at its provider's list price and charges its fee when you buy credits, not per request:

- **Free**: no fee, 25+ free models from 4 providers, 20 requests a minute and 50 a day (1,000 a day once you have bought $10 or more of credits).
- **Standard (pay as you go)**: 5.5% on credit purchases, budgets, 5 workspaces and email support.
- **Business (pay as you go)**: 8% on credit purchases, adding in-region routing in the EU or US and up to 1,000 workspaces.
- **Enterprise**: priced by contract, with discounted fees, SSO with SAML and contractual SLAs.

On Standard and Business, using your own provider keys (BYOK) is free up to $25,000 a month of list-price usage, then costs 5% of the model price.

Self-hosted Otari has no licence fee and no platform fee. Your costs are the server and what each AI provider bills you for your own keys. If you connect an otari.ai account for its hosted models, those requests are paid from a prepaid otari.ai balance, with a 4.5% service fee on each top-up. Cloudgate runs Otari on a small server, with its PostgreSQL database.

### Whose accounts you use

OpenRouter is a reseller and router in one: you open one account, buy credits, and reach more than 700 models from over 100 providers without signing up with each.

Otari provides no models of its own. You add API keys from providers such as OpenAI and Anthropic, and Otari gives your tools one address on top of them, in OpenAI's or Anthropic's request format. Your provider keys stay behind the gateway; apps only ever see Otari keys. If you have no provider accounts, you open them first, or use otari.ai's hosted models.

### Keys, budgets and teams

This is where Otari goes further for a team. Each person or app gets its own Otari API key, limited to the workspace and models you choose, and you can revoke one without touching the rest. Budgets and spend ceilings apply to the whole organization, a workspace, a member or a single key, and Otari checks them before a request goes out. People sit in workspaces with one of four roles and can sign in through your company's OpenID Connect provider.

OpenRouter also has workspaces and budgets on its paid plans. Single sign-on is kept for Enterprise.

### Routing, usage and the dashboard

Both fall back when a model fails. OpenRouter moves to the next provider on an error, and a `models` list in the request names fallback models in order.

Otari saves routing policies in its dashboard: backup models tried in order, traffic split between models, or spill-over once a rate limit is hit. Its Activity and Traces pages show every request with its tokens, cost, speed and status, by person, key, model and provider. A Playground lets you try a prompt on one model or compare two.

### What OpenRouter has that Otari lacks

- **One bill.** OpenRouter's credits cover every provider; with self-hosted Otari each provider bills you separately.
- **Billed usage.** Otari's costs come from bundled price lists, not your providers' invoices.
- **A managed service.** OpenRouter runs the platform, with email support on paid plans and a dedicated team and SLAs on Enterprise. With Otari you look after the server and its frequent updates.
- **In-region routing.** Business and Enterprise can keep requests in the EU or US.
