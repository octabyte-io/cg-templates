---
tagline: Browse tables, run SQL and export data in MySQL and MariaDB.
category: developer-tools
alternativeTo: [navicat]
ease: some-setup
easeNote: You need a MySQL or MariaDB database already; give its address during setup, then sign in with that database's username and password.
license: GPL-2.0-only
goodFor: People who run MySQL or MariaDB, for example behind a website, and want to manage it from a browser
features:
  - title: Browse and edit your data
    text: Open any table, search and sort its rows, and add, change, copy or delete them.
  - title: Run SQL
    text: Write one query or a whole batch, see the results on the same page, and turn them into a chart.
  - title: Import and export
    text: Bring in SQL, CSV or XML files, and export to SQL, CSV, JSON, PDF and more. This template accepts SQL files up to 256 MB.
  - title: Build and change tables
    text: Create databases and tables, and change their columns and indexes with forms instead of SQL.
  - title: Manage database users
    text: Add MySQL accounts and choose what each one may read or change.
  - title: See how tables connect
    text: The Designer draws your tables and the links between them as a diagram.
  - title: Look after several servers
    text: List more than one database server during setup and pick between them on the sign-in page.
switching:
  gain:
    - Free and open source, with no paid edition
    - Nothing to install on each computer; it opens in a browser
    - Database users, privileges, triggers and stored procedures managed in the same place as the data
  different:
    - It works with MySQL and MariaDB only
    - It has no way to import saved Navicat connections
    - Navicat adds data and structure synchronization, data generation and SSH tunnels, which phpMyAdmin doesn't offer
    - There are no teams or shared connections; each person signs in with a database account
    - The project is working on version 6 and has said support for version 5, which this template installs, will end
faq:
  - q: Is phpMyAdmin free?
    a: "Yes, phpMyAdmin is free and open source under the GPL 2.0 licence, and there is no paid edition. You pay only for the server it runs on."
  - q: What is the default phpMyAdmin username and password?
    a: "There is no default phpMyAdmin username or password. You sign in with an account from your own MySQL or MariaDB database, and phpMyAdmin shows only what that account is allowed to see. For a database made in Cloudgate, the username and password are on its [Credentials tab](https://cloudgate.octabyte.io/docs/guide/databases#how-do-i-find-a-databases-connection-details). Accounts without a password are refused."
  - q: Which databases can I connect phpMyAdmin to?
    a: "phpMyAdmin connects to any MySQL or MariaDB database its server can reach over the network, as long as the database account may sign in from another machine. For a database made in Cloudgate on the same server, copy its Host from the Credentials tab. For one elsewhere, use its public address and [published port](https://cloudgate.octabyte.io/docs/guide/databases#publish-a-port-to-connect-from-outside). A database packed inside another app, such as the one that comes with the [WordPress](/templates/wordpress/) template, can't be reached without changing that app's setup."
  - q: Is phpMyAdmin a good alternative to Navicat?
    a: "Yes, if all your databases are MySQL or MariaDB and you mainly browse data, run SQL, import and export, and manage users. Navicat is a paid app you install on each computer, and it adds data synchronization, data generation and SSH tunnels. For several kinds of database, or shared connections for a team, look at [CloudBeaver](/templates/cloudbeaver/) instead."
  - q: Does phpMyAdmin work with PostgreSQL?
    a: "No, phpMyAdmin works only with MySQL and MariaDB. For PostgreSQL, use [pgAdmin](/templates/pgadmin/), or [CloudBeaver](/templates/cloudbeaver/) if you have a mix of databases."
  - q: Is it safe to put phpMyAdmin online?
    a: "It can be, if every database account has a strong password, because anyone who finds the address can try to sign in. phpMyAdmin has no limit on sign-in attempts, and two-factor sign-in is off until you set it up. Cloudgate gives it an HTTPS address, and this template lets visitors sign in only to the database servers you listed, not to one they type in."
  - q: "Do I need to move my data from Navicat to phpMyAdmin?"
    a: "No. phpMyAdmin opens the same MySQL or MariaDB database you use with Navicat, so there is nothing to move. It can't import saved Navicat connections; you give the database's address during setup instead."
  - q: How do I back up a database with phpMyAdmin?
    a: "Open the database, choose Export and save the SQL file; the Import tab loads it back. That is a copy you make by hand, so for regular backups of a database made in Cloudgate, [schedule database dumps](https://cloudgate.octabyte.io/docs/guide/backups#how-do-i-schedule-database-dumps) on its Backups tab. phpMyAdmin's own volume (phpmyadmin-sessions) holds only sign-in sessions. A whole-stack backup on the stack's Volume backups tab ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) would copy that volume to S3-compatible storage, but not your databases."
screenshots:
  - src: screenshots/browse-table.webp
    alt: "The customers table of the harbor_lane_bakery database open in phpMyAdmin, with ten rows such as Maple Street Cafe in Portland and Lena Ortiz in Salem showing id, name, email, city and joined date, Edit, Copy and Delete links on each row, the database tree on the left, and tabs for Browse, Structure, SQL, Search, Insert, Export and Import above"
    caption: "A table open in Browse, where you can filter, edit, copy and delete rows."
  - src: screenshots/sql-query.webp
    alt: "The result of a SQL query in phpMyAdmin that joins customers, orders, order_items and products, listing ten customers with their city, number of orders and total spent, led by Sam Okafor in Portland with 7 orders and 823.70, with Export, Display chart and Create view buttons below"
    caption: "A SQL query and its results, ready to export or turn into a chart."
  - src: screenshots/designer.webp
    alt: "The phpMyAdmin Designer showing the order_items, orders, products and customers tables as boxes that list each column and its type, with coloured lines linking order items to orders and products, and orders to customers"
    caption: "The Designer draws tables and the links between them."
  - src: screenshots/database-tables.webp
    alt: "The Structure tab of the harbor_lane_bakery database in phpMyAdmin, listing customers with 10 rows, orders with 48, order_items with 130 and products with 10, each with its size and links to browse, search, insert, empty or drop, and a Create new table form below"
    caption: "Every table in a database, with its row count and size."
---

Self-hosted phpMyAdmin is a free, open-source web app for managing MySQL and MariaDB databases from a browser, in place of a paid desktop client such as [Navicat](/alternatives/navicat/). You browse and edit tables, run SQL, import and export data, and decide what each database user may do.

It suits anyone with a website or app that keeps its data in MySQL. A bakery whose online shop runs on MariaDB, for example, could open the customers table to correct an email address, then run a query to see who spent the most and export the list as a CSV file.

phpMyAdmin doesn't include a database, and it has no accounts of its own. You give it the address of a database you already have, and each person signs in with a username and password from that database. That database can be one you made in Cloudgate on the same server, or one elsewhere that accepts connections from it. phpMyAdmin works only with MySQL and MariaDB; for PostgreSQL there is [pgAdmin](/templates/pgadmin/).

Cloudgate installs phpMyAdmin on a server Cloudgate provides or one you connect, and gives it a secure web address. A small server is enough. Use strong database passwords, because the sign-in page is open to the internet.
