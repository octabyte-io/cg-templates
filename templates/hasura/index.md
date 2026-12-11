---
tagline: Self-hosted Hasura turns your Postgres database into a GraphQL API.
category: developer-tools
alternativeTo: [aws-appsync]
ease: some-setup
easeNote: Open the console with the admin secret Cloudgate created, create your tables, then set the permissions your app needs.
license: Apache-2.0
goodFor: Developers who want a ready GraphQL or REST API with permissions on their own PostgreSQL database, without writing a backend
features:
  - title: Get an API without writing one
    text: Each table you create or connect gets GraphQL queries with filters, sorting, paging and totals, plus insert, update and delete.
  - title: Update screens live
    text: Turn any query into a subscription, so an app sees new rows the moment they are saved.
  - title: Decide who sees which rows
    text: Give each role its own rules down to single rows and columns, such as letting a customer see only their own orders.
  - title: React to changes
    text: Event triggers call a webhook when a row is added, changed or removed, and scheduled triggers run on a timetable.
  - title: Add your own logic
    text: Actions and remote schemas bring your own REST endpoints or other GraphQL APIs into the same API.
  - title: Offer REST too
    text: Save a GraphQL query and publish it as a REST endpoint for tools that don't speak GraphQL.
  - title: Manage it in the browser
    text: The web console lets you browse and edit data, design tables and relationships, set permissions and run SQL.
switching:
  gain:
    - No fee per request or per connection; you pay for your server
    - Your data sits in a normal PostgreSQL database you can query and back up
    - Open-source Community Edition under the Apache-2.0 licence
    - Schema changes and settings can be kept as migration files with the Hasura CLI
  different:
    - It is an API and permissions layer only, with no user sign-up, file storage or hosting like Firebase
    - Caching, read replicas, rate limits, console single sign-on and MySQL, Oracle or MongoDB support are Enterprise-only
    - No offline sync for mobile apps like AWS AppSync's
    - This is Hasura v2; Hasura's newer DDN product is separate and not included
faq:
  - q: Is Hasura free?
    a: Yes, the Hasura GraphQL Engine Community Edition is free and open source under the Apache-2.0 licence, and that is what this template installs. You pay only for your server. Hasura's paid Enterprise Edition adds features such as caching, read replicas and more databases.
  - q: What is the difference between Hasura Community Edition and Enterprise?
    a: The Community Edition includes the instant GraphQL API, subscriptions, permissions, event and scheduled triggers, actions, remote schemas, REST endpoints and the console. Enterprise adds query caching, read replicas, API limits, Prometheus and OpenTelemetry metrics, console single sign-on and databases such as MySQL, Oracle, Snowflake and MongoDB.
  - q: Is Hasura a good alternative to AWS AppSync?
    a: Yes, if your data lives in PostgreSQL. Hasura builds the GraphQL API straight from your tables and runs on your own server with no per-request fee, while AppSync is tied to AWS and has offline sync for mobile apps, which Hasura doesn't.
  - q: How do I sign in to Hasura the first time?
    a: "Open your Hasura address and enter the admin secret Cloudgate created, shown on the stack's [Variables tab](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file). There are no user accounts: the admin secret is the console's only login, and your app sends it, or a token from your own sign-in provider, with API calls. Keep it private."
  - q: Which databases does Hasura work with?
    a: The Community Edition works with PostgreSQL and Postgres-compatible databases, Microsoft SQL Server and Google BigQuery. This template comes with its own PostgreSQL database already connected, and you can connect others from the console.
  - q: Does Hasura handle user sign-up and login?
    a: No, Hasura does not store users or passwords. It reads the user and role from a token issued by your sign-in provider, such as Auth0, Keycloak, Clerk or Firebase Auth, or from a webhook you write, and applies your permission rules to each request.
  - q: What server size do I need for Hasura?
    a: A small server with 1 GB of memory is enough to start, because the template runs only the Hasura engine and its PostgreSQL database. Hasura publishes no minimum; move to a bigger server as your data and traffic grow.
  - q: How do I back up self-hosted Hasura?
    a: "Back up the PostgreSQL volume (hasura-db-data), which holds your tables and Hasura's own settings, such as permissions and relationships, and keep a copy of the HASURA_ADMIN_SECRET and POSTGRES_PASSWORD variables. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies the volume to S3-compatible storage on a schedule, and Restore puts it back."
screenshots:
  - src: screenshots/graphql-api-explorer.webp
    alt: "The Hasura console's API explorer, with the /v1/graphql endpoint and admin-secret header, an Explorer tree listing customers, orders and products, a RecentOrders query for a bakery's latest four orders with customer name, city, product and price, and the JSON result showing Maple Street Café's sourdough order"
    caption: "Writing a GraphQL query against a bakery's orders and seeing the result at once."
  - src: screenshots/data-browse-rows.webp
    alt: "The Hasura Data tab browsing a bakery's orders table, with eight orders showing id, customer, date, product, quantity and status such as delivered, pending and baking, and tabs for Browse, Insert Row, Modify, Relationships and Permissions"
    caption: "Browsing and editing a table's rows in the console."
  - src: screenshots/role-permissions.webp
    alt: "The Hasura Permissions tab for the orders table, with a grid of roles admin, customer and shop, and the select rule for the customer role limiting rows to customer_id equal to the signed-in user and allowing only some columns"
    caption: "A customer role that can see only its own orders."
---

Self-hosted Hasura is the open-source Hasura GraphQL Engine, which connects to a PostgreSQL database and gives it a ready GraphQL API, with permissions, live updates and webhooks, so developers don't have to write a backend. It is a self-hosted alternative to AWS AppSync and to using Firebase as an app's back end.

You create tables in Hasura's web console, or connect a database you already have, and every table can at once be queried, filtered and changed through the API. Permission rules decide what each role may see, down to single rows and columns. A bakery's developer, for example, could build an ordering app where each customer sees only their own orders and the kitchen screen updates live when a new order arrives, without writing any server code.

Hasura works with any GraphQL client and with your own sign-in provider, such as Auth0, Keycloak or Clerk; it does not store users itself. This template is the Community Edition of Hasura v2. Enterprise-only features such as caching and read replicas, and Hasura's newer DDN product, are not included.

Cloudgate installs Hasura on a server Cloudgate provides or one you connect, together with its PostgreSQL database, gives it a secure web address and creates the admin secret that guards the console and the API.
