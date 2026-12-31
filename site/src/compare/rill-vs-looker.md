---
app: rill
vs: looker
vsUrl: https://cloud.google.com/looker
title: "Rill vs Looker: price, BI as code, hosting"
description: "Rill vs Looker: Rill is free, open-source dashboards built in SQL and YAML on your own server; Looker is Google Cloud BI with LookML, sold by quote."
lede: "Rill or Looker comes down to who uses the dashboards and what you pay: self-hosted Rill is free and open source, with fast dashboards built from SQL and YAML files, while Looker is Google Cloud's paid BI platform, sold by quote, with metrics modelled in LookML for a whole company. Rill suits a developer or analyst exploring event data. Looker suits larger companies that need sign-in, permissions, schedules and Google's support."
checked: 2026-12
glance:
  - label: Price
    app: "Rill Developer is free; you pay only for the server. Rill Cloud from $20 a seat a month"
    vs: "No public prices: platform and user licences on annual terms through Google sales"
  - label: Hosting
    app: "On your own server, or Rill Cloud, the maker's hosted service"
    vs: "Google Cloud; Google's docs also list a customer-hosted Looker (original)"
  - label: Source code
    app: "Open source, Apache-2.0"
    vs: "Proprietary"
  - label: Data model
    app: "Measures and dimensions defined once in a YAML metrics view, kept as files"
    vs: "LookML, a modelling language that defines metrics once for everyone"
  - label: Query engine
    app: "Built-in DuckDB, or ClickHouse, Druid, Pinot or MotherDuck"
    vs: "Queries run in your cloud data warehouse or SQL database"
  - label: Users and sharing
    app: "None in the self-hosted app; sign-in and sharing are in Rill Cloud"
    vs: "Developer, Standard and Viewer user licences with permissions"
  - label: Schedules and alerts
    app: "Not in the self-hosted app; alerts and reports are in Rill Cloud"
    vs: "Scheduled deliveries and conditional alerts"
  - label: AI
    app: "AI chat in Rill Cloud; files written for coding assistants to edit"
    vs: "Gemini in Looker: conversational analytics and LookML writing help"
chooseApp:
  - "You want dashboards with no fee per seat, viewer or dashboard."
  - "You work with event or time-based data and want dashboards fast enough to click around freely."
  - "You want every model, metric and dashboard as a SQL or YAML file you can version in Git."
  - "You want to load CSV or Parquet files, or connect S3, BigQuery, Snowflake or ClickHouse, without a separate warehouse."
  - "One developer or a small team will use it, on a private address."
chooseVs:
  - "Many people need to sign in, with permissions on what each one sees."
  - "You want schedules and alerts sent to people, which self-hosted Rill does not have."
  - "People without SQL need to explore data on their own from menus."
  - "You want AI help: Looker's Gemini features answer questions in plain language and help write LookML."
  - "You want a managed service with Google's support and deep ties to BigQuery and Google Sheets."
moving: "There is no import from Looker. Open your Rill address and start a project, then connect the same warehouse or database Looker reads, or load files directly. For each LookML view your team relies on, write a SQL model in Rill and a metrics view that defines the same measures and dimensions, then check the numbers against Looker. Rebuild your most-used dashboards as Explore or Canvas dashboards. Looker users, permissions, schedules, alerts and Gemini features do not carry over, and self-hosted Rill has no sign-in, so keep its address private or put a sign-in in front of it."
faq:
  - q: Is Rill better than Looker?
    a: "Rill is better than Looker for a developer or analyst who wants fast dashboards on event data, defined as SQL and YAML files, with no fee on their own server. Looker is better for larger companies that need many users with sign-in and permissions, scheduled deliveries, self-service exploring without SQL, Gemini AI and Google's support."
  - q: Is Rill free?
    a: "Yes. Rill Developer is free and open source under the Apache 2.0 licence, with no limit on dashboards or data, while Looker is a paid Google Cloud product. Rill Cloud, the maker's hosted service, is paid per seat and adds sign-in, sharing, alerts, reports and AI chat. To run Rill you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does Looker cost compared with Rill?
    a: "As of December 2026, Google's Looker pricing page shows no prices: each edition is sold on an annual commitment through Google's sales team, with user licences on top. Self-hosted Rill has no licence fee, and Rill Cloud starts at $20 a seat a month on its Starter plan and $30 on Growth, plus compute and storage."
  - q: Can I move my Looker models and dashboards to Rill?
    a: "Not automatically. Rill cannot import LookML or Looker dashboards, so you connect Rill to the same data, rewrite each LookML view as a SQL model and a Rill metrics view, and rebuild the dashboards you use most."
  - q: Does self-hosted Rill have user accounts like Looker?
    a: "No. Self-hosted Rill Developer has no sign-in, users or roles, so anyone with the address can view and change the project, while Looker has user licences and permissions. Sharing with sign-in is part of the paid Rill Cloud."
sources:
  - title: Looker pricing
    url: https://cloud.google.com/looker/pricing
  - title: Looker
    url: https://cloud.google.com/looker
  - title: Looker (Google Cloud core) overview
    url: https://docs.cloud.google.com/looker/docs/looker-core-overview
  - title: Rill pricing
    url: https://www.rilldata.com/pricing
  - title: Rill on GitHub
    url: https://github.com/rilldata/rill
  - title: Rill documentation
    url: https://docs.rilldata.com/
---

### Rill and Looker pricing

As of December 2026, Google's Looker pricing page lists no prices. Looker has three platform editions, Standard, Enterprise and Embed, each sold on an annual commitment of one, two or three years through Google's sales team. Each includes 10 Standard users and 2 Developer users; further users are licensed as Developer, Standard or Viewer users.

Rill Developer, the open-source app Cloudgate runs, has no licence fee and no limit on dashboards or data. Your cost is the server: Cloudgate runs it on a medium server, and larger data needs more memory.

Rill also sells Rill Cloud:

- **Starter**: $20 a seat a month, up to 20 seats and 3 projects.
- **Growth**: $30 a seat a month, up to 100 seats and 10 projects.
- **Enterprise**: a custom annual licence.

Rill Cloud also charges for compute and storage, and every plan starts with a $250 usage credit.

### YAML metrics views or LookML

Both tools define metrics once, so every dashboard counts revenue or sign-ups the same way.

Looker uses LookML. A developer describes tables, joins and measures, and Standard users build Explores, Looks and dashboards from menus.

Rill uses SQL models to clean and join data, and a metrics view in YAML for measures, dimensions and time grains, with a visual editor for the same file. Everything is a plain file you can version in Git or have a coding assistant edit. LookML is more mature and built for many teams sharing one model.

### Speed and where the data lives

Looker queries your cloud data warehouse or SQL database where the data lives.

Rill brings its own engine. It loads data into a built-in DuckDB, or uses [ClickHouse](../../templates/clickhouse/), Druid, Pinot or MotherDuck, so dashboards answer quickly on time-based event data. It connects to files, S3, Google Cloud Storage, Azure, PostgreSQL, MySQL, BigQuery, Snowflake and more. Data that outgrows one server needs one of those external engines.

### Users, sharing and alerts

This is the biggest gap. Self-hosted Rill has no user accounts, roles or sharing, and no alerts or scheduled reports; those are in Rill Cloud. Anyone with the address can open and change the project, so keep it private or put a sign-in in front.

Looker is built for many users, with user licences, permissions, scheduled deliveries and conditional alerts.

### What Looker adds over Rill

- **Gemini in Looker**, for questions in plain language and LookML writing help.
- **Self-service exploring** for people who don't write SQL.
- **Google Workspace ties**, such as exploring LookML data in Google Sheets with Connected Sheets.
- **Google's support** as part of a managed Google Cloud service.
