---
apps:
  quickwit:
    fit: "The closer match for what most teams run Elastic Cloud for, searching logs and traces: it accepts Elasticsearch's bulk uploads and its most-used search requests, takes data from the OpenTelemetry Collector, Vector and Fluent Bit, and has a web query editor, a Grafana data source and Jaeger for traces. It is built for logs and traces that are only ever added, not as a general search engine, has no Kibana, alerts or dashboards of its own, and your existing indexes don't move across."
    import: no
  cratedb:
    fit: "Built on Lucene, the same search library as Elasticsearch, with full-text search, JSON documents, time series, locations and vector search, queried in standard SQL with joins instead of Elasticsearch's query DSL. It speaks the PostgreSQL protocol, so Grafana and BI tools can connect, and it has a browser console for SQL and monitoring. It has no Kibana and far fewer ready-made log and monitoring add-ons than Elastic, and in this template it runs on one server."
    import: partly
  apache-solr:
    fit: "Built on the same Apache Lucene library as Elasticsearch, so it covers the same search ground: full-text search with highlighting, facets, autocomplete and spelling suggestions, vector and hybrid search, geospatial search, and statistics and SQL over the index, managed from a built-in admin interface. Every feature is in the one free release under the Apache 2.0 licence. It has its own query API, not Elasticsearch's, so your app's search code changes, and it has no Kibana-style dashboards or log and security tools."
    import: no

  manticore-search:
    fit: "Covers Elasticsearch's search and log work: full-text search with ranking, filters, facets, fuzzy search, autocomplete, highlighting, geo search, vector and hybrid search, replication, and Elasticsearch-compatible bulk writes, so Logstash, Filebeat, Fluent Bit and Vector can send it logs. You query it with SQL or its own JSON API rather than Elasticsearch's query language, it has no web interface, and for charts it works with Kibana 7.6 only, OpenSearch Dashboards with some limits, or Grafana."
    import: partly
moving: |
  Nothing is imported into Quickwit from Elasticsearch: you send new data to it and run both side by side while your history in Elastic Cloud ages out. Sign in with the username admin and the password Cloudgate shows. Logs and traces sent over OpenTelemetry go into indexes Quickwit creates for them; for other data, create an index through its API with a short YAML index config. Then point your log senders at your Quickwit address with the same username and password: the OpenTelemetry Collector, Vector and Fluent Bit work directly, and senders that write to Elasticsearch can use Quickwit's Elasticsearch-compatible upload. Rebuild the searches and Kibana dashboards you rely on in Quickwit's query editor or in Grafana, and add alerts in Grafana, since Quickwit has none of its own.

  For CrateDB, sign in as admin with the password Cloudgate created, create your tables in the SQL console, then export your Elasticsearch documents as JSON files and load them with COPY FROM; there is no direct importer. Change the programs that write data to send it to CrateDB's HTTP API with the same login, rewrite your Elasticsearch queries in SQL, and connect Grafana or your BI tool over the PostgreSQL protocol for charts.

  There is no import from Elasticsearch into Solr, so you re-index. Sign in to Solr's admin interface as admin with the password Cloudgate made, create a collection and set up its fields, as an Elasticsearch mapping does, in the Schema screen or through the Schema API. A developer then sends your documents to Solr's update API as JSON, from your own database or an export of your Elasticsearch index, rewrites your app's searches for Solr's query syntax, and compares results with Elastic Cloud before switching over. To index text from PDF and Word files, Solr 10 needs a separate Apache Tika Server, which this setup does not include.

  Manticore Search has no migration tool from Elastic Cloud either, so you reload your data. Sign in to Manticore's API as admin with the password Cloudgate shows, create a table for each index with the fields you search and filter on, and re-send your documents in the same Elasticsearch bulk format, or point Logstash, Filebeat, Fluent Bit or Vector at Manticore's address for logs. A developer then rewrites your app's searches as SQL or Manticore JSON queries, or with one of its client libraries for PHP, Python, JavaScript, TypeScript, Java, Go, Rust and Elixir. Rebuild the Kibana dashboards you need in Grafana or OpenSearch Dashboards, compare results side by side, then turn off your Elastic Cloud deployment.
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
  - q: "Is Apache Solr the same as Elasticsearch?"
    a: "No, but they are close relatives. Both are search servers built on the Apache Lucene library, with similar full-text, faceted and vector search, but each has its own query API, so an app written for one needs changes to use the other."
  - q: "Is Elasticsearch open source?"
    a: "Partly, depending on the licence you choose. Since 2024 Elastic offers Elasticsearch's code under the AGPLv3 next to its own Elastic License and the SSPL, and its releases come under the Elastic License; Elastic Cloud itself is a paid hosted service. Apache Solr has always been under the Apache 2.0 licence, with no paid edition."
  - q: "Can Apache Solr replace Kibana and Elastic Observability?"
    a: "No. Solr covers search. For logs, metrics, traces and dashboards, see the self-hosted [Datadog alternatives](/alternatives/datadog/), such as SigNoz and OpenObserve."
  - q: "How much memory does Apache Solr need?"
    a: "This setup gives Solr a 1 GB Java heap on a 2 GB server, enough to get started. Solr's own guide notes that production servers with large indexes often use 8 to 16 GB of heap."
  - q: "Is Manticore Search compatible with Elasticsearch?"
    a: "Partly. It accepts Elasticsearch-style writes, such as bulk inserts, so log shippers like Logstash, Filebeat, Fluent Bit and Vector can send data to it. Searches use SQL or Manticore's own JSON queries, so your app's search code needs rewriting."
  - q: "Does Manticore Search work with Kibana?"
    a: "Only Kibana 7.6; Kibana 8 is not supported. OpenSearch Dashboards works with some limits, such as no geo maps, and Grafana and Apache Superset can also chart Manticore data."
  - q: "Does Manticore Search have vector search?"
    a: "Yes. It has vector (KNN) search, hybrid search that mixes full-text and vector results in one query, and automatic embeddings."
  - q: "Should I choose Quickwit or Manticore Search?"
    a: "Choose Quickwit if you mainly search logs and traces and want Elasticsearch clients and log senders to keep working. Choose Manticore Search for full-text, vector and hybrid search in your own app, queried with SQL or a JSON API."
developer: "Yes. Cloudgate installs Quickwit, CrateDB, Apache Solr or Manticore Search on your server and gives it a secure web address, but a developer points your log senders or app at it and rewrites searches, as with Elastic Cloud."
---

Elastic Cloud is Elastic's hosted service for Elasticsearch and Kibana: a search and analytics engine used most often for logs, metrics, traces and security data, with Kibana for searching, dashboards and alerts. Hosted deployments are billed by the resources you run, and Serverless projects by the data you send in and keep each month.

Teams look for an Elastic Cloud alternative when that bill grows with every gigabyte of logs, or when they would rather keep their data on their own server. Quickwit is the lighter choice for log and trace search: one app instead of an Elasticsearch and Kibana cluster, which understands Elasticsearch's upload and search requests and has no fee per gigabyte. CrateDB suits teams who use Elasticsearch for analytics on large data and would rather work in SQL. For log search with alerts and dashboards built in, see the [Splunk alternatives](/alternatives/splunk/) and [Datadog alternatives](/alternatives/datadog/).

For search inside your own website, shop or documents, self-hosted Apache Solr is built on the same Lucene library as Elasticsearch, with full-text, faceted, vector and geospatial search and an admin interface, and no paid edition. It takes a developer to set up and tune.

Manticore Search is the choice for search inside your own app or site: a light search database written in C++ that does full-text, vector and hybrid search, which you query with SQL or a JSON API.
