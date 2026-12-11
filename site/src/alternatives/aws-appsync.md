---
apps:
  hasura:
    fit: "Generates the GraphQL API from your database instead of from resolvers you write: queries with filters, sorting, paging and totals, insert, update and delete, live subscriptions, and role-based permissions down to rows and columns. Event triggers, scheduled triggers, actions and remote schemas cover much of what AppSync's Lambda resolvers do. It works with PostgreSQL, SQL Server and BigQuery rather than DynamoDB, has no offline sync for mobile apps, and does no user sign-in itself: it reads roles from tokens issued by your own sign-in provider."
    import: no
moving: |
  There is no import from AppSync, because the two are built differently: AppSync serves a schema and resolvers you write, while Hasura builds the API from your tables. Move your data into PostgreSQL first, then open the Hasura console with the admin secret Cloudgate created and track the tables, so their queries, mutations and subscriptions appear. Recreate your authorisation rules as Hasura permissions for each role, and point Hasura at your sign-in provider's tokens (JWT) or an auth webhook. Logic in your Lambda functions can stay where it is, called from Hasura actions or event triggers through an HTTP endpoint. GraphQL clients such as Apollo Client keep working, but query and field names follow your tables, so check each query before you switch.
faq:
  - q: "Does Hasura have real-time subscriptions like AppSync?"
    a: "Yes. Any Hasura query can become a subscription, so an app sees new or changed rows as soon as they are saved."
  - q: "Can Hasura use DynamoDB like AppSync?"
    a: "No. Hasura's free Community Edition works with PostgreSQL and Postgres-compatible databases, Microsoft SQL Server and Google BigQuery. MongoDB, MySQL and Oracle are in its paid Enterprise Edition, and DynamoDB is not on its list of supported databases."
  - q: "Does Hasura handle sign-in like AppSync with Amazon Cognito?"
    a: "No. Hasura stores no users or passwords. It reads the user and role from a token issued by your sign-in provider, such as Auth0 or Keycloak, or from a webhook you write, and applies your permission rules to each request."
  - q: "Does Hasura have offline sync for mobile apps?"
    a: "No. AppSync's offline data sync for mobile apps has no match in Hasura, so your app handles offline storage itself."
developer: "Yes. Cloudgate installs Hasura on your server and gives it a secure web address, but a developer designs the tables and permissions and connects your app and its sign-in provider to the API, as with AppSync."
---

AWS AppSync is Amazon's managed GraphQL service: you write a schema and resolvers that connect it to data sources such as DynamoDB, Lambda functions and databases on Amazon RDS, and AppSync serves the API with real-time subscriptions and offline sync for mobile apps, billed by use.

Developers look for an AppSync alternative when they want an API that is not tied to AWS, that costs the same however many requests it serves, or that takes less resolver code to build. Self-hosted Hasura reads your PostgreSQL tables and gives you a GraphQL API, subscriptions and row-level permissions straight away, on any server, with your data in an ordinary PostgreSQL database you can query and back up.
