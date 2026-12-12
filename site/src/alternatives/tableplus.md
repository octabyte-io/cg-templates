---
apps:
  libredb-studio:
    fit: "Does TablePlus's everyday job in a browser tab: connect to PostgreSQL, MySQL, SQL Server, SQLite, MongoDB, Redis and dozens more, write SQL with autocomplete for your own tables, edit a value with a double-click, filter results and export them to CSV or JSON. It adds ER diagrams, schema diff, charts and a data profiler, with single sign-on, roles and an audit log for a team. It is not a native desktop app, it is a young project, and your server must be able to reach each database."
    import: no
moving: |
  TablePlus keeps connections on each computer and LibreDB Studio has no importer, so you add each database again. Sign in with the admin email you entered and the password Cloudgate generated, then add each connection, pasting its connection URL if you have one, with an SSH tunnel or SSL where your databases need it. For the rest of your team, connect single sign-on such as Keycloak, Okta or Azure AD and give people admin or user roles. Copy the queries you saved in TablePlus into new tabs and save them in LibreDB Studio.
faq:
  - q: "Is LibreDB Studio a desktop app like TablePlus?"
    a: "No, it is a web app you open in a browser tab, served from your own server. Desktop packages exist for Linux, but they run the same web app with a local server, not a native client like TablePlus."
  - q: "Can I edit data in LibreDB Studio like in TablePlus?"
    a: "Yes, on databases that allow it. Double-click a cell in the results grid to change its value, filter by column, and import or export CSV."
  - q: "Can a whole team share one LibreDB Studio?"
    a: "Yes. That is what it is built for: people sign in with their own account or single sign-on, have admin or user roles, and an audit log records sign-ins and actions, all in the free version."
---

TablePlus is a native desktop database client for macOS, Windows and Linux, with an iOS app, known for being fast and simple. It connects to PostgreSQL, MySQL, SQL Server, SQLite, Redis and other databases, and it is sold as a one-time licence for each device, with a team licence per seat.

Teams look for a TablePlus alternative when they want one shared database client rather than a licence and a set of database passwords on every laptop, or when they would rather not open their databases to each person's computer. Self-hosted LibreDB Studio, open source under the MIT licence, puts a SQL editor and database client in a browser tab, running on your server next to your databases, with no fee per device or per user and connection passwords stored encrypted on the server.
