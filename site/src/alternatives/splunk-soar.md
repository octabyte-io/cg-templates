---
apps:
  tracecat:
    fit: "Covers Splunk SOAR's main jobs: playbooks rebuilt as workflows with conditions, loops and Python or Bash scripts that act on your security tools, case management with status, priority, severity, assignee, comments and attachments, and AI agents that triage alerts and write a verdict and timeline into the case, with over 100 ready-made connectors. Splunk SOAR has a far larger app catalogue, ties in with Splunk's own security products and comes with vendor support; Tracecat's free edition has one workspace and no API keys, and it needs a server with at least 8 cores and 16 GB of memory."
    import: no
moving: |
  Tracecat cannot import Splunk SOAR playbooks, so you rebuild them. Sign up with the admin email you gave at setup and a password of at least 12 characters, then add an AI provider key and the logins for the security tools you connect, such as CrowdStrike, SentinelOne or VirusTotal. Rebuild your most-used playbooks first as Tracecat workflows, started by a webhook from your alerting tool or on a schedule, and set up agents with the tools they may use, marking risky actions such as isolating a host as needing approval. Run both side by side on the same alerts until the results match. Tracecat's team also offers paid migration help.
faq:
  - q: "Can I import my Splunk SOAR playbooks into Tracecat?"
    a: "No. There is no automatic import, so playbooks are rebuilt as Tracecat workflows. Tracecat's team says it has done full migrations from Splunk SOAR and offers that as a paid service."
  - q: "Does Tracecat work with Splunk?"
    a: "Tracecat workflows start from webhooks and call tools through connectors, scripts and HTTP requests, so Splunk can send alerts to a Tracecat webhook and workflows can call Splunk's API. Check Tracecat's connector list for a ready-made Splunk action before you plan around it."
  - q: "Is Tracecat built for AI agents like newer SOAR tools?"
    a: "Yes. Agents get instructions and a set of tools, investigate a case and write up their verdict, timeline and indicators, using the AI model you choose, and each tool can be set to ask a person before it runs."
---

Splunk SOAR, formerly Splunk Phantom, is Splunk's security orchestration, automation and response product. Security teams use it to run playbooks that enrich alerts, call their security tools and contain threats, and to work incidents as cases. It runs in Splunk's cloud or on your own servers, and its paid licences are priced through Splunk's sales team.

Teams look for a Splunk SOAR alternative when the licence cost is hard to justify for a small team, when they want AI agents to do first-line triage, or when they want automation they can run and change freely. Self-hosted Tracecat runs workflows, cases and AI agents on your own server, with no limit on workflows or runs in its free edition. Playbooks have to be rebuilt, its connector catalogue is smaller, and the free edition comes without vendor support.
