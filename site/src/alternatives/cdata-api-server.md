---
apps:
  dreamfactory:
    fit: "The closest like-for-like match: point it at a database and it publishes create, read, update and delete endpoints for every table, view and stored procedure, with filtering, paging and bulk operations, OpenAPI documentation with a try-it console, roles per table and HTTP method, and API keys, plus an MCP server for AI assistants. The free edition connects to PostgreSQL, SQLite, AlloyDB, Amazon Redshift, DynamoDB, Cassandra, CouchDB, Firebird and Azure Table Storage. MySQL, MariaDB, SQL Server, Oracle and Snowflake connectors, server-side scripting and rate limiting are in its paid editions, and CData API Server covers those databases."
    import: no
moving: |
  There is no import from CData API Server, so you rebuild your APIs in DreamFactory. First check that your database is one the free edition connects to. Sign in with the email you typed and the password Cloudgate created, and add a service for each database; DreamFactory publishes its endpoints at once. Create a role for each app or partner with the tables and methods it may use, and an API key tied to that role. Endpoint addresses change, to /api/v2/<service>/_table/<table>, so update the apps that call your API, test them against the generated API docs, then switch CData API Server off.
faq:
  - q: "Does DreamFactory work with MySQL and SQL Server?"
    a: "Not in the free edition. MySQL, MariaDB, SQL Server, Oracle, MongoDB, Snowflake and other connectors are in DreamFactory's paid editions. The open-source edition connects to PostgreSQL, SQLite, AlloyDB, Amazon Redshift, DynamoDB, Cassandra, CouchDB, Firebird and Azure Table Storage."
  - q: "Does DreamFactory document the API it creates?"
    a: "Yes. It writes OpenAPI (Swagger) documentation for every service, with a console in the admin app to try each call, and you can download the documentation."
  - q: "Can AI assistants use a DreamFactory API?"
    a: "Yes. DreamFactory's MCP server offers your generated APIs as tools to MCP clients such as Claude Desktop, ChatGPT and Cursor, with the same role-based access as any other caller."
developer: "Partly. Cloudgate installs DreamFactory on your server and gives it a secure web address, and you connect databases and create roles and keys in its admin app, but you need someone who knows the database and the apps that will call the API."
---

CData API Server is commercial software from CData that publishes REST and OData endpoints for databases such as MySQL, PostgreSQL, SQL Server, Oracle and Snowflake, with generated API documentation, run on your own server or in the cloud.

Teams look for a CData API Server alternative when they want a database API without a licence fee, or one they can read and change the code of. Self-hosted DreamFactory reads your database and publishes a documented REST API with roles and API keys, with no backend code, under the Apache 2.0 licence. Its free edition covers PostgreSQL, SQLite and several cloud databases; check yours is on the list, since MySQL, SQL Server and Oracle need DreamFactory's paid editions.
