---
apps:
  superset:
    fit: "Builds interactive dashboards with over 40 chart types, filters and drill-downs on your own SQL databases, with a SQL editor, row-level security and no price per viewer. It reads data from databases, not Excel files, has no Excel-style modelling like Power Query and DAX and no desktop app, and anything beyond simple charts needs someone who knows SQL."
    import: no
  redash:
    fit: "Shares dashboards built from SQL queries on your databases, with scheduled refreshes, alerts to email, Slack or Microsoft Teams, and public links for dashboards, at no licence cost. Unlike Superset it can query Google Sheets, Excel and CSV files as data sources. It has no Power Query or DAX modelling and no desktop app, and every chart starts from a query someone writes."
    import: no
  dataease:
    fit: "Builds dashboards and full-screen data screens by drag and drop from databases, Excel or CSV files or an API, with no SQL needed, and shares them by public link with an optional password and expiry. The free edition has one admin account, with no per-person logins, row-level permissions or scheduled reports, which are in its paid edition, and it has nothing like Power Query and DAX. Much of its documentation is in Chinese."
    import: no
  datalens:
    fit: "Builds charts and interactive dashboards by drag and drop from datasets you define once with calculated fields, on PostgreSQL, ClickHouse, MySQL, SQL Server, Oracle and other SQL databases, and shares them with any number of viewers at no licence cost. It reads no Excel files, has nothing as deep as Power Query and DAX, no alerts or scheduled reports and no desktop app."
    import: no
  shaper:
    fit: "Builds dashboards by writing SQL, one query per chart, number, table or filter, over CSV and Excel files, S3 storage, PostgreSQL or MySQL, with whole-dashboard PDF downloads, links that need a password and dashboards embedded in your own app, where each customer sees only their own data. It has no drag-and-drop report builder, nothing like Power Query and DAX, no desktop app and no view-only accounts, so viewers use share links."
    import: no
  rill:
    fit: "Builds fast, interactive dashboards on event data from CSV or Parquet files, S3, databases or warehouses, with measures and dimensions defined once in a YAML metrics view, much as DAX measures are, and served from its built-in DuckDB engine. Everything is written in SQL and YAML files, with nothing like Power Query and no desktop app. The self-hosted app has no sign-in, users, sharing, alerts or scheduled reports, which are in the paid Rill Cloud, so it suits one analyst or a small team on a private address."
    import: no
moving: |
  Power BI reports cannot be imported, so plan to rebuild the ones people use most. First put the data your reports use into a SQL database Superset can read, such as PostgreSQL, which Cloudgate's setup reads as installed (other databases and warehouses need their driver added first), and move the transformations you did in Power Query into database views or Superset datasets. Then add the datasets, define shared metrics, rebuild the key charts and arrange them into dashboards with filters. Set up roles, and row-level security where people should see only their own figures, before sharing.

  With Redash, connect your database, or a Google Sheet as a data source, write the queries behind your key reports, and build dashboards from their charts. Use groups so each team can query only the data sources it should, and set alerts on the numbers people check every day.

  For DataEase, sign in as admin, switch the language to English in the account menu, and add your databases, or upload the Excel files your Power BI reports used. Turn the tables into datasets, adding joins and calculated fields where Power Query did the work, then rebuild each report by dragging charts onto a dashboard and share it by public link.

  For DataLens, put the data your reports use into a database it reads, such as PostgreSQL, ClickHouse or SQL Server, then sign in as admin and connect it. Build a dataset for each source, with calculated fields where DAX measures did the work, rebuild the charts in its wizard and arrange them into dashboards with selectors. New colleagues start as viewers, so make the people who build reports editors.

  With Shaper, put the Excel or CSV files behind your reports where Shaper can read them, or connect your PostgreSQL or MySQL database with a few lines of SQL in a startup task. Rebuild each report as a SQL file, one query per chart, number or filter, move Power Query steps into those queries, and add PDF or Excel download buttons where people exported reports before. Share dashboards by a link with a password, or embed them in your own app.
  For Rill, open its address and start a project, upload the files your reports use or connect their database, and move Power Query steps into SQL models and DAX measures into a metrics view in YAML. Build Explore or Canvas dashboards from it, and keep the address private, since anyone who can open it can edit the project.
faq:
  - q: "Should I choose Apache Superset or Shaper?"
    a: "Choose Apache Superset for more chart types, a visual chart builder on top of SQL, and per-person logins with row-level security. Choose Shaper if you want each dashboard written as one SQL file you can keep in git, PDF reports, Excel files read directly, or dashboards embedded in your own app for your customers."
  - q: "Should I choose Apache Superset or Redash?"
    a: "Choose Superset for more chart types, cross-filters and row-level security. Choose Redash for quick SQL-to-dashboard work with alerts, or if some of your data sits in Google Sheets, Excel or CSV files, which Redash can query directly."
  - q: "Should I choose Apache Superset or DataEase?"
    a: "Choose Apache Superset if each person needs their own login and permissions, and someone on your team knows SQL. Choose DataEase if one person builds dashboards from databases or Excel files by drag and drop and shares them by link."
  - q: "Should I choose Apache Superset or DataLens?"
    a: "Choose Apache Superset for more chart types, a full SQL editor and row-level security. Choose DataLens if people should build charts by drag and drop from shared datasets with calculated fields, or your data is in ClickHouse, Greenplum or YDB."
  - q: "Can Apache Superset open Power BI files?"
    a: "No. Superset cannot import .pbix files. You rebuild the dashboards on data in a SQL database."
  - q: "Can Superset read Excel files?"
    a: "Only by uploading them into a connected database, which has to be switched on for that database. Superset is built to query data that already sits in a SQL database. DataEase reads Excel and CSV files directly."
  - q: "Can Superset email reports on a schedule?"
    a: "Yes, with extra setup. Alerts and scheduled reports by email or Slack are off by default and need a worker service, a headless browser and your email settings."
  - q: "Should I choose Apache Superset or Rill?"
    a: "Choose Apache Superset if many people need their own logins, roles and shared dashboards. Choose Rill if one analyst or a small team wants fast dashboards on event data, defined in SQL and YAML files kept in git."
---

Microsoft Power BI is Microsoft’s business intelligence tool: analysts model data in Power BI Desktop with Power Query and DAX, and publish reports and dashboards to the Power BI service for the rest of the company, with close ties to Excel and Microsoft 365.

Teams look for an alternative because sharing is priced per person. When we checked Microsoft’s pricing page in November 2026, Power BI Desktop was free, but sharing reports needed a Pro licence at $14 per user a month or Premium Per User at $24. A self-hosted Apache Superset shares dashboards with any number of people at no licence cost and keeps your data on your own server, as long as the data lives in a SQL database and someone on the team knows SQL.
