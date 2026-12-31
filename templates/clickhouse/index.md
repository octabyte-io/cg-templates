---
tagline: Fast SQL reports over millions of rows, on your own server.
category: analytics
alternativeTo: [snowflake, bigquery, amazon-redshift]
ease: some-setup
easeNote: You type the username default and the password Cloudgate made at the top of the SQL page, then create a table and load your data with SQL.
license: Apache-2.0
goodFor: Data teams and developers who want fast SQL reports over large tables of events, orders or logs without a usage-based warehouse bill
features:
  - title: Ask questions in SQL
    text: Filter, group and join tables, and work out totals, rankings and percentiles over millions of rows.
  - title: Query from your browser
    text: The built-in SQL page has query tabs, shows results as tables or charts, and lets you share a query as a link.
  - title: Load the files you have
    text: Bring in CSV, JSON, Parquet and many other formats from a web address or from cloud storage such as Amazon S3.
  - title: Read from other systems
    text: Query tables in an existing PostgreSQL database, or take in a stream of events from Apache Kafka.
  - title: Keep summaries up to date
    text: Materialized views update totals, such as sales per day, as new rows arrive.
  - title: Tidy up old data automatically
    text: Set rules that delete old rows or roll them up into summaries after a time you choose.
  - title: Control who sees what
    text: Create users and roles with SQL, limit which rows each one can read, and cap how much they can query.
  - title: Watch the server's health
    text: A built-in dashboard charts queries, processor use and background work.
switching:
  gain:
    - No bill per query, per credit or per gigabyte scanned
    - Your data stays on a server you control
    - Free, open-source software with no licence key
    - Works with dashboard tools such as Superset, Metabase and Grafana
  different:
    - This template runs on one server, with no automatic scaling or standby copy
    - You look after upgrades, backups and memory yourself
    - No full transactions, and changing single rows often is slow
    - Your existing queries need translating to ClickHouse's SQL
faq:
  - q: Is ClickHouse free?
    a: Yes, self-hosted ClickHouse is free and open source under the Apache 2.0 licence, and you pay only for your server. ClickHouse Cloud is the paid, hosted version, which adds automatic scaling, managed upgrades and backups, and its own web console.
  - q: Is ClickHouse a good alternative to Snowflake, BigQuery or Redshift?
    a: Yes, if you mostly run reports over large tables and are happy to look after a server. ClickHouse handles joins, grouping and percentiles in SQL with no usage bill. You give up automatic scaling and full transactions, and this template runs on a single server.
  - q: How do I sign in to ClickHouse the first time?
    a: "Open your ClickHouse address, which leads to the SQL page, and type the username default and the password Cloudgate generated into the fields at the top. The password is on the stack's Variables tab ([user guide](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file)). There is no separate sign-in screen: the page opens for anyone, but queries fail without the password."
  - q: Does ClickHouse have a web interface and dashboards?
    a: "Yes, ClickHouse has a built-in SQL page for writing queries and seeing results as tables or charts, plus a dashboard of the server's own health. It is not a full reporting tool, so for dashboards to share with a team, connect [Apache Superset](/templates/superset/), [Metabase](/templates/metabase/) or [Grafana](/templates/grafana/)."
  - q: Can I move my data from BigQuery, Snowflake or Redshift to ClickHouse?
    a: Yes, but not in one click. Export your tables to files in cloud storage, load them into ClickHouse with SQL, then translate your queries. ClickHouse advises against loading from S3 storage on servers with less than 16 GB of memory, so plan a bigger server for a large move.
  - q: What server size do I need for ClickHouse?
    a: ClickHouse recommends 32 GB of memory or more for real workloads. Cloudgate asks for at least 4 GB, which is enough to try it and for small, light use, but large queries can run out of memory below 16 GB, and ClickHouse advises against loading data from S3 or Kafka on servers that small. The processor must support AVX2, as most Intel and AMD chips made after 2015 do; a Raspberry Pi 4 will not work.
  - q: "Do I need technical skills to use ClickHouse?"
    a: "Yes, you need to know SQL. Cloudgate installs ClickHouse and gives it a secure web address without any technical work, but creating tables, loading data and writing queries is a job for a developer or data analyst."
  - q: How do I back up self-hosted ClickHouse?
    a: "Back up the clickhouse-data volume, which holds your tables and users, and keep a copy of the password from the Variables tab. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage. Turn on Stop the stack while it runs, so nothing is being written during the copy. Our [backup guide](/guides/backup-and-restore/) has the full steps."
screenshots:
  - src: screenshots/sql-editor.webp
    alt: "The ClickHouse SQL page with a query that joins an orders table and a products table, a yellow Run button showing 8 rows in 0.10 seconds, and a results table of coffee shop products with orders, units and revenue, led by a hand grinder"
    caption: "The SQL page: write a query, run it and see the results below, here from 2.53 million rows of sample data."
  - src: screenshots/dashboard.webp
    alt: "The built-in ClickHouse dashboard with four line charts covering about ten minutes: queries per second, CPU usage in cores, queries running and merges running"
    caption: "The built-in dashboard shows how busy the server is."
  - src: screenshots/schema.webp
    alt: "The ClickHouse schema page for a shop database: an orders table with 5 million rows linked by arrows through a view called sales_by_day_mv to a daily sales table, and a separate products table with 8 rows"
    caption: "The schema page draws your tables and how data flows between them."
---

Self-hosted ClickHouse is an open-source database for analytics that answers SQL questions over very large tables, such as orders, website events, logs and measurements. It is a free alternative to cloud data warehouses such as Snowflake, Google BigQuery and Amazon Redshift, and it runs on your own server.

ClickHouse stores each column separately and reads only the ones a question needs, so totals, averages and rankings over millions of rows come back quickly. A coffee roaster with an online shop, for example, could load several years of orders and see revenue by product, country and month, without paying for each query.

ClickHouse suits people who are comfortable with SQL. You can write queries on its built-in web page, or connect dashboard tools such as Superset, Metabase, Grafana, Tableau and Power BI. There is no phone app. It is made for reports rather than for running a shop or a booking system, where single records change all the time.

Cloudgate installs ClickHouse on a server Cloudgate provides or one you connect, with a secure web address and a generated password. It is a single server, and ClickHouse needs plenty of memory for big tables, so start with a sample of your data and choose a larger server as it grows.
