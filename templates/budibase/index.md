---
tagline: Self-hosted internal apps, forms and approval flows on your data.
category: developer-tools
alternativeTo: [retool, power-apps, softr, glide]
ease: some-setup
easeNote: Open your web address right after setup to create the admin account, then add a table or connect a database and generate your first app.
license: GPL-3.0-only
goodFor: Teams building request forms, approval flows and admin panels on their own data, mostly without code, for any number of staff
features:
  - title: Generate screens from a table
    text: Pick a table and Budibase builds a screen to list, add and edit its rows, which you then adjust from 40+ components.
  - title: Keep data in its built-in database
    text: Store rows in a spreadsheet-style grid with views, date, number, option and yes/no fields, and CSV import and export.
  - title: Work on the data you already have
    text: Connect PostgreSQL, MySQL, Microsoft SQL Server, Oracle, MongoDB, Snowflake, Airtable, Google Sheets, Amazon S3 and REST APIs.
  - title: Automate the routine steps
    text: Run steps when a row changes, on a schedule or from a webhook, such as updating a row, sending an email or posting to Slack.
  - title: Decide who sees what
    text: Give people roles, set permissions on tables and views, use standard single sign-on, or publish an app that needs no login.
  - title: Add JavaScript where you need it
    text: Most of an app needs no code, but you can add JavaScript where a step needs it, such as in an automation.
  - title: Extend it with plugins
    text: Add your own components and data sources as plugins.
switching:
  gain:
    - No per-user fee, with unlimited users and apps on the free self-hosted plan
    - Your data and database passwords stay on your own server
    - An open-source core under GPL-3.0
    - A built-in database and public, no-login apps in the free plan
  different:
    - Audit logs, user groups, backups inside Budibase, SCIM, enforced single sign-on, the public API and removing the "Made with Budibase" footer are paid
    - Retool and Power Apps apps don't import; you rebuild them
    - No phone apps; apps run in the browser, and installable web apps are paid
    - Fewer connectors and less polish than Retool, and it needs a large server
faq:
  - q: Is Budibase free?
    a: "Yes, self-hosted Budibase has a free Community plan with unlimited users, apps and automations and no per-user fee. It allows one workspace, which can hold several apps, and keeps automation logs for one day. Its core is open source under GPL-3.0, but some features ship as paid extras under the Business Source License, locked until you buy a licence key: audit logs, user groups, backups inside Budibase, SCIM, enforced single sign-on, custom branding, the public API, installable web apps and PDF creation among them."
  - q: Is Budibase a good alternative to Retool?
    a: "Yes, if you want internal tools on your own server with no per-user fee and less code. Budibase has its own database and can build a screen from a table in a few clicks, while Retool has more connectors and more polish. Retool apps don't import into Budibase; you rebuild them."
  - q: Is Budibase a good alternative to Microsoft Power Apps?
    a: "Yes, for forms, approval flows and data-entry apps that run in the browser. Like Power Apps with Dataverse, Budibase has its own database, and it can connect to Microsoft SQL Server. It has no Microsoft 365 or Teams ties and no phone apps, and Power Apps apps don't import."
  - q: How do I sign in to self-hosted Budibase the first time?
    a: "There is no default login: the first person to open Budibase's web address creates the admin account, with an email and a password of at least 12 characters. Do it right after setup, because until then anyone who reaches the address can claim it. A Default workspace is ready for your first app."
  - q: Which databases and apps can Budibase connect to?
    a: "Budibase connects to PostgreSQL, MySQL, Microsoft SQL Server, Oracle, MongoDB, CouchDB, DynamoDB, Elasticsearch, Redis, Snowflake, Amazon S3, Airtable, Google Sheets and REST APIs. Its automations can also post to Slack and Discord, send email and pass data to Zapier, Make and n8n, and you can import CSV files into its own database."
  - q: What server size does Budibase need?
    a: "Budibase needs a large server, because its builder, apps and databases run together. Cloudgate sets it up on a large server with 4 GB of memory, and Budibase's own Docker guide says 2 cores and 6 GB should be enough for most uses. The first start takes about four minutes."
  - q: How do I back up self-hosted Budibase?
    a: "Back up its one data volume (budibase-data), which holds your apps, tables, uploaded files and settings, and keep a copy of the stack's variables, including JWT_SECRET, API_ENCRYPTION_KEY, INTERNAL_API_KEY, COUCHDB_PASSWORD, MINIO_ACCESS_KEY and MINIO_SECRET_KEY. Backups inside Budibase are a paid feature. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/app-builder.webp
    alt: "The Budibase app builder editing a Repair jobs screen for a bike repair shop: screens and the component tree on the left, a live preview in the middle with a table of repair jobs showing customer, bike, job type, coloured status tags and mechanic, and a Create row button, and the table's settings and column toggles on the right"
    caption: "Building an app: a table screen generated from the Repair jobs data, with its settings on the right."
  - src: screenshots/data-table.webp
    alt: "A Repair jobs table in Budibase's built-in database, shown as a spreadsheet-style grid of ten rows with customer, bike model, job, status tags such as Booked, In progress and Ready for pickup, mechanic, due date and quote, and Import, Export, Screens, Automations and Generate buttons in the toolbar"
    caption: "The built-in database: a spreadsheet-style grid with import, export and screen generation."
  - src: screenshots/automation.webp
    alt: "The Budibase automation editor with a three-step flow, Row updated, then Condition, then Update row, and the Condition step's settings open on the right, checking whether the job's status equals Ready for pickup"
    caption: "An automation that updates a job when its status changes to Ready for pickup."
  - src: screenshots/published-app.webp
    alt: "The published Budibase app in a browser, showing the repair jobs table with an Edit side panel open for one job, with customer, bike, job and status fields, mechanic, a due date picker, quote, a paid checkbox, Save and Delete buttons, and a Made with Budibase footer"
    caption: "What staff see: the published app, with a side panel for editing a job."
---

Self-hosted Budibase is a low-code platform, with an open-source core, for building internal business apps and automations on your own server, as an alternative to Retool or Microsoft Power Apps. You build screens such as tables, forms and edit panels from components, keep the data in Budibase's own database or connect the databases you already run, and add steps that run when a row changes, on a schedule or from a webhook.

A bike repair shop, for example, could keep its repair jobs in a Budibase table, generate a screen where mechanics update each job's status, and add an automation that updates a job as soon as its status changes to Ready for pickup. Staff use the finished app in a browser.

Budibase connects to PostgreSQL, MySQL, Microsoft SQL Server, MongoDB, Airtable, Google Sheets and REST APIs, and can send email and post to Slack. It also has AI agents, which need a key from your own AI provider. The free Community plan has unlimited users and apps but one workspace; audit logs, user groups, backups inside Budibase and removing the "Made with Budibase" footer are paid.

Cloudgate installs Budibase on a large server Cloudgate provides or one you connect, and gives it a secure web address. Open it right after setup: the first person to visit creates the admin account.
