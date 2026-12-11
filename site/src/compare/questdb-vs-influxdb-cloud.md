---
app: questdb
vs: influxdb-cloud
vsUrl: https://www.influxdata.com/
title: "QuestDB vs InfluxDB Cloud: price, SQL, hosting"
description: "QuestDB vs InfluxDB Cloud: QuestDB is a free, open-source time-series database on your server; InfluxDB Cloud is billed by usage. Compare price, SQL and moving."
lede: "QuestDB or InfluxDB Cloud comes down to who runs the database and how you pay: QuestDB is free and open source under Apache 2.0 and runs on your own server for a fixed server cost, while InfluxDB Cloud is InfluxData's hosted service, billed by data written, queries, storage and data out. QuestDB suits teams that write SQL and want their time-series data on their own server. InfluxDB Cloud suits teams that want a managed service with no server to look after."
checked: 2026-12
glance:
  - label: Price
    app: "Free and open source; you pay only for the server"
    vs: "Free plan with limits; Serverless usage-based plan from $0.0025 per MB written plus query, storage and data-out fees"
  - label: Hosting
    app: "On your own server; QuestDB Enterprise can also be self-managed or run in your own cloud account"
    vs: "InfluxData's cloud on AWS or Azure; InfluxDB 3 Core and Enterprise are InfluxData's self-managed editions"
  - label: Source code
    app: "Open source, Apache-2.0; QuestDB Enterprise is a separate paid product"
    vs: "Proprietary service; InfluxDB 3 Core is open source under MIT or Apache 2.0"
  - label: Query language
    app: "SQL with time-series additions such as SAMPLE BY, LATEST ON and ASOF JOIN"
    vs: "SQL and InfluxQL on Cloud Serverless; Flux is not supported on InfluxDB 3 products"
  - label: Writing data
    app: "InfluxDB Line Protocol over HTTP, QuestDB clients, REST API and CSV import"
    vs: "Line protocol, Telegraf, client libraries, CSV and an HTTP API"
  - label: Retention and limits
    app: "No usage limits; old rows can expire on a schedule (TTL)"
    vs: "Free plan: 30-day retention, 5 MB written per 5 minutes, 2 buckets; unlimited retention on paid plans"
  - label: Replication and failover
    app: "Not in the free edition, which runs on one server; QuestDB Enterprise adds replicas and failover"
    vs: "Run by InfluxData; Annual and Dedicated plans include an uptime SLA"
  - label: Interface
    app: "Web Console with an SQL editor, notebooks, charts, CSV import and a metrics view"
    vs: "Web UI with a Data Explorer; Grafana for dashboards"
chooseApp:
  - "You want no usage bill: QuestDB costs the same whether you write a megabyte or a terabyte, because you pay only for the server."
  - "You want your time-series data, such as trades, sensor readings or metrics, on your own server."
  - "Your team already writes SQL and wants time buckets, latest values and as-of joins without learning Flux or InfluxQL."
  - "You already send data with Telegraf or InfluxDB client libraries: QuestDB accepts InfluxDB Line Protocol, so you mostly change the address."
  - "You want an open-source licence (Apache 2.0) you can read and audit."
chooseVs:
  - "You want a managed service: InfluxData runs the database, its storage and its updates, so there is no server for you to look after."
  - "You need high availability and an uptime SLA, which InfluxDB Cloud's Annual and Dedicated plans include; free QuestDB runs on one server with no replicas or failover."
  - "Your queries are already in InfluxQL, which InfluxDB Cloud Serverless supports and QuestDB does not."
  - "Your workload is small enough for the free plan, or for a usage bill lower than a server with the 8 GB of memory QuestDB recommends for basic workloads."
  - "You need single sign-on or private networking, which InfluxDB Cloud Dedicated offers; QuestDB keeps single sign-on for its paid Enterprise edition."
moving: "Start with new data. Point Telegraf or your InfluxDB client libraries at your QuestDB address, with the admin username and the password Cloudgate created, and QuestDB creates the tables as data arrives. Watch for type mismatches: a column QuestDB has created as a number rejects text values, and lines that carry several metrics can leave empty cells that a query or Telegraf's merge aggregator can join back together. For older data, QuestDB's migration guide points to a Telegraf setup that reads from InfluxDB and writes to QuestDB. Then rewrite each Flux or InfluxQL query in QuestDB's SQL, and check any SQL written for InfluxDB Cloud Serverless, since the two dialects differ. Keep InfluxDB Cloud running until your dashboards and alerts read from QuestDB. In this template QuestDB's PostgreSQL port has no public address, so tools that connect over it, such as the Grafana QuestDB plugin, cannot reach it as installed."
faq:
  - q: Is QuestDB better than InfluxDB Cloud?
    a: "QuestDB is better than InfluxDB Cloud for teams that want a free, open-source time-series database on their own server, queried in SQL, with no bill that grows with their data. InfluxDB Cloud is better for teams that want a managed service with an uptime SLA and no server to run."
  - q: Is QuestDB free?
    a: "Yes. QuestDB is free and open source under the Apache 2.0 licence, while InfluxDB Cloud charges for usage above its free plan. QuestDB's makers also sell QuestDB Enterprise, which adds replication, user roles, single sign-on and TLS. To run QuestDB you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does InfluxDB Cloud cost compared with QuestDB?
    a: "As of December 2026, InfluxDB Cloud Serverless has a free plan with 30-day retention and a usage-based plan at $0.0025 per MB written, $0.012 per 100 queries, $0.002 per GB-hour of storage and $0.09 per GB of data out. Annual and Dedicated plans are priced by InfluxData's sales team. QuestDB has no licence fee; you pay only for the server."
  - q: Can Telegraf and InfluxDB clients write to QuestDB?
    a: "Yes. QuestDB accepts InfluxDB Line Protocol over HTTP, so Telegraf and InfluxDB client libraries can write to QuestDB by changing their address. Reading is different: QuestDB is queried in SQL, so Flux and InfluxQL queries written for InfluxDB Cloud have to be rewritten."
  - q: Can I move my InfluxDB Cloud data to QuestDB?
    a: "Partly. New data can flow into QuestDB straight away over Line Protocol. Older InfluxDB Cloud data has to be read out and written again, which QuestDB's migration guide describes doing with Telegraf, and queries and dashboards have to be rebuilt in SQL."
  - q: Does QuestDB use SQL like InfluxDB?
    a: "QuestDB uses SQL with time-series additions such as SAMPLE BY for time buckets, LATEST ON for the latest value per device and ASOF JOIN for matching events in time. InfluxDB Cloud Serverless supports SQL and InfluxQL, but the dialects differ, so queries need checking when you move to QuestDB."
sources:
  - title: InfluxDB Cloud pricing
    url: https://www.influxdata.com/influxdb-cloud-pricing/
  - title: InfluxDB pricing overview
    url: https://www.influxdata.com/pricing/
  - title: InfluxDB products overview
    url: https://www.influxdata.com/products/influxdb-overview/
  - title: InfluxDB Cloud Serverless documentation
    url: https://docs.influxdata.com/influxdb3/cloud-serverless/
  - title: QuestDB on GitHub
    url: https://github.com/questdb/questdb
  - title: QuestDB Enterprise
    url: https://questdb.com/enterprise/
  - title: Migrate from InfluxDB to QuestDB
    url: https://questdb.com/docs/tutorials/influxdb-migration/
  - title: QuestDB capacity planning
    url: https://questdb.com/docs/getting-started/capacity-planning/
  - title: QuestDB Web Console
    url: https://questdb.com/docs/getting-started/web-console/overview/
---

### QuestDB and InfluxDB Cloud pricing

As of December 2026, InfluxDB Cloud Serverless has two self-service plans:

- **Free**: up to 5 MB written and 300 MB read per 5 minutes, 30 days of retention, 2 buckets and no uptime SLA.
- **Usage-based**: $0.0025 per MB written, $0.012 per 100 query executions, $0.002 per GB-hour of storage and $0.09 per GB of data out, with unlimited retention and a $250 credit when you upgrade.

Annual plans, Cloud Dedicated and the newer InfluxDB 3 Cloud, which InfluxData offers in early access on AWS and Azure, have no published prices; you contact InfluxData's sales team.

QuestDB has no licence fee and no usage meter. Your cost is the server. QuestDB says a small server is fine for trying it, and recommends at least 8 GB of memory for basic workloads and 32 GB for heavier ones, with fast SSD storage. QuestDB Enterprise is priced by QuestDB's sales team.

### Hosting: your own server or InfluxData's cloud

InfluxDB Cloud is a hosted service: InfluxData runs the database, keeps it updated and stores your data in its cloud on AWS or Azure. InfluxData also has self-managed editions, the open-source InfluxDB 3 Core and the paid InfluxDB 3 Enterprise, which are separate products from InfluxDB Cloud.

QuestDB runs on a server you choose, so your data stays with you. The trade-off is that you look after the server, its updates and its backups. In Cloudgate, a scheduled volume backup covers QuestDB's one data volume.

### Querying QuestDB and InfluxDB Cloud: SQL, InfluxQL and Flux

QuestDB is queried in SQL with time-series additions: SAMPLE BY groups readings into time buckets, LATEST ON finds the latest value for each device or symbol, and ASOF JOIN matches each event to the nearest reading in another table. Materialized views keep hourly or daily summaries current.

InfluxDB Cloud Serverless supports SQL and InfluxQL. InfluxData says its InfluxDB 3 products, Cloud Serverless among them, don't support Flux, the language used by older InfluxDB Cloud accounts. Queries written in Flux or InfluxQL have to be rewritten for QuestDB, and SQL needs checking because the dialects differ.

### Writing data: Line Protocol and Telegraf

Both take InfluxDB Line Protocol. QuestDB accepts it over HTTP, so Telegraf and InfluxDB client libraries can write to it, and QuestDB also has its own clients for Python, Go, Java, Rust, .NET, C/C++ and Node.js. QuestDB handles late and out-of-order data and removes duplicates. You can also drag a CSV file into the Web Console to make a table.

### What InfluxDB Cloud has that free QuestDB lacks

- **A managed service.** InfluxData runs InfluxDB Cloud; free QuestDB is a server you run.
- **High availability.** Free QuestDB runs on one server with no replicas or automatic failover. InfluxDB Cloud's Annual and Dedicated plans include an uptime SLA. QuestDB keeps replication and failover for QuestDB Enterprise.
- **Users and security.** Free QuestDB has an admin user and one optional read-only user, and no TLS inside the database. Role-based access, single sign-on and TLS on every connection are QuestDB Enterprise features.
