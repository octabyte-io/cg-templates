---
apps:
  influxdb:
    fit: "Stores the same kind of timestamped data as Timestream, such as server metrics, sensor and IoT readings and energy meters, and adds a web screen for exploring it without code, dashboards, scheduled tasks that downsample old data, retention rules and alerts. Telegraf, Grafana, Home Assistant and Node-RED work with it. It runs on one server, with no automatic scaling or high availability, and you look after backups and disk space yourself."
    import: partly
  questdb:
    fit: "Stores timestamped data such as metrics, sensor readings and trades, and answers standard SQL with time-series additions such as time buckets and as-of joins, so Timestream's SQL queries translate to it more directly than to InfluxDB's Flux or InfluxQL. It has a browser console for queries, charts and CSV import, and takes data in InfluxDB Line Protocol. The free edition runs on one server with no replication, and it has no dashboards or alerts of its own."
    import: partly
  cratedb:
    fit: "Stores time series in tables you query with standard SQL and joins, with JSON documents, full-text search and locations in the same database, and a browser console for SQL and monitoring. It has no dashboards or alerts of its own, so charts come from Grafana or a BI tool over the PostgreSQL protocol, and in this template it runs on one server with 1 GB of memory set aside for Java."
    import: no
moving: |
  There is no one-click import from Timestream. AWS documents exporting Timestream for LiveAnalytics data to Amazon S3 and loading it into InfluxDB, so export the tables you want to keep and write them into an InfluxDB bucket, turning Timestream's dimensions into InfluxDB tags and its measures into fields. Then change whatever writes your data, such as Telegraf, your devices or your own code, to send it to InfluxDB with an API token from Load Data, API Tokens, and set a retention period on each bucket to replace Timestream's. Rebuild the dashboards and queries you rely on in InfluxDB or in Grafana, and run both for a while before you stop writing to Timestream.

  To move to QuestDB instead, export your Timestream tables to Amazon S3 as CSV files and import them in QuestDB's Web Console, then point your writers at QuestDB using InfluxDB Line Protocol over HTTP with the admin username and the password Cloudgate created. Timestream's SQL queries need rewriting in QuestDB's SQL, for example bin() becomes SAMPLE BY, and you chart results in the Web Console or read them from your own code through QuestDB's HTTP API, since this template gives its PostgreSQL port no public address.

  For CrateDB, export your Timestream tables to Amazon S3 as CSV files, sign in as admin with the password Cloudgate created, create the tables in the SQL console and load the files with COPY FROM, which reads files from S3 or a web address. Point your writers at CrateDB's HTTP API with the same login and rewrite your Timestream queries in CrateDB's SQL.
faq:
  - q: "Is Amazon Timestream being discontinued?"
    a: "Partly. AWS closed Timestream for LiveAnalytics to new customers on 20 June 2025, and now recommends Amazon Timestream for InfluxDB, its managed InfluxDB service, instead. Existing LiveAnalytics customers can keep using it."
  - q: "Is self-hosted InfluxDB the same as Amazon Timestream for InfluxDB?"
    a: "Yes, it is the same open-source database that AWS runs for you as a managed service. Self-hosted, you pay only for your server and keep the data there, but you look after backups, upgrades and scaling yourself."
  - q: "Can I move my data from Timestream to InfluxDB?"
    a: "Yes, with some work. AWS documents exporting Timestream data to S3 and loading it into InfluxDB; there is no one-click import."
  - q: "Can InfluxDB show my data in Grafana?"
    a: "Yes. Grafana has a built-in InfluxDB data source, and InfluxDB also has its own dashboards for simpler charts."
  - q: "Should I choose InfluxDB or QuestDB to replace Timestream?"
    a: "Choose InfluxDB if you want the database AWS now offers as Timestream for InfluxDB, with a built-in screen for dashboards, tasks and alerts. Choose QuestDB if you want to keep querying in SQL, as Timestream for LiveAnalytics does, and are happy to chart results in its Web Console or your own code."
  - q: "When should I choose CrateDB over InfluxDB or QuestDB?"
    a: "When your time series sits beside other data you want to query together in SQL, such as JSON documents, text you search or locations. For timestamped readings alone, InfluxDB or QuestDB is lighter."
---

Amazon Timestream is AWS's managed time series database, for data that arrives with a timestamp, such as application metrics, sensor and IoT readings or industrial telemetry. It is billed by the data you write, the queries you run and the storage you keep. AWS closed its original engine, Timestream for LiveAnalytics, to new customers in June 2025, and now offers Amazon Timestream for InfluxDB, a managed InfluxDB.

People look for a Timestream alternative when usage-based bills are hard to predict, when they want their data outside AWS, or because new customers can no longer sign up for LiveAnalytics. Self-hosted InfluxDB is the same open-source database AWS now offers as its managed option, under the MIT licence, with a built-in web screen for exploring data, dashboards and alerts, and no charge per write, query or gigabyte. QuestDB, under the Apache 2.0 licence, suits teams who want to keep querying in SQL. Both run on one server, so you handle backups, upgrades and growth yourself.

CrateDB, also under the Apache 2.0 licence, is a distributed SQL database for teams whose time series sits beside JSON documents, text search or locations.
