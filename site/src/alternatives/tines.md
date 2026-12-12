---
apps:
  tracecat:
    fit: "Covers Tines' main job for security teams: workflows built step by step with conditions, loops and scripts, started by webhooks or schedules, plus case management for alerts and incidents and AI agents that triage alerts and ask before risky actions, with over 100 ready-made connectors and hosted MCP servers. Tines has a larger integration catalogue and vendor support; Tracecat's free edition has no limit on workflows, agents, cases or runs, while extra workspaces, API keys, Git sync and Slack and Teams channels are paid. It needs a large server with at least 8 cores and 16 GB of memory."
    import: no
moving: |
  Tracecat cannot import Tines stories, so you rebuild them. Sign up with the admin email you gave at setup and a password of at least 12 characters, then add an AI provider key and the logins for the security tools you connect, such as CrowdStrike, SentinelOne or VirusTotal. Rebuild your most-used stories first as Tracecat workflows, started by a webhook from your alerting tool or on a schedule, and set up agents with the tools they may use, marking risky actions such as isolating a host as needing approval. Run both side by side on the same alerts until the results match. Tracecat's team also offers paid migration help.
faq:
  - q: "Is Tracecat as easy to build workflows in as Tines?"
    a: "Close. Both build workflows step by step in the browser, and Tracecat also lets you write steps as Python or Bash scripts, define workflows in YAML, or ask Claude Code, Codex or Copilot to build them through Tracecat's MCP server. Tines has more ready-made integrations."
  - q: "Can Tines be self-hosted?"
    a: "Tines says flexible deployment and hosting options are available on its paid editions, arranged with its sales team; its free edition is hosted. Tracecat's free edition self-hosts on your own server with Docker Compose."
  - q: "Which AI models do Tracecat's agents use?"
    a: "The one you choose. You add a key for OpenAI or Anthropic, or point Tracecat at a model you run yourself, and agents use it to triage alerts and write up cases."
---

Tines is a hosted platform for building automated workflows, used mostly by security teams to handle alerts, enrich them with threat intelligence, open tickets and respond to incidents, with AI agents and case management alongside. When we checked its pricing page in December 2026, the free edition allowed 3 live workflows with a one-time $50 AI allowance, and paid editions with unlimited workflows were priced on request.

Teams look for a Tines alternative when they need more than a few live workflows without a sales contract, want alerts, cases and the logins to their security tools kept on their own server, or want to choose their own AI model. Self-hosted Tracecat runs the same kind of security workflows, cases and AI agents on your server with no limit on workflows or runs in its free edition. It has fewer ready-made integrations, no vendor support on the free edition, and needs a large server.
