---
tagline: A self-hosted time series database for metrics and sensor data.
category: monitoring
alternativeTo: [amazon-timestream, influxdb-cloud, datadog]
ease: some-setup
easeNote: You sign in with your admin username and generated password, then point Telegraf, your devices or your code at InfluxDB with its API token.
license: MIT
goodFor: Developers, homelabs and IoT teams keeping metrics and sensor data
features:
  - title: Keep readings that change over time
    text: Store server metrics, sensor and meter readings or app events, each with its time, in buckets you name.
  - title: Explore your data without code
    text: The Data Explorer lets you pick a bucket, a measurement and a time range and see a chart, or write a query yourself.
  - title: Build dashboards
    text: Put graphs, single numbers, gauges, tables and heatmaps on dashboards that refresh on their own.
  - title: Get alerts
    text: Set checks on a value or on data that stops arriving, and send a notification when one trips.
  - title: Clean up old data on its own
    text: Give each bucket a retention period, and run scheduled tasks that summarize old readings into smaller ones.
  - title: Collect data with Telegraf
    text: Create Telegraf setups in the web screens to gather metrics from servers, databases and devices.
  - title: Work with the tools you have
    text: Grafana, Home Assistant, Node-RED and client libraries for most programming languages can write to it or read from it.
switching:
  gain:
    - No charge per write, query or gigabyte stored
    - Your metrics and sensor data stay on your own server
    - The same InfluxDB that AWS offers as a managed service, run yourself
    - A web screen for charts, dashboards and alerts comes built in
  different:
    - One server, with no automatic scaling or high availability
    - You look after backups, upgrades and disk space yourself
    - It stores and charts data; Telegraf or your devices send it in
    - It covers metrics only, not Datadog's tracing, log search or synthetic checks
faq:
  - q: Is InfluxDB free?
    a: Yes, InfluxDB OSS 2 is free and open source under the MIT licence, and nothing in the self-hosted version is behind a paywall. InfluxData's paid products (InfluxDB 3 Enterprise and InfluxDB Cloud) are separate; with self-hosting you pay only for your server.
  - q: Why does this template run InfluxDB 2 and not InfluxDB 3 Core?
    a: "Because InfluxDB 2 has a built-in web screen for your data and InfluxDB 3 Core does not. InfluxDB 2 gives you the Data Explorer, dashboards, tasks, alerts and API tokens at your app's address; InfluxDB 3 Core answers only programs, and its web screen, InfluxDB 3 Explorer, is a separate product. InfluxData still releases InfluxDB 2 (2.10.3 came out in December 2026). If you plan to move to InfluxDB 3 later, note that its Flux query language isn't supported there, so writing queries in InfluxQL keeps that move easier."
  - q: How do I sign in to InfluxDB the first time?
    a: "Sign in to InfluxDB with the admin username you chose (admin unless you changed it) and the password Cloudgate generated, both shown after the deploy. Your first organization and bucket are already created, and so is an all-access API token, saved as INFLUXDB_ADMIN_TOKEN in the stack's Variables, which Telegraf and your apps can use; you can make narrower tokens under Load Data, API Tokens."
  - q: Does InfluxDB work with Grafana, Telegraf and Home Assistant?
    a: Yes, Grafana has a built-in InfluxDB data source, Telegraf is InfluxData's own collection agent with hundreds of input plugins, and Home Assistant and Node-RED can write their readings to InfluxDB. InfluxDB also accepts the older InfluxDB 1.x way of writing data, which many devices use.
  - q: Is InfluxDB a good alternative to Amazon Timestream?
    a: "Yes, if one server can hold your data. AWS closed Timestream for LiveAnalytics to new customers in June 2025 and now points people to Amazon Timestream for InfluxDB, its managed InfluxDB; self-hosting runs the same database with no usage fees, but you handle backups and scaling. There is no one-click import: AWS documents exporting Timestream data to S3 and loading it into InfluxDB."
  - q: What server size do I need for InfluxDB?
    a: A small server is enough to start, for a homelab or a few servers and sensors. InfluxData publishes no official minimum; memory use grows with how many different series you store (many unique tag values) and how long you keep them, so you can move to a bigger server later.
  - q: How do I back up self-hosted InfluxDB?
    a: "Back up InfluxDB's two volumes: influxdb-data, which holds your buckets, dashboards, tasks and tokens, and influxdb-config, which holds the CLI settings with the operator token. Keep a copy of the INFLUXDB_PASSWORD and INFLUXDB_ADMIN_TOKEN variables too. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/data-explorer-query-builder.webp
    alt: "The InfluxDB 2 Data Explorer in a dark theme, with a line graph titled Room temperature showing a kitchen between 21 and 23 degrees over a day, and below it the query builder with the bucket get-started, the measurement home, the field temp and the room Kitchen selected, plus window and aggregate settings"
    caption: "The Data Explorer: pick a bucket, a measurement and a time range, and see the chart."
    credit: { text: "InfluxDB docs · MIT", url: "https://github.com/influxdata/docs-v2/blob/master/static/img/influxdb/2-4-get-started-visualize-query-builder.png" }
  - src: screenshots/flux-script-editor.webp
    alt: "The InfluxDB 2 Data Explorer in script editor mode, with a graph of a counter's rate over the past hour and a seven-line Flux query beside a searchable list of Flux functions, and buttons for CSV download, the time range and Submit"
    caption: "The script editor, for writing your own queries."
    credit: { text: "InfluxDB docs · MIT", url: "https://github.com/influxdata/docs-v2/blob/master/static/img/influxdb/2-0-data-explorer.png" }
  - src: screenshots/dashboard.webp
    alt: "An InfluxDB 2 dashboard with Add Cell and Add Note buttons, auto-refresh and Past 2d time controls, three variable dropdowns, a line graph of rows per batch, a large 100% single-stat cell and two table cells"
    caption: "A dashboard that mixes graphs, single numbers and tables."
    credit: { text: "InfluxDB docs · MIT", url: "https://github.com/influxdata/docs-v2/blob/master/static/img/influxdb/2-1-migration-dashboard.png" }
---

Self-hosted InfluxDB is an open-source time series database: it stores readings that arrive with a time, such as server metrics, sensor and energy-meter data or app events, and answers questions over any time range quickly. It is a free alternative to Amazon Timestream and InfluxDB Cloud, and covers the metrics part of a service like Datadog, and it comes with a web screen for exploring data, building dashboards and sending alerts.

A bakery, for example, could have small sensors send each fridge's temperature every minute, see a week of readings on one dashboard, and get an alert as soon as a fridge starts to warm up. A developer could keep a year of server and app metrics, with old data summarized automatically so the disk doesn't fill.

InfluxDB stores and charts data; something else sends it in. Telegraf, InfluxData's open-source collection agent, gathers metrics from servers, databases and devices, and Home Assistant, Node-RED and your own code can write to it directly. Grafana can read from it for richer dashboards.

Cloudgate installs InfluxDB 2 on a server Cloudgate provides or one you connect, gives it a secure web address, and creates your admin account, first organization, first bucket and an API token for sending data. Usage reporting to InfluxData is switched off, and your data stays on your server.
