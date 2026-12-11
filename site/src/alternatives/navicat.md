---
apps:
  libredb-studio:
    fit: "Covers Navicat's everyday work in a browser tab for the whole team: connect to PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, SQLite, MongoDB, Redis and dozens more, write SQL with autocomplete, edit results with a double-click, draw ER diagrams from your real tables, compare two schemas, chart results and export to CSV or JSON. Single sign-on, roles and an audit log are free. It is younger than Navicat, with fewer data modelling and data transfer tools, and your server must be able to reach each database."
    import: no
  bytebase:
    fit: "Covers Navicat's querying for teams: a web SQL editor for PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, MongoDB, Redis and more, where people browse tables, run queries and export results without their own database passwords, with every query recorded. It also reviews and rolls out schema changes and compares schemas between databases. It has no visual table designer, data modelling or data transfer tools like Navicat's, and the free Community plan covers up to 20 users and 10 database servers."
    import: no
moving: |
  Navicat keeps its connections on each person's computer and LibreDB Studio has no importer, so you add each database again. Sign in to LibreDB Studio with the admin email you entered and the password Cloudgate generated, add each database as a connection, pasting its connection URL if you have one, with an SSH tunnel or SSL where needed. For the rest of your team, connect single sign-on such as Keycloak, Okta or Azure AD and give people admin or user roles. Copy saved queries into new tabs and save them there. Database passwords then live encrypted on your server instead of on each laptop.

  For Bytebase, open its address and create the admin account, connect each database once as an instance, and invite your team with the access each person needs. Paste saved queries into Bytebase worksheets, and send schema changes through a Bytebase plan instead of editing tables directly. Keep a Navicat seat for whoever still needs its design or data transfer tools.
faq:
  - q: "Should I choose LibreDB Studio or Bytebase instead of Navicat?"
    a: "LibreDB Studio if your team wants a shared database client for everyday work: queries, editing data, ER diagrams, charts and exports, with no user limit. Bytebase if you want every schema change reviewed and approved before it runs, with a SQL editor alongside; its free Community plan covers up to 20 users and 10 database servers."
  - q: "Can LibreDB Studio draw ER diagrams like Navicat?"
    a: "Yes. It draws an interactive ER diagram from your real tables and foreign keys and exports it as PNG or SVG. It does not design new tables visually the way Navicat's modelling tools do; changes are written as SQL."
  - q: "Is Bytebase open source?"
    a: "Partly. Bytebase is open core: most of its code is under the open-source MIT licence, while its enterprise code is under a separate commercial licence. The self-hosted Community plan is free for up to 20 users and 10 database servers."
  - q: "Does Bytebase have a table designer like Navicat?"
    a: "No. Schema changes in Bytebase are written as SQL in a plan, checked by review rules and approved before they run. For visual table design or data modelling, a desktop client is still the better tool."
  - q: "Can Bytebase export query results?"
    a: "Yes. The SQL editor exports results, and every query and export is kept in the history."
cost: "LibreDB Studio is free and open source under the MIT licence, with no paid edition: single sign-on, roles, the audit log and ER diagrams are all included. Bytebase's Community plan is free for up to 20 users and 10 database servers, and it is the edition Cloudgate installs. Single sign-on, the audit log, data masking and just-in-time access need a paid Enterprise licence. Beyond that you pay only for your server."
---

Navicat is a desktop database client from PremiumSoft for MySQL, PostgreSQL, SQL Server, Oracle, MongoDB, Redis and other databases, with a query editor, visual table designer, data modelling and data transfer, sold per user as a licence or subscription.

Teams look for a Navicat alternative when each person needs a paid seat and a copy of the database passwords, and there is no shared record of who ran what. Self-hosted LibreDB Studio, open source under the MIT licence, gives the team one browser-based database client on your server, with a SQL editor, editable results, ER diagrams and charts, and no fee per user. Bytebase suits teams that want every query recorded and schema changes reviewed before they run, free for up to 20 users.
