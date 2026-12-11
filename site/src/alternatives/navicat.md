---
apps:
  cloudbeaver:
    fit: "Covers most of Navicat's daily work in a browser: a navigator for connections, schemas and tables, a data editor for changing rows in place, a SQL editor with autocomplete and query plans, export to CSV, Excel, JSON, SQL and more, and CSV import into a table. The free Community Edition has no user limit and built-in drivers for PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, SQLite and more, but no MongoDB or Redis, no data modelling or ER diagrams, and no visual query builder."
    import: no
  bytebase:
    fit: "Covers Navicat's querying for teams: a web SQL editor for PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, MongoDB, Redis and more, where people browse tables, run queries and export results without their own database passwords, with every query recorded. It also reviews and rolls out schema changes and compares schemas between databases. It has no visual table designer, data modelling or data transfer tools like Navicat's, and the free Community plan covers up to 20 users and 10 database servers."
    import: no
moving: |
  Navicat keeps connections on each person's computer, so there is nothing to import into either app; you set each connection up once on the server instead.

  In CloudBeaver, sign in as the admin with the password Cloudgate created, add a connection for each database, then create users or teams and choose which connections each one can open. People sign in from their browser, and saved Navicat queries can be pasted into CloudBeaver's SQL editor, where scripts stay on the server.

  In Bytebase, open its address and create the admin account, connect each database once as an instance, and invite your team with the access each person needs. Paste saved queries into Bytebase worksheets, and send schema changes through a Bytebase plan instead of editing tables directly. Keep a Navicat seat for whoever still needs its modelling or data transfer tools.
faq:
  - q: "Is there a free alternative to Navicat?"
    a: "Yes. CloudBeaver Community Edition is free and open source, with no limit on users: a web app on your server for browsing, editing, querying, importing and exporting data in PostgreSQL, MySQL, SQL Server, Oracle, SQLite and more. Bytebase's Community plan is also free, for up to 20 users and 10 database servers."
  - q: "Should I choose CloudBeaver or Bytebase instead of Navicat?"
    a: "Choose CloudBeaver to keep working with your data the way you do in Navicat, editing rows and writing SQL, from a browser. Choose Bytebase if you also need MongoDB or Redis, or want every query recorded and schema changes reviewed before they run."
  - q: "Does CloudBeaver or Bytebase have a table designer like Navicat?"
    a: "Not like Navicat's. In Bytebase, schema changes are written as SQL in a plan, checked by review rules and approved before they run. CloudBeaver's Community Edition edits data and runs SQL but has no ER diagrams or data modelling. For visual design, a desktop client is still the better tool."
  - q: "Is Bytebase open source?"
    a: "Partly. Bytebase is open core: most of its code is under the open-source MIT licence, while its enterprise code is under a separate commercial licence. The self-hosted Community plan is free for up to 20 users and 10 database servers."
cost: "Yes. CloudBeaver Community Edition is free and open source under the Apache 2.0 licence, with no limit on users; ER diagrams, the visual query builder, MongoDB, single sign-on and query history are in its paid editions. Bytebase's Community plan is free for up to 20 users and 10 database servers, and single sign-on, the audit log, data masking and just-in-time access need a paid Enterprise licence. Beyond that you pay only for your server."
---

Navicat is a desktop database client from PremiumSoft for MySQL, PostgreSQL, SQL Server, Oracle, MongoDB, Redis and other databases, with a query editor, visual table designer, data modelling and data transfer, sold per user as a licence or subscription.

Teams look for a Navicat alternative when each person needs a paid seat and a copy of the database passwords. CloudBeaver gives the team one web database manager on your server, with connections set up once and shared, and no fee per user. Bytebase suits teams that want every query recorded and schema changes reviewed before they run, free for up to 20 users.
