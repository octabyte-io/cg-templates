---
apps:
  influxdb:
    fit: "It is open-source InfluxDB 2 from InfluxData, with the same Line Protocol and v2 API as InfluxData's original InfluxDB Cloud: buckets, Flux and InfluxQL queries, Data Explorer, dashboards, tasks and alerts, so Telegraf and client libraries only need a new address and API token. It runs on one server with no automatic scaling or high availability, and it has no SQL, so queries written in SQL for InfluxDB Cloud Serverless have to be rewritten."
    import: partly
  questdb:
    fit: "Takes the same InfluxDB Line Protocol writes over HTTP, so Telegraf and InfluxDB client libraries can send data to it, and answers standard SQL with time-series additions such as time buckets and as-of joins, in a browser console with charts and notebooks. Flux and InfluxQL queries and dashboards have to be rewritten in SQL, and the free edition runs on one server with no replication."
    import: partly
moving: |
  To move to self-hosted InfluxDB, sign in with the admin username and the password Cloudgate generated; your first organization, bucket and an all-access API token are already created. Create a bucket for each one you have in InfluxDB Cloud, then change the address and token in Telegraf, your devices and your client libraries, so new data lands on your server. For older data, InfluxData documents migrating from InfluxDB Cloud to InfluxDB 2 by querying it in time-based batches from a task, which counts against your Cloud plan's query limits. Export dashboards, tasks and alerts as templates from InfluxDB Cloud and apply them to your server, and keep the Cloud account until your charts read from the new one.

  To move to QuestDB instead, point new writes at it first: change the address in Telegraf or your InfluxDB client to your QuestDB address, with the admin username and the password Cloudgate created, because this template puts every request behind sign-in. For older data, QuestDB's InfluxDB migration guide describes exporting it and writing it again through Telegraf. Then rewrite each Flux or InfluxQL query in SQL and test it in QuestDB's Web Console, and keep InfluxDB Cloud until your dashboards read from QuestDB. In this template QuestDB's PostgreSQL port has no public address, so tools that connect over it, such as the Grafana QuestDB plugin, cannot reach it as installed.
faq:
  - q: "Can I self-host InfluxDB instead of paying for InfluxDB Cloud?"
    a: "Yes. InfluxDB 2 is free and open source under the MIT licence, and it has the same write API, Flux and InfluxQL queries, dashboards, tasks and alerts as InfluxData's original InfluxDB Cloud. You pay only for your server, and you look after backups, upgrades and disk space yourself."
  - q: "Should I choose InfluxDB or QuestDB to replace InfluxDB Cloud?"
    a: "Choose InfluxDB if you want your Flux or InfluxQL queries, dashboards and tasks to keep working with the least change. Choose QuestDB if you would rather query in SQL and are ready to rewrite your queries; it still accepts InfluxDB Line Protocol, so Telegraf and InfluxDB clients can write to it."
  - q: "Can Telegraf and InfluxDB clients write to QuestDB?"
    a: "Yes. QuestDB accepts InfluxDB Line Protocol over HTTP, so Telegraf and InfluxDB client libraries can send data to it. Reading is different: QuestDB is queried in SQL, not Flux or InfluxQL."
  - q: "Can I move my InfluxDB data to QuestDB?"
    a: "Partly. New data can flow in straight away over Line Protocol. Past data needs an export from InfluxDB and a re-import, which QuestDB's docs describe doing through Telegraf."
  - q: "What does the free QuestDB leave out?"
    a: "Replication and failover, user roles, single sign-on, TLS inside QuestDB and automatic tiering of old data to object storage are in the paid QuestDB Enterprise. The free edition runs on one server with an admin user and one optional read-only user."
---

InfluxDB Cloud is InfluxData's hosted time-series database for metrics, sensor readings and other timestamped data. It is billed by usage, for data written, data read, queries and storage, with a free plan that has limits.

Teams look for an alternative when that usage bill grows with their data, or when they want the data on their own server. Self-hosted InfluxDB is the most direct replacement: the same open-source database, with its web screen for exploring data, dashboards and alerts, for one fixed server cost. QuestDB stores the same kind of data and accepts InfluxDB's write format, for teams that would rather query in SQL.
