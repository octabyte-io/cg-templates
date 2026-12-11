---
apps:
  openmetadata:
    fit: "Covers the core of a data catalogue: search across tables, dashboards and pipelines, descriptions, owners and tiers, a glossary with approvals, PII tags, lineage and data-quality tests. It can send metadata into Alation through its Alation Sink connector but cannot import from Alation, and in this template connectors run from a command-line tool rather than on a schedule."
    import: no
moving: |
  OpenMetadata cannot import from Alation, so you load your sources into it directly. If you keep Alation running for a while, OpenMetadata's Alation Sink connector can send metadata from OpenMetadata into Alation; nothing comes the other way.
  Sign in as admin@open-metadata.org with the password Cloudgate created, add your team under Settings, Users, and create a bot token under Settings, Bots. Then run OpenMetadata's metadata command-line tool on your own machine or in CI to load each source, such as Snowflake, BigQuery, PostgreSQL, dbt, Looker or Power BI, and run it again on a schedule of your own, because this template does not include the scheduler. Glossary terms can come in from a CSV file in OpenMetadata's format. Then give each important table an owner, a tier and a description, starting with the ones people use most.
faq:
  - q: "Can OpenMetadata import from Alation?"
    a: "No. Its Alation Sink connector sends metadata from OpenMetadata into Alation, not the other way, so you connect OpenMetadata to your databases and BI tools directly."
  - q: "Is OpenMetadata open source?"
    a: "Mostly. Its core is open source under Apache-2.0, but its ingestion tools and some modules use the Collate Community License, which allows self-hosting for your own company and forbids only offering it as a competing hosted service."
  - q: "What does OpenMetadata need to run?"
    a: "A large server. This template, without the scheduler, uses about 2.4 GB of memory when idle and runs on a 4 GB server; OpenMetadata's full setup with its scheduler asks for 4 CPUs and 6 GB."
cost: "Yes, OpenMetadata is free to self-host, with no limit on users or data assets, and you pay only for your server, a large one with about 4 GB of memory. Collate, the company behind it, sells a paid hosted version with AI features."
developer: "Someone technical, yes. Cloudgate installs OpenMetadata and gives it a secure web address, but loading metadata from your databases and BI tools means running its command-line tool with a bot token, on a schedule you set up yourself. After that, anyone on the team searches, documents and owns data in the browser."
---

Alation is an enterprise data catalogue: it helps people across a company find data, understand what it means and know whether to trust it, with search, a glossary, stewardship and lineage.

Data teams look for an alternative when they want a catalogue on their own server without an enterprise licence, or want to start small and grow. OpenMetadata does the same core jobs, with no limit on users or data assets.
