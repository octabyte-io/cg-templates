---
apps:
  bytebase:
    fit: "Replaces DataGrip for the shared part of database work: a web SQL editor where people browse tables, run queries and export results through Bytebase, without holding database passwords on their laptops, and every query is kept in the history. It also reviews and rolls out schema changes and compares schemas between databases. It is not a full desktop IDE: it has fewer tools for designing tables, refactoring SQL and other day-to-day work, and the free Community plan covers up to 20 users and 10 database servers."
    import: no
moving: |
  DataGrip keeps its connections on each person's computer, so there is nothing to import. Open Bytebase's address and create the admin account, connect each database once as an instance, and invite your team with the access each person needs. People then open the SQL editor in the browser instead of their own DataGrip connections; saved queries they rely on can be pasted into Bytebase worksheets. Once everyone queries through Bytebase, you can remove personal database passwords.
faq:
  - q: "Is Bytebase open source?"
    a: "Partly. Bytebase is open core: most of its code is under the open-source MIT licence, while its enterprise code is under a separate commercial licence. The self-hosted Community plan is free for up to 20 users and 10 database servers."
  - q: "Can Bytebase replace DataGrip for one developer?"
    a: "Usually not. Bytebase's strength is shared access, review and history for a team; one developer working alone gets more from a desktop client. It suits teams that want queries and schema changes to go through one controlled place."
  - q: "Which databases does Bytebase's SQL editor work with?"
    a: "PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, MongoDB, Redis, Snowflake, ClickHouse and more. Bytebase must be able to reach each database over the network."
cost: "Bytebase's Community plan is free for up to 20 users and 10 database servers, and it is the edition Cloudgate installs. Single sign-on, the audit log, data masking and just-in-time access need a paid Enterprise licence. Beyond that you pay only for your server."
---

DataGrip is JetBrains' desktop IDE for databases: it connects to many database engines, with smart SQL completion, a schema browser, data editing and refactoring, and it is paid per user for commercial work.

Teams look for a DataGrip alternative when every developer needs a seat and their own database passwords, and nobody can see who ran what against production. Bytebase moves querying into a shared web SQL editor on your server, records every query and puts schema changes through review, free for up to 20 users.
