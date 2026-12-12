---
tagline: A self-hosted web database manager for your whole team.
category: developer-tools
alternativeTo: [datagrip, navicat, tableplus]
ease: some-setup
easeNote: Sign in with the admin account Cloudgate creates, then add a connection to your first database and invite your team.
license: Apache-2.0
goodFor: Small teams who want one shared, browser-based place to browse, edit and query their databases
features:
  - title: Browse every database in one tree
    text: See your connections, databases, schemas, tables and views side by side, and open any table with a double-click.
  - title: Edit rows like a spreadsheet
    text: Change values in place, add, copy or delete rows, filter and sort, and follow a row to the records linked to it.
  - title: Write and run SQL
    text: A SQL editor with autocomplete, formatting and query plans, with your scripts saved on the server for next time.
  - title: Import and export data
    text: Export tables and query results to CSV, Excel, JSON, SQL and other formats, and import CSV files into a table.
  - title: Give each person the right access
    text: Create users and teams and choose which database connections each one can open, with sign-in through local accounts or LDAP.
  - title: Ask AI for a query
    text: An optional AI chat writes and fixes SQL for you, with OpenAI, GitHub Copilot or a local model through Ollama, and the admin can turn it off.
  - title: Work with many database types
    text: PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, SQLite, ClickHouse, DuckDB, Db2, Firebird and Trino drivers come built in.
switching:
  gain:
    - Nothing to install on each laptop; people sign in from any browser
    - No licence fee per user for the Community Edition
    - Database connections set up once by the admin and shared with the right people
    - One app for PostgreSQL, MySQL, SQL Server and more, instead of a separate tool for each
  different:
    - ER diagrams, charts, the visual query builder and query history are only in DBeaver's paid editions
    - MongoDB and other NoSQL databases need a paid edition; Community covers SQL databases
    - It has fewer refactoring and code tools than a desktop database IDE
    - It can only reach databases its server can reach over the network
faq:
  - q: Is CloudBeaver free?
    a: "Yes, CloudBeaver Community Edition is free and open source under the Apache 2.0 licence, with no limit on users or connections. DBeaver also sells paid editions, such as CloudBeaver Enterprise, that add ER diagrams, charts, a visual query builder, MongoDB and other NoSQL databases, single sign-on and an audit log. Cloudgate installs the free Community Edition."
  - q: Is CloudBeaver a good alternative to DataGrip or Navicat?
    a: "Yes, if your team wants a shared database tool in the browser rather than a desktop app on each computer. CloudBeaver covers browsing tables, editing rows, running SQL and importing and exporting data, with users and teams to control who sees which database. DataGrip and Navicat are paid desktop clients with more design and refactoring tools, such as ER diagrams, which CloudBeaver keeps for its paid editions."
  - q: Which databases does CloudBeaver Community work with?
    a: "CloudBeaver Community comes with drivers for PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, SQLite, ClickHouse, DuckDB, Db2, Firebird, H2, Trino and LibSQL. MongoDB, Snowflake and other NoSQL or cloud databases need a paid edition. Each database must be reachable from your CloudBeaver server, for example one on the same server or one with a public address."
  - q: What is the difference between CloudBeaver and DBeaver or phpMyAdmin?
    a: "CloudBeaver is the web version of DBeaver from the same team: DBeaver is a desktop app for one person, while CloudBeaver runs on a server and many people sign in to it from a browser. Unlike phpMyAdmin, which works only with MySQL and MariaDB, or pgAdmin, which works only with PostgreSQL, CloudBeaver handles many database types in one place."
  - q: How do I sign in to CloudBeaver the first time?
    a: "Open your CloudBeaver address and sign in as cbadmin with the password Cloudgate generated, shown as CB_ADMIN_PASSWORD on the stack's [Variables tab](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file). Cloudgate finishes CloudBeaver's setup for you and turns off anonymous access, so only signed-in users can open it. Then choose New Connection to add your first database, and create more users under Administration."
  - q: What server size do I need for CloudBeaver?
    a: "A medium server is enough for a small team. CloudBeaver used about 280 MB of memory when idle in our test, and it uses more with many open connections and large query results."
  - q: How do I back up self-hosted CloudBeaver?
    a: "Back up CloudBeaver's one volume (cloudbeaver-workspace), which holds its users, teams, settings, saved connections and SQL scripts; your actual data stays in the databases CloudBeaver connects to, which need their own backups. Keep a copy of the CB_ADMIN_PASSWORD variable too. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back."
screenshots:
  - src: screenshots/sql-editor.webp
    alt: "The CloudBeaver SQL editor connected to the Harbor Lane Bakery PostgreSQL database, with a query that joins orders, customers and products to total each customer's spending, a result grid of ten customers led by Pine Hill School in Salem with 6 orders and 596.1 spent, and the database tree on the left open at the customers, orders and products tables"
    caption: "The SQL editor: write a query and see the results under it."
  - src: screenshots/data-editor.webp
    alt: "The customers table of the Harbor Lane Bakery database open in CloudBeaver's data editor, with id, name, email, city and joined columns and ten rows such as Maple Street Cafe in Portland and Lena Ortiz in Salem, a filter box above the grid and Value, Grouping and References panels on the right"
    caption: "A table opened in the data editor, ready to filter, sort and edit."
  - src: screenshots/users-administration.webp
    alt: "CloudBeaver's Administration page on the Users tab of Users and Teams, listing cbadmin in the admin and user teams with a last login date, and lena.ortiz and sam.okafor in the user team, each enabled, with a Create user button and a menu for Server Configuration, Settings, AI Settings and Product Information"
    caption: "Users and teams in Administration, where you choose who can open which database."
---

CloudBeaver is a self-hosted web database manager: your team browses tables, edits rows and runs SQL on PostgreSQL, MySQL, SQL Server and other databases from a browser, instead of installing a desktop client such as DataGrip or Navicat on every computer. The Community Edition, from the team behind DBeaver, is free and open source under the Apache 2.0 licence.

You add each database once, then give people access by user or team. A bakery that runs its online orders on PostgreSQL, for example, could let the owner open the customers table to fix an email address, while the developer who built the shop runs a monthly sales query and exports it to Excel, both without sharing the database password.

CloudBeaver Community includes the data editor, a SQL editor with autocomplete, CSV import, export to many formats, LDAP sign-in and an optional AI chat that writes SQL. ER diagrams, charts, MongoDB support and single sign-on are only in DBeaver's paid editions.

Cloudgate installs CloudBeaver on a server Cloudgate provides or one you connect, gives it a secure web address and creates the admin account for you, so the app is never left open to strangers.
