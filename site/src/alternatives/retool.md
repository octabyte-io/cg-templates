---
apps:
  appsmith:
    fit: "The closest match: drag widgets such as tables, forms and charts onto a canvas, connect them to PostgreSQL, MySQL, MongoDB, REST and GraphQL APIs and more, and add logic in JavaScript, with Git version control. Retool is more polished and has more built in; in Appsmith's free Community Edition, workflows, audit logs, custom roles and SSO are paid extras."
    import: no
  tooljet:
    fit: "Works the same way, components, queries and code on your own data, and adds a built-in database for teams that have none, plus Python as well as JavaScript. Its free Community Edition has no seat limit, but leaves out SSO of any kind, audit logs, workflows, Git sync and public apps, and it runs on x86 servers only."
    import: no
  lowcoder:
    fit: "Works the same way, components, SQL queries and JavaScript on your own databases and APIs, and its free Community Edition can also make an app public, so people use it without an account, and embed it in a website. Audit logs, separate environments and custom branding are paid Enterprise extras, it has no built-in database, and it has fewer of Retool's ready-made integrations."
    import: no
  budibase:
    fit: "Builds the same kind of internal tools with less code: generate a table screen with forms for editing rows in a few clicks, on its built-in database or on PostgreSQL, MySQL, SQL Server, MongoDB, REST APIs and more, and run automations on row changes, schedules or webhooks, adding JavaScript where you need it. Its free self-hosted edition has no user limit and can publish public apps, but allows one workspace and keeps audit logs, user groups, enforced SSO, backups and removing its branding for paid plans."
    import: no
moving: |
  There is no Retool importer, so you rebuild each app in Appsmith. Start with the tool your team uses most: connect the same databases and APIs as datasources, recreate the queries, then lay out the widgets and move your JavaScript across, adjusting it where the two products differ. Appsmith's templates give you a starting point for common screens such as an admin panel. Invite your team to the workspace, and keep the Retool app running until the new one has been checked. Moving to ToolJet works the same way: connect the data sources, recreate the queries in SQL, JavaScript or Python, rebuild the screens, and invite colleagues as end users, who see only the released apps you give them. In Lowcoder, connect the same data sources, recreate the queries, rebuild each screen from its components, then invite teammates from the workspace's Members settings; sign-up stays open, and everyone who signs up on their own gets a separate workspace.

  Budibase has no Retool importer either. Create the admin account on your first visit, connect the same databases and APIs as data sources, or import CSV files into its built-in tables, then generate a screen from each table and rebuild the queries and logic. Rows you add while building are kept apart from the published app's live data, so enter real data in production before you invite your team.
faq:
  - q: "Is Appsmith really open source?"
    a: "Yes. Appsmith's Community Edition, the one this template installs, is open source under the Apache 2.0 licence. Appsmith also sells a commercial edition with extra features."
  - q: "Which Retool features are missing from Appsmith's Community Edition?"
    a: "Workflows, audit logs, custom roles, SSO with OIDC or SAML, environments and removing Appsmith's branding are in Appsmith's paid plans, not in the Community Edition."
  - q: "Should I choose Appsmith, ToolJet, Lowcoder or Budibase?"
    a: "Choose Appsmith if you want Git version control in the free edition and an Apache 2.0 licence. Choose ToolJet if your team has no database yet and wants its built-in tables, or prefers writing logic in Python; its free edition has no Git sync or SSO. Choose Lowcoder if some of your apps are for customers or the public, since its free edition can publish apps without a login and embed them in your website. Choose Budibase if you want to build with as little code as possible, with screens generated from your tables and automations in the free edition, and can live with one workspace."
  - q: "How big a server does Appsmith need?"
    a: "A fairly large one. Appsmith runs as one large container that is slow to start the first time. This template puts it on a large server with 4 GB of memory, and Appsmith's Docker guide recommends 8 GB on the host."
---

Retool is a hosted platform for building internal tools: admin panels, dashboards and forms that read and write your company's databases and APIs, put together from ready-made components and JavaScript.

People look for an alternative because Retool charges per person. When we checked its pricing page in November 2026, the free plan covered up to 5 users; the Team plan cost $10 per builder and $5 per internal user a month, billed yearly, and the Business plan $50 and $15. Self-hosting Retool is offered only on the Enterprise plan. Appsmith, ToolJet, Lowcoder and Budibase work the same way, with components, queries and code, and their Community Editions run on your own server with no per-user price.
