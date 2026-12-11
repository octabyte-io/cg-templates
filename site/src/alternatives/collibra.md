---
apps:
  openmetadata:
    fit: "Covers the catalogue and the basics of governance: search across tables and dashboards, owners and tiers, a glossary with approval, PII tags, roles, policies, review tasks and lineage. Its governance workflows are lighter than Collibra's, there is no import from Collibra, and in this template connectors run from a command-line tool rather than on a schedule."
    import: no
moving: |
  OpenMetadata cannot import from Collibra, so you load your sources into it directly. If you can export your business glossary to a spreadsheet, reshape it to OpenMetadata's glossary CSV format and import it.
  Sign in as admin@open-metadata.org with the password Cloudgate created, add your team under Settings, Users, and create a bot token under Settings, Bots. Then run OpenMetadata's metadata command-line tool on your own machine or in CI to load each source, such as Snowflake, BigQuery, PostgreSQL, dbt, Looker or Power BI, and run it again on a schedule of your own, because this template does not include the scheduler. Then give each important table an owner, a tier and a description, starting with the ones people use most.
faq:
  - q: "Can OpenMetadata handle data governance like Collibra?"
    a: "For the basics, yes: glossary terms with approval, owners, tiers, PII tags, roles, policies and review tasks. Collibra goes further, with governance workflows built for regulated industries."
  - q: "Can I import my Collibra glossary?"
    a: "Not directly. OpenMetadata imports glossary terms from a CSV file in its own format, so export your terms and reshape them to match."
  - q: "Is OpenMetadata open source?"
    a: "Mostly. Its core is open source under Apache-2.0, but its ingestion tools and some modules use the Collate Community License, which allows self-hosting for your own company and forbids only offering it as a competing hosted service."
cost: "Yes, OpenMetadata is free to self-host, with no limit on users or data assets, and you pay only for your server, a large one with about 4 GB of memory. Collate, the company behind it, sells a paid hosted version with AI features."
developer: "Someone technical, yes. Cloudgate installs OpenMetadata and gives it a secure web address, but loading metadata from your databases and BI tools means running its command-line tool with a bot token, on a schedule you set up yourself. After that, anyone on the team searches, documents and owns data in the browser."
---

Collibra is an enterprise data governance and catalogue platform, known for governance workflows in regulated industries.

Data teams look for an alternative when they need a searchable catalogue with owners, a glossary and lineage more than a full governance programme, or want it on their own server without an enterprise licence. OpenMetadata covers those jobs, with no limit on users or data assets.
