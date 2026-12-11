---
tagline: Self-hosted database change reviews and a shared web SQL editor.
category: developer-tools
alternativeTo: [liquibase, datagrip, navicat]
ease: some-setup
easeNote: The first person to open it creates the admin account, then you connect your first database and invite your team.
license: MIT AND Bytebase-EE
goodFor: Development teams that want every database change reviewed and recorded
features:
  - title: Review changes before they run
    text: A developer writes the SQL in a plan, Bytebase checks it, a teammate reviews it, and it rolls out to test and then production.
  - title: Catch risky SQL early
    text: More than 200 SQL review rules flag risky or non-standard SQL before anything reaches the database.
  - title: Keep a history of every change
    text: Each database has a changelog of what changed, when and by whom, and you can keep your schema in Git with GitHub or GitLab.
  - title: Query data without sharing passwords
    text: A web SQL editor lets people run queries and export results through Bytebase, with every query kept in the history.
  - title: Back up before a change and roll back
    text: Turn on a backup of the affected data before a change runs, and roll it back in one click if something goes wrong.
  - title: Keep databases in step
    text: Compare the schema of two databases, such as staging and production, and sync the differences.
  - title: Work with many databases
    text: Connect PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, MongoDB, Redis, Snowflake, ClickHouse and more.
switching:
  gain:
    - A web page for every change, with checks, review and rollout, instead of scripts run from a laptop
    - One shared SQL editor, so fewer people need their own database passwords
    - A record of who changed or queried which database
    - The free Community plan has no per-user price for up to 20 people
  different:
    - Bytebase is a server you run, with its own database, not a command-line tool inside your build pipeline
    - The free Community plan allows up to 20 users and 10 database servers
    - Single sign-on, the audit log, custom approval steps and data masking need a paid Enterprise licence
    - It is not a full desktop database client for everyday design work
faq:
  - q: Is Bytebase free?
    a: "Yes, the self-hosted Community plan is free for up to 20 users and 10 database servers. Bytebase is open core: most of its code is under the open-source MIT licence, while its enterprise code is under a separate commercial licence. Features such as single sign-on, the audit log, custom approval workflows, data masking and just-in-time access need a paid Enterprise licence."
  - q: Is Bytebase a good alternative to Liquibase or Flyway?
    a: "Yes, if you want a web app where database changes are checked, reviewed and rolled out by a team. Liquibase and Flyway are command-line migration tools you run in your build pipeline; Bytebase adds SQL review rules, a review step, a changelog and a shared SQL editor. Bytebase can also sit in front of an existing Liquibase changelog library, with Liquibase still running the changes."
  - q: Which databases does Bytebase work with?
    a: "Bytebase works with PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, TiDB, CockroachDB and Spanner, and with MongoDB, Redis, Snowflake, BigQuery, Redshift, ClickHouse, Databricks and Elasticsearch, among others. Bytebase must be able to reach each database over the network."
  - q: Can Bytebase replace a desktop SQL client like DataGrip or Navicat?
    a: "Partly. Bytebase's web SQL editor covers running queries, browsing tables and exporting results, with every query recorded and no database passwords on people's laptops. A desktop client still has more tools for day-to-day database design work."
  - q: How do I sign in to Bytebase the first time?
    a: "The first person to open Bytebase's web address creates the admin account, so do this right after setup. There is no default password. A short setup then asks for your workspace name and first project, and you connect your first database."
  - q: What server size do I need for Bytebase?
    a: "A server with about 2 GB of memory for Bytebase plus its own database is enough for up to 5 users and 5 databases, which is what Cloudgate asks for. Bytebase recommends 4 GB for Bytebase itself once you reach about 20 users and 20 databases."
  - q: How do I back up self-hosted Bytebase?
    a: "Back up Bytebase's PostgreSQL volume (bytebase-db-data), which holds your projects, changes, history and database connections, together with its data volume (bytebase-data), and keep a copy of the POSTGRES_PASSWORD variable. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/change-review.webp
    alt: "A Bytebase change plan called Add gluten-free flag to products in the Online Shop project, targeting the bakery database in the Prod environment, with two SQL statements that add a gluten_free column to products and an index on orders, checks showing Success 2, review status Awaiting approval and a Ready for Review button"
    caption: "A database change with its SQL, passed checks and the review step before rollout."
  - src: screenshots/sql-editor.webp
    alt: "The Bytebase SQL editor connected to the bakery database in Prod, with a table list of customers, order_items, orders and products, a query that totals orders per customer, and a result grid of five customers with their city, order count and amount spent"
    caption: "The web SQL editor: browse tables, run a query and export the results."
  - src: screenshots/database-overview.webp
    alt: "The Bytebase page for the bakery database in the Prod environment, showing sync status OK and the customers, order_items, orders and products tables with row counts and sizes, plus Change Database, Sync Database, Export Schema and Open SQL Editor buttons"
    caption: "One database's overview, with its tables and the actions you can take."
---

Bytebase is a self-hosted database change management tool: one web app where your team proposes, checks, reviews and rolls out changes to its databases, instead of running migration scripts by hand or with Liquibase or Flyway. It also has a shared web SQL editor, so people can query data without each holding the database password.

Each change is a plan with its SQL. Bytebase checks it against more than 200 SQL review rules, a teammate reviews it, and Bytebase rolls it out to test and then production, recording it in the database's changelog. A small online bakery, for example, could have its developer add a "gluten-free" field to the products table, get it reviewed, try it on the staging copy and then apply it to the live shop.

Bytebase works with PostgreSQL, MySQL, SQL Server, Oracle, MongoDB, Snowflake and many more, and can keep your schema in Git. Its core is open source under the MIT licence and the self-hosted Community plan is free for up to 20 users; single sign-on, the audit log and custom approval flows need a paid Enterprise licence.

Cloudgate installs Bytebase on a server Cloudgate provides or one you connect, together with the database it needs, and gives it a secure web address. The first person to open that address creates the admin account.
