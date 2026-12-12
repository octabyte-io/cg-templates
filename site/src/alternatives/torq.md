---
apps:
  tracecat:
    fit: "Covers the same ground as Torq's AI SOC platform: AI agents that triage and investigate alerts and write a verdict, timeline and indicators into a case, case management, and workflows that act on your security tools, with over 100 ready-made connectors and hosted MCP servers. Agents use the AI model you choose and can be made to ask before risky actions. Torq is hosted, with a larger set of integrations and vendor support; Tracecat's free edition has one workspace and no API keys, and it needs a server with at least 8 cores and 16 GB of memory."
    import: no
moving: |
  Tracecat cannot import Torq workflows, so you rebuild them. Sign up with the admin email you gave at setup and a password of at least 12 characters, then add an AI provider key and the logins for the security tools you connect, such as CrowdStrike, SentinelOne or VirusTotal. Rebuild your most-used workflows first as Tracecat workflows, started by a webhook from your alerting tool or on a schedule, and set up agents with the tools they may use, marking risky actions such as isolating a host as needing approval. Run both side by side on the same alerts until the results match. Tracecat's team also offers paid migration help.
faq:
  - q: "Can I import my Torq workflows into Tracecat?"
    a: "No. There is no automatic import, so workflows are rebuilt in Tracecat. Tracecat's team says it has done full migrations from Torq and offers that as a paid service."
  - q: "Does Tracecat have AI agents for the SOC like Torq?"
    a: "Yes. Tracecat agents get instructions and a set of tools, investigate a case and write up their verdict, timeline and indicators, using the AI model you choose, from OpenAI or Anthropic to a model you run yourself."
  - q: "Can Torq be self-hosted?"
    a: "Torq presents its platform as a hosted service and doesn't describe a self-hosted edition on its website. Tracecat's free edition runs on your own server with Docker Compose."
---

Torq is a hosted AI SOC platform for security teams: AI agents triage, investigate and respond to alerts, alongside case management and workflow automation across security tools. It is sold through demos and quotes, with no prices on its website.

Teams look for a Torq alternative when they want to see the price before they commit, want alerts, cases and the logins to their security tools kept on their own server, or want to pick the AI model their agents use. Self-hosted Tracecat runs AI agents, cases and security workflows on your own server, with no limit on workflows or runs in its free edition. It has fewer ready-made integrations, no vendor support on the free edition, and needs a large server.
