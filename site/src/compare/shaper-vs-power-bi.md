---
app: shaper
vs: power-bi
vsUrl: https://www.microsoft.com/en-us/power-platform/products/power-bi
title: "Shaper vs Power BI: price, features and hosting"
description: "Shaper vs Power BI: Shaper is free, open-source SQL dashboards on your own server; Power BI charges per user to share. Compare price, sharing and embedding."
lede: "Shaper or Power BI comes down to how you build and who pays to look: Shaper is free and open source, runs on your own server and builds every dashboard from SQL, while Power BI has a drag-and-drop report builder and charges about $14 per user a month to share reports. Shaper suits teams with someone who writes SQL, or a software company showing dashboards to its customers. Power BI suits analysts who model data without code and companies that live in Microsoft 365."
checked: 2026-12
glance:
  - label: Price
    app: "Free, every feature included; you pay only for the server"
    vs: "Desktop free; sharing needs Pro at $14 or Premium Per User at $24 per user a month, billed yearly"
  - label: Hosting
    app: "On your own server"
    vs: "Microsoft's cloud; Power BI Report Server on premises needs Fabric F64+ or SQL Server core licences"
  - label: Source code
    app: "Open source, MPL-2.0"
    vs: "Proprietary"
  - label: Building reports
    app: "Write SQL: each query becomes a chart, number, table or filter"
    vs: "Drag and drop in Power BI Desktop (Windows), with Power Query and DAX for modelling"
  - label: Data sources
    app: "CSV, Excel, Parquet and JSON files, S3, PostgreSQL, MySQL, SQLite; more through DuckDB extensions"
    vs: "More than 100 data sources from Power BI Desktop"
  - label: Sharing with viewers
    app: "Public links, links with a password, or your own app; no view-only accounts"
    vs: "Viewers need Pro or PPU unless content sits on F64+ or Premium capacity; Publish to web is public"
  - label: Dashboards in your own app
    app: "Built in, no iframe, with a per-user token so each customer sees only their own data"
    vs: "Power BI Embedded, priced by capacity through Microsoft"
  - label: Phone and desktop apps
    app: "None; use the browser"
    vs: "iPhone, iPad and Android apps; Power BI Desktop for Windows"
chooseApp:
  - "You want to share dashboards with any number of people without a licence for each viewer."
  - "Your data and dashboards must stay on your own server, for example in a regulated industry."
  - "You want to show dashboards to your customers inside your own app, each seeing only their own data, without buying embedding capacity."
  - "Someone on your team writes SQL and you want each dashboard as one file you can review and keep in git."
  - "You want PDF, CSV and Excel download buttons on a dashboard and links that open only with a password."
chooseVs:
  - "Your analysts build reports by drag and drop and shape data with Power Query and DAX, without writing SQL."
  - "You need ready-made connectors: Power BI Desktop connects to more than 100 data sources from a menu."
  - "People read reports on phones: Power BI has iPhone, iPad and Android apps, and Shaper has none."
  - "You already pay for Microsoft 365 E5, which includes Power BI Pro, and want reports next to Excel and Teams."
  - "You want a managed cloud service with Microsoft's support instead of running a server yourself."
moving: "Shaper cannot import Power BI .pbix files, so plan to rebuild the reports people use most. Put the data behind them where Shaper can read it: Excel, CSV or Parquet files, S3 storage, or a PostgreSQL or MySQL database you attach with a few lines of SQL in a startup task. Then rewrite each report as a SQL file, one query per chart, number or filter, and move the steps you did in Power Query into those queries. DAX measures become SQL expressions. Add PDF, CSV or Excel download buttons where people exported reports before, and share each dashboard by a link with a password or embed it in your own app. Power BI report layouts, custom visuals and Microsoft 365 integrations do not carry over."
faq:
  - q: Is Shaper better than Power BI?
    a: "Shaper is better than Power BI for teams that write SQL and want free dashboards on their own server, shared without a licence per viewer or shown inside their own app. Power BI is better for analysts who build reports by drag and drop, model data with Power Query and DAX, and want phone apps and Microsoft 365 integration."
  - q: Is Shaper free?
    a: "Yes. Shaper is free and open source under the Mozilla Public License 2.0, and every feature is included; there is no paid edition, while Power BI charges per user to share reports. To run Shaper you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does Power BI cost compared with Shaper?
    a: "As of December 2026, Power BI Desktop is free, but sharing reports needs Power BI Pro at $14 or Premium Per User at $24 per user a month, billed yearly. Shaper has no licence fee for builders or viewers; you pay only for the server it runs on."
  - q: Can I import Power BI reports into Shaper?
    a: "No. Shaper cannot open Power BI .pbix files. You connect Shaper to the same files or databases your Power BI reports used and rebuild each report as SQL queries, one per chart, number or filter."
  - q: Can Shaper embed dashboards in my app like Power BI Embedded?
    a: "Yes. Shaper shows dashboards inside your own web app without an iframe, through a JavaScript or React library, and your server gives each user a short-lived token so they see only their own rows. Power BI Embedded does this too, but is a paid Microsoft capacity, while Shaper's embedding is free."
  - q: Can I self-host Power BI?
    a: "Partly. Power BI Report Server runs on your own servers, but it is licensed through Fabric F64 or larger reserved capacity or SQL Server core licences, and reports are built in a separate Report Server version of Power BI Desktop. Shaper is free to self-host on any server."
sources:
  - title: Power BI pricing
    url: https://www.microsoft.com/en-us/power-platform/products/power-bi/pricing
  - title: Power BI service features by license type
    url: https://learn.microsoft.com/en-us/power-bi/fundamentals/service-features-license-type
  - title: Download Power BI Desktop
    url: https://learn.microsoft.com/en-us/power-bi/fundamentals/desktop-get-the-desktop
  - title: Power BI mobile apps
    url: https://learn.microsoft.com/en-us/power-bi/consumer/mobile/mobile-apps-for-mobile-devices
  - title: Publish to web from Power BI
    url: https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-publish-to-web
  - title: What is Power BI Report Server?
    url: https://learn.microsoft.com/en-us/power-bi/report-server/get-started
  - title: Shaper documentation
    url: https://taleshape.com/shaper/docs/
  - title: Shaper plans and pricing
    url: https://taleshape.com/plans-and-pricing
  - title: Shaper dashboard embedding
    url: https://taleshape.com/shaper/docs/dashboard-embedding/
  - title: Shaper public sharing
    url: https://taleshape.com/shaper/docs/public-sharing/
  - title: Shaper data sources
    url: https://taleshape.com/shaper/docs/connecting-to-data-sources/
  - title: Shaper licence (MPL-2.0)
    url: https://raw.githubusercontent.com/taleshape-com/shaper/v0.28.1/LICENSE
---

### Shaper and Power BI pricing

As of December 2026, Microsoft lists these Power BI plans:

- **Free**: Power BI Desktop and a free account let you build reports for yourself, but you can't share them.
- **Power BI Pro**: $14 per user a month, billed yearly, to publish and share reports. It is also included in Microsoft 365 E5 and Office 365 E5.
- **Premium Per User**: $24 per user a month, billed yearly, adding larger models (100 GB against 1 GB) and up to 48 refreshes a day against 8.
- **Fabric capacity and Power BI Embedded**: priced by capacity, through Microsoft's sales or Azure pricing.

In most setups the people who only read reports need a Pro or Premium Per User licence too. Free users can view shared content only when it sits on Power BI Premium or Fabric F64 or larger capacity.

Shaper has no licence fee and no paid edition. Its maker, Taleshape, sells managed hosting and support, but every feature is in the free release. Your cost is the server.

### Hosting: your own server or Microsoft's cloud

Power BI is mainly Microsoft's cloud service. Power BI Report Server runs on your own servers, but it comes with Fabric F64 or larger reserved capacity or with SQL Server core licences, not with Pro.

Shaper is one program with its data in one place, so it runs on a small server you choose. Your files, database credentials and dashboards stay with you. In exchange, you look after the server, its updates and its backups.

### Building reports: SQL or drag and drop

This is the biggest difference. In Shaper, a dashboard is a SQL file: each query becomes a bar, line or pie chart, a headline number, a table, a date picker or a dropdown. Someone has to write SQL, but the result is plain text you can review and keep in git.

Power BI reports are built in Power BI Desktop, a Windows app, by dragging fields onto visuals. Power Query cleans and shapes data without code, and DAX adds measures and calculations on top of a data model with relationships. Shaper has no modelling layer like that; joins and calculations live in the SQL.

### Sharing reports and showing them to customers

Shaper dashboards are private by default. You can make one public, share a link that opens only with a password, or show it inside your own app. Viewers can change filters and download the dashboard as a PDF or its data as CSV, Excel or JSON. Shaper has no view-only accounts yet: everyone signed in can edit.

Power BI shares reports with signed-in colleagues who have the right licence, sends email subscriptions, and has Publish to web, which makes a report public to anyone with no sign-in.

For customer-facing dashboards, Shaper embeds without an iframe through a JavaScript or React library. Your server issues a short-lived token per user, and row-level security keeps each customer to their own data. Power BI offers the same through Power BI Embedded, a paid capacity.

### What Power BI has that Shaper lacks

- **No-code building.** Drag-and-drop reports, Power Query and DAX, where every Shaper chart is SQL.
- **Connectors.** More than 100 data sources from a menu. In Shaper you attach databases with SQL.
- **Phone apps.** iPhone, iPad and Android apps; Shaper works only in the browser.
- **Microsoft 365.** Pro is included in Microsoft 365 E5, with reports close to Excel and Teams.
- **A managed service.** Microsoft runs Power BI for you; Shaper is a pre-1.0 project you run yourself.
