---
apps:
  bytebase:
    fit: "Does Liquibase's main job through a web app instead of a command line: a developer writes the SQL change in a plan, more than 200 review rules check it, a teammate approves it, and it rolls out to test and then production, with a changelog of what changed, when and by whom. It works with GitHub and GitLab, can back up affected data before a change and roll it back, and compares schemas between databases. It is a server you run with its own database rather than a tool inside your build, and single sign-on, the audit log and custom approval flows need a paid Enterprise licence."
    import: no
moving: |
  Nothing is imported from Liquibase, but your existing changelogs keep working: Bytebase can sit in front of a Liquibase changelog library, with Liquibase still running the changes, while you move new work across. Open Bytebase's address and create the admin account, then connect each database as an instance and group them into projects with test and production environments. Choose the SQL review rules your team follows, connect the Git repository that holds your schema if you use GitHub or GitLab, and write the next change as a Bytebase plan so it goes through review before it runs.
faq:
  - q: "Is Bytebase open source?"
    a: "Partly. Bytebase is open core: most of its code is under the open-source MIT licence, while its enterprise code is under a separate commercial licence. The self-hosted Community plan is free for up to 20 users and 10 database servers."
  - q: "Can Bytebase run inside my CI pipeline like Liquibase?"
    a: "Partly. Bytebase is a server, not a command-line tool, but it works with GitHub and GitLab so a change in your repository becomes a reviewed plan, and its API lets a pipeline start and track rollouts."
  - q: "Which databases does Bytebase support?"
    a: "PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, TiDB, CockroachDB and Spanner, plus MongoDB, Redis, Snowflake, BigQuery, Redshift, ClickHouse and others. Bytebase must be able to reach each database over the network."
cost: "Bytebase's Community plan is free for up to 20 users and 10 database servers, and it is the edition Cloudgate installs. Single sign-on, the audit log, custom approval flows, data masking and just-in-time access need a paid Enterprise licence. Beyond that you pay only for your server."
---

Liquibase is a database change management tool: developers describe each schema change in a changelog, in SQL, XML, YAML or JSON, and the Liquibase command line applies the changes in order to each database, usually from a build pipeline. In 2025 Liquibase moved its Community edition to the Functional Source License, which is source-available rather than open source, and it sells Liquibase Secure plans with extra controls.

Teams look for a Liquibase alternative when the licence change matters to them, when they want people rather than only scripts to review changes, or when the controls they need are in the paid plans. Bytebase puts every change on a web page where SQL is checked, approved and rolled out, with a history of each database and a shared SQL editor, free for small teams.
