---
apps:
  libredb-studio:
    fit: "Does TablePlus's everyday job in a browser tab: connect to PostgreSQL, MySQL, SQL Server, SQLite, MongoDB, Redis and dozens more, write SQL with autocomplete for your own tables, edit a value with a double-click, filter results and export them to CSV or JSON. It adds ER diagrams, schema diff, charts and a data profiler, with single sign-on, roles and an audit log for a team. It is not a native desktop app, it is a young project, and your server must be able to reach each database."
    import: no
  cloudbeaver:
    fit: "Does TablePlus's core job from a browser instead of a desktop app: browse connections, schemas and tables, edit rows in place, filter and sort, write SQL with autocomplete and formatting, and export results to CSV, Excel, JSON and SQL, for PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, SQLite, ClickHouse and more. It is free with no limit on tabs or users, but it is a web app on a server rather than a fast native app, and the Community Edition has no MongoDB or Redis driver."
    import: no
  pgadmin:
    fit: "An option if every database you use is PostgreSQL: browse and edit tables, write SQL with autocomplete, export results to CSV, draw diagrams, compare schemas, back up and restore, and watch what the server is doing. It is a busier, heavier tool than TablePlus, made for looking after databases as well as querying them, and it connects to no other engine."
    import: no
moving: |
  TablePlus keeps connections on each computer and none of these apps has an importer, so you add each database again. In LibreDB Studio, sign in with the admin email you entered and the password Cloudgate generated, then add each connection, pasting its connection URL if you have one, with an SSH tunnel or SSL where your databases need it. For the rest of your team, connect single sign-on such as Keycloak, Okta or Azure AD and give people admin or user roles. Copy the queries you saved in TablePlus into new tabs and save them in LibreDB Studio.

  In CloudBeaver, sign in as the admin with the password Cloudgate created, add a connection for each database under New Connection, then create users or teams and choose which connections each one can open. CloudBeaver reaches your databases from its server, so each database must be reachable from there, or through an SSH tunnel set on the connection. Paste the queries you keep in TablePlus into CloudBeaver's SQL editor, where scripts are saved on the server.

  In pgAdmin, sign in with the email you entered and the password Cloudgate generated, then choose Add New Server and enter each PostgreSQL server's address, user and password. Your server must be able to reach the database.
faq:
  - q: "Is there a free alternative to TablePlus?"
    a: "Yes. LibreDB Studio is free and open source under the MIT licence, with no fee per device or per user. CloudBeaver Community Edition is free and open source under the Apache 2.0 licence, with no limit on tabs, windows or users. Both are database clients in your browser for browsing tables, editing rows, writing SQL and exporting data. pgAdmin is free and open source too, for PostgreSQL only."
  - q: "Should I choose LibreDB Studio, CloudBeaver or pgAdmin?"
    a: "LibreDB Studio for the widest choice of databases, MongoDB and Redis included, with ER diagrams. CloudBeaver for a simple shared client for SQL databases, where the admin decides who opens which connection. pgAdmin if you only use PostgreSQL and also create tables, manage roles or take backups."
  - q: "Is LibreDB Studio a desktop app like TablePlus?"
    a: "No, it is a web app you open in a browser tab, served from your own server. Desktop packages exist for Linux, but they run the same web app with a local server, not a native client like TablePlus."
  - q: "Can I edit data in LibreDB Studio like in TablePlus?"
    a: "Yes, on databases that allow it. Double-click a cell in the results grid to change its value, filter by column, and import or export CSV."
  - q: "Can a whole team share one LibreDB Studio?"
    a: "Yes. That is what it is built for: people sign in with their own account or single sign-on, have admin or user roles, and an audit log records sign-ins and actions, all in the free version."
  - q: "Does CloudBeaver work on a Mac, Windows and Linux?"
    a: "Yes, in any modern browser, because it runs on your server rather than on each computer. There is no desktop or phone app; DBeaver, from the same team, is the separate desktop client."
  - q: "Can CloudBeaver connect to Redis or MongoDB like TablePlus?"
    a: "Not in the free Community Edition. Its built-in drivers cover SQL databases such as PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, SQLite, ClickHouse, DuckDB, Db2 and Trino; MongoDB and other NoSQL drivers are in CloudBeaver's paid editions. LibreDB Studio connects to MongoDB and Redis for free."
  - q: "Can my whole team share CloudBeaver?"
    a: "Yes. The admin creates users and teams and chooses which database connections each one can open, so people sign in from their browser instead of keeping their own copy of every password."
---

TablePlus is a native desktop database client for macOS, Windows and Linux, with an iOS app, known for being fast and simple. It connects to PostgreSQL, MySQL, SQL Server, SQLite, Redis and other databases, and it is sold as a one-time licence for each device, with a team licence per seat, including a year of updates. Its free version limits how many tabs, windows and filters you can open at once.

Teams look for a TablePlus alternative when they want one shared database client rather than a licence and a set of database passwords on every laptop, or when they would rather not open their databases to each person's computer. Self-hosted LibreDB Studio, open source under the MIT licence, puts a SQL editor and database client in a browser tab, running on your server next to your databases, with no fee per device or per user and connection passwords stored encrypted on the server. CloudBeaver also runs on your server and opens in any browser, with connections set up once by the admin and shared with the right people, and no limit on tabs. If you only use PostgreSQL, pgAdmin adds the tools for running the database itself.
