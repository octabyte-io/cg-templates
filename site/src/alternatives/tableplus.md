---
apps:
  cloudbeaver:
    fit: "Does TablePlus's core job from a browser instead of a desktop app: browse connections, schemas and tables, edit rows in place, filter and sort, write SQL with autocomplete and formatting, and export results to CSV, Excel, JSON and SQL, for PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, SQLite, ClickHouse and more. It is free with no limit on tabs or users, but it is a web app on a server rather than a fast native app, and the Community Edition has no MongoDB or Redis driver."
    import: no
moving: |
  TablePlus keeps its connections on each computer, so there is nothing to import. Sign in to CloudBeaver as the admin with the password Cloudgate created, add a connection for each database under New Connection, then create users or teams and choose which connections each one can open. CloudBeaver reaches your databases from its server, so each database must be reachable from there, or through an SSH tunnel set on the connection. Paste the queries you keep in TablePlus into CloudBeaver's SQL editor, where scripts are saved on the server.
faq:
  - q: "Is there a free alternative to TablePlus?"
    a: "Yes. CloudBeaver Community Edition is free and open source under the Apache 2.0 licence: a database manager in your browser for browsing tables, editing rows, writing SQL and exporting data, with no limit on tabs, windows or users."
  - q: "Does CloudBeaver work on a Mac, Windows and Linux?"
    a: "Yes, in any modern browser, because it runs on your server rather than on each computer. There is no desktop or phone app; DBeaver, from the same team, is the separate desktop client."
  - q: "Can CloudBeaver connect to Redis or MongoDB like TablePlus?"
    a: "Not in the free Community Edition. Its built-in drivers cover SQL databases such as PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, SQLite, ClickHouse, DuckDB, Db2 and Trino; MongoDB and other NoSQL drivers are in CloudBeaver's paid editions."
  - q: "Can my whole team share CloudBeaver?"
    a: "Yes. The admin creates users and teams and chooses which database connections each one can open, so people sign in from their browser instead of keeping their own copy of every password."
---

TablePlus is a native desktop app for working with databases such as PostgreSQL, MySQL, SQL Server, SQLite and Redis, on macOS, Windows, Linux and iOS. Its free version limits how many tabs, windows and filters you can open at once, and paid licences are one-time purchases, per device or per seat for teams, that include a year of updates.

People look for a TablePlus alternative when they want a free tool with no limits on tabs, or one place their whole team can use without buying a licence for each computer. CloudBeaver runs on your server and opens in any browser, with connections set up once by the admin and shared with the right people.
