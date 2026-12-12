---
tagline: Self-hosted DreamFactory turns your database into a secure REST API.
category: developer-tools
alternativeTo: [cdata-api-server]
ease: some-setup
easeNote: Sign in with the email you typed and the password Cloudgate created, connect your database, then create a role and an API key for each app that will use it.
license: Apache-2.0
goodFor: Developers and IT teams who need a documented, access-controlled REST API over an existing PostgreSQL or cloud database, without writing a backend
features:
  - title: Get an API without writing one
    text: Connect a database and every table gets endpoints to list, add, change and delete records, with filters, sorting, paging and related records.
  - title: Read the docs it writes
    text: Each API comes with OpenAPI documentation you can download and a console to try every call in the browser.
  - title: Decide who can do what
    text: Roles allow or block each table and action, such as read-only for your website and read-and-update for a delivery app, and each app gets its own API key.
  - title: Look through your data
    text: The Data Explorer shows your tables and rows with filters, and copies the matching API call so you can paste it into your code.
  - title: Connect more than databases
    text: Turn S3, Azure Blob, SFTP or local file storage, email and other web services into the same kind of API.
  - title: Let AI assistants use your data
    text: The built-in MCP server lets Claude, ChatGPT or Cursor call your APIs as tools, within the roles you set.
switching:
  gain:
    - No licence fee for the open-source edition; you pay for your server
    - Your data and API keys stay on your own server
    - An API for a PostgreSQL, SQLite or cloud database in minutes, with documentation written for you
    - A built-in MCP server for AI assistants
  different:
    - It generates and secures database APIs only, with no integration flows between apps
    - MySQL, MariaDB, SQL Server, Oracle, MongoDB and Snowflake connectors are paid, as are scripting, rate limits, data masking and SAML or LDAP sign-in
    - REST only, with no GraphQL
    - The console is built for developers and shows a banner and locked menu items for the paid edition
faq:
  - q: Is DreamFactory free?
    a: Yes, DreamFactory's open-source edition is free under the Apache-2.0 licence, and that is what this template installs. You pay only for your server. DreamFactory also sells commercial editions that add more database connectors, server-side scripting, rate limiting, data masking and enterprise sign-in.
  - q: Does the free DreamFactory work with MySQL or SQL Server?
    a: No, MySQL, MariaDB, SQL Server, Oracle, MongoDB and Snowflake connectors are only in DreamFactory's commercial editions. The open-source edition connects to PostgreSQL, SQLite, AlloyDB, Amazon Redshift, DynamoDB, Azure Table Storage, Azure DocumentDB, Cassandra, CouchDB and Firebird.
  - q: How do I sign in to DreamFactory the first time?
    a: "You sign in with the admin email you typed when you deployed DreamFactory and a strong password Cloudgate created for it, shown as ADMIN_PASSWORD on the stack's [Variables tab](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file). There is no default login, and the sign-in page opens at your DreamFactory address."
  - q: Can AI assistants such as Claude or ChatGPT use DreamFactory?
    a: Yes, DreamFactory has a built-in MCP server that offers your generated APIs as tools to AI assistants such as Claude Desktop, ChatGPT and Cursor. Each request goes through the same roles and API keys as any other app, so the assistant sees only what you allow.
  - q: What server size do I need for DreamFactory?
    a: A medium server with 2 GB of memory is a good start. DreamFactory with its own MySQL settings database and Redis cache uses about 0.6 GB when idle, and DreamFactory publishes no minimum, so move up as your API traffic grows.
  - q: How do I back up self-hosted DreamFactory?
    a: "Back up its three volumes: dreamfactory-db-data (your services, roles, API keys, users and settings), dreamfactory-storage (files and logs) and dreamfactory-redis-data (the cache). Also keep a copy of the APP_KEY variable, which unlocks the database passwords DreamFactory stores, and the MYSQL_PASSWORD, MYSQL_ROOT_PASSWORD and ADMIN_PASSWORD variables. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back."
screenshots:
  - src: screenshots/data-explorer.webp
    alt: "The DreamFactory Data Explorer with a bakery's PostgreSQL API open, its customers, order_items, orders and products tables, the orders table showing five orders with order date, status such as delivered, packed and new, and total, and above it the matching REST call with a Copy curl button and the delivery_app role that can read it"
    caption: "Browsing a connected database and copying the API call for what you see."
  - src: screenshots/api-docs.webp
    alt: "The DreamFactory API Docs page for the Bakery orders API, marked API status Healthy, with a Download Api Documentation button, a list of generated GET, POST, PUT, PATCH and DELETE endpoints, and a request panel with parameters and a Send button"
    caption: "Documentation written for every API, with a console to try each call."
  - src: screenshots/api-keys.webp
    alt: "The DreamFactory API Keys list with keys for a shop website with read-only access to products and a delivery app whose drivers see and update today's orders, each showing its role, key and when it was last used"
    caption: "One API key per app, each tied to a role that limits what it can reach."
  - src: screenshots/database-connectors.webp
    alt: "The DreamFactory Create Database API wizard, with steps for service type, details, options and security, and the database types of the open-source edition: AlloyDB, Amazon DynamoDB, Amazon Redshift, Azure DocumentDB, Azure Table Storage, Cassandra, CouchDB, Firebird, PostgreSQL and SQLite"
    caption: "Choosing the database to turn into an API."
---

DreamFactory is an open-source REST API generator: it connects to a database you already have and turns it into a secure, documented API, a self-hosted alternative to CData API Server. It reads your tables, views and stored procedures and publishes endpoints for them in minutes, with no backend code to write.

You decide who can reach what. Each website, phone app, partner or AI assistant gets its own API key, tied to a role that allows only the tables and actions it needs. A bakery, for example, could let its online shop read the product list while its delivery drivers' app sees and updates the day's orders, both from the same PostgreSQL database, with neither able to touch customer records.

The open-source edition works with PostgreSQL, SQLite, Amazon Redshift, DynamoDB, Cassandra and other databases, plus file storage such as S3 and SFTP, and its MCP server lets Claude, ChatGPT and other assistants use your data within those rules. MySQL, SQL Server, Oracle and MongoDB need DreamFactory's paid edition.

Cloudgate installs DreamFactory on a server Cloudgate provides or one you connect, with the databases it needs for its own settings, and gives it a secure web address. Sign in with your email and the password Cloudgate created, then connect your first database.
