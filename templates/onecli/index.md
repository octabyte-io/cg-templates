---
tagline: Self-hosted OneCLI keeps API keys away from your AI agents.
category: security
alternativeTo: [composio]
ease: some-setup
easeNote: Open the address straight after setup and create your account, which becomes the owner; then add your API keys as services and start an agent session.
license: Apache-2.0
goodFor: Developers running AI coding agents who want their API keys kept out of the agent, with approval for risky actions
features:
  - title: One vault for your agents' keys
    text: Store API keys, AI model keys and connected apps as services; values are encrypted and never shown again, not even to you.
  - title: Agents never hold the key
    text: The agent calls the service as usual through OneCLI, which adds the right key on the way out and only sends it to the site it was made for.
  - title: Sessions with an end date
    text: Start an agent session for just the services one agent needs, from the dashboard or the command line, and it stops working when it ends.
  - title: Approve risky actions
    text: Set each action to always allowed, needs approval or never, and a person approves or refuses an action while the agent waits.
  - title: See what every agent did
    text: An activity list shows the requests made with each key and who started each session.
  - title: Works with the agents you use
    text: Claude Code, Codex, Cursor, OpenCode, Hermes, OpenClaw or your own agent, with a command line tool, an API and Node.js and Python SDKs.
switching:
  gain:
    - Free and open source, with no fee per request
    - Your keys and every request log stay on your own server
    - Agents never see the raw key, so a leaked prompt or log doesn't leak it
    - Works with any web API, not only a list of supported tools
  different:
    - A self-hosted OneCLI has one person; members, shared vaults and SSO are only in the hosted OneCLI Cloud
    - It isn't a general secrets manager for your apps, like Doppler
    - Each connected app such as GitHub or Gmail needs your own OAuth app set up first
    - Agents must send their calls through OneCLI's address, which takes a little setup per agent
faq:
  - q: Is OneCLI free?
    a: "Yes, OneCLI is free and open source under the Apache-2.0 licence, and everything in its repository is included when you host it yourself. A self-hosted OneCLI is for one person: members, roles, vaults shared with chosen people and single sign-on are only in OneCLI Cloud, its hosted service."
  - q: How do I sign in to OneCLI the first time?
    a: Open OneCLI's address right after setup and create your account with your name, email and a password. The first person to sign up owns the install, and every later sign-up is refused, so do it before you share the address. OneCLI then makes your first vault.
  - q: How do my AI agents use OneCLI?
    a: "Through OneCLI's web address. You start an agent session for the services the agent needs, and the agent sends its API calls to the address's /gw/ path with its session token; OneCLI adds the real key and passes the call on. In this template OneCLI's separate proxy port isn't published, so agent setups that rely on a proxy setting won't reach it."
  - q: Which AI agents work with OneCLI?
    a: Claude Code, Codex, Cursor, OpenCode, Hermes and OpenClaw are supported, as is your own agent through the API or the Node.js and Python SDKs. The dashboard gives you a prompt to paste into a coding agent with your install's address.
  - q: Is OneCLI a good alternative to Composio?
    a: Yes, if you want to self-host the part that holds your agents' credentials. Composio is a hosted service that handles sign-ins and tool calls for agents; OneCLI runs on your server, works with any web API by adding the key to the call, and asks for approval on risky actions. It is for one person when self-hosted and has no ready-made tool library.
  - q: What server size do I need for OneCLI?
    a: A small server is enough. OneCLI uses about 340 MB of memory when idle for its dashboard, API, gateway and PostgreSQL database.
  - q: How do I back up self-hosted OneCLI?
    a: "Back up OneCLI's volumes: onecli-db-data, its PostgreSQL database with your vaults, encrypted keys, sessions and activity, and onecli-data, the gateway's data including the certificate agents trust. Keep the SECRET_ENCRYPTION_KEY variable too: without it the stored keys can't be read. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together. [How backups work for apps you run with Cloudgate](/guides/backup-and-restore/) has the steps, and Cloudgate's user guide explains [backing up a whole stack](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)."
screenshots:
  - src: screenshots/services.webp
    alt: "OneCLI's Services page for Lena's vault, listing Anthropic and OpenAI model keys and Linear, Postmark, Sentry and Stripe API keys, each with the site it works on and a Manage link, plus an Add service button and a sidebar with Overview, Agent sessions, Services, Identities, Activity and Usage"
    caption: "Services: every key your agents may use, and the site each one is for."
  - src: screenshots/agent-sessions.webp
    alt: "OneCLI's Agent sessions page with four live sessions, weekly-report on Claude Code, support-triage on Hermes, a Codex session and release-bot on Claude Code, each with six services, when it was last used and that it ends in 59 minutes"
    caption: "Agent sessions: which agents can use which keys, and until when."
  - src: screenshots/service-detail.webp
    alt: "The Stripe service in OneCLI, marked API key, Always allowed, with the masked value labelled Never sent to agents, the site api.stripe.com, how the key is sent, the vault, who added it, the agent sessions that use it and an Allow over plain HTTP switch turned off"
    caption: "One service: the key stays hidden and only goes to Stripe."
---

OneCLI is a free, open-source, self-hosted vault for the API keys your AI agents use: the agent calls services as usual, and OneCLI adds the real key on the way out, so the agent never holds it. It is a self-hosted alternative to hosted agent sign-in services such as [Composio](/alternatives/composio/), for any web API.

You add API keys, AI model keys and connected apps such as GitHub, Gmail, Notion or Linear to a vault, then start an agent session for the few services one agent needs. Each action can be allowed, need a person's approval or be blocked, and every request is listed. A developer could, for example, let Claude Code read Sentry errors and open Linear issues freely, but have it wait for a click before it sends anything through Stripe.

A self-hosted OneCLI is for one person; teams who share vaults use OneCLI Cloud. It works with Claude Code, Codex, Cursor, OpenCode and your own agents. For general app secrets rather than agents, see [Infisical](/templates/infisical/).

Cloudgate installs OneCLI on a server Cloudgate provides or one you connect, with a secure web address. Agents reach OneCLI through that address; its separate proxy port isn't published in this template. Create your account straight after setup, because the first person to sign up owns it.
