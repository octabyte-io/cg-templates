---
tagline: A self-hosted SQL database for fast analytics on big, growing data.
category: analytics
alternativeTo: [elastic-cloud, timescale-cloud, influxdb-cloud, amazon-timestream]
ease: some-setup
easeNote: You sign in to the Admin UI as admin with the password Cloudgate made, then create tables and load your data or point your apps at it.
license: Apache-2.0
goodFor: Teams with large, fast-growing sensor, log or app data who want SQL, search and JSON in one database
features:
  - title: Query everything with SQL
    text: Ask questions in standard SQL, with joins and aggregations, and get quick answers even on very large tables.
  - title: Mix tables and JSON
    text: Store flexible JSON documents next to normal tables, add new fields without a migration and query inside them with SQL.
  - title: Time series, search, maps and vectors
    text: Handle timestamped readings, full-text search, locations and shapes, and vector similarity search in the same database.
  - title: Work in the browser
    text: The built-in Admin UI has a SQL console, a list of your tables and live charts of queries, speed and server load.
  - title: Load and export files
    text: Import CSV and JSON files from a file or web address, and export query results the same way.
  - title: Use your PostgreSQL tools
    text: CrateDB speaks the PostgreSQL protocol and has a web API, so many PostgreSQL drivers and tools such as Grafana can connect.
  - title: Control who sees what
    text: Create users with passwords and give each one rights to only the tables they need.
switching:
  gain:
    - No bill per query, per gigabyte or per hour of computing
    - Your data stays on your own server
    - One SQL database for time series, JSON, full-text search and locations
    - Open source under Apache 2.0, with the same database engine as the paid editions
  different:
    - No ready-made dashboards like Kibana; charts come from a tool you connect
    - It speaks the PostgreSQL protocol but is not PostgreSQL, so extensions do not run
    - Your existing data comes across as CSV or JSON exports, not through a one-click import
    - Backups, upgrades and server size are yours to manage
faq:
  - q: Is CrateDB free?
    a: Yes, CrateDB is free and open source under the Apache 2.0 licence. You pay only for your server; CrateDB Cloud and CrateDB Enterprise are paid editions that add hosting, a management console, audit logging and support.
  - q: Is CrateDB a good alternative to Elasticsearch?
    a: Yes, for analytics and search on large data that you would rather query in SQL. CrateDB is built on the same Lucene search library and adds SQL with joins, but Elasticsearch has Kibana and a much bigger set of log and monitoring add-ons.
  - q: Is CrateDB a time series database?
    a: Yes, CrateDB handles time series well, with fast inserts and SQL that groups readings by time, and it also stores JSON documents, full-text and location data. Time-series-only databases such as QuestDB or InfluxDB are lighter if that is all you need.
  - q: Is CrateDB compatible with PostgreSQL?
    a: Partly. CrateDB speaks the PostgreSQL wire protocol, so many PostgreSQL drivers and tools can connect, but it is a different database and PostgreSQL extensions and some PostgreSQL-only SQL do not work.
  - q: How do I sign in to CrateDB the first time?
    a: "Open your CrateDB address and sign in with the username admin and the password Cloudgate generated, which is on the stack's Variables tab ([user guide](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file)). The same username and password work for CrateDB's web API."
  - q: What server size do I need for CrateDB?
    a: Start with at least 2 GB of memory for small data, since CrateDB's default setup gives the database 1 GB of working memory. Large or fast-growing data needs more memory and disk, and you can move to a bigger server later.
  - q: How do I back up self-hosted CrateDB?
    a: "Back up CrateDB's one data volume (cratedb-data), which holds every table, user and setting, and keep a copy of the ADMIN_PASSWORD variable. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies the volume to S3-compatible storage on a schedule, and Restore puts it back."
screenshots:
  - src: screenshots/sql-console.webp
    alt: "The CrateDB Admin UI console in a dark theme, with the query SELECT * FROM iss LIMIT 100 in the SQL box, a message saying 100 records were returned in 0.081 seconds, and a results table of timestamps and map positions"
    caption: "The SQL console: run a query and page through the results in the browser."
    credit: { text: "CrateDB · Apache-2.0", url: https://github.com/crate/crate/blob/master/crate-admin.gif }
  - src: screenshots/cluster-overview.webp
    alt: "The CrateDB Admin UI cluster page, showing health as good, 100 percent of data replicated and available, and an area chart of server load over 1, 5 and 15 minutes"
    caption: "The cluster page: health, data availability and server load at a glance."
    credit: { text: "CrateDB · Apache-2.0", url: https://github.com/crate/crate/blob/master/crate-admin.gif }
  - src: screenshots/monitoring.webp
    alt: "The CrateDB Admin UI monitoring page, with line charts of queries per second and query speed in milliseconds, split into selects, inserts, updates and deletes"
    caption: "Monitoring: how many queries run each second and how fast they answer."
    credit: { text: "CrateDB · Apache-2.0", url: https://github.com/crate/crate/blob/master/crate-admin.gif }
  - src: screenshots/node-overview.webp
    alt: "The CrateDB Admin UI node overview, listing the node's name, version and address with bars for CPU, memory and disk use, the load, CPU cores, shard counts and disk reads and writes"
    caption: "The node overview: CPU, memory, disk and shards for the server."
    credit: { text: "CrateDB · Apache-2.0", url: https://github.com/crate/crate/blob/master/crate-admin.gif }
---

Self-hosted CrateDB is an open-source distributed SQL database for real-time analytics, and an alternative to Elastic Cloud, Timescale Cloud and InfluxDB Cloud for large, fast-growing data. You query it with standard SQL, and it keeps normal tables, JSON documents, time series, full-text search and locations in one place.

It suits a team that collects a lot of machine, sensor, log or app data and wants quick answers without a bill for every query. A small food producer, for example, could store a reading from every fridge and oven sensor each second, then ask in plain SQL which unit ran warm last night, and chart the answer in Grafana.

CrateDB comes with an Admin UI in the browser, with a SQL console, your tables and live charts of how the database is doing. Apps and tools connect through its web API or the PostgreSQL protocol, so many existing PostgreSQL drivers and dashboards work with it. CSV and JSON files load with one SQL command.

Cloudgate installs CrateDB on your server with a secure web address and an admin account with a generated password, so your data stays on hardware you control.
