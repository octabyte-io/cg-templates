---
app: cratedb
vs: elastic-cloud
vsUrl: https://www.elastic.co/cloud
title: "CrateDB vs Elastic Cloud: SQL, search, price"
description: "CrateDB vs Elastic Cloud: CrateDB is a free, open-source SQL database with full-text search on your own server; Elastic Cloud is paid hosted Elasticsearch."
lede: "CrateDB or Elastic Cloud comes down to how you query and what you pay: CrateDB is a free, open-source database that searches and analyses large data in standard SQL on your own server, while Elastic Cloud is Elastic's paid hosted Elasticsearch and Kibana, queried with its own query language. CrateDB suits teams that want SQL with joins over sensor, log and app data. Elastic Cloud suits teams that want Kibana and ready-made log and security tools."
checked: 2026-12
glance:
  - label: Price
    app: "Free open-source edition; you pay only for the server"
    vs: "Hosted from $99 a month (Standard); Serverless billed per GB sent in and kept"
  - label: Hosting
    app: "On your own server; CrateDB also sells CrateDB Cloud and CrateDB Enterprise"
    vs: "Elastic's cloud; Elasticsearch can also be self-managed"
  - label: Source code
    app: "Open source, Apache-2.0"
    vs: "Elasticsearch under AGPL-3.0, SSPL or the Elastic License 2.0; the cloud service is proprietary"
  - label: Query language
    app: "Standard SQL with joins, over the PostgreSQL protocol or an HTTP API"
    vs: "Elasticsearch query DSL, plus ES|QL and SQL"
  - label: Data types
    app: "Tables, JSON objects, time series, full-text, locations and vectors"
    vs: "JSON documents with full-text, numbers, dates, locations and vectors"
  - label: Dashboards
    app: "None built in; connect Grafana or a BI tool over the PostgreSQL protocol"
    vs: "Kibana dashboards, alerting and log exploration"
  - label: Browser console
    app: "Admin UI with a SQL console, tables and live query and load charts"
    vs: "Kibana, Elastic's web app for searching, dashboards and alerts"
  - label: Import
    app: "COPY FROM loads CSV and JSON files from a file, a web address or S3"
    vs: "Not needed"
chooseApp:
  - "You want to query your data in standard SQL, with joins, instead of Elasticsearch's query DSL."
  - "You keep sensor, machine or app data and want tables, JSON, time series and search in one database."
  - "You want Grafana, BI tools and PostgreSQL drivers to connect directly."
  - "You want no bill per gigabyte or per hour, only your own server."
  - "You want an Apache 2.0 licence with the same engine as the paid editions."
chooseVs:
  - "You want Kibana: dashboards, alerts and log exploration without connecting another tool."
  - "You mostly collect logs, metrics and security data and want ready-made shippers and integrations."
  - "You need machine learning, searchable snapshots or SAML sign-on, which Elastic sells on its higher tiers."
  - "You want a managed service with support and a 99.95% uptime SLA on the Platinum and Enterprise tiers."
  - "Your apps already use the Elasticsearch API and you don't want to rewrite them."
moving: "There is no direct importer from Elasticsearch. Sign in to the CrateDB Admin UI as admin with the password Cloudgate created, and create tables for your data in the SQL console, using OBJECT columns where your documents have nested JSON and full-text indexes on the fields you search. Export your Elasticsearch documents as JSON or CSV files, then load them with COPY FROM, from a file, a web address or S3. Change the programs that write data to send it to CrateDB's HTTP API or over the PostgreSQL protocol with the same login, rewrite your Elasticsearch queries in SQL, and rebuild your Kibana dashboards in Grafana or your BI tool. Kibana alert rules do not carry over."
faq:
  - q: Is CrateDB better than Elastic Cloud?
    a: "CrateDB is better than Elastic Cloud for teams that want to search and analyse large data in standard SQL with joins, on their own server and without a bill per gigabyte. Elastic Cloud is better for teams that want Kibana, ready-made log and security tools, and a managed service."
  - q: Is CrateDB free?
    a: "Yes. CrateDB is free and open source under the Apache 2.0 licence, while Elastic Cloud is a paid service. CrateDB Cloud and CrateDB Enterprise are paid editions that add hosting, a management console, audit logging and support. To run CrateDB you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does Elastic Cloud cost compared with CrateDB?
    a: "As of December 2026, Elastic Cloud Hosted starts at $99 a month on the Standard tier, and Elastic Cloud Serverless bills by the gigabytes you send in and keep. Self-hosted CrateDB has no licence fee; CrateDB's own hosted service has a free plan and dedicated clusters from $0.246 an hour."
  - q: Can CrateDB replace Elasticsearch?
    a: "For search and analytics on large data that you would rather query in SQL, yes. CrateDB has full-text search, JSON documents, time series and vectors, and adds SQL with joins, but Elasticsearch has Kibana and many more log and monitoring add-ons, and CrateDB does not accept the Elasticsearch API."
  - q: Can I move my Elasticsearch data to CrateDB?
    a: "Yes, with some work. CrateDB has no Elasticsearch importer, so you create tables in CrateDB, export your Elasticsearch documents as JSON or CSV files, and load them with CrateDB's COPY FROM statement. Your Elasticsearch queries need rewriting in SQL."
sources:
  - title: Elastic Cloud Hosted pricing
    url: https://www.elastic.co/pricing/cloud-hosted
  - title: Elastic Serverless Observability pricing
    url: https://www.elastic.co/pricing/serverless-observability
  - title: Elastic licensing FAQ
    url: https://www.elastic.co/pricing/faq/licensing
  - title: Elasticsearch query languages
    url: https://www.elastic.co/docs/explore-analyze/query-filter/languages
  - title: CrateDB on GitHub
    url: https://github.com/crate/crate
  - title: CrateDB pricing
    url: https://cratedb.com/pricing
  - title: CrateDB Enterprise
    url: https://cratedb.com/database/editions/enterprise
  - title: CrateDB COPY FROM
    url: https://docs.cratedb.com/projects/crate-reference/en/latest/sql/statements/copy-from.html
---

### CrateDB and Elastic Cloud pricing

As of December 2026, Elastic Cloud Hosted is billed by the resources you run, pay as you go or prepaid. Elastic shows these starting prices a month, for 120 GB of storage across two zones:

- **Standard**: $99, with Elasticsearch, Kibana and limited support.
- **Gold**: $114, adding reporting and Watcher.
- **Platinum**: $131, adding advanced security, machine learning and a 99.95% uptime SLA.
- **Enterprise**: $184, adding searchable snapshots and SAML single sign-on.

Elastic Cloud Serverless bills by data instead: for observability, from $0.07 per GB sent in and $0.017 per GB kept each month on Logs Essentials.

Open-source CrateDB has no licence fee. Your cost is the server: Cloudgate runs it on a medium server with a 1 GB Java heap, and real workloads need more memory. CrateDB also sells CrateDB Cloud, with a free plan and dedicated clusters from $0.246 an hour, and a self-managed CrateDB Enterprise.

### SQL or the Elasticsearch query language

Both are built on Lucene, the same search library. The difference is how you ask questions.

CrateDB uses standard SQL, with joins and aggregations, over the PostgreSQL protocol or an HTTP API. Many PostgreSQL drivers and tools, Grafana among them, can connect. It is not PostgreSQL itself, so PostgreSQL extensions do not run.

Elasticsearch has its own JSON query DSL, with ES|QL and SQL alongside, and a large set of clients and log shippers built for its API. CrateDB does not accept that API, so those tools need changing.

### What each stores and searches

CrateDB mixes normal tables with JSON objects you can query inside, and handles time series, full-text search, locations and shapes, and vector similarity search in one database. It is built for large, fast-growing machine, sensor, log and app data, and you can add fields without a migration.

Elasticsearch stores JSON documents and is used most for logs, metrics, traces, security data and site search.

### Dashboards and tools

Elastic Cloud includes Kibana for dashboards, alerts and log exploration, with machine learning and security tools on the higher tiers.

CrateDB's Admin UI has a SQL console, a list of your tables and live charts of queries, speed and server load. For dashboards you connect Grafana or a BI tool. Prebuilt Grafana dashboards, a management console and audit logging are in the paid CrateDB Enterprise.

### Hosting

Elastic Cloud runs on Elastic's cloud, and Elasticsearch can also be self-managed. CrateDB runs on your own server under the Apache 2.0 licence, with users, passwords and per-table rights. In Cloudgate it runs on one server; spreading it across several servers is not part of the template.
