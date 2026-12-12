---
tagline: A self-hosted SQL editor and database client in your browser.
category: developer-tools
alternativeTo: [datagrip, navicat, tableplus]
ease: some-setup
easeNote: Sign in with the admin email you entered and the password Cloudgate generated, then add your first database connection.
license: MIT
goodFor: Teams that want one shared, browser-based database client for all their databases
features:
  - title: Write and run SQL in the browser
    text: An editor built on the same core as VS Code suggests your own tables and columns as you type, with tabs, saved queries and a command palette.
  - title: One client for many databases
    text: Connect PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, SQLite, MongoDB, Redis, ClickHouse and dozens more from the same screen.
  - title: Browse, edit and export data
    text: Filter results by column, change a value with a double-click, build a pivot table, and export to CSV or JSON.
  - title: See your database as a diagram
    text: Draw an ER diagram from your real tables and relationships, compare two schemas side by side, and read query plans as a picture.
  - title: Chart and profile your data
    text: Turn a result into one of eight chart types, save charts to a dashboard, and profile a table's columns in one click.
  - title: Share it safely with your team
    text: Give people admin or user roles, sign in with single sign-on such as Keycloak, Okta or Azure AD, and keep an audit log of who did what.
  - title: Optional AI that you control
    text: Connect your own Gemini, OpenAI or local Ollama model to explain queries and query plans, or leave AI off so nothing leaves your network.
switching:
  gain:
    - One client in a browser tab for the whole team, with nothing to install on each laptop
    - Single sign-on, roles, the audit log and ER diagrams are all free, with no fee per user
    - Database passwords stay on your server, stored encrypted, instead of on every laptop
    - It runs next to your databases, so you don't have to open them to the internet
  different:
    - LibreDB Studio is a young project; DataGrip and Navicat have many more years of tooling behind them
    - A desktop IDE such as DataGrip has deeper code tools for large SQL projects
    - There is no import of saved connections from DataGrip, Navicat or TablePlus; you add each database again
    - Your server must be able to reach each database you connect
faq:
  - q: Is LibreDB Studio free?
    a: "Yes, LibreDB Studio is free and open source under the MIT licence, and there is no paid edition: single sign-on, roles, the audit log, ER diagrams and the AI features are all in the free version. When you self-host it, you pay only for your server."
  - q: Is LibreDB Studio a good alternative to DataGrip or Navicat?
    a: "Yes, if your team wants a shared database client in the browser rather than a desktop app on every laptop. LibreDB Studio covers writing and running SQL, editing data, ER diagrams, schema comparison, charts and exports, with sign-in and roles for each person. DataGrip and Navicat are mature desktop apps sold per user, with more tools for large SQL projects and database design."
  - q: Which databases does LibreDB Studio work with?
    a: "LibreDB Studio works with more than 40 database engines, including PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, SQLite, DuckDB, ClickHouse, MongoDB, Redis, Cassandra, Elasticsearch, BigQuery and Snowflake. It can connect through an SSH tunnel or with SSL, but your server must be able to reach each database."
  - q: How do I sign in to LibreDB Studio the first time?
    a: "Open your LibreDB Studio address and sign in with the admin email you entered during setup and the password Cloudgate generated, which is on the stack's Variables tab ([user guide](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file)). Then add your first database connection, which is saved on the server under your account, and create accounts for your teammates under Admin, Accounts; each person's connections and saved queries are their own."
  - q: Does my data leave my server when I use the AI features?
    a: "No, not unless you connect an AI model. With no model set up, the AI features stay hidden and nothing is sent anywhere. If you add one, you choose it: Gemini, OpenAI, any OpenAI-compatible service, or a local Ollama model that keeps everything on your own machines."
  - q: What server size do I need for LibreDB Studio?
    a: "A small server is enough. LibreDB Studio is a single app with no database of its own to run, and the project's own default setup reserves 256 MB of memory and allows up to 512 MB."
  - q: How do I back up self-hosted LibreDB Studio?
    a: "Back up its one data volume (libredb-studio-data), which holds accounts, saved connections, saved queries and settings, and keep a copy of the JWT_SECRET variable: saved database passwords are encrypted with a key made from JWT_SECRET, so without it they can't be read. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/sql-editor.webp
    alt: "The LibreDB Studio SQL editor in dark mode, with a sidebar listing the Sample (Employees) connection and its tables department, dept_emp, dept_manager, employee, salary and title, a query tab running SELECT * FROM employee, and a results grid of 50 rows with employee numbers, masked birth dates, first and last names, gender and hire dates, above tabs for Explain, History, Saved, Charts, Pivot, Docs, Diff and Dashboard"
    caption: "The SQL editor: pick a table, run a query and work with the results."
    credit: { text: "LibreDB Studio · MIT", url: "https://github.com/libredb/libredb-studio" }
  - src: screenshots/er-diagram.webp
    alt: "The LibreDB Studio ER Visualizer showing 8 tables and 6 relationships, with the employee and department tables linked to dept_emp, dept_manager, salary and title, each box listing its columns and types, plus PNG, SVG and Compact buttons, zoom controls and a minimap"
    caption: "An ER diagram drawn from the database's real tables and relationships."
    credit: { text: "LibreDB Studio · MIT", url: "https://github.com/libredb/libredb-studio" }
  - src: screenshots/new-connection.webp
    alt: "The LibreDB Studio New Connection dialog with a connection name, a query timeout of 60000 ms, environment labels PROD, STAGING, DEV and LOCAL, tiles for PostgreSQL, MySQL, SQLite, Oracle, SQL Server and MongoDB, a Paste URL link, and Test Connection and Establish Connection buttons"
    caption: "Adding a database: choose its type, label its environment and test the connection."
    credit: { text: "LibreDB Studio · MIT", url: "https://github.com/libredb/libredb-studio" }
  - src: screenshots/data-profiler.webp
    alt: "The LibreDB Studio Data Profiler for the employee table, showing 300,024 rows, 6 columns and 0% empty values, with a profile for each column listing its distinct values, empty share, smallest and largest value and sample values"
    caption: "The data profiler sums up every column of a table in one click."
    credit: { text: "LibreDB Studio · MIT", url: "https://github.com/libredb/libredb-studio" }
---

Self-hosted LibreDB Studio is a free, open-source SQL editor and database client that runs in your browser, a web-based alternative to desktop tools such as DataGrip, Navicat and TablePlus. You run it on your own server, next to your databases, and everyone on your team opens it in a browser tab instead of installing a database app on each laptop.

From one screen you can write and run queries, browse and edit tables, draw an ER diagram, compare two versions of a schema, chart results and export them to CSV or JSON. It works with PostgreSQL, MySQL, SQL Server, Oracle, SQLite, MongoDB, Redis and dozens more. A small online shop, for example, could give its developer and its bookkeeper their own sign-ins: the developer checks the orders table after a change, while the bookkeeper runs a saved monthly sales query and downloads it as a spreadsheet.

Single sign-on, admin and user roles, the audit log and the optional AI helpers are all in the free MIT version. The AI stays off until you connect a model of your choice, including a local one.

Cloudgate installs LibreDB Studio on a server Cloudgate provides or one you connect, and gives it a secure web address. You sign in with the admin email you entered during setup and the password Cloudgate generated.
