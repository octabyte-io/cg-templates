---
apps:
  manticore-search:
    fit: "Covers Elasticsearch's search and log work: full-text search with ranking, filters, facets, fuzzy search, autocomplete, highlighting, geo search, vector and hybrid search, replication, and Elasticsearch-compatible bulk writes, so Logstash, Filebeat, Fluent Bit and Vector can send it logs. You query it with SQL or its own JSON API rather than Elasticsearch's query language, it has no web interface, and for charts it works with Kibana 7.6 only, OpenSearch Dashboards with some limits, or Grafana."
    import: partly
moving: |
  There is no migration tool from Elastic Cloud, so you reload your data. Sign in to Manticore's API as admin with the password Cloudgate shows, create a table for each index with the fields you search and filter on, and re-send your documents in the same Elasticsearch bulk format, or point Logstash, Filebeat, Fluent Bit or Vector at Manticore's address for logs. A developer then rewrites your app's searches as SQL or Manticore JSON queries, or with one of its client libraries for PHP, Python, JavaScript, TypeScript, Java, Go, Rust and Elixir. Rebuild the Kibana dashboards you need in Grafana or OpenSearch Dashboards, compare results side by side, then turn off your Elastic Cloud deployment.
faq:
  - q: "Is Manticore Search compatible with Elasticsearch?"
    a: "Partly. It accepts Elasticsearch-style writes, such as bulk inserts, so log shippers like Logstash, Filebeat, Fluent Bit and Vector can send data to it. Searches use SQL or Manticore's own JSON queries, so your app's search code needs rewriting."
  - q: "Does Manticore Search work with Kibana?"
    a: "Only Kibana 7.6; Kibana 8 is not supported. OpenSearch Dashboards works with some limits, such as no geo maps, and Grafana and Apache Superset can also chart Manticore data."
  - q: "Is Manticore Search faster than Elasticsearch?"
    a: "Its makers' own benchmarks say so, for example about 3.85 times faster than tuned Elasticsearch on more than 100 million Hacker News comments, but they note that results depend on the workload, so test with your own data and queries."
  - q: "Does Manticore Search have vector search?"
    a: "Yes. It has vector (KNN) search, hybrid search that mixes full-text and vector results in one query, and automatic embeddings."
  - q: "Why not run Elasticsearch on my own server instead?"
    a: "You can: Elasticsearch can be self-hosted too. Manticore Search suits teams who want a lighter server they query with SQL; self-hosted Elasticsearch suits teams who rely on Kibana 8 and the rest of the Elastic stack."
cost: "Yes. Manticore Search is open source under the GPL-3.0-or-later licence, with no paid edition and no feature held back; its makers sell only support and consulting. You pay only for your server, and the memory it needs grows with the size of your tables."
developer: "Yes. Cloudgate installs Manticore Search and gives it a secure web address, but it has no web interface: a developer creates tables, loads your data and connects your app or log shippers, as with Elastic Cloud."
---

Elastic Cloud is Elastic's paid hosted service for Elasticsearch and Kibana: you send it documents or logs, then search, analyse and chart them, without running the servers yourself.

Teams look for an Elastic Cloud alternative when the bill grows with their data, or when they want their search and logs on their own server. Elasticsearch itself can also be self-hosted. Manticore Search is a lighter, SQL-first choice written in C++: it does full-text, vector and hybrid search, accepts the same style of bulk writes so log shippers keep working, and has no usage bill. It does not run Kibana 8 or other Elastic apps, so dashboards move to Grafana or OpenSearch Dashboards, and search code moves to SQL or Manticore's JSON queries.
