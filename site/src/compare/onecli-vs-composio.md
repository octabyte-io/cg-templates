---
app: onecli
vs: composio
vsUrl: https://composio.dev
title: "OneCLI vs Composio: price, hosting, agent tools"
description: "OneCLI vs Composio: OneCLI is a free, self-hosted vault for your AI agents' keys; Composio is a hosted tool platform. Compare price, apps, hosting and teams."
lede: "OneCLI or Composio comes down to what your agents need: OneCLI is a free, open-source vault on your own server that adds API keys to your agents' requests so they never hold them, while Composio is a hosted service that gives agents ready-made tools for over 2,000 apps and handles each user's sign-in. OneCLI suits one developer running coding agents. Composio suits teams building products that connect their users' accounts."
checked: 2026-12
glance:
  - label: Price
    app: "Free and open source; you pay only for the server"
    vs: "Free for up to 3 members and 10,000 tool calls a month; Standard $18 per seat a month (coming soon); Enterprise custom"
  - label: Hosting
    app: "On your own server; OneCLI also runs a hosted OneCLI Cloud"
    vs: "Composio's cloud; your own cloud, private VPC or self-hosted only on Enterprise"
  - label: Source code
    app: "Open source, Apache-2.0, whole repository"
    vs: "Hosted platform is proprietary; the SDKs and CLI are MIT"
  - label: What it does
    app: "Keeps keys in a vault and adds them to each API call through its gateway"
    vs: "Gives agents ready-made tools and handles auth, per-user sessions and triggers"
  - label: Apps
    app: "Any web API by key, plus about 75 apps by OAuth, each needing your own OAuth app"
    vs: "Over 2,000 apps, with Composio-managed sign-in for its managed toolkits"
  - label: Credentials
    app: "Encrypted with AES-256-GCM, never returned by any API, added to each request by the gateway"
    vs: "Held by Composio, which calls the app for the agent; SOC 2 Type II compliant"
  - label: Teams
    app: "One person when self-hosted; members, shared vaults and SSO are in OneCLI Cloud"
    vs: "Up to 3 members free; whole team and SSO on Standard and Enterprise"
  - label: Works with
    app: "Claude Code, Codex, Cursor, OpenCode, Hermes, OpenClaw; CLI, REST API, Node.js and Python SDKs"
    vs: "Python and TypeScript SDKs, a hosted MCP endpoint, adapters for OpenAI, Anthropic, Vercel AI SDK and more"
chooseApp:
  - "You want your agents' API keys and app logins on your own server, with no per-call fee."
  - "You run coding agents such as Claude Code or Codex and want them to use your keys without ever seeing them."
  - "You want a person to approve risky actions, such as a payment call, before they go out."
  - "Your agents call web APIs that no tool catalogue covers: OneCLI adds a key to any HTTP API."
  - "You need an open-source licence (Apache-2.0) you can read and audit."
chooseVs:
  - "You want ready-made tools: Composio gives agents toolkits for over 2,000 apps, so they don't call each API themselves."
  - "You are building a product whose users connect their own accounts: Composio handles per-user sign-in with managed OAuth apps."
  - "A team works together: Composio's free plan has up to 3 members, while a self-hosted OneCLI has one."
  - "You want triggers, a hosted MCP endpoint and framework adapters ready to use."
  - "You want a managed service, with dedicated Slack support and SLAs on Enterprise, instead of running a server."
moving: "Nothing moves across from Composio to OneCLI, and the two work differently: Composio gives agents ready-made tools, while OneCLI lets agents call each app's own API and adds the key or login on the way out. Open OneCLI's address right after setup and create your account, which becomes the owner. Add each API key your agents use as a service. For apps that sign in with OAuth, such as GitHub or Gmail, create a developer app with that provider, add it in OneCLI's Settings and connect your account again. Then start an agent session for the services an agent needs, set which actions need approval, and point the agent at OneCLI's address with its session token. Composio tool calls in your code need rewriting as direct API calls, an MCP server or a CLI the agent uses."
faq:
  - q: Is OneCLI better than Composio?
    a: "OneCLI is better than Composio for a developer who wants agents' keys kept on their own server, out of the agent, with approval for risky actions and no per-call fee. Composio is better for teams that want ready-made tools for over 2,000 apps and per-user sign-in for a product's users."
  - q: Is OneCLI free?
    a: "Yes. OneCLI is free and open source under the Apache-2.0 licence, while Composio's free plan stops at 10,000 tool calls a month and 3 members. A self-hosted OneCLI is for one person. To run OneCLI you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: Can I self-host Composio?
    a: "Only on Composio's Enterprise plan, priced on request, which includes bring-your-own-cloud, private VPC or self-hosted deployment. OneCLI is free to self-host under the Apache-2.0 licence."
  - q: Does OneCLI have ready-made tools like Composio?
    a: "No. OneCLI has no tool catalogue; the agent calls each app's API itself, or uses an MCP server or CLI you add, and OneCLI adds the key to the request. Composio gives agents ready-made toolkits for its apps."
  - q: Can I import my Composio connections into OneCLI?
    a: "No. OneCLI has no Composio importer. You add your API keys to OneCLI as services and connect OAuth apps again, using your own developer app for each provider on a self-hosted OneCLI."
  - q: Can a team share a self-hosted OneCLI?
    a: "No. A self-hosted OneCLI has one owner and refuses later sign-ups; members, roles, shared vaults and single sign-on are only in OneCLI Cloud. Composio's free plan allows up to 3 members."
sources:
  - title: Composio pricing
    url: https://composio.dev/pricing
  - title: Composio
    url: https://composio.dev
  - title: Composio documentation
    url: https://docs.composio.dev/docs
  - title: Composio SDK repository
    url: https://github.com/ComposioHQ/composio
  - title: OneCLI repository and README
    url: https://github.com/onecli/onecli
  - title: OneCLI
    url: https://onecli.sh
---

### What OneCLI and Composio each do

Both keep an AI agent from holding the raw credentials it uses, but they do different jobs.

Composio is a hosted platform that connects agents to apps. It gives agents ready-made tools for over 2,000 apps, such as Gmail, Slack and GitHub, handles the sign-in to each user's accounts, and runs the calls for them. Its docs describe per-user sessions, a hosted MCP endpoint for clients such as Cursor or Claude Desktop, and triggers.

OneCLI is a vault and gateway. You store API keys, AI model keys and connected apps as services, start an agent session for the few services one agent needs, and the agent calls each API as usual through OneCLI, which adds the right key on the way out. A key only goes to the site it was made for.

### OneCLI and Composio pricing

As of December 2026, Composio's pricing page lists three plans, in US dollars:

- **Free**: $0, up to 3 members and 10,000 tool calls a month. Calls stop at 10,000.
- **Standard**: marked "coming soon", $18 per seat a month, with 10,000 tool calls per seat, then $0.005 per call, and single sign-on.
- **Enterprise**: custom pricing, with dedicated Slack support and SLAs, and bring-your-own-cloud or self-hosted deployment.

Some tools cost extra on every plan, such as Google Maps from $0.01 a call.

OneCLI is free under Apache-2.0, and everything in its repository is included when you host it. Your cost is the server; OneCLI uses about 340 MB of memory when idle. OneCLI Cloud, its hosted service, includes 5,000 credits a month free, one credit per request that gets a credential.

### Hosting and where your credentials live

Composio runs in its cloud unless you are on Enterprise. It says it is SOC 2 Type II compliant and that your model receives results without needing provider tokens.

OneCLI runs on your server, so keys and every request log stay with you. Values are encrypted with AES-256-GCM and no API returns them, not even to you. A vault can also fetch keys on demand from Bitwarden or 1Password. The trade-off is that you look after the server, its updates and its backups.

### Apps, tools and approvals

Composio's strength is breadth: ready-made toolkits, managed sign-in and adapters for OpenAI, Anthropic, Vercel AI SDK and other frameworks.

OneCLI works with any web API you have a key for, plus about 75 apps by OAuth, such as GitHub, Gmail, Notion and Linear. On a self-hosted OneCLI each OAuth app needs your own developer app first. Each tool can be always allowed, need approval or never allowed; with approval, the request waits up to 3 minutes for a person.

### Teams

Composio's free plan has up to 3 members, and Standard and Enterprise cover a whole team. A self-hosted OneCLI is for one person: the first sign-up owns it and later ones are refused. Members, roles, shared vaults and single sign-on are only in OneCLI Cloud.
