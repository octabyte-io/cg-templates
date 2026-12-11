---
apps:
  cloudbeaver:
    fit: "Covers DataGrip's everyday work in a browser: a tree of every connection, schema and table, a data editor for changing rows like a spreadsheet, a SQL editor with autocomplete, formatting and query plans, and export to CSV, Excel, JSON and SQL, with built-in drivers for PostgreSQL, MySQL, SQL Server, Oracle, SQLite, ClickHouse and more. The free Community Edition has no user limit, but no ER diagrams, visual query builder, MongoDB driver or query history, and fewer refactoring tools than a desktop IDE."
    import: no
  bytebase:
    fit: "Replaces DataGrip for the shared part of database work: a web SQL editor where people browse tables, run queries and export results through Bytebase, without holding database passwords on their laptops, and every query is kept in the history. It also reviews and rolls out schema changes and compares schemas between databases. It is not a full desktop IDE: it has fewer tools for designing tables, refactoring SQL and other day-to-day work, and the free Community plan covers up to 20 users and 10 database servers."
    import: no
moving: |
  DataGrip keeps its connections on each person's computer, so there is nothing to import into either app; you set each connection up once on the server instead.

  In CloudBeaver, sign in as the admin with the password Cloudgate created, add a connection for each database under New Connection, then create users or teams and choose which connections each one can open. People sign in from their browser and paste the queries they rely on into the SQL editor, where scripts are saved on the server.

  In Bytebase, open its address and create the admin account, connect each database once as an instance, and invite your team with the access each person needs. Saved queries can be pasted into Bytebase worksheets, and once everyone queries through Bytebase you can remove personal database passwords.
faq:
  - q: "Should I choose CloudBeaver or Bytebase instead of DataGrip?"
    a: "Choose CloudBeaver for everyday database work in the browser: browsing tables, editing rows, writing SQL and importing or exporting data, with no limit on users. Choose Bytebase if you mainly want every query recorded and schema changes reviewed before they run; its free plan covers up to 20 users and 10 database servers."
  - q: "Can CloudBeaver replace DataGrip for one developer?"
    a: "For browsing, editing and querying, yes, from any browser. DataGrip still has more IDE tools, such as SQL refactoring and ER diagrams, and CloudBeaver's Community Edition has no ER diagrams or visual query builder."
  - q: "Is Bytebase open source?"
    a: "Partly. Bytebase is open core: most of its code is under the open-source MIT licence, while its enterprise code is under a separate commercial licence. The self-hosted Community plan is free for up to 20 users and 10 database servers."
  - q: "Which databases do CloudBeaver and Bytebase work with?"
    a: "CloudBeaver's Community Edition has built-in drivers for PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, SQLite, ClickHouse, DuckDB, Db2, Firebird and Trino, but not MongoDB. Bytebase's SQL editor works with PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, MongoDB, Redis, Snowflake, ClickHouse and more. Both must be able to reach each database over the network."
cost: "Yes. CloudBeaver Community Edition is free and open source under the Apache 2.0 licence, with no limit on users; ER diagrams, the visual query builder, MongoDB, single sign-on and query history are in its paid editions. Bytebase's Community plan is free for up to 20 users and 10 database servers, and single sign-on, the audit log, data masking and just-in-time access need a paid Enterprise licence. Beyond that you pay only for your server."
---

DataGrip is JetBrains' desktop IDE for databases: it connects to many database engines, with smart SQL completion, a schema browser, data editing and refactoring, and it is paid per user for commercial work.

Teams look for a DataGrip alternative when every developer needs a paid seat and their own copy of the database passwords. CloudBeaver moves the daily work into a browser: the admin sets up each connection once on your server and shares it with the right people, with no fee per user. Bytebase suits teams that also want every query recorded and schema changes reviewed, free for up to 20 users.
