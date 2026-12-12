---
apps:
  omniroute:
    fit: "Gives every AI tool one OpenAI-compatible address and key, like OpenRouter, but routes requests to provider accounts you connect yourself, from paid API keys to subscriptions and free tiers, falling back to the next one when a provider is down, rate-limited or out of quota. There is no platform fee and prompts go straight from your server to the provider; in return you open an account with each provider, and costs in its dashboard are estimates, not one combined bill."
    import: no
  otari:
    fit: "Gives your apps and coding tools one OpenAI- and Anthropic-compatible address for 40+ model providers, like OpenRouter, and adds what a team needs to share it: a revocable API key per person or app, budgets checked before each request, usage and cost by person, key and model, fallback routing, and single sign-on. You bring your own provider keys or pay for otari.ai's hosted models from a balance; there is no fee on top of your providers' prices, and costs shown come from price lists, not your providers' invoices."
    import: no
moving: |
  There is nothing to import: OpenRouter is an API, so you point your tools at a new address. Sign in to OmniRoute with the password Cloudgate generated and connect the AI providers you want to use, with your own API keys or accounts. Set a fallback order, or use the auto mode, then create an OmniRoute API key for each person or tool. In your code, coding agent or chat app, change the base address from OpenRouter's to your OmniRoute address ending in /v1, and swap in the new key. Model names may differ from OpenRouter's, so check each tool's model setting before you cancel OpenRouter.

  Otari works the same way. Sign in with the master key Cloudgate generated, name a workspace and connect your provider keys or an otari.ai account, then set budgets and create an API key for each person or app. Change each tool's base address and key from OpenRouter's to Otari's; Otari's command-line helper does this in one step for Claude Code, Codex, OpenCode and pi.
faq:
  - q: "Does OmniRoute give me access to AI models without provider accounts?"
    a: "No. Unlike OpenRouter, which sells access to many providers through one account, OmniRoute routes to accounts and API keys you connect yourself. It can use providers' free tiers, on their own limits and terms."
  - q: "Is there a fee on top of provider prices with OmniRoute?"
    a: "No. OmniRoute is free and open source under the MIT licence, and each provider bills you directly at its own prices. OpenRouter charges a fee when you buy its credits."
  - q: "Can I use Claude Code, Cursor or Cline with OmniRoute instead of OpenRouter?"
    a: "Yes. OmniRoute answers in OpenAI's format and also accepts Claude and Gemini formats, and the project lists Claude Code, Codex, Cursor, Cline, OpenCode and VS Code's Copilot Chat among the tools that work with it."
  - q: "Should I choose OmniRoute or Otari instead of OpenRouter?"
    a: "Choose OmniRoute if you want to pool your own provider accounts, subscriptions and free tiers behind one address with automatic fallback. Choose Otari if a team shares the gateway and you want a key per person, budgets that stop overspending, roles and single sign-on."
developer: "A little setup, yes. Cloudgate installs OmniRoute or Otari and gives it a secure web address, and you connect providers in its dashboard; then someone changes each tool's base address and API key to point at it."
---

OpenRouter is a hosted service that gives you one API and one account for hundreds of AI models from many providers. You buy OpenRouter credits, and every request is billed against them at the providers' prices.

Developers look for an alternative when they already pay for their own provider accounts or subscriptions, want no fee on credit purchases, or prefer prompts not to pass through a hosted middleman. A self-hosted OmniRoute gives their tools the same single address and key, routes each request to their own provider accounts with automatic fallback, and shows usage and estimated cost in its dashboard. In return, they sign up with each provider themselves. Otari does the same job for a team, with a key and a budget for each person or app.
