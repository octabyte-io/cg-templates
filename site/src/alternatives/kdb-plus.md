---
apps:
  questdb:
    fit: "Covers the core of tick-data work in SQL: fast ingestion that copes with late and out-of-order data, time buckets, latest-value lookups and as-of joins, with notebooks and candlestick charts in the browser. It cannot import kdb+ data or run q, and the free edition runs on one server without replication."
    import: no
moving: |
  QuestDB cannot read kdb+ data or run q, so run the two side by side. Sign in as admin with the password Cloudgate created, then feed the same market data into QuestDB, over InfluxDB Line Protocol or as CSV files exported from kdb+, which the Web Console turns into tables. Rewrite your q queries in SQL and check the results against kdb+ before you move each report or model across.
faq:
  - q: "Do I need to know q to use QuestDB?"
    a: "No. QuestDB is queried with SQL plus time-series additions: SAMPLE BY for time buckets, LATEST ON for the most recent value and ASOF JOIN for matching each trade with the latest price."
  - q: "Can QuestDB import my kdb+ data?"
    a: "Not directly. Export the tables you need to CSV and import them into QuestDB, or send new data to both databases while you compare results."
  - q: "Does the free QuestDB have high availability?"
    a: "No. Replication, failover, user roles, single sign-on and TLS are in the paid QuestDB Enterprise. The open-source edition is one server, backed up with manual full backups or your server's volume backups."
---

kdb+ is KX's time-series database, used in finance for tick data such as trades and quotes. It is queried in KX's own q language and sold under a commercial licence.

Teams look at alternatives when they want to avoid kdb+ licensing, or want people who know SQL to work with the data without learning q. QuestDB, which presents itself as an SQL alternative for capital-markets data, is open source under Apache-2.0 and runs on your own server.
