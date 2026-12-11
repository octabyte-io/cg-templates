---
apps:
  questdb:
    fit: "Stores and queries the same kind of data with SQL, including time buckets, latest-value lookups and as-of joins, and keeps hourly or daily summaries current with materialized views. It speaks the PostgreSQL wire protocol but is not PostgreSQL, so extensions, general relational work and frequent updates stay better suited to Timescale, and in this template the PostgreSQL port has no public address."
    import: partly
moving: |
  Export each Timescale table to a CSV file, then drag it into QuestDB's Web Console, which turns it into a table you can query, or load big files with COPY. Sign in as admin with the password Cloudgate created. Rewrite queries that use TimescaleDB functions with QuestDB's SAMPLE BY and LATEST ON, and point the programs that write data at QuestDB's HTTP address, since its PostgreSQL port is not public in this template. Keep Timescale until your reports give the same answers from QuestDB.
faq:
  - q: "Is QuestDB compatible with PostgreSQL?"
    a: "Partly. QuestDB speaks the PostgreSQL wire protocol, so many PostgreSQL drivers can query it, but it is its own time-series engine with its own SQL additions, not PostgreSQL. In this template that port has no public address, so you use the Web Console or the HTTP API."
  - q: "When should I stay with Timescale?"
    a: "When your time-series data sits alongside relational tables you join and update often, or you rely on PostgreSQL extensions. QuestDB is built for timestamped data that is mostly added, not changed, and its updates and deletes are more limited than PostgreSQL's."
  - q: "What does the free QuestDB leave out?"
    a: "Replication and failover, user roles, single sign-on, TLS inside QuestDB and automatic tiering of old data to object storage are in the paid QuestDB Enterprise. The free edition runs on one server."
---

Timescale Cloud is the hosted version of TimescaleDB, a time-series extension for PostgreSQL, now sold by TigerData as Tiger Cloud. It is billed for compute by the hour and storage by the gigabyte.

Teams look for an alternative when that bill grows with their data, or when they would rather keep their time-series data on a server of their own. QuestDB does that job for one fixed server cost, with a browser console for SQL, charts and CSV imports.
