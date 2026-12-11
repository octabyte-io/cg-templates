---
tagline: A real-time analytics database for fast SQL on live event data.
category: analytics
alternativeTo: [snowflake, bigquery]
ease: some-setup
easeNote: You sign in as admin with the password Cloudgate made, then load data with the Load data wizard or an SQL INSERT and query it in the console.
license: Apache-2.0
goodFor: Data teams that need live dashboards and sub-second SQL on large streams of event data, such as clicks, ads or metrics
features:
  - title: Ask questions in SQL
    text: Run counts, group-bys, top lists and percentiles over millions of rows and get answers in well under a second.
  - title: Query data as it arrives
    text: Stream events in from Apache Kafka and query them the moment they land, next to your older data.
  - title: Load data with a wizard
    text: The Load data wizard walks you through connecting, parsing, choosing columns and publishing, with a preview at each step.
  - title: Load batches with SQL
    text: Bring in CSV or JSON files from a web address with an SQL INSERT or REPLACE, and watch the job run in the console.
  - title: Let Druid find the columns
    text: Druid can detect column names and types as data comes in, so you do not have to design every table up front.
  - title: Count unique visitors fast
    text: Approximate distinct counts, histograms and quantiles give quick answers, with exact counts when accuracy matters more.
  - title: Keep storage in check
    text: Optional roll-up summarizes rows as they arrive, and retention rules decide how long each table keeps its data.
  - title: Connect your dashboards
    text: Apache Superset and Metabase connect to Druid, and its SQL web API and JDBC driver work with other tools.
switching:
  gain:
    - No bill per query, per credit or per gigabyte scanned
    - Sub-second answers for dashboards many people use at once
    - Streaming data from Kafka is queryable as soon as it lands
    - Your event data stays on your own server
  different:
    - Built for event data with a timestamp, not as a general data warehouse
    - No updates of single rows by key; changes are made by reloading data in batches
    - Joining two very large tables is slow compared with a warehouse
    - This template runs on one server; large workloads need a multi-server cluster you run yourself
faq:
  - q: Is Apache Druid free?
    a: Yes, Apache Druid is free and open source under the Apache 2.0 licence, made by the Apache Software Foundation. There is no paid edition of Apache Druid itself; you pay only for your server.
  - q: Is Apache Druid a good alternative to Snowflake or BigQuery?
    a: Yes, for live dashboards and fast questions over event data such as clicks, ads, app metrics or sensor readings. Druid answers those in under a second and takes in streaming data, but it is not a general data warehouse. Its own FAQ describes it as working next to one, and it is slow at joining two very large tables and cannot update single rows by key.
  - q: How do I sign in to Apache Druid the first time?
    a: "Open your Druid address and your browser asks for a username and password: enter admin and the password Cloudgate generated, which is on the stack's Variables tab ([user guide](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file)). Druid sets that password on its first start only, so changing the variable later does not change it. Tools that query Druid over its web address use the same username and password."
  - q: Can I move my data from Snowflake, BigQuery or ClickHouse into Druid?
    a: Partly. There is no direct import, but you can export your tables as CSV or JSON files and load them into Druid with an SQL INSERT or the Load data wizard. Queries need small changes for Druid's SQL, and new data can stream in from Kafka.
  - q: What server size do I need for Apache Druid?
    a: Plan for at least 4 GB of memory. Druid uses about 2 GB when idle on this template and about half a gigabyte more for each data-loading job. Druid's own single-server guides size a machine for quick evaluation at 4 CPUs and 16 GB, and general use from 8 CPUs and 64 GB.
  - q: How do I back up self-hosted Apache Druid?
    a: "Back up the druid-shared volume, which holds your stored data, together with the druid-db-data volume, the PostgreSQL database that records which data exists, your users and your rules, and keep a copy of the admin password from the Variables tab. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage, and Restore puts them back."
  - q: Which dashboard tools work with Apache Druid?
    a: "[Apache Superset](/templates/superset/) and [Metabase](/templates/metabase/) both connect to Druid, and both are in this catalogue. Any tool that accepts a JDBC driver can use Druid's, and apps can send SQL to its web API."
screenshots:
  - src: screenshots/query-view.webp
    alt: "The Apache Druid web console Query view: the wikipedia table and its columns on the left, an SQL query that counts edits per channel, a blue Run button with 51 results in 0.15 seconds, and a results table led by #en.wikipedia with 11,549 edits"
    caption: "The Query view: write SQL, run it and see results in a fraction of a second."
    credit: { text: "Apache Druid · Apache-2.0", url: https://github.com/apache/druid/blob/druid-39.0.0/docs/assets/tutorial-quickstart-05.png }
  - src: screenshots/load-data.webp
    alt: "The first step of the Apache Druid Load data wizard, with tiles for Apache Kafka, Amazon Kinesis, Azure Event Hub and Other, the steps from Connect to Publish across the top, and a Connect data button"
    caption: "The Load data wizard starts by choosing where the data comes from."
    credit: { text: "Apache Druid · Apache-2.0", url: https://github.com/apache/druid/blob/druid-39.0.0/docs/assets/tutorial-kafka-data-loader-01.png }
  - src: screenshots/configure-schema.webp
    alt: "The Configure schema step of the Apache Druid data loader: a preview of incoming rows with each column's type, such as the time column, strings, JSON and arrays, and settings for roll-up and query granularity on the right"
    caption: "Check each column's type before the data is published."
    credit: { text: "Apache Druid · Apache-2.0", url: https://github.com/apache/druid/blob/druid-39.0.0/docs/assets/tutorial-kafka-data-loader-05.png }
---

Self-hosted Apache Druid is an open-source, real-time analytics database that answers SQL questions over large streams of event data, such as website clicks, ad impressions, app metrics and sensor readings, in well under a second. It is a free alternative to Snowflake, BigQuery, ClickHouse Cloud and Amazon Redshift for live dashboards, and it runs on your own server.

Druid takes in data as it happens from Apache Kafka, or in batches from files, and stores it sorted by time and by column so that counts, group-bys, top lists and percentiles stay fast even when many people query at once. An online shop, for example, could stream every page view and order into Druid and see sales by product, region and hour on a dashboard that updates within seconds.

Druid is built for people who are comfortable with SQL. Its web console has a Load data wizard, an SQL editor and views of your tables and loading jobs, and dashboard tools such as Apache Superset and Metabase connect to it. There is no phone app.

Cloudgate installs Apache Druid on your server with a secure web address and turns on password sign-in with a generated admin password, since Druid has no sign-in by default. Your data stays on your server.
