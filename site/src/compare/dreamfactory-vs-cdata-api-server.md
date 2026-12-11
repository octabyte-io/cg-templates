---
app: dreamfactory
vs: cdata-api-server
vsUrl: https://www.cdata.com/apiserver/
title: "DreamFactory vs CData API Server: pricing"
description: "DreamFactory vs CData API Server: a free, open-source REST API generator against a commercial licence priced by quote. Compare databases, price and access."
lede: "DreamFactory or CData API Server comes down to licence and databases: DreamFactory's open-source edition is free for any use and turns PostgreSQL, SQLite and several cloud databases into a documented REST API, while CData API Server is commercial software, priced by quote, that also covers SQL Server, Oracle and Snowflake. DreamFactory suits teams on those free-edition databases. CData API Server suits teams that need OData or the databases DreamFactory sells separately."
checked: 2026-12
glance:
  - label: Price
    app: "Open-source edition free for any use; you pay only for the server. Paid editions add connectors and features"
    vs: "Community edition free for non-commercial use, 2 connections; Pro and Enterprise by quote"
  - label: Hosting
    app: "On your own server (Docker, Linux, Windows or Kubernetes)"
    vs: "On your own server (Windows, Linux or macOS) or on AWS or Azure, billed hourly through their marketplaces"
  - label: Source code
    app: "Open source, Apache-2.0"
    vs: "Proprietary"
  - label: Databases (free)
    app: "PostgreSQL, SQLite, AlloyDB, Redshift, DynamoDB, Cassandra, CouchDB, Firebird, Azure Table Storage"
    vs: "Community edition: MySQL, PostgreSQL, SQLite and Excel"
  - label: Databases (paid)
    app: "MySQL, MariaDB, SQL Server, Oracle, MongoDB, Snowflake and more in paid editions"
    vs: "Pro adds SQL Server, Snowflake, Databricks, BigQuery and others; Enterprise adds Oracle, DB2 and Sybase"
  - label: API style
    app: "REST, with filters, sorting, paging and related records"
    vs: "REST and OData, with JSON and CSV output"
  - label: Access control
    app: "Roles per table and action, and an API key per app; rate limiting and SSO are paid"
    vs: "Users with auth tokens and per-method permissions; rate limiting from Pro, table permissions and SSO in Enterprise"
chooseApp:
  - "You want no licence fee for commercial use: DreamFactory's open-source edition is free under Apache-2.0, where CData's free Community edition is for non-commercial use only."
  - "Your data is in PostgreSQL, SQLite or a supported cloud database such as Redshift, DynamoDB or Cassandra."
  - "You want roles per table and action and a separate API key for each app, included at no cost."
  - "You want AI assistants to use your data through DreamFactory's built-in MCP server."
  - "You want code you can read and change, with your API keys on your own server."
chooseVs:
  - "Your database is SQL Server, Oracle, Snowflake or DB2, or MySQL for commercial use, which DreamFactory keeps for its paid editions."
  - "You need an OData API with OData metadata for the tools that read it."
  - "You want CData's large connector library and vendor support from one company."
  - "You want to run it on AWS or Azure with hourly billing through their marketplaces instead of a licence."
  - "You need high availability across several nodes, which CData offers in its Enterprise plan."
moving: "There is no import from CData API Server into DreamFactory, so you rebuild your APIs. First check that your database is one DreamFactory's free edition connects to, such as PostgreSQL or SQLite; MySQL, SQL Server and Oracle need its paid editions. In DreamFactory, add a service for each database and its tables are published at once. Then create a role for each app with the tables and actions it may use, and an API key tied to that role, to replace your CData users and auth tokens. Endpoint addresses change from /api.rsc/<resource> to /api/v2/<service>/_table/<table>, and OData query options such as $filter become DreamFactory's own filter parameters, so update the apps that call your API, test them against DreamFactory's generated docs, then switch CData API Server off."
faq:
  - q: Is DreamFactory better than CData API Server?
    a: "DreamFactory is the better choice when you want a free, open-source REST API for PostgreSQL, SQLite or a supported cloud database, with roles and API keys and no licence fee. CData API Server is the better choice when you need OData, SQL Server, Oracle or Snowflake, or a vendor-supported commercial product."
  - q: Is DreamFactory free?
    a: "Yes. DreamFactory's open-source edition is free under the Apache-2.0 licence, including for commercial use, while CData API Server's free Community edition is for non-commercial use with up to 2 connections. To run DreamFactory you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: Does DreamFactory work with MySQL and SQL Server like CData API Server?
    a: "Not in DreamFactory's free edition. MySQL, MariaDB, SQL Server, Oracle, MongoDB and Snowflake connectors are in DreamFactory's paid editions. CData API Server's Community edition covers MySQL for non-commercial use, and its Pro plan adds SQL Server and Snowflake."
  - q: How much does CData API Server cost?
    a: "As of December 2026, CData API Server's pricing page shows a free Community edition for non-commercial use and Pro and Enterprise plans by quote, with no prices listed. It is also sold on AWS and Azure marketplaces with hourly pricing. DreamFactory's open-source edition has no licence fee."
  - q: Can I move my CData API Server APIs to DreamFactory?
    a: "Not automatically. DreamFactory has no importer for CData API Server, so you connect the same database in DreamFactory, recreate access as roles and API keys, and update your apps to DreamFactory's endpoint addresses."
  - q: Does DreamFactory support OData like CData API Server?
    a: "No. DreamFactory publishes REST endpoints with its own filter, sort and paging parameters, and OpenAPI documentation. CData API Server publishes both REST and OData endpoints, with OData metadata and OpenAPI documentation."
sources:
  - title: CData API Server
    url: https://www.cdata.com/apiserver/
  - title: CData API Server pricing
    url: https://www.cdata.com/apiserver/pricing/
  - title: "CData API Server v26.1: install, connect, publish and test a REST API"
    url: https://www.cdata.com/kb/articles/apiserver-v26-install-postman.rst
  - title: DreamFactory pricing
    url: https://www.dreamfactory.com/pricing
  - title: DreamFactory README
    url: https://github.com/dreamfactorysoftware/dreamfactory/blob/7.8.0/README.md
  - title: DreamFactory documentation
    url: https://docs.dreamfactory.com/
---

### DreamFactory and CData API Server pricing

As of December 2026, CData API Server's pricing page lists three plans and no prices:

- **Community**: free, for non-commercial use only, with up to 2 connections and on-premises deployment only. It connects to MySQL, PostgreSQL, SQLite and Excel.
- **Pro**: priced by quote. Adds SQL Server, Snowflake, Databricks, Redshift, BigQuery, Azure Synapse, SAP HANA and Amazon Athena, rate limiting and up to 10 connections per source.
- **Enterprise**: priced by quote. Adds Oracle, DB2, Sybase and Greenplum, table-level permissions, a management API, SSO and multi-node deployment for high availability.

CData also sells API Server through the AWS and Azure marketplaces with hourly pricing, and offers a 30-day free trial.

DreamFactory's open-source edition has no licence fee for any use, commercial included. Your cost is the server: it used about 0.6 GB of memory when idle in our test, so a 2 GB server is a good start. DreamFactory also sells commercial editions from $1,500 a month billed yearly, which add the connectors and features listed below.

### Which databases DreamFactory and CData API Server connect to

This is the deciding question. DreamFactory's free edition connects to PostgreSQL, SQLite, AlloyDB, Amazon Redshift, DynamoDB, Cassandra, CouchDB, Firebird, Azure Table Storage and Azure DocumentDB. MySQL, MariaDB, SQL Server, Oracle, MongoDB, Snowflake and several more are paid.

CData API Server covers a wider list, including MySQL, PostgreSQL, SQL Server, Oracle, DB2, Access, SQLite, Cassandra, Sybase, Snowflake and MongoDB, through CData's connector library. Which ones you get depends on your plan.

### The API you get

Both read your database and publish endpoints without code, with documentation written for you.

- **DreamFactory** publishes REST endpoints for every table, view and stored procedure, with filters, sorting, paging, related records and bulk operations. It writes OpenAPI documentation with a console to try each call, and its Data Explorer copies the API call for the rows you see.
- **CData API Server** publishes the tables you choose as resources, with REST and OData endpoints, JSON and CSV output, OData metadata and an OpenAPI document. OData query options such as $filter, $select and $top work on each resource.

DreamFactory also turns file storage (S3, Azure Blob, SFTP), email and other web services into APIs, and its built-in MCP server lets AI assistants call your APIs within the roles you set.

### Access control and security

DreamFactory's roles allow or block each table and each action (read, add, change, delete), and every app gets its own API key tied to a role. Rate limiting, data masking, server-side scripting and SAML or LDAP sign-in are in its paid editions.

CData API Server gives each user an auth token, sent in a header or as a Basic Auth password, with permissions per HTTP method, plus IP address restrictions and CORS settings. Rate limiting starts on Pro; table-level permissions and SSO are Enterprise features.

### Hosting: both on your own server

Both run on your own server, so your data and keys stay with you. DreamFactory runs in Docker, on Linux or Windows, or on Kubernetes. CData API Server is a Java application with installers for Windows, Linux and macOS, and can also be bought ready to run on AWS or Azure.
