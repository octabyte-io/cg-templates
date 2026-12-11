---
apps:
  otari:
    fit: "Does the AI gateway side of Portkey on your own server: one OpenAI- and Anthropic-compatible address for 40+ model providers, a revocable API key for each person or app limited to the models you choose, budgets for the team, a workspace, a person or a key checked before a request goes out, fallback routing, guardrails, and requests, tokens and cost by person, key and model. Workspaces with roles and single sign-on through OpenID Connect are in the free edition. It has no prompt library, and costs shown come from price lists rather than your providers' invoices."
    import: no
moving: |
  There is nothing to import: Portkey is a gateway, so you point your apps at a new address, and your old request logs stay with Portkey. Sign in to Otari with the master key Cloudgate generated, name a workspace and connect your AI provider keys, or an otari.ai account for its hosted models. Add your team to workspaces, set budgets, recreate your fallback rules as routing policies, and create an API key for each person or app. Then change each app's base address and key from Portkey's to Otari's; Otari's command-line helper does this in one step for Claude Code, Codex, OpenCode and pi, and its guides cover Cursor, LangChain and others. Prompts kept in Portkey's prompt library move into your code or another tool.
faq:
  - q: "Isn't Portkey's AI gateway already open source?"
    a: "Partly. Portkey publishes its core AI Gateway on GitHub under the MIT licence, but its hosted platform, with logs, budgets, prompt management and governance, is the paid product, now sold by Palo Alto Networks as Prisma AIRS AI Gateway. Otari's dashboard, keys, budgets and traces are all open source under Apache-2.0."
  - q: "Does Otari set budgets per API key like Portkey?"
    a: "Yes. Otari sets spend limits for the whole team, a workspace, a person or a single API key, and checks the limit before each request goes to the provider."
  - q: "Do I need my own AI provider accounts with Otari?"
    a: "Usually, yes. You connect API keys from OpenAI, Anthropic and other providers, and each provider bills you directly. If you'd rather not, otari.ai sells access to hosted models, paid from a prepaid otari.ai balance."
  - q: "What happened to Portkey?"
    a: "Palo Alto Networks bought Portkey in 2026, and Portkey's website now presents it as Prisma AIRS AI Gateway for enterprises, with its pricing page leading to a sales contact form."
developer: "A little setup, yes. Cloudgate installs Otari and gives it a secure web address, and you connect providers and create keys in its dashboard; then someone changes each app's or tool's base address and API key to point at Otari."
---

Portkey is an AI gateway: one API that sends an app's requests to many AI model providers, with logs of every request, budgets and rate limits, fallbacks, guardrails and prompt management on top. In 2026 Palo Alto Networks bought Portkey, and its website now presents it as Prisma AIRS AI Gateway, generally available for enterprises, with no public price list.

Teams look for a Portkey alternative when they want a gateway they run and control themselves, when a vendor change makes them reconsider where their prompts and keys flow, or when they want team keys and budgets without an enterprise contract. Self-hosted Otari, made by Mozilla.ai, gives every app and coding tool one address, keeps provider keys on your server, and gives each person or app its own key and budget. It has no prompt library and no vendor support.
