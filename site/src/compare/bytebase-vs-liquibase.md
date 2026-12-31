---
app: bytebase
vs: liquibase
vsUrl: https://www.liquibase.com
title: "Bytebase vs Liquibase: price, review and hosting"
description: "Bytebase vs Liquibase: Bytebase is a web app where database changes are reviewed and approved; Liquibase is a migration CLI. Compare price, licence, rollback."
lede: "Bytebase or Liquibase comes down to how your team ships database changes: Bytebase is a self-hosted web app where each SQL change is checked, approved by a teammate and rolled out, while Liquibase is a command-line tool that applies changelogs from your build pipeline. Bytebase suits teams that want people to review changes and share one SQL editor. Liquibase suits teams that keep migrations in code, run them in CI and need its wider database support."
checked: 2026-12
glance:
  - label: Price
    app: "Community plan free for up to 20 users and 10 database servers; Enterprise by quote, billed yearly"
    vs: "Community free; Liquibase Secure plans (Starter, Team, Business, Enterprise) by quote only"
  - label: Hosting
    app: "A server you run with its own PostgreSQL; Bytebase also sells a cloud service"
    vs: "A command-line tool you run on laptops and in CI; no server to keep running"
  - label: Source code
    app: "Open core: MIT-licensed core, enterprise code under a commercial licence"
    vs: "Community under the Functional Source License (source-available), Apache 2.0 after two years"
  - label: How you work
    app: "Write the SQL in a plan on a web page, or from GitHub or GitLab; Bytebase rolls it out"
    vs: "Write changesets in SQL, XML, YAML or JSON changelogs; the CLI applies them"
  - label: Review and approval
    app: "200+ SQL review rules and a review step on the free plan; custom approval flows need Enterprise"
    vs: "Manual review in Community; policy checks that block bad changes need Liquibase Secure"
  - label: Rollback
    app: "Optional backup of affected data before a change, with one-click rollback"
    vs: "Roll back the last change, or to a tag or date; generated rollback scripts in Secure"
  - label: Querying data
    app: "Shared web SQL editor with query history and export"
    vs: "None; Liquibase changes schemas and does not run ad-hoc queries"
  - label: Databases
    app: "More than 20, including PostgreSQL, MySQL, SQL Server, Oracle, MongoDB and Snowflake"
    vs: "More than 70 database types, some through community extensions"
chooseApp:
  - "You want every database change on a web page where a teammate reviews it before it reaches production."
  - "You want 200+ SQL review rules and a changelog per database without paying for a higher plan."
  - "You want a shared SQL editor so fewer people hold database passwords, with every query recorded."
  - "You want a backup of the affected data before a change and a one-click rollback."
  - "You prefer an MIT-licensed core to Liquibase's source-available Functional Source License."
chooseVs:
  - "You want migrations in code, run by your build pipeline, with no extra server to host and back up."
  - "You use a database Bytebase does not support: Liquibase lists more than 70 database types."
  - "You need policy checks, drift scans, Flows and SLA-backed support with patched drivers, which Liquibase Secure provides."
  - "Your team has more than 20 people and does not want to buy a Bytebase Enterprise licence."
  - "Your project already depends on Liquibase changelogs and the tooling around them."
moving: "Nothing is imported from Liquibase, but you do not have to drop your changelogs. Bytebase can sit in front of an existing Liquibase changelog library for review and rollout, with Liquibase still running the changes, while new work moves across. Open Bytebase's address and create the admin account, connect each database as an instance, and group them into projects with test and production environments. Choose your SQL review rules, connect the GitHub or GitLab repository that holds your schema if you use one, and write the next change as a Bytebase plan. Liquibase's DATABASECHANGELOG history stays in each database; Bytebase starts its own changelog from the day you connect it."
faq:
  - q: Is Bytebase better than Liquibase?
    a: "Bytebase is better than Liquibase for teams that want database changes reviewed and approved on a web page, with SQL review rules, a shared SQL editor and one-click rollback. Liquibase is better for teams that keep migrations in code, run them from CI without another server, or use one of the many databases only Liquibase supports."
  - q: Is Bytebase free?
    a: "Yes. The self-hosted Bytebase Community plan is free for up to 20 users and 10 database servers, while single sign-on, the audit log, custom approval flows and data masking need a paid Enterprise licence. Liquibase Community is also free. To run Bytebase you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: Is Liquibase still open source?
    a: "Not in the strict sense. With Liquibase 5.0 in September 2025, Liquibase Community moved to the Functional Source License, which is source-available and turns into Apache 2.0 for each version two years after release. Bytebase is open core: an MIT-licensed core with enterprise code under a commercial licence."
  - q: Can I import my Liquibase changelogs into Bytebase?
    a: "Not as an import, but Bytebase can work with them: it can handle review and rollout in front of an existing Liquibase changelog library, with Liquibase still applying the changes. Bytebase does not import Liquibase's change history, so its own changelog starts when you connect a database."
  - q: How much does Liquibase Secure cost compared with Bytebase?
    a: "As of December 2026, Liquibase shows no prices for its Secure plans: Starter, Team, Business and Enterprise are all by quote, and each needs a Professional Services package. Bytebase Community is free up to 20 users, and Bytebase Enterprise is also priced by quote on a yearly subscription."
  - q: Can Bytebase run in a CI pipeline like Liquibase?
    a: "Partly. Bytebase is a server rather than a command-line tool, but it works with GitHub and GitLab so a schema change in your repository becomes a reviewed plan, and its API and Terraform provider let a pipeline start and track rollouts. Liquibase runs directly as a step in Jenkins, GitHub Actions, GitLab CI or Azure DevOps."
sources:
  - title: Liquibase pricing
    url: https://www.liquibase.com/pricing
  - title: Liquibase Community vs Liquibase Secure
    url: https://www.liquibase.com/community-vs-secure
  - title: Liquibase supported databases
    url: https://www.liquibase.com/supported-databases
  - title: Liquibase Community moves to the Functional Source License
    url: https://www.liquibase.com/blog/liquibase-community-for-the-future-fsl
  - title: Bytebase pricing
    url: https://www.bytebase.com/pricing/
  - title: Bytebase vs Liquibase
    url: https://www.bytebase.com/blog/bytebase-vs-liquibase/
  - title: Bytebase supported databases
    url: https://docs.bytebase.com/introduction/supported-databases
  - title: Bytebase licence
    url: https://github.com/bytebase/bytebase/blob/main/LICENSE
---

### Bytebase and Liquibase pricing

As of December 2026, Liquibase has two editions:

- **Liquibase Community**: free, self-managed, with forum and GitHub support.
- **Liquibase Secure**: Starter (for companies under $1B in yearly revenue), Team, Business and Enterprise. Every plan says "Get a Quote", so no prices are public, and each one needs a Professional Services package. The plans differ in database types (1 to 4) and database targets (250 to 2,000).

Bytebase also has two plans for self-hosting:

- **Community**: free for up to 20 users and 10 database servers, with GitHub Issues support.
- **Enterprise**: priced by quote on a yearly subscription, with a 14-day free trial. It adds single sign-on, the audit log, custom approval flows, risk assessment, data masking, just-in-time access and SLA support.

Bytebase also sells a cloud service. On Bytebase Community your cost is the server: about 2 GB of memory for Bytebase and its database covers up to 5 users and 5 databases.

### A web app against a command-line tool

Liquibase is a command-line tool. Developers write changesets in a changelog file, in SQL, XML, YAML or JSON, keep it in Git, and the Liquibase CLI applies pending changes to each database, usually as a step in [Jenkins](../../templates/jenkins/), GitHub Actions, GitLab CI or Azure DevOps. There is nothing to host.

Bytebase is a server with a web interface. A developer writes the SQL in a plan, or pushes it to GitHub or GitLab, Bytebase checks it, a teammate reviews it, and Bytebase rolls it out to test and then production. The trade-off is that you run and back up the Bytebase server and its PostgreSQL database, and Bytebase must reach every database over the network.

### Review, rollback and drift

Bytebase's free plan includes more than 200 SQL review rules, a review step, a changelog per database, schema compare and sync between databases, and an optional backup of the affected data before a change with one-click rollback.

Liquibase Community relies on people to review changes. It can roll back the last change or roll back to a tag or date, and compare two databases by hand. Liquibase Secure adds policy checks that block failing changes, generated rollback scripts, scheduled drift scans, Flows for whole pipelines, dashboards and SIEM export.

### Querying data and access

Bytebase has a shared web SQL editor: people run queries, browse tables and export results through Bytebase, with every query in the history, so fewer people need their own database passwords. Liquibase manages schema changes only and has no query editor.

### What Liquibase has that Bytebase lacks

- **No server.** Liquibase runs where your code builds, with nothing extra to keep online.
- **More databases.** Liquibase lists more than 70 database types; Bytebase supports more than 20.
- **No user cap on the free edition.** Bytebase Community stops at 20 users and 10 database servers.
- **Changelogs in XML, YAML or JSON** as well as SQL.
- **Managed drivers and support.** Liquibase Secure tests each release across its supported databases and patches critical vulnerabilities within 14 days.
