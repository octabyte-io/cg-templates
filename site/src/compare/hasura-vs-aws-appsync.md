---
app: hasura
vs: aws-appsync
vsUrl: https://aws.amazon.com/appsync/
title: "Hasura vs AWS AppSync: price, data, hosting"
description: "Hasura vs AWS AppSync: Hasura is free, open source and builds a GraphQL API from your Postgres tables; AppSync is AWS's pay-per-request GraphQL service."
lede: "Hasura or AWS AppSync comes down to where your data lives and how you pay: Hasura Community Edition is free, open source and builds a GraphQL API straight from your PostgreSQL tables on any server, while AppSync is a managed AWS service billed per request, built around DynamoDB, Lambda and Aurora. Hasura suits teams on PostgreSQL who want no per-request fee. AppSync suits teams already on AWS who need DynamoDB, offline sync or a fully managed service."
checked: 2026-12
glance:
  - label: Price
    app: "Community Edition is free; you pay only for the server"
    vs: "$4.00 per million queries and mutations, $2.00 per million real-time updates, plus connection-minutes"
  - label: Hosting
    app: "On your own server, with its own PostgreSQL database"
    vs: "AWS's cloud only; no self-hosted edition"
  - label: Source code
    app: "Open source, Apache-2.0"
    vs: "Proprietary"
  - label: How the API is built
    app: "Generated from your tables: queries, filters, totals, mutations and subscriptions without resolver code"
    vs: "A schema and resolvers you write in JavaScript or VTL; a wizard can generate one from Aurora"
  - label: Data sources
    app: "PostgreSQL and compatible databases, SQL Server and BigQuery; REST and GraphQL services through actions and remote schemas"
    vs: "DynamoDB, Lambda, Aurora through the RDS Data API, OpenSearch, HTTP endpoints and EventBridge"
  - label: Sign-in and permissions
    app: "Row and column rules per role, read from your own provider's JWT or a webhook; no user store"
    vs: "API keys, IAM, Amazon Cognito, OpenID Connect or a Lambda authorizer"
  - label: Real-time
    app: "Any query can become a live subscription"
    vs: "GraphQL subscriptions over WebSockets, plus a separate Events API for pub/sub"
  - label: Offline sync
    app: "None; your app stores data offline itself"
    vs: "Sync and conflict detection for DynamoDB, used by Amplify DataStore"
chooseApp:
  - "Your data is in PostgreSQL, or you want it there, and you want an API without writing resolvers."
  - "You want a fixed server cost instead of a fee for every query, update and connection-minute."
  - "You want permissions down to single rows and columns, set per role in a web console."
  - "You want to run the API on any server or cloud, not only on AWS."
  - "You need an open-source licence (Apache-2.0) you can read and audit."
chooseVs:
  - "Your data is in DynamoDB, which Hasura does not support."
  - "Your mobile app needs offline sync with conflict detection, which AppSync provides for DynamoDB and Hasura does not."
  - "You want AWS to run, scale and patch the API, with no server of your own to look after."
  - "You use Amazon Cognito, IAM and Lambda already and want the API inside the same AWS account."
  - "You want a server-side cache, private APIs or AWS WAF without a paid edition; Hasura keeps caching for its Enterprise Edition."
moving: "There is no import from AppSync to Hasura, because they build the API differently. If your data is in Aurora PostgreSQL or RDS for PostgreSQL, Hasura can connect to that database directly; otherwise move the data into PostgreSQL first, since Hasura cannot read DynamoDB. Open the Hasura console with the admin secret Cloudgate created and track your tables, so their queries, mutations and subscriptions appear. Recreate your authorisation rules as Hasura permissions for each role, and point Hasura at your sign-in provider's tokens (Cognito issues JWTs) or an auth webhook. Lambda functions can stay where they are, called from Hasura actions or event triggers over HTTP. GraphQL clients such as Apollo Client keep working, but query and field names follow your tables, so check every query before you switch."
faq:
  - q: Is Hasura better than AWS AppSync?
    a: "Hasura is better than AWS AppSync for teams whose data is in PostgreSQL and who want a GraphQL API generated from their tables, on their own server, with no per-request fee. AWS AppSync is better for teams on DynamoDB, teams that need offline sync for mobile apps, and teams that want AWS to run the service."
  - q: Is Hasura free?
    a: "Yes. The Hasura GraphQL Engine Community Edition is free and open source under the Apache-2.0 licence, while AWS AppSync charges for every request. This is Hasura v2, not the separate Hasura DDN product. To run Hasura you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does AWS AppSync cost compared with Hasura?
    a: "As of December 2026, AWS AppSync charges $4.00 per million queries and mutations, $2.00 per million real-time updates and $0.08 per million connection-minutes, with an optional cache billed by the hour. Self-hosted Hasura Community Edition has no usage fee; you pay only for the server it runs on."
  - q: Can I move my AWS AppSync API to Hasura?
    a: "Not with an import tool. Hasura builds its API from PostgreSQL tables, so you move your data into PostgreSQL, or connect Hasura to your existing Aurora or RDS PostgreSQL database, then set permissions and point your app at the new Hasura endpoint. AWS AppSync resolvers do not carry over, but Lambda functions can be called from Hasura actions."
  - q: Can Hasura use DynamoDB like AWS AppSync?
    a: "No. Hasura Community Edition works with PostgreSQL and compatible databases, Microsoft SQL Server and Google BigQuery, and DynamoDB is not on Hasura's list of supported databases. AWS AppSync connects to DynamoDB directly."
  - q: Does Hasura have real-time subscriptions like AWS AppSync?
    a: "Yes. In Hasura any query can become a live subscription, so an app sees new or changed rows as soon as they are saved, much like AWS AppSync's GraphQL subscriptions. AWS AppSync also has a separate Events API for pub/sub messages, which Hasura does not."
sources:
  - title: AWS AppSync pricing
    url: https://aws.amazon.com/appsync/pricing/
  - title: What is AWS AppSync?
    url: https://docs.aws.amazon.com/appsync/latest/devguide/what-is-appsync.html
  - title: AWS AppSync data sources
    url: https://docs.aws.amazon.com/appsync/latest/devguide/data-source-components.html
  - title: AWS AppSync RDS introspection
    url: https://docs.aws.amazon.com/appsync/latest/devguide/rds-introspection.html
  - title: AWS AppSync conflict detection and sync
    url: https://docs.aws.amazon.com/appsync/latest/devguide/conflict-detection-and-sync.html
  - title: Hasura GraphQL Engine v2 README
    url: https://github.com/hasura/graphql-engine/blob/v2.51.9/V2-README.md
  - title: Hasura supported Postgres flavours
    url: https://hasura.io/docs/2.0/databases/postgres/index/
  - title: Hasura Enterprise Edition overview
    url: https://hasura.io/docs/2.0/enterprise/overview/
  - title: Hasura authentication and authorization
    url: https://hasura.io/docs/2.0/auth/overview/
---

### Hasura and AppSync pricing

As of December 2026, AWS AppSync charges by use for GraphQL APIs:

- **Queries and mutations**: $4.00 per million.
- **Real-time updates**: $2.00 per million, where WebSocket operations such as client connections also count as updates.
- **Connection-minutes**: $0.08 per million.
- **Caching**: optional, billed by the hour, from $0.044 an hour for the smallest cache.

The AppSync free tier covers 250,000 queries or mutations, 250,000 real-time updates and 600,000 connection-minutes a month, and ends 12 months after you sign up. Data transfer is billed separately at AWS's rates.

Hasura Community Edition has no usage fee. Your cost is the server and its PostgreSQL database, and that stays the same whether the API serves a thousand requests or a million. Hasura publishes no minimum server size; the template runs on a small server to start.

### How Hasura and AppSync build the API

AppSync starts from a schema you write. Each field gets a resolver, in JavaScript or VTL, that fetches data from a source such as a DynamoDB table or a Lambda function. For Aurora MySQL or PostgreSQL, a console wizard can read the tables and generate the types and resolvers for you.

Hasura starts from the database. Track a table in the console and it at once has queries with filters, sorting, paging and totals, insert, update and delete mutations, and live subscriptions. Relationships between tables become nested queries. Custom logic comes in through actions (your own REST endpoints), remote schemas (other GraphQL APIs), and event triggers that call a webhook when a row changes.

### Data sources and hosting: any server or AWS only

AppSync connects to AWS services: DynamoDB, Lambda, Aurora through the RDS Data API, OpenSearch, EventBridge and any HTTP endpoint. It runs only in AWS's cloud.

Hasura Community Edition works with PostgreSQL and Postgres-compatible databases, including Aurora and RDS for PostgreSQL, plus SQL Server and BigQuery. MySQL, Oracle, MongoDB and Snowflake need its paid Enterprise Edition, and DynamoDB is not supported. It runs on any server, and your data stays in an ordinary PostgreSQL database you can query and back up. The trade-off is that you look after the server, its updates and its backups, where AWS does that for AppSync.

### Sign-in and permissions in Hasura and AppSync

AppSync supports API keys, IAM, Amazon Cognito user pools, OpenID Connect providers and Lambda authorizers, and you can mix modes on one API.

Hasura stores no users. It reads the user and role from a JWT issued by your sign-in provider, such as Auth0, Keycloak or Cognito, or from a webhook you write. Each role gets its own rules down to single rows and columns, such as letting a customer see only their own orders, set in the console without code.

### What AppSync has that Hasura Community Edition lacks

- **DynamoDB.** AppSync works with DynamoDB tables directly; Hasura does not support DynamoDB.
- **Offline sync.** AppSync's versioned DynamoDB sources, sync operations and conflict detection let mobile apps built with Amplify DataStore work offline and catch up later.
- **A managed service.** AWS runs, scales and patches AppSync.
- **Caching and private APIs.** AppSync has a server-side cache, private APIs reached only from your network and AWS WAF. Hasura keeps query caching, API limits and read replicas for its Enterprise Edition.
- **Merged APIs and Events.** AppSync can merge several source APIs into one and has a separate Events API for pub/sub over WebSockets.
