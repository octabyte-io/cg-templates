---
apps:
  questdb:
    fit: "Takes the same InfluxDB Line Protocol writes over HTTP, so Telegraf and InfluxDB client libraries can send data to it, and answers standard SQL with time-series additions such as time buckets and as-of joins, in a browser console with charts and notebooks. Flux and InfluxQL queries and dashboards have to be rewritten in SQL, and the free edition runs on one server with no replication."
    import: partly
moving: |
  Point new writes at QuestDB first: change the address in Telegraf or your InfluxDB client to your QuestDB address, with the admin username and the password Cloudgate created, because this template puts every request behind sign-in. For older data, QuestDB's InfluxDB migration guide describes exporting it and writing it again through Telegraf. Then rewrite each Flux or InfluxQL query in SQL and test it in QuestDB's Web Console, and keep InfluxDB Cloud until your dashboards read from QuestDB. In this template QuestDB's PostgreSQL port has no public address, so tools that connect over it, such as the Grafana QuestDB plugin, cannot reach it as installed.
faq:
  - q: "Can Telegraf and InfluxDB clients write to QuestDB?"
    a: "Yes. QuestDB accepts InfluxDB Line Protocol over HTTP, so Telegraf and InfluxDB client libraries can send data to it. Reading is different: QuestDB is queried in SQL, not Flux or InfluxQL."
  - q: "Can I move my InfluxDB data to QuestDB?"
    a: "Partly. New data can flow in straight away over Line Protocol. Past data needs an export from InfluxDB and a re-import, which QuestDB's docs describe doing through Telegraf."
  - q: "What does the free QuestDB leave out?"
    a: "Replication and failover, user roles, single sign-on, TLS inside QuestDB and automatic tiering of old data to object storage are in the paid QuestDB Enterprise. The free edition runs on one server with an admin user and one optional read-only user."
---

InfluxDB Cloud is InfluxData's hosted time-series database for metrics, sensor readings and other timestamped data. It is billed by usage, for data written, data read, queries and storage, with a free plan that has limits.

Teams look for an alternative when that usage bill grows with their data, or when they want the data on their own server. Self-hosted QuestDB stores the same kind of data for one fixed server cost, and anyone who knows SQL can query it.
