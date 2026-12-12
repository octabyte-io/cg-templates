---
apps:
  tracecat:
    fit: "Covers Cortex XSOAR's main jobs: playbooks rebuilt as workflows with conditions, loops and Python or Bash scripts that act on your security tools, case management with status, priority, severity, assignee, comments and attachments, tables for lookups and indicators, and AI agents that triage alerts and write a verdict and timeline into the case, with over 100 ready-made connectors. Cortex XSOAR has a far larger content marketplace, threat intelligence management and vendor support; Tracecat's free edition has one workspace and no API keys, and it needs a server with at least 8 cores and 16 GB of memory."
    import: no
moving: |
  Tracecat cannot import Cortex XSOAR playbooks or content packs, so you rebuild them. Sign up with the admin email you gave at setup and a password of at least 12 characters, then add an AI provider key and the logins for the security tools you connect, such as CrowdStrike, SentinelOne or VirusTotal. Rebuild your most-used playbooks first as Tracecat workflows, started by a webhook from your alerting tool or on a schedule, and set up agents with the tools they may use, marking risky actions such as isolating a host as needing approval. Run both side by side on the same alerts until the results match. Tracecat's team also offers paid migration help.
faq:
  - q: "Is there still a free Cortex XSOAR Community Edition?"
    a: "No. Palo Alto Networks ended Cortex XSOAR Community Edition on 15 August 2024, and Cortex XSOAR now needs a yearly licence per user. Tracecat's free edition has no per-user fee."
  - q: "Can I import my Cortex XSOAR playbooks into Tracecat?"
    a: "No. There is no automatic import, so playbooks are rebuilt as Tracecat workflows. Tracecat's team says it has done full migrations from XSOAR and offers that as a paid service."
  - q: "Does Tracecat have threat intelligence management like XSOAR?"
    a: "Not as a separate module. Tracecat stores indicators and other lookup data in its tables and enriches alerts through connectors such as VirusTotal, while Palo Alto Networks offers threat intelligence management for Cortex XSOAR."
---

Cortex XSOAR is Palo Alto Networks' security orchestration, automation and response platform. Security teams use it to run playbooks across their security tools, work incidents as cases and manage threat intelligence, with a large marketplace of ready-made content. It is licensed per user each year, and its free Community Edition reached end of life on 15 August 2024.

Teams look for a Cortex XSOAR alternative when per-user licences are more than a small team can justify, when they lost the free Community Edition, or when they want AI agents doing first-line triage on a model they choose. Self-hosted Tracecat runs workflows, cases and AI agents on your own server, with no per-user fee and no limit on workflows or runs in its free edition. Playbooks have to be rebuilt, its connector catalogue is smaller, and the free edition comes without vendor support.
