---
app: chartdb
vs: dbdiagram
vsUrl: https://dbdiagram.io
title: "ChartDB vs dbdiagram.io: price, features"
description: "ChartDB vs dbdiagram.io: ChartDB is free, open source and draws your database from one query; dbdiagram.io is a hosted DBML tool with paid plans."
lede: "ChartDB or dbdiagram.io comes down to where the diagram starts and where it lives: self-hosted ChartDB is free and open source and draws a database you already have from one read-only query, while dbdiagram.io is a hosted tool where you write DBML code, with sharing and version history in your online account. ChartDB suits developers documenting an existing database. dbdiagram.io suits teams that want a shared online workspace."
checked: 2026-12
glance:
  - label: Price
    app: "Free and open source; you pay only for the server"
    vs: "Free for 10 diagram and doc projects; Personal Pro $8 a month; Team $75 a month for 3 editors"
  - label: Hosting
    app: "On your own server; ChartDB also sells hosted Pro and Team plans"
    vs: "dbdiagram.io's cloud only"
  - label: Source code
    app: "Open source, AGPL-3.0"
    vs: "Proprietary; its DBML language is open source"
  - label: How you build a diagram
    app: "Edit tables on the canvas with the mouse, or in a DBML editor beside the diagram"
    vs: "Write DBML code and the diagram updates as you type"
  - label: Existing database
    app: "Run one read-only query ChartDB shows, paste the result, and the diagram appears"
    vs: "Import a SQL file of your tables"
  - label: Import and export
    app: "Imports SQL, DBML and ChartDB JSON; exports SQL, DBML, JSON, PNG, JPG and SVG"
    vs: "SQL import and export; PDF, PNG and SVG export"
  - label: Sharing and teamwork
    app: "None in the self-hosted version; diagrams stay in each person's browser"
    vs: "Public sharing on Free; version history and password-protected sharing on Pro; shared workspace on Team"
  - label: AI
    app: "Optional: your own OpenAI key converts SQL between most database types"
    vs: "AI assistant on paid plans, capped on Pro and Team"
chooseApp:
  - "You want a diagram of a database you already have, from one query and without giving out your database password."
  - "You want as many diagrams and tables as you like, with no account or plan."
  - "You want to keep writing DBML, but with the diagram also editable by mouse."
  - "You want database designs to stay in your own browser, with the editor on your own server."
chooseVs:
  - "Your team wants a shared online workspace, share links and version history."
  - "You want to publish or embed diagrams and docs for others to view."
  - "You want a hosted service with nothing to run and a built-in AI assistant."
  - "You want a command-line tool to build diagrams and docs in a pipeline."
moving: "Export each diagram from dbdiagram.io as DBML, or as the SQL it generates, and import it from ChartDB's menu, which reads both; you can keep editing it as DBML beside the diagram. If the database already exists, you can skip the export: pick its type in ChartDB, run the read-only query ChartDB shows and paste the result. The layout and colours do not carry over. Self-hosted ChartDB saves diagrams in your browser, so back each one up as a JSON file. dbdiagram.io's share links, version history and team workspace have no equivalent in self-hosted ChartDB."
faq:
  - q: Is ChartDB better than dbdiagram.io?
    a: "ChartDB is better than dbdiagram.io for drawing a database you already have, from one read-only query, for free and without an account. dbdiagram.io is better for teams that need share links, version history, published docs and a shared online workspace."
  - q: Is ChartDB free?
    a: "Yes. Self-hosted ChartDB is free and open source under the AGPL-3.0 licence, with no account and no table limit, while dbdiagram.io's free plan allows 10 diagram and doc projects for one editor. To run ChartDB you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does dbdiagram.io cost compared with ChartDB?
    a: "As of December 2026, dbdiagram.io lists Free, Personal Pro at $8 a month, Team at $75 a month for 3 editors with $5 for each extra editor, and a Custom plan by quote. Self-hosted ChartDB has no plans or fees; you pay only for the server."
  - q: Can I import my dbdiagram.io diagrams into ChartDB?
    a: "Yes, through DBML or SQL. Export a diagram's DBML or SQL from dbdiagram.io and import it into ChartDB, which draws the tables and relationships. The layout and colours do not carry over."
  - q: Does ChartDB need my database password?
    a: "No. ChartDB shows a read-only query that you run in your own database tool, and you paste the result into ChartDB. ChartDB never connects to the database. In dbdiagram.io you write DBML code or import a SQL file instead."
  - q: Where does ChartDB save my diagrams?
    a: "Self-hosted ChartDB saves diagrams in your own browser, not on the server, so export a JSON backup before clearing the browser or changing computer. dbdiagram.io saves diagrams in your online account."
sources:
  - title: dbdiagram.io pricing
    url: https://dbdiagram.io/pricing
  - title: dbdiagram.io
    url: https://dbdiagram.io/home
  - title: DBML
    url: https://dbml.dbdiagram.io/home
  - title: ChartDB pricing
    url: https://chartdb.io/pricing
  - title: ChartDB README (v1.21.0)
    url: https://github.com/chartdb/chartdb/blob/v1.21.0/README.md
  - title: ChartDB licence (v1.21.0)
    url: https://github.com/chartdb/chartdb/blob/v1.21.0/LICENSE
---

### ChartDB and dbdiagram.io pricing

As of December 2026, dbdiagram.io's pricing page lists four plans, in US dollars:

- **Free**: one editor and up to 10 diagram and doc projects, with SQL import and export, PDF, PNG and SVG export, and public sharing.
- **Personal Pro**: $8 a month for one editor, with unlimited projects, version history, password-protected sharing and a capped AI assistant. Yearly billing saves up to 42%.
- **Team**: $75 a month for 3 editors, plus $5 for each extra editor, with a shared workspace and team management.
- **Custom**: priced by dbdiagram.io's sales team, with SAML single sign-on and SCIM.

Self-hosted ChartDB is free, with no account and no limit on tables; your cost is the server. The ChartDB project also sells hosted plans on chartdb.io: Pro at $25 a month and Team from $59, which add real-time collaboration, automatic sync with a live database, change log and versioning, an AI assistant, and Snowflake and BigQuery support. Those features need ChartDB's cloud and are not in the self-hosted version. ChartDB's own free cloud plan is limited to one database and 10 tables; the self-hosted version has no such limit.

### Starting from your database or from code

dbdiagram.io is built around DBML, an open-source language for describing databases: you type tables and relationships and the diagram redraws as you go.

ChartDB starts from the database you already have. Pick PostgreSQL, MySQL, SQL Server, MariaDB, SQLite, CockroachDB or ClickHouse, run the read-only query ChartDB shows, and paste the result: every table, column and relationship appears. You can also paste SQL or DBML, or open one of 50 example diagrams. After that you edit on the canvas, or in a DBML editor with autocomplete beside the diagram, so people used to dbdiagram.io can keep writing code.

### SQL export and AI

Both write SQL to build your database. ChartDB exports SQL for the database you drew and converts PostgreSQL designs to MySQL, MariaDB or SQL Server without AI. Other conversions between database types use AI and need your own OpenAI key or another OpenAI-compatible service. It also exports PNG, JPG and SVG images and a JSON backup.

dbdiagram.io exports SQL and PDF, PNG or SVG images, has an AI assistant on paid plans and a command-line tool for build pipelines.

### Saving and sharing

dbdiagram.io keeps diagrams in your online account, with public sharing on every plan, version history and password-protected sharing from Personal Pro, and a shared workspace on Team.

Self-hosted ChartDB keeps each diagram in the browser of the person who made it. Nothing is stored on the server, there are no accounts, share links or real-time editing, and clearing the browser deletes the diagrams. Export them as JSON to back them up or pass them on, or as images to share. ChartDB also does not stay in sync with your database: run the query again after a change.
