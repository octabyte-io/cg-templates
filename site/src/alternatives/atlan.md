---
apps:
  openmetadata:
    fit: "Covers Atlan's core jobs on your own server: search across tables, dashboards and pipelines, descriptions and owners, a glossary with approvals, PII tags, table and column lineage, and data-quality tests with incidents. It lacks Atlan's AI and automation, some of which come in Collate, the paid hosted version, and in this template connectors run from a command-line tool rather than on a schedule."
    import: no
moving: |
  OpenMetadata cannot import from Atlan, so you rebuild the catalogue from your sources rather than from Atlan.
  Sign in as admin@open-metadata.org with the password Cloudgate created, add your team under Settings, Users, and create a bot token under Settings, Bots. Then run OpenMetadata's metadata command-line tool on your own machine or in CI to load each source, such as Snowflake, BigQuery, PostgreSQL, dbt, Looker or Power BI, and run it again on a schedule of your own, because this template does not include the scheduler. Glossary terms can come in from a CSV file in OpenMetadata's format. Then give each important table an owner, a tier and a description, starting with the ones people use most.
faq:
  - q: "Is OpenMetadata open source?"
    a: "Mostly. Its core is open source under Apache-2.0, but its ingestion tools and some modules use the Collate Community License, which allows self-hosting for your own company and forbids only offering it as a competing hosted service."
  - q: "Does OpenMetadata have AI features like Atlan?"
    a: "Some. Its built-in MCP server lets AI assistants such as Claude, Cursor or VS Code search your catalogue and read lineage with a token you issue. AI agents for documentation, data quality and tiering, and automated PII classification, are in Collate, the paid hosted version."
  - q: "Can OpenMetadata connect to my warehouse and BI tools?"
    a: "Yes. It has connectors for over 130 sources, including Snowflake, BigQuery, Redshift, Databricks, dbt, Looker, Tableau and Power BI. In this template you run them with its command-line tool and a bot token, since the scheduler is not included."
cost: "Yes, OpenMetadata is free to self-host, with no limit on users or data assets, and you pay only for your server, a large one with about 4 GB of memory. Collate, the company behind it, sells a paid hosted version with AI features."
developer: "Someone technical, yes. Cloudgate installs OpenMetadata and gives it a secure web address, but loading metadata from your databases and BI tools means running its command-line tool with a bot token, on a schedule you set up yourself. After that, anyone on the team searches, documents and owns data in the browser."
---

Atlan is a hosted data catalogue and governance platform. It lists a company's tables, dashboards and pipelines with lineage, a glossary and owners, and adds automation and AI on top.

Data teams look for an alternative when they want the catalogue, which describes every data system they run, on their own server, or want to start with a full catalogue before paying for a platform. OpenMetadata covers discovery, glossary, lineage, data quality and governance on your own server, with no limit on users.
