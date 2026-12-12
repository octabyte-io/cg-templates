---
apps:
  onecli:
    fit: "Covers the credentials side of Composio: your API keys and about 75 app logins by OAuth, such as GitHub, Gmail, Notion and Linear, stay encrypted in a vault, and OneCLI's gateway adds the right one to each request so the agent never holds it, with per-tool rules that allow, block or wait for your approval. It has no catalogue of ready-made tools for agents, each OAuth app needs your own developer credentials when self-hosted, and a self-hosted install is for one person."
    import: no
moving: |
  Nothing moves across from Composio, and the two work differently: Composio gives agents ready-made tools, while OneCLI lets your agents call each app's own API and adds the login on the way out. Open OneCLI's address right after setup and create your account, which becomes the owner. Add each API key your agents use as a service, and for apps that sign in with OAuth, create the developer app with that provider and add it in Settings before connecting your account. Then start an agent session for the services an agent needs, set which actions need your approval, and point the agent, such as Claude Code or Codex, at OneCLI's address with its session token.
faq:
  - q: "Does OneCLI have ready-made tools like Composio?"
    a: "No. OneCLI does not give agents a tool library; the agent calls each app's API itself, or uses an MCP server or CLI you add, and OneCLI adds the key or login to the request. Many coding agents already know common APIs such as GitHub's."
  - q: "Can a team share one self-hosted OneCLI?"
    a: "No. A self-hosted OneCLI has one owner, and later sign-ups are refused. Members, roles, shared vaults and single sign-on are only in OneCLI Cloud, its hosted service."
  - q: "Can I self-host Composio?"
    a: "Only on its Enterprise plan, which is priced on request and includes running it in your own cloud. OneCLI is free to self-host under the Apache 2.0 licence."
---

Composio is a hosted platform that connects AI agents to over 2,000 apps: it gives agents ready-made tools for services such as Gmail, Slack and GitHub, handles the sign-in to each user's accounts, and stores those credentials away from the agent. When we checked its pricing page in December 2026, the free plan covered up to 3 members and 10,000 tool calls a month, a per-seat Standard plan was listed as coming soon, and self-hosting was part of the Enterprise plan only.

Developers look for a Composio alternative when they want their agents' keys and logins on their own server, or want no per-call fee. Self-hosted OneCLI does the credentials part of that job: keys stay in its vault, its gateway adds them to each API call, and risky actions wait for your approval. It is narrower than Composio, with no tool library, and suits one developer running coding agents rather than a product that connects its users' accounts.
