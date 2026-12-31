---
apps:
  clickhouse:
    fit: "The closer match for general reporting: a column database you query in SQL, with joins, summaries that stay up to date as rows arrive, and batch updates and deletes. It reads Parquet and CSV files from S3 and costs the same however many queries you run. It is one server that you look after, without Snowflake's separate, elastic computing or full transactions, and ClickHouse recommends 32 GB of memory or more for real workloads."
    import: partly
  druid:
    fit: "Replaces Snowflake for live dashboards and fast questions over event data: counts, group-bys, top lists and percentiles over millions of rows in well under a second, with streaming from Kafka queryable the moment it lands and SQL that Superset, Metabase and JDBC tools can use. It is not a general data warehouse: joining two very large tables is slow, single rows can't be updated by key, and this template runs on one server, so large workloads need a cluster you run yourself."
    import: partly
moving: |
  For ClickHouse, export each Snowflake table as Parquet files to S3, then load them with an `INSERT INTO ... SELECT` from ClickHouse's `s3` function. Open its SQL page, enter the username default and the password Cloudgate shows, and create each table with a sort key that matches how you filter. ClickHouse does not recommend loading from S3 with less than 16 GB of memory, so size the server first. Rewrite the queries that use Snowflake's own SQL functions, and move one report at a time.

  For Druid there is no direct connector from Snowflake either. Export the tables you need as CSV or JSON files, then load them into Druid with an SQL INSERT or the Load data wizard, choosing a timestamp column for each table. Sign in as admin with the password Cloudgate generated. For new data, stream events in from Kafka instead of loading them in batches. Adjust your queries for Druid's SQL, connect your dashboards through Superset, Metabase or Druid's JDBC driver, and keep the warehouse for work Druid isn't built for, such as large joins.
faq:
  - q: "Should I choose ClickHouse or Apache Druid instead of Snowflake?"
    a: "ClickHouse for most reporting, because it handles general SQL with joins, can update and delete rows in batches, and is one program to run. Druid if your main need is live dashboards over events streaming in from Kafka, watched by many people at once."
  - q: "Is ClickHouse a data warehouse like Snowflake?"
    a: "It does much of a warehouse's work, fast SQL over large tables, but it is a database you run, not a managed service. It has no full multi-statement transactions, and storage and computing share the same server, so growing means a bigger server."
  - q: "How big a server does ClickHouse need?"
    a: "ClickHouse recommends 32 GB of memory or more. It can run on much less with tuned settings, which this template applies for a small server, but that suits small tables and light use."
  - q: "Is Apache Druid a data warehouse like Snowflake?"
    a: "No. Druid is a real-time analytics database for event data with a timestamp. Its own FAQ describes it as working next to a data warehouse, answering dashboard queries quickly while the warehouse handles large joins and row updates."
  - q: "When is Druid a better fit than Snowflake?"
    a: "When many people watch live dashboards over streams of clicks, ads, app metrics or sensor readings and need answers in under a second, without a bill for each query."
  - q: "Can Druid update or delete rows like Snowflake?"
    a: "Not by key. Druid adds new rows as they stream in, and changes to existing data are made by reloading it in batches."
developer: "Yes, you need someone who knows SQL. Cloudgate installs ClickHouse or Druid on your server and gives it a secure web address, but creating tables, loading data and moving queries from Snowflake is work for a developer or data analyst."
---

Snowflake is a cloud data warehouse: companies load data from many sources into it and query it with SQL, and it bills for the computing those queries use and for storage.

Teams look for a Snowflake alternative when reports and dashboards keep queries running all day and the compute bill grows with them, or when they want that data on their own servers. ClickHouse is the closer replacement: an open-source column database that runs general SQL, joins included, for a fixed server cost, though you size, upgrade and back up the server yourself. Apache Druid is built for live dashboards: fast SQL on streaming and historical events, for a fixed server cost, though it works best next to a warehouse rather than in place of one for every task.
