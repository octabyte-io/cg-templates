---
apps:
  quickwit:
    fit: "The closer match for what most teams run Elastic Cloud for, searching logs and traces: it accepts Elasticsearch's bulk uploads and its most-used search requests, takes data from the OpenTelemetry Collector, Vector and Fluent Bit, and has a web query editor, a Grafana data source and Jaeger for traces. It is built for logs and traces that are only ever added, not as a general search engine, has no Kibana, alerts or dashboards of its own, and your existing indexes don't move across."
    import: no
  cratedb:
    fit: "Built on Lucene, the same search library as Elasticsearch, with full-text search, JSON documents, time series, locations and vector search, queried in standard SQL with joins instead of Elasticsearch's query DSL. It speaks the PostgreSQL protocol, so Grafana and BI tools can connect, and it has a browser console for SQL and monitoring. It has no Kibana and far fewer ready-made log and monitoring add-ons than Elastic, and in this template it runs on one server."
    import: partly
moving: |
  Nothing is imported into Quickwit from Elasticsearch: you send new data to it and run both side by side while your history in Elastic Cloud ages out. Sign in with the username admin and the password Cloudgate shows. Logs and traces sent over OpenTelemetry go into indexes Quickwit creates for them; for other data, create an index through its API with a short YAML index config. Then point your log senders at your Quickwit address with the same username and password: the OpenTelemetry Collector, Vector and Fluent Bit work directly, and senders that write to Elasticsearch can use Quickwit's Elasticsearch-compatible upload. Rebuild the searches and Kibana dashboards you rely on in Quickwit's query editor or in Grafana, and add alerts in Grafana, since Quickwit has none of its own.

  For CrateDB, sign in as admin with the password Cloudgate created, create your tables in the SQL console, then export your Elasticsearch documents as JSON files and load them with COPY FROM; there is no direct importer. Change the programs that write data to send it to CrateDB's HTTP API with the same login, rewrite your Elasticsearch queries in SQL, and connect Grafana or your BI tool over the PostgreSQL protocol for charts.
faq:
  - q: "Can Quickwit replace Kibana?"
    a: "Partly. Quickwit's own web query editor searches logs and shows each match, and Grafana's Quickwit data source gives you dashboards and alerts, with Jaeger for traces. There is no Kibana-like app built into Quickwit."
  - q: "Do Elasticsearch clients and log senders work with Quickwit?"
    a: "Many do. Quickwit accepts Elasticsearch's bulk uploads and its most-used search requests and aggregations, so senders and clients that write to Elasticsearch often need only a new address and the admin login. It does not support every Elasticsearch request, and it does not update single documents."
  - q: "Can CrateDB replace Elasticsearch?"
    a: "For analytics and search on large data that you would rather query in SQL, yes. CrateDB is built on the same Lucene library and adds SQL with joins, but Elasticsearch has Kibana and a much bigger set of log and monitoring add-ons."
  - q: "Should I choose Quickwit or CrateDB to replace Elastic Cloud?"
    a: "Choose Quickwit if you use Elastic for logs and traces and want your log senders and Elasticsearch clients to keep working. Choose CrateDB if you use Elastic to search and analyse documents and time series, and would rather query them in SQL with joins and connect BI tools."
  - q: "Can I run Elasticsearch on my own server instead?"
    a: "Yes. Elastic publishes Elasticsearch for self-managed use, and since 2024 the AGPL-3.0 licence is one of the licences it is offered under. It needs more memory and setup than Quickwit, and Elastic's paid self-managed subscriptions are priced by node and memory."
---

Elastic Cloud is Elastic's hosted service for Elasticsearch and Kibana: a search and analytics engine used most often for logs, metrics, traces and security data, with Kibana for searching, dashboards and alerts. Hosted deployments are billed by the resources you run, and Serverless projects by the data you send in and keep each month.

Teams look for an Elastic Cloud alternative when that bill grows with every gigabyte of logs, or when they would rather keep their data on their own server. Quickwit is the lighter choice for log and trace search: one app instead of an Elasticsearch and Kibana cluster, which understands Elasticsearch's upload and search requests and has no fee per gigabyte. CrateDB suits teams who use Elasticsearch for analytics on large data and would rather work in SQL. For log search with alerts and dashboards built in, see the [Splunk alternatives](/alternatives/splunk/) and [Datadog alternatives](/alternatives/datadog/).
