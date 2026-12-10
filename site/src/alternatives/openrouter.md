---
apps:
  omniroute:
    fit: "Gives every AI tool one OpenAI-compatible address and key, like OpenRouter, but routes requests to provider accounts you connect yourself, from paid API keys to subscriptions and free tiers, falling back to the next one when a provider is down, rate-limited or out of quota. There is no platform fee and prompts go straight from your server to the provider; in return you open an account with each provider, and costs in its dashboard are estimates, not one combined bill."
    import: no
moving: |
  There is nothing to import: OpenRouter is an API, so you point your tools at a new address. Sign in to OmniRoute with the password Cloudgate generated and connect the AI providers you want to use, with your own API keys or accounts. Set a fallback order, or use the auto mode, then create an OmniRoute API key for each person or tool. In your code, coding agent or chat app, change the base address from OpenRouter's to your OmniRoute address ending in /v1, and swap in the new key. Model names may differ from OpenRouter's, so check each tool's model setting before you cancel OpenRouter.
faq:
  - q: "Does OmniRoute give me access to AI models without provider accounts?"
    a: "No. Unlike OpenRouter, which sells access to many providers through one account, OmniRoute routes to accounts and API keys you connect yourself. It can use providers' free tiers, on their own limits and terms."
  - q: "Is there a fee on top of provider prices with OmniRoute?"
    a: "No. OmniRoute is free and open source under the MIT licence, and each provider bills you directly at its own prices. OpenRouter charges a fee when you buy its credits."
  - q: "Can I use Claude Code, Cursor or Cline with OmniRoute instead of OpenRouter?"
    a: "Yes. OmniRoute answers in OpenAI's format and also accepts Claude and Gemini formats, and the project lists Claude Code, Codex, Cursor, Cline, OpenCode and VS Code's Copilot Chat among the tools that work with it."
developer: "A little setup, yes. Cloudgate installs OmniRoute and gives it a secure web address, and you connect providers in its dashboard; then someone changes each tool's base address and API key to point at OmniRoute."
---

OpenRouter is a hosted service that gives you one API and one account for hundreds of AI models from many providers. You buy OpenRouter credits, and every request is billed against them at the providers' prices.

Developers look for an alternative when they already pay for their own provider accounts or subscriptions, want no fee on credit purchases, or prefer prompts not to pass through a hosted middleman. A self-hosted OmniRoute gives their tools the same single address and key, routes each request to their own provider accounts with automatic fallback, and shows usage and estimated cost in its dashboard. In return, they sign up with each provider themselves.
