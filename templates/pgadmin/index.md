---
tagline: Manage your PostgreSQL databases from any browser.
category: developer-tools
alternativeTo: [datagrip, navicat, tableplus]
ease: some-setup
easeNote: Sign in with the admin account Cloudgate creates, then add your PostgreSQL server with its address, user and password.
license: PostgreSQL
goodFor: Developers and small teams who run PostgreSQL and want to manage it from a browser
features:
  - title: Write and run SQL
    text: A query editor with autocomplete and a history of what you ran, with results you can chart or save to CSV.
  - title: Build tables without writing SQL
    text: Create and change tables, views, functions and roles by filling in forms.
  - title: Draw your database
    text: Design tables in a diagram, or draw one from an existing database, and turn it into SQL.
  - title: Compare two databases
    text: Schema Diff shows what differs between two databases on the same major version of PostgreSQL and writes the script to match them.
  - title: Back up and restore
    text: Save a table, a database or a whole server to a file when you choose, and restore from it later.
  - title: See what the server is doing
    text: A dashboard shows sessions, transactions and locks, and lets you cancel a query or end a session.
  - title: Give each person an account
    text: Create users and roles, choose which tools each role can use, and turn on two-step sign-in with an authenticator app.
switching:
  gain:
    - No licence fee, for one person or a whole team
    - Nothing to install on each computer; people sign in from a browser
    - PostgreSQL administration, table diagrams and schema comparison in one tool
    - Saved servers and query history stay on your own server
  different:
    - PostgreSQL and EDB Postgres Advanced Server only, so no MySQL, SQL Server or SQLite
    - Saved connections from DataGrip, Navicat or TablePlus do not import
    - Servers you share appear for every user, and each person enters their own database password
    - Backups are started by hand, with no built-in schedule
faq:
  - q: Is pgAdmin free?
    a: "Yes, pgAdmin is free and open source under the PostgreSQL Licence, including for commercial use. You pay only for the server it runs on."
  - q: Is pgAdmin a good alternative to DataGrip, Navicat or TablePlus?
    a: "Yes, if all your databases are PostgreSQL. pgAdmin covers SQL editing, table design, diagrams, schema comparison, backups and server monitoring in a browser. If you also use MySQL, SQL Server or other databases, [CloudBeaver](/templates/cloudbeaver/) or [LibreDB Studio](/templates/libredb-studio/) is a better fit."
  - q: Does pgAdmin work with MySQL?
    a: "No, pgAdmin works only with PostgreSQL and EDB Postgres Advanced Server. Version 9.20 supports PostgreSQL 15 to 19. For MySQL or MariaDB, use [phpMyAdmin](/templates/phpmyadmin/)."
  - q: How do I sign in to pgAdmin the first time?
    a: "Sign in with the email address you typed during setup and the password Cloudgate generated, shown as ADMIN_PASSWORD on the stack's [Variables tab](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file). There is no default password. Change the password inside pgAdmin, because editing the variable later has no effect, and type it carefully: pgAdmin locks an account after three failed sign-ins."
  - q: How do I connect pgAdmin to my PostgreSQL database?
    a: "Choose Add New Server in pgAdmin and enter the database's host, port, user and password. For a PostgreSQL database you created in Cloudgate on the same server, copy them from \"Inside the Environment\" on [its Credentials tab](https://cloudgate.octabyte.io/docs/guide/databases#how-do-i-find-a-databases-connection-details). A database hosted elsewhere must accept connections from your pgAdmin server. A database inside another app's stack can't be reached until you edit that stack to join Cloudgate's shared network."
  - q: What server size do I need for pgAdmin?
    a: "A small server with 1 GB of memory is enough. pgAdmin used about 250 MB with one database connection open in our test. Your PostgreSQL databases need their own memory on top if they run on the same server."
  - q: "Can I import my connections from DataGrip, Navicat or TablePlus?"
    a: "No. pgAdmin imports server lists only from its own JSON format, so you add each PostgreSQL server again by hand. There is no data to move, because it stays in your databases."
  - q: How do I back up self-hosted pgAdmin?
    a: "Back up pgAdmin's one volume (pgadmin-data), which holds its users, saved servers, preferences and any backup files you saved in pgAdmin. Your PostgreSQL data is not in it, so back up each database separately. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back."
screenshots:
  - src: screenshots/query-tool.webp
    alt: "pgAdmin's Query Tool with the query SELECT * FROM pg_class in the editor, an empty Scratch Pad on the right, and a Data Output grid below listing names such as users and users_email_key, with 403 rows in total"
    caption: "The Query Tool: write SQL at the top and see the results below."
    credit: { text: "pgAdmin · PostgreSQL Licence", url: "https://github.com/pgadmin-org/pgadmin4/tree/REL-9_20/docs/en_US/images" }
  - src: screenshots/erd-tool.webp
    alt: "pgAdmin's ERD Tool showing the dvdrental sample database as a diagram, with tables such as country, city, address, film, category and customer joined by lines, and toolbar buttons for 1-1, 1-M and M-M links"
    caption: "The ERD Tool draws your tables and the links between them."
    credit: { text: "pgAdmin · PostgreSQL Licence", url: "https://github.com/pgadmin-org/pgadmin4/tree/REL-9_20/docs/en_US/images" }
  - src: screenshots/schema-diff.webp
    alt: "pgAdmin's Schema Diff comparing source_db with target_db: the vendor table and two sequences are marked Source Only, the car table is marked Different, and three panes below show the source, target and difference SQL for car"
    caption: "Schema Diff lists what differs between two databases and shows the SQL behind it."
    credit: { text: "pgAdmin · PostgreSQL Licence", url: "https://github.com/pgadmin-org/pgadmin4/tree/REL-9_20/docs/en_US/images" }
  - src: screenshots/permissions.webp
    alt: "The Permissions tab of pgAdmin's User Management for the User role, with ticked boxes for Change Password, Manage Server, Backup Tool, Query Tool, Schema Diff, ERD Tool and other tools"
    caption: "Permissions: choose which pgAdmin tools each role can use."
    credit: { text: "pgAdmin · PostgreSQL Licence", url: "https://github.com/pgadmin-org/pgadmin4/tree/REL-9_20/docs/en_US/images" }
---

Self-hosted pgAdmin is a free, open-source web tool for managing PostgreSQL databases, and it can replace paid desktop clients such as DataGrip, Navicat and TablePlus if PostgreSQL is all you use. You browse tables, edit data, run SQL, design tables and back up databases from a browser.

A bakery whose online orders are stored in PostgreSQL, for example, could have its developer see which queries are running on the dashboard, save this month's orders to CSV for the accountant, and take a backup before changing a table.

Each person signs in with their own account, and an admin chooses which tools each role can use. An optional AI assistant can help with SQL, but it does nothing until you connect a provider. pgAdmin is aimed at people comfortable with databases; for a spreadsheet-style view of the same data, look at [Mathesar](/templates/mathesar/).

Cloudgate installs pgAdmin on a server Cloudgate provides or one you connect, gives it a secure web address and creates your admin account. pgAdmin does not include a database: you connect it to PostgreSQL servers you already have or create. Email is not set up, so there is no password reset link on the sign-in page.
