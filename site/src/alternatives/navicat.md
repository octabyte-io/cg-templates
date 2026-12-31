---
apps:
  libredb-studio:
    fit: "Covers Navicat's everyday work in a browser tab for the whole team: connect to PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, SQLite, MongoDB, Redis and dozens more, write SQL with autocomplete, edit results with a double-click, draw ER diagrams from your real tables, compare two schemas, chart results and export to CSV or JSON. Single sign-on, roles and an audit log are free. It is younger than Navicat, with fewer data modelling and data transfer tools, and your server must be able to reach each database."
    import: no
  cloudbeaver:
    fit: "Covers most of Navicat's daily work in a browser: a navigator for connections, schemas and tables, a data editor for changing rows in place, a SQL editor with autocomplete and query plans, export to CSV, Excel, JSON, SQL and more, and CSV import into a table. The free Community Edition has no user limit and built-in drivers for PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, SQLite and more, but no MongoDB or Redis, no data modelling or ER diagrams, and no visual query builder."
    import: no
  bytebase:
    fit: "Covers Navicat's querying for teams: a web SQL editor for PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, MongoDB, Redis and more, where people browse tables, run queries and export results without their own database passwords, with every query recorded. It also reviews and rolls out schema changes and compares schemas between databases. It has no visual table designer, data modelling or data transfer tools like Navicat's, and the free Community plan covers up to 20 users and 10 database servers."
    import: no
  pgadmin:
    fit: "Covers Navicat's work on PostgreSQL: a SQL editor with query plans, dialogs for designing tables without writing SQL, a diagram tool that turns a design into SQL or draws one from an existing database, schema comparison, and backup and restore. It runs in the browser with an account for each person. It manages PostgreSQL only, so it does not replace Navicat for MySQL, SQL Server, Oracle or MongoDB."
    import: no
  phpmyadmin:
    fit: "Covers Navicat's work on MySQL and MariaDB: create and change tables in forms, edit rows, run SQL, manage database users, see tables as a diagram, and import or export SQL, CSV and more. People sign in with their own MySQL username, so there are no separate accounts or shared connections. It works with no other database engine and has no data synchronisation or modelling tools like Navicat's."
    import: no
moving: |
  Navicat keeps its connections on each person's computer and none of these apps has an importer, so you add each database again, once, on the server.

  In LibreDB Studio, sign in with the admin email you entered and the password Cloudgate generated, add each database as a connection, pasting its connection URL if you have one, with an SSH tunnel or SSL where needed. For the rest of your team, connect single sign-on such as Keycloak, Okta or Azure AD and give people admin or user roles. Copy saved queries into new tabs and save them there. Database passwords then live encrypted on your server instead of on each laptop.

  In CloudBeaver, sign in as the admin with the password Cloudgate created, add a connection for each database, then create users or teams and choose which connections each one can open. People sign in from their browser, and saved Navicat queries can be pasted into CloudBeaver's SQL editor, where scripts stay on the server.

  In pgAdmin, sign in with the email you entered and the password Cloudgate generated, then choose Add New Server and enter each PostgreSQL server's address, user and password. In phpMyAdmin there is nothing to add later: you give the address of your MySQL or MariaDB server during setup, and each person signs in with their database username and password. Both must be able to reach the database from your server, and a database inside another app's stack is not reachable as installed.

  For Bytebase, open its address and create the admin account, connect each database once as an instance, and invite your team with the access each person needs. Paste saved queries into Bytebase worksheets, and send schema changes through a Bytebase plan instead of editing tables directly. Keep a Navicat seat for whoever still needs its design, modelling or data transfer tools.
faq:
  - q: "Is there a free alternative to Navicat?"
    a: "Yes. LibreDB Studio is free and open source under the MIT licence, with no paid edition and no user limit. CloudBeaver Community Edition is also free and open source, with no limit on users: a web app on your server for browsing, editing, querying, importing and exporting data in PostgreSQL, MySQL, SQL Server, Oracle, SQLite and more. pgAdmin for PostgreSQL and phpMyAdmin for MySQL and MariaDB are free and open source too, with no paid edition. Bytebase's Community plan is free for up to 20 users and 10 database servers."
  - q: "Should I choose LibreDB Studio, CloudBeaver, pgAdmin, phpMyAdmin or Bytebase instead of Navicat?"
    a: "LibreDB Studio if your team wants a shared database client for everyday work: queries, editing data, ER diagrams, charts and exports, including MongoDB and Redis, with no user limit. CloudBeaver to keep editing rows and writing SQL from a browser for SQL databases, though its free edition has no MongoDB, Redis or ER diagrams. pgAdmin if every database you run is PostgreSQL, or phpMyAdmin if every one is MySQL or MariaDB; each goes deeper on its own engine, including tables, users and privileges. Bytebase if you want every query recorded and every schema change reviewed and approved before it runs, with a SQL editor alongside; its free Community plan covers up to 20 users and 10 database servers."
  - q: "Can LibreDB Studio draw ER diagrams like Navicat?"
    a: "Yes. It draws an interactive ER diagram from your real tables and foreign keys and exports it as PNG or SVG. It does not design new tables visually the way Navicat's modelling tools do; changes are written as SQL."
  - q: "Which of these apps has a table designer like Navicat?"
    a: "pgAdmin and phpMyAdmin, each for its own database. pgAdmin designs PostgreSQL tables in dialogs or on a diagram and generates the SQL; phpMyAdmin creates and changes MySQL and MariaDB tables in forms. In Bytebase, schema changes are written as SQL in a plan, checked by review rules and approved before they run. CloudBeaver's Community Edition edits data and runs SQL but has no ER diagrams or data modelling. For data modelling across several kinds of database, a desktop client is still the better tool."
  - q: "Is Bytebase open source?"
    a: "Partly. Bytebase is open core: most of its code is under the open-source MIT licence, while its enterprise code is under a separate commercial licence. The self-hosted Community plan is free for up to 20 users and 10 database servers."
  - q: "Can Bytebase export query results?"
    a: "Yes. The SQL editor exports results, and every query and export is kept in the history."
cost: "Yes. LibreDB Studio is free and open source under the MIT licence, with no paid edition: single sign-on, roles, the audit log and ER diagrams are all included. CloudBeaver Community Edition is free and open source under the Apache 2.0 licence, with no limit on users; ER diagrams, the visual query builder, MongoDB, single sign-on and query history are in its paid editions. pgAdmin, under the PostgreSQL Licence, and phpMyAdmin, under GPL-2.0, are free and open source with no paid edition. Bytebase's Community plan is free for up to 20 users and 10 database servers, and it is the edition Cloudgate installs; single sign-on, the audit log, data masking and just-in-time access need a paid Enterprise licence. Beyond that you pay only for your server."
---

Navicat is a desktop database client from PremiumSoft for MySQL, PostgreSQL, SQL Server, Oracle, MongoDB, Redis and other databases, with a query editor, visual table designer, data modelling and data transfer, sold per user as a licence or subscription.

Teams look for a Navicat alternative when each person needs a paid seat and a copy of the database passwords, and there is no shared record of who ran what. Self-hosted LibreDB Studio, open source under the MIT licence, gives the team one browser-based database client on your server, with a SQL editor, editable results, ER diagrams and charts, and no fee per user. CloudBeaver is another web database manager for SQL databases, with connections set up once by the admin and shared. If you run a single kind of database, pgAdmin for PostgreSQL or phpMyAdmin for MySQL and MariaDB goes deeper, with table design and user management included. Bytebase suits teams that want every query recorded and schema changes reviewed before they run, free for up to 20 users.
