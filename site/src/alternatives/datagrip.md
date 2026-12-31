---
apps:
  libredb-studio:
    fit: "Does DataGrip's everyday work in a browser tab: a SQL editor built on the same core as VS Code with autocomplete for your own tables, tabs and saved queries, a results grid with inline editing, filters and CSV or JSON export, ER diagrams, schema diff and visual query plans, across PostgreSQL, MySQL, SQL Server, Oracle, MongoDB, Redis and dozens more. Single sign-on, admin and user roles and an audit log are free, with no user limit. It is a young project, with less of DataGrip's refactoring and code tooling for large SQL projects."
    import: no
  cloudbeaver:
    fit: "Covers DataGrip's everyday work in a browser: a tree of every connection, schema and table, a data editor for changing rows like a spreadsheet, a SQL editor with autocomplete, formatting and query plans, and export to CSV, Excel, JSON and SQL, with built-in drivers for PostgreSQL, MySQL, SQL Server, Oracle, SQLite, ClickHouse and more. The free Community Edition has no user limit, but no ER diagrams, visual query builder, MongoDB driver or query history, and fewer refactoring tools than a desktop IDE."
    import: no
  bytebase:
    fit: "Replaces DataGrip for the shared part of database work: a web SQL editor where people browse tables, run queries and export results through Bytebase, without holding database passwords on their laptops, and every query is kept in the history. It also reviews and rolls out schema changes and compares schemas between databases. It is not a full desktop IDE: it has fewer tools for designing tables, refactoring SQL and other day-to-day work, and the free Community plan covers up to 20 users and 10 database servers."
    import: no
  pgadmin:
    fit: "Suits teams whose databases are all PostgreSQL. It goes further than a query tool: a SQL editor with autocomplete and query plans, dialogs for creating tables, roles and functions, diagrams drawn from a live database, schema comparison, backup and restore, and a view of running sessions and locks. Each person signs in with their own account. It works with no other database engine and has fewer SQL refactoring tools than DataGrip."
    import: no
moving: |
  DataGrip keeps its connections on each person's computer and none of these apps has an importer, so you add each database again, once, on the server.

  In LibreDB Studio, sign in with the admin email you entered and the password Cloudgate generated, add each database as a connection, pasting its connection URL if you have one, with an SSH tunnel or SSL where needed. For the rest of your team, connect single sign-on such as Keycloak, Okta or Azure AD and give people admin or user roles. Copy saved queries into new tabs and save them there. Database passwords then live encrypted on your server instead of on each laptop.

  In CloudBeaver, sign in as the admin with the password Cloudgate created, add a connection for each database under New Connection, then create users or teams and choose which connections each one can open. People sign in from their browser and paste the queries they rely on into the SQL editor, where scripts are saved on the server.

  In pgAdmin, sign in with the email you entered and the password Cloudgate generated, then choose Add New Server and enter each PostgreSQL server's address, user and password. Add an account for each colleague; servers you mark as shared appear for everyone, but each person enters their own database password.

  For Bytebase, open its address and create the admin account, connect each database once as an instance, and invite your team with the access each person needs. People then open the SQL editor in the browser instead of their own DataGrip connections; saved queries they rely on can be pasted into Bytebase worksheets. Once everyone queries through Bytebase, you can remove personal database passwords.
faq:
  - q: "Should I choose LibreDB Studio, CloudBeaver, pgAdmin or Bytebase instead of DataGrip?"
    a: "LibreDB Studio if you want an everyday database client in the browser: writing queries, editing data, ER diagrams and charts, with single sign-on and roles free and no user limit. CloudBeaver also covers browsing tables, editing rows, writing SQL and importing or exporting data with no limit on users, but its free Community Edition has no ER diagrams or MongoDB driver. pgAdmin if everything you run is PostgreSQL and you want to look after the server as well as query it. Bytebase if your main need is reviewing and rolling out schema changes, with a shared SQL editor that records every query; its free Community plan covers up to 20 users and 10 database servers."
  - q: "Does LibreDB Studio send my data to an AI service?"
    a: "No, not unless you connect one. Its AI features use your own Gemini, OpenAI or local Ollama model, and with no model set up they are hidden and nothing leaves your network."
  - q: "Can CloudBeaver replace DataGrip for one developer?"
    a: "For browsing, editing and querying, yes, from any browser. DataGrip still has more IDE tools, such as SQL refactoring and ER diagrams, and CloudBeaver's Community Edition has no ER diagrams or visual query builder."
  - q: "Is Bytebase open source?"
    a: "Partly. Bytebase is open core: most of its code is under the open-source MIT licence, while its enterprise code is under a separate commercial licence. The self-hosted Community plan is free for up to 20 users and 10 database servers."
  - q: "Can Bytebase replace DataGrip for one developer?"
    a: "Usually not. Bytebase's strength is shared access, review and history for a team; one developer working alone gets more from a desktop client. It suits teams that want queries and schema changes to go through one controlled place."
  - q: "Which databases do CloudBeaver and Bytebase work with?"
    a: "CloudBeaver's Community Edition has built-in drivers for PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, SQLite, ClickHouse, DuckDB, Db2, Firebird and Trino, but not MongoDB. Bytebase's SQL editor works with PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, MongoDB, Redis, Snowflake, ClickHouse and more. Both must be able to reach each database over the network."
cost: "Yes. LibreDB Studio is free and open source under the MIT licence, with no paid edition: single sign-on, roles, the audit log and ER diagrams are all included. CloudBeaver Community Edition is free and open source under the Apache 2.0 licence, with no limit on users; ER diagrams, the visual query builder, MongoDB, single sign-on and query history are in its paid editions. pgAdmin is free and open source under the PostgreSQL Licence, with no paid edition. Bytebase's Community plan is free for up to 20 users and 10 database servers, and it is the edition Cloudgate installs; single sign-on, the audit log, data masking and just-in-time access need a paid Enterprise licence. Beyond that you pay only for your server."
---

DataGrip is JetBrains' desktop IDE for databases: it connects to many database engines, with smart SQL completion, a schema browser, data editing and refactoring, and it is paid per user for commercial work.

Teams look for a DataGrip alternative when every developer needs a seat and their own database passwords, and nobody can see who ran what against production. Self-hosted LibreDB Studio, open source under the MIT licence, moves the database client into a browser tab on your server, with single sign-on, roles and an audit log free and no user limit, and connection passwords stored encrypted on the server. CloudBeaver also moves the daily work into a browser: the admin sets up each connection once on your server and shares it with the right people, with no fee per user. If your databases are all PostgreSQL, pgAdmin adds server administration, diagrams and backups to the query editor. Bytebase takes a different route for teams that want schema changes reviewed: a shared web SQL editor that records every query, free for up to 20 users.
