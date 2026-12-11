---
apps:
  druid:
    fit: "Replaces Snowflake for live dashboards and fast questions over event data: counts, group-bys, top lists and percentiles over millions of rows in well under a second, with streaming from Kafka queryable the moment it lands and SQL that Superset, Metabase and JDBC tools can use. It is not a general data warehouse: joining two very large tables is slow, single rows can't be updated by key, and this template runs on one server, so large workloads need a cluster you run yourself."
    import: partly
moving: |
  There is no direct connector from Snowflake. Export the tables you need as CSV or JSON files, then load them into Druid with an SQL INSERT or the Load data wizard, choosing a timestamp column for each table. Sign in as admin with the password Cloudgate generated. For new data, stream events in from Kafka instead of loading them in batches. Adjust your queries for Druid's SQL, connect your dashboards through Superset, Metabase or Druid's JDBC driver, and keep the warehouse for work Druid isn't built for, such as large joins.
faq:
  - q: "Is Apache Druid a data warehouse like Snowflake?"
    a: "No. Druid is a real-time analytics database for event data with a timestamp. Its own FAQ describes it as working next to a data warehouse, answering dashboard queries quickly while the warehouse handles large joins and row updates."
  - q: "When is Druid a better fit than Snowflake?"
    a: "When many people watch live dashboards over streams of clicks, ads, app metrics or sensor readings and need answers in under a second, without a bill for each query."
  - q: "Can Druid update or delete rows like Snowflake?"
    a: "Not by key. Druid adds new rows as they stream in, and changes to existing data are made by reloading it in batches."
---

Snowflake is a cloud data warehouse: companies load data from many sources into it and query it with SQL, and it bills for the computing those queries use and for storage.

Teams look for a Snowflake alternative when live dashboards over event data keep queries running all day and the compute bill grows with them, or when they want that data on their own servers. Apache Druid is built for that job: fast SQL on streaming and historical events, for a fixed server cost, though it works best next to a warehouse rather than in place of one for every task.
