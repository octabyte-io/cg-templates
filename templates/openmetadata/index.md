---
tagline: A self-hosted data catalogue with lineage, glossary and data tests.
category: analytics
alternativeTo: [atlan, alation, collibra]
ease: some-setup
easeNote: You sign in as admin, add your team, then load your tables and dashboards with OpenMetadata's command-line tool or by hand, because this setup does not run connectors on a schedule.
license: Apache-2.0 AND Collate-Community-1.0
goodFor: Data teams that want one searchable catalogue of their tables and dashboards, with owners and lineage
features:
  - title: Find any table or dashboard
    text: Search and filter every table, dashboard, pipeline and report by name, owner, tag, tier or domain.
  - title: Say what the data means
    text: Give each table and column a description, an owning team and a tier, so people know what to trust.
  - title: Keep one business glossary
    text: Define terms such as net revenue or active customer once, approve them, and link them to the columns they describe.
  - title: See where data comes from
    text: A lineage graph shows which tables feed which reports, so you know what a change will break.
  - title: Mark sensitive data
    text: Tag columns that hold personal data, such as names and email addresses, and find every one in a search.
  - title: Track data quality
    text: Record tests such as "no empty emails" against tables and see passes, failures and open incidents on one dashboard.
  - title: Work together on the data
    text: Ask questions, assign tasks and post announcements on any table, with alerts by email, Slack, Teams or webhook.
  - title: Let AI assistants read the catalogue
    text: A built-in MCP server lets Claude, Cursor or VS Code search your catalogue and read lineage with a token you issue.
switching:
  gain:
    - No fee per user or per data asset, and your metadata stays on your server
    - Glossary, lineage, data quality and ownership in one app
    - An open API, SDKs and CSV import and export for everything you record
    - Connectors for more than 130 databases, BI tools and pipelines, run from the command line
  different:
    - It does not import from Atlan, Alation or Collibra; you load your sources again
    - This setup does not schedule connectors or data tests from the web app; you run them with the command-line tool
    - The AI agents, automatic personal-data tagging and anomaly detection are only in Collate, the paid hosted version
    - It needs a large server and someone on the data team to look after it
faq:
  - q: Is OpenMetadata free?
    a: Yes, OpenMetadata is free to self-host, with no limit on users or data assets. Most of its code is open source under Apache 2.0, while the ingestion tools and some modules use the Collate Community License, which only forbids offering it as a competing hosted service. Collate, the company behind it, sells a paid hosted version.
  - q: Is OpenMetadata a good alternative to Atlan, Alation or Collibra?
    a: Yes, for teams that need a searchable data catalogue with a glossary, lineage, ownership and data-quality results. OpenMetadata is less automated than those paid products and has no AI agents in the self-hosted version, and there is no import from them, so you connect your databases and BI tools again.
  - q: How do I sign in to OpenMetadata the first time?
    a: Sign in to OpenMetadata with the email admin@open-metadata.org and the password Cloudgate generated, shown on the stack's Variables page. Self sign-up is off, so the admin adds everyone else under Settings, then Users.
  - q: Can I connect Snowflake, PostgreSQL or dbt to self-hosted OpenMetadata?
    a: Yes, with OpenMetadata's command-line tool rather than from the web app. This setup leaves out the scheduler that runs connectors on a timer, so you install the openmetadata-ingestion tool on your own computer or build server, create a bot token under Settings, then Bots, and run the connector there to send tables, dashboards, lineage and test results in.
  - q: What server size does OpenMetadata need?
    a: OpenMetadata needs a large server with 4 GB of memory, because it runs the app, a PostgreSQL database and an Elasticsearch search engine, which together use about 2.4 GB when idle. The first start takes one to two minutes.
  - q: How do I back up self-hosted OpenMetadata?
    a: "Back up OpenMetadata's PostgreSQL volume (openmetadata-db-data), which holds the whole catalogue, glossary, lineage and test results, and its keys volume (openmetadata-keys), which holds the keys that sign sign-in tokens. The search volume (openmetadata-search-data) holds the search index. Keep a copy of the FERNET_KEY, DB_PASSWORD and JWT_KEY_ID variables. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back."
screenshots:
  - src: screenshots/table-details.webp
    alt: "The OpenMetadata page for a customers table of a fictional coffee roaster, with domain Sales, owner team Online Shop and tier Tier1, a description, five columns with their types and descriptions, the email and full_name columns tagged Sensitive, the glossary term Customer, and an Asset Health panel showing one failed data quality test"
    caption: "A table's page: its description, owner, columns, sensitive-data tags and health in one place."
  - src: screenshots/lineage.webp
    alt: "OpenMetadata lineage for a daily_revenue table owned by the Finance team: the orders and order_items tables flow into daily_revenue, which feeds a Metabase dashboard called Finance overview"
    caption: "Lineage shows which tables feed a report, and what a change would affect."
  - src: screenshots/glossary.webp
    alt: "An OpenMetadata business glossary with five approved terms, Active subscriber, Churn rate, Customer, Net revenue and Order, each with a plain-language definition"
    caption: "A business glossary keeps one agreed meaning for each term."
  - src: screenshots/data-quality.webp
    alt: "The OpenMetadata Data Quality summary: 6 tables with 4 covered by tests, 3 healthy and 1 unhealthy asset, and 6 tests with 5 passing and 1 failed, above accuracy, completeness, consistency and integrity counts"
    caption: "The data quality dashboard: test coverage, healthy tables and failed tests."
---

Self-hosted OpenMetadata is a free data catalogue and an alternative to Atlan, Alation and Collibra: it lists every table, dashboard and pipeline your company has in one searchable place, with what each one means, who owns it and where its data comes from. You add descriptions, owners and glossary terms, tag columns that hold personal data, and record data-quality test results, so anyone can find the right numbers and know whether to trust them.

A coffee roaster with a web shop, a database and a few Metabase dashboards could use it to agree what "net revenue" means, see that the finance dashboard is built from the orders table, and spot that a test on customer emails is failing before the monthly report goes out.

OpenMetadata works with more than 130 sources, including PostgreSQL, MySQL, Snowflake, BigQuery, dbt, Looker, Tableau, Power BI and [Metabase](/templates/metabase/). In this setup you load them with OpenMetadata's command-line tool, from your computer or build server, rather than on a schedule from the web app; search, the glossary, lineage and data-quality results all work. There are no phone apps.

Cloudgate installs OpenMetadata on a server Cloudgate provides or one you connect, with its database and search engine, and gives it a secure web address. Sign in as the admin, then invite your team.
