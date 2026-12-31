---
apps:
  clickhouse:
    fit: "Answers the same kind of question as Redshift, sums, counts and joins over large tables in SQL, from a column database on your own server with no charge for each query or hour of computing. This template is one server, with no failover or automatic scaling and no full transactions, and ClickHouse recommends 32 GB of memory or more for real workloads. Table designs and some SQL have to be adapted."
    import: partly
moving: |
  ClickHouse documents a route through Amazon S3. In Redshift, run `UNLOAD` to write each table to a private S3 bucket, as Parquet for larger ones. In ClickHouse, open the SQL page, enter the username default and the password Cloudgate shows, create a table with a sort key that matches how you filter, and load the files with an `INSERT INTO ... SELECT` from the `s3` function. For regular copies, a tool such as Airbyte can read from Redshift and write to ClickHouse.

  Start with one large table and the reports that use it. Sort and distribution keys do not carry over: ClickHouse uses its own sort key, and there is nothing to distribute on one server. Rewrite queries that use Redshift-only functions, compare the numbers, then point your dashboards at ClickHouse. ClickHouse does not recommend loading from S3 with less than 16 GB of memory, so size the server before you load big tables. Make sure your load jobs send data in batches rather than row by row.
faq:
  - q: "Can ClickHouse import data from Amazon Redshift?"
    a: "Yes, through files. Redshift's UNLOAD command writes your tables to S3 and ClickHouse loads them from there. Table definitions, keys and queries are adapted by hand."
  - q: "Is ClickHouse a full replacement for Redshift?"
    a: "For reports and dashboards over large tables, often yes. It has no full multi-statement transactions, and this template runs on one server that you look after, so keep Redshift if you need those or a cluster that AWS manages."
  - q: "How much memory does ClickHouse need?"
    a: "ClickHouse recommends 32 GB or more. It can run on much less with tuned settings, which this template applies for a small server, but that suits small tables and light use."
  - q: "Which BI tools work with ClickHouse?"
    a: "ClickHouse documents connections for Metabase, Apache Superset, Grafana, Tableau and Power BI. Its built-in SQL page runs queries and draws simple charts, but it is not a dashboard tool."
developer: "Yes, you need someone who knows SQL. Cloudgate installs ClickHouse on your server and gives it a secure web address, but creating tables, loading data and moving queries from Redshift is work for a developer or data analyst."
---

Amazon Redshift is the data warehouse in Amazon Web Services. You load data into it, often from S3, and query it with SQL. You pay either by the hour for a cluster you size, or for the computing that Redshift Serverless uses while queries run, plus storage.

Teams look for a Redshift alternative when that bill grows with every dashboard refresh. Serverless computing is charged per second, but each spell of activity counts as at least 60 seconds, so small queries spread through the day add up. Others want their data off AWS, or at one predictable cost.

Self-hosted ClickHouse is an open-source column database that costs the same however many queries you run. You take on the work AWS does today: backups, upgrades, and a bigger server when the data outgrows the first one. For live dashboards fed from Kafka, [Apache Druid](/templates/druid/) is the other option in the catalogue.
