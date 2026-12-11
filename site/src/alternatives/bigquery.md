---
apps:
  druid:
    fit: "Takes over BigQuery's dashboard work without a bill for the data each query scans: dashboards that refresh all day get counts, group-bys, top lists and percentiles over millions of event rows in well under a second, events streamed from Kafka can be queried the moment they land, and Superset, Metabase and JDBC tools connect over SQL. It is not a serverless warehouse like BigQuery: joining two very large tables is slow, single rows can't be updated by key, and this template runs on one server, so large workloads need a cluster you run yourself."
    import: partly
moving: |
  There is no direct connector from BigQuery. Export the tables you need as CSV or JSON files, then load them into Druid with an SQL INSERT or the Load data wizard, choosing a timestamp column for each table. Sign in as admin with the password Cloudgate generated. For new data, stream events in from Kafka instead of loading them in batches. Adjust your queries for Druid's SQL, connect your dashboards through Superset, Metabase or Druid's JDBC driver, and keep BigQuery for work Druid isn't built for, such as large joins.
faq:
  - q: "Is Apache Druid a data warehouse like BigQuery?"
    a: "No. Druid is a real-time analytics database for event data with a timestamp. Its own FAQ describes it as working next to a data warehouse, answering dashboard queries quickly while the warehouse handles large joins and row updates."
  - q: "Does Druid charge for the data a query scans?"
    a: "No. Druid is free and open source under the Apache 2.0 licence, so queries cost nothing beyond the server they run on, however much data they read."
  - q: "Which dashboard tools work with Apache Druid?"
    a: "Apache Superset and Metabase connect to Druid directly, and any tool that accepts a JDBC driver or sends SQL over HTTP can use it."
---

Google BigQuery is Google Cloud's serverless data warehouse: you load or stream data into it and query it with SQL, and it bills by the data each query scans, or by reserved capacity, plus storage.

Teams look for a BigQuery alternative when dashboards that refresh all day scan the same data again and again and the bill grows with them, or when they want their event data off Google Cloud. Apache Druid answers dashboard queries over streaming and historical events in under a second on your own server, for a fixed cost, though it works best next to a warehouse rather than in place of one for every task.
