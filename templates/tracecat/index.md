---
tagline: Self-hosted security automation for alerts, cases and AI agents.
category: security
alternativeTo: [tines, splunk-soar, cortex-xsoar, torq]
ease: some-setup
easeNote: You create the admin account with the email you gave at setup, then add an AI provider key and the logins for the security tools you want Tracecat to use.
license: AGPL-3.0-only
goodFor: Small security teams and MSSPs automating alert triage and incident response
features:
  - title: Automate your playbooks
    text: Build workflows step by step, with conditions, loops and scripts, and start them from a webhook or on a schedule.
  - title: Manage cases
    text: Track every alert and incident with status, priority, severity, assignee, tags, comments and attachments.
  - title: Let AI agents triage alerts
    text: Give an agent instructions and tools, and it investigates a case and writes up its verdict, timeline and indicators.
  - title: Approve risky actions first
    text: Mark a tool as needing approval, so an agent asks before it isolates a host or suspends a user.
  - title: Connect your security tools
    text: Use over 100 ready-made connectors and hosted MCP servers for tools such as CrowdStrike, SentinelOne and VirusTotal.
  - title: Keep lookup data in tables
    text: Store and query lists such as known entities, observations and allow lists inside Tracecat.
  - title: Build from your AI assistant
    text: Connect Claude Code, Codex or Copilot to Tracecat and ask it to create and run workflows for you.
switching:
  gain:
    - No licence fee, with unlimited workflows, agents, cases and runs in the free edition
    - Alerts, cases and the logins to your security tools stay on your own server
    - You choose the AI model, from OpenAI or Anthropic to a model you run yourself
    - Single sign-on and audit logs are in the free edition
  different:
    - The free edition has one workspace and built-in roles; Git sync, Slack and Teams, API keys and custom roles are paid
    - No vendor support with the free edition, only the community on Discord and GitHub
    - Playbooks don't import automatically; you rebuild them or pay Tracecat's team to migrate them
    - It needs a large server, with at least 8 cores and 16 GB of memory
faq:
  - q: Is Tracecat free?
    a: Yes, Tracecat's core is free and open source under the AGPL-3.0 licence, with unlimited workflows, agents, cases and runs when you host it yourself. Its paid Team and Enterprise editions add extra workspaces, custom roles, API keys, Git sync and Slack and Teams channels.
  - q: Is Tracecat a good alternative to Tines or Splunk SOAR?
    a: Yes, for a team that wants to run its security automation on its own server. Tracecat covers workflows, case management and AI agents that triage alerts, though the commercial tools come with vendor support, and Tracecat's free edition leaves out features such as extra workspaces, Git sync and Slack channels.
  - q: How do I sign in to Tracecat the first time?
    a: There is no default login. Open your Tracecat address, go to the sign-up page and register with the exact admin email you gave at setup and a password of at least 12 characters. That account becomes the superadmin and owner of the organization; nobody else can register first.
  - q: Can I move my playbooks from Splunk SOAR or Cortex XSOAR to Tracecat?
    a: Not automatically; Tracecat has no import tool for other SOARs, so you rebuild your playbooks as Tracecat workflows and agents. Tracecat's own team offers migrations from XSOAR, Splunk SOAR, Torq and Google SecOps SOAR as a paid service.
  - q: Which AI models can Tracecat's agents use?
    a: Tracecat's agents use the AI provider you choose, such as OpenAI or Anthropic, or a model you run yourself with Ollama. Add the provider's key in Tracecat after setup; agents don't work until you do.
  - q: What server size do I need for Tracecat?
    a: Tracecat's smallest recommended setup is 8 CPU cores and 16 GB of memory, for a team of up to about 10 people, so Cloudgate asks for a server that size. Memory is usually what runs out first.
  - q: How do I back up self-hosted Tracecat?
    a: "Back up Tracecat's database volume (tracecat-db-data), which holds your workflows, agents, cases, tables and saved logins, its file storage volume (tracecat-minio-data) for attachments, and the workflow history volume (tracecat-temporal-db-data), and keep a copy of the DB_ENCRYPTION_KEY variable: without it, a restored copy can't read your saved logins. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/cases.webp
    alt: "The Tracecat Cases list, with 20 security cases grouped by status; the New group is open, showing cases such as Linux UID 0 user created and Suspicious process spawned from macro document with their priority and severity badges, filters for status, priority, severity, assignee and tags, and a sidebar with Workflows, Cases, Agents, Tables, Integrations and Inbox"
    caption: "The case list: every alert and incident, grouped by status."
    credit:
      text: "Tracecat · AGPL-3.0"
      url: https://github.com/TracecatHQ/tracecat/blob/1.5.2/img/readme/cases.gif
  - src: screenshots/case-verdict.webp
    alt: "A Tracecat case, Linux UID 0 user created, marked New, High priority and Critical severity, with an agent-written verdict table (true positive, high confidence), an executive summary and a timeline of events with MITRE ATT&CK tactics"
    caption: "A case after an AI agent investigated it, with its verdict, summary and timeline."
    credit:
      text: "Tracecat · AGPL-3.0"
      url: https://github.com/TracecatHQ/tracecat/blob/1.5.2/img/readme/cases.gif
  - src: screenshots/workflow-builder.webp
    alt: "The Tracecat workflow builder showing an Investigate Case workflow as a graph of connected steps, including an AI agent step, with the workflow's name, environment, timeout and input fields in a side panel"
    caption: "The workflow builder, where each step of a playbook is a box on the canvas."
    credit:
      text: "Tracecat · AGPL-3.0"
      url: https://github.com/TracecatHQ/tracecat/blob/1.5.2/img/readme/workflows.gif
  - src: screenshots/agent-builder.webp
    alt: "A Tracecat agent named SOC Tier-1 Analyst, with its written instructions for investigation, verdict and response, an Anthropic Claude model selected, and ten tools from Cases, CrowdStrike, SentinelOne and VirusTotal, one of them set to ask for approval"
    caption: "An AI agent's instructions, model and tools, with approval required for sensitive lookups."
    credit:
      text: "Tracecat · AGPL-3.0"
      url: https://github.com/TracecatHQ/tracecat/blob/1.5.2/img/readme/agents.gif
---

Self-hosted Tracecat is an open-source security automation platform (SOAR) that runs your alert triage and incident response on your own server, as an alternative to Tines, Splunk SOAR and Cortex XSOAR. It brings together workflows that act on your security tools, case management for alerts and incidents, and AI agents that investigate cases.

A workflow can take an alert from a webhook, look up its indicators, open a case and tag it, and an agent can read the case and write up a verdict with the evidence behind it. A small managed security provider, for example, could let an agent triage every new phishing report overnight, then have an analyst review only the cases it marks as real, and approve any step that blocks a user.

Tracecat connects to tools such as CrowdStrike, SentinelOne and VirusTotal through ready-made connectors and MCP servers, and its agents use the AI provider you pick. It works in a web browser; there are no phone apps.

Cloudgate installs Tracecat on a server Cloudgate provides or one you connect and gives it a secure web address. Sign up with the admin email you gave at setup to become the superadmin. Tracecat needs a large server, and in this setup its scripts don't run in a sandbox, so run only code you trust.
