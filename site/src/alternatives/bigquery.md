---
apps:
  clickhouse:
    fit: "The closer match for general reporting: a column database you query in SQL, with joins, summaries that stay up to date as rows arrive, and batch updates and deletes. It reads Parquet files from Google Cloud Storage, and a query costs nothing extra however much data it scans. BigQuery needs no server and has multi-statement transactions; ClickHouse is one server you look after, has no full transactions, and recommends 32 GB of memory or more for real workloads."
    import: partly
  druid:
    fit: "Takes over BigQuery's dashboard work without a bill for the data each query scans: dashboards that refresh all day get counts, group-bys, top lists and percentiles over millions of event rows in well under a second, events streamed from Kafka can be queried the moment they land, and Superset, Metabase and JDBC tools connect over SQL. It is not a serverless warehouse like BigQuery: joining two very large tables is slow, single rows can't be updated by key, and this template runs on one server, so large workloads need a cluster you run yourself."
    import: partly
moving: |
  For ClickHouse, follow its own BigQuery guide: export each table as Parquet files to Google Cloud Storage, then load them with an `INSERT INTO ... SELECT` from ClickHouse's `gcs` function. Open its SQL page, enter the username default and the password Cloudgate shows, and create each table with a sort key that matches how you filter. ClickHouse advises at least 16 GB of memory for loading from cloud storage, so size the server first. Rewrite the queries that use BigQuery's own SQL functions, and move one report at a time.

  For Druid there is no direct connector from BigQuery either. Export the tables you need as CSV or JSON files, then load them into Druid with an SQL INSERT or the Load data wizard, choosing a timestamp column for each table. Sign in as admin with the password Cloudgate generated. For new data, stream events in from Kafka instead of loading them in batches. Adjust your queries for Druid's SQL, connect your dashboards through Superset, Metabase or Druid's JDBC driver, and keep BigQuery for work Druid isn't built for, such as large joins.
faq:
  - q: "Should I choose ClickHouse or Apache Druid instead of BigQuery?"
    a: "ClickHouse for most reporting, because it handles general SQL with joins, can update and delete rows in batches, and is one program to run. Druid if your main need is live dashboards over events streaming in from Kafka, watched by many people at once."
  - q: "Can I move my BigQuery tables to ClickHouse?"
    a: "Yes. ClickHouse documents the route, which covers self-hosted servers: export the tables from BigQuery to Google Cloud Storage as Parquet, then load the files into ClickHouse. Queries need some rewriting, because the two use different SQL functions."
  - q: "Is Apache Druid a data warehouse like BigQuery?"
    a: "No. Druid is a real-time analytics database for event data with a timestamp. Its own FAQ describes it as working next to a data warehouse, answering dashboard queries quickly while the warehouse handles large joins and row updates."
  - q: "Do ClickHouse and Druid charge for the data a query scans?"
    a: "No. Both are free and open source under the Apache 2.0 licence, so queries cost nothing beyond the server they run on, however much data they read."
  - q: "Which dashboard tools work with ClickHouse and Druid?"
    a: "Apache Superset and Metabase work with both. ClickHouse also documents Grafana, Tableau and Power BI, and any tool that accepts a JDBC driver or sends SQL over HTTP can use Druid."
developer: "Yes, you need someone who knows SQL. Cloudgate installs ClickHouse or Druid on your server and gives it a secure web address, but creating tables, loading data and moving queries from BigQuery is work for a developer or data analyst."
---

Google BigQuery is Google Cloud's serverless data warehouse: you load or stream data into it and query it with SQL, and it bills by the data each query scans, or by reserved capacity, plus storage.

Teams look for a BigQuery alternative when dashboards that refresh all day scan the same data again and again and the bill grows with them, or when they want their data off Google Cloud. ClickHouse is the closer replacement: an open-source column database that runs general SQL, joins included, for a fixed server cost however much each query scans, though you size, upgrade and back up the server yourself. Apache Druid answers dashboard queries over streaming and historical events in under a second on your own server, for a fixed cost, though it works best next to a warehouse rather than in place of one for every task.
