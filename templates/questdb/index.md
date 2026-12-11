---
tagline: A fast time-series database you query with plain SQL.
category: analytics
alternativeTo: [influxdb-cloud, timescale-cloud, kdb-plus, amazon-timestream]
ease: some-setup
easeNote: You sign in as admin with the password Cloudgate made, then import a CSV file or point your data source at your QuestDB address.
license: Apache-2.0
goodFor: Teams storing high-volume timestamped data, such as trades, sensor readings or metrics, who want to query it with SQL
features:
  - title: Query time series with SQL
    text: Standard SQL with time-series additions, such as grouping readings into 15-minute or daily buckets and matching each trade to the latest price.
  - title: Take in large streams of data
    text: Store millions of timestamped readings as they arrive, including late or out-of-order ones, with duplicates removed.
  - title: Work in the Web Console
    text: Write SQL with auto-complete, browse your tables and see results as a table or a chart, all in the browser.
  - title: Build live dashboards in notebooks
    text: Mix SQL, notes and charts such as candlesticks and line charts in a notebook that refreshes on its own.
  - title: Import CSV files
    text: Drag a CSV file into the Web Console to turn it into a table you can query straight away.
  - title: Keep summaries up to date
    text: Materialized views keep hourly or daily summaries current as new data comes in, and old rows can expire on a schedule.
  - title: Send data from InfluxDB tools
    text: QuestDB accepts the InfluxDB Line Protocol, so Telegraf and InfluxDB client libraries can write to it.
switching:
  gain:
    - No bill that grows with the data you write, store or query
    - Plain SQL instead of Flux, InfluxQL or q
    - Your time-series data stays on your own server
    - Telegraf and InfluxDB clients can keep sending data with a changed address
  different:
    - One server only, with no replicas or automatic failover in the free edition
    - One admin account; user roles, single sign-on and TLS inside QuestDB are paid Enterprise features
    - Dashboards and queries written for InfluxDB or kdb+ have to be rewritten in SQL
    - Built for timestamped data, not as a general-purpose database like PostgreSQL
faq:
  - q: Is QuestDB free?
    a: Yes, QuestDB is free and open source under the Apache 2.0 licence, and you pay only for your server. Its makers sell a separate QuestDB Enterprise edition that adds replication, user roles, single sign-on, TLS and automatic storage tiering.
  - q: Is QuestDB a good alternative to InfluxDB Cloud?
    a: Yes, if you want to query your time-series data with SQL on your own server. QuestDB accepts the same Line Protocol that InfluxDB uses, so Telegraf and InfluxDB clients can write to it, but queries and dashboards written in Flux or InfluxQL have to be rewritten in SQL.
  - q: Can I move my data from InfluxDB to QuestDB?
    a: Partly. New data can flow straight in by pointing Telegraf or your InfluxDB client at your QuestDB address, and tables are created as data arrives. Older data has to be exported from InfluxDB and written again, for example through Telegraf, as QuestDB's migration guide describes.
  - q: How do I sign in to QuestDB the first time?
    a: "You sign in at your QuestDB address with the username admin and the password Cloudgate generated, which is on the stack's Variables tab ([user guide](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file)). Scripts and tools that send data or run queries over that web address use the same username and password."
  - q: What server size do I need for QuestDB?
    a: A small server with 1 GB of memory is enough to try QuestDB, because it uses under half a gigabyte when idle. For real workloads QuestDB recommends at least 8 GB of memory, 32 GB for heavier ones, and fast SSD storage.
  - q: How do I back up self-hosted QuestDB?
    a: "Back up QuestDB's one data volume (questdb-data), which holds every table, and keep a copy of the admin password from the Variables tab. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies the volume to S3-compatible storage on a schedule; turn on Stop the stack while it runs so the copy is consistent, and Restore puts it back."
  - q: What does the free QuestDB not include?
    a: The free QuestDB runs on one server with one admin account and keeps data on that server's disk. Replicas and failover, user roles and column-level permissions, single sign-on, TLS on every connection, point-in-time recovery and automatic tiering to object storage are QuestDB Enterprise features.
screenshots:
  - src: screenshots/web-console.webp
    alt: "The QuestDB Web Console with a notebook called FX Technical Analysis: a candlestick price chart with volume bars, line charts of moving averages and VWAP against the close price, an SQL cell with its result table, the list of tables and materialized views on the left and ingestion statistics for a trades table on the right"
    caption: "A Web Console notebook: live charts, SQL and results side by side."
    credit: { text: "QuestDB · Apache-2.0", url: https://github.com/questdb/questdb/blob/10.2.0/.github/console.webp }
  - src: screenshots/sql-editor.webp
    alt: "The QuestDB SQL editor with a query that builds 15-minute open, high, low and close candles for BTC-USDT using SAMPLE BY, a green Run query button and the query log showing 54 rows returned"
    caption: "The SQL editor, with time-series additions such as SAMPLE BY."
    credit: { text: "QuestDB · Apache-2.0", url: https://github.com/questdb/documentation/blob/main/static/images/docs/console/code-editor.webp }
  - src: screenshots/metrics.webp
    alt: "The QuestDB metrics view with two charts over the last five minutes: transactions per second for a WEATHER table and 90th-percentile write latency for a BTC_TRADES table"
    caption: "The metrics view shows how fast each table takes in data."
    credit: { text: "QuestDB · Apache-2.0", url: https://github.com/questdb/documentation/blob/main/static/images/docs/console/metrics-view.webp }
---

Self-hosted QuestDB is an open-source time-series database that stores large streams of timestamped data, such as trades, sensor readings and machine metrics, and answers questions about them in plain SQL. It is a free alternative to InfluxDB Cloud, Timescale Cloud, Amazon Timestream and kdb+ that runs on your own server, with a Web Console in the browser for writing queries, charting results and importing CSV files.

QuestDB adds time-series tools to standard SQL: grouping readings into time buckets, finding the latest value for each device or symbol, and matching each event to the nearest reading in another table. A small food producer, for example, could record the temperature of every cold room each second and see hourly averages and any reading out of range on one notebook chart.

Data can arrive from Telegraf, InfluxDB client libraries, QuestDB's own clients for Python, Go, Java, Rust and other languages, or a CSV upload. QuestDB is built for people who are comfortable writing SQL; there is no phone app.

Cloudgate installs QuestDB on your server with a secure web address and a generated admin password, and turns off QuestDB's anonymous usage reporting. Your data stays on your server.
