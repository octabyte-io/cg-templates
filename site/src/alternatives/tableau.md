---
apps:
  metabase:
    fit: "Covers everyday dashboards and reports at no licence cost, with no price per viewer. Anyone can build a chart from menus. Tableau gives designers more chart types and pixel-level control, and works with spreadsheets and extracts that Metabase cannot read directly."
    import: no
  superset:
    fit: "Shared, interactive dashboards with over 40 chart types, including maps and pivot tables, cross-filters and drill-downs, a SQL editor and row-level security, all in the free release with no price per viewer. It queries SQL databases live rather than spreadsheets or extracts, and anything beyond simple charts needs someone who knows SQL."
    import: no
  dataease:
    fit: "Drag-and-drop dashboards and full-screen data screens for wall displays, built without SQL from databases, Excel or CSV files or an API, with industry templates and sharing by public link. The free edition has one admin account, so viewers open shared links rather than signing in with their own logins, and per-person permissions, scheduled reports and alerts are in its paid edition. Much of its documentation is in Chinese."
    import: no
  datalens:
    fit: "Drag-and-drop charts, maps and dashboards with filters on your own SQL databases, including PostgreSQL, ClickHouse, MySQL, SQL Server, Oracle and Trino, built on datasets you describe once with calculated fields, and no licence per viewer. It reads databases only, with no spreadsheet upload, has no alerts or scheduled reports, needs at least 4 GB of memory, and much of its community talks in Russian."
    import: no
  shaper:
    fit: "A code-first way to build dashboards: each SQL query becomes a chart, number, table or filter, over CSV, Excel or Parquet files, S3 storage, PostgreSQL or MySQL, with PDF downloads, password-protected links and dashboards embedded in your own app, at no licence cost. It has far fewer chart types and none of Tableau's drag-and-drop visual design, and someone has to write SQL."
    import: no
  rill:
    fit: "Fast, interactive dashboards on event data: time series with leaderboards, comparisons, filters and pivots, plus Canvas dashboards with line, donut, heatmap and bullet charts, on CSV or Parquet files, S3, databases or warehouses, served from its built-in DuckDB engine. Dashboards are built from SQL and YAML files rather than drag and drop. The self-hosted app has no sign-in, users, sharing, alerts or scheduled reports, which are in the paid Rill Cloud, so it suits one analyst or a small team on a private address."
    import: no
moving: |
  Workbooks cannot be imported. Put the data your Tableau workbooks use into a database Metabase can read, such as PostgreSQL or your warehouse, then rebuild the dashboards people use most. Spreadsheet-based workbooks need the data loaded into a database first, since Metabase reads databases rather than Excel files. The same goes for Apache Superset: connect it to the database (Cloudgate's setup reads PostgreSQL; others need their driver added), add the tables you chart as datasets with shared metrics, then rebuild the dashboards; joins that Tableau did for you become database views or SQL datasets.

  DataEase can read your databases and also Excel or CSV files directly. Sign in as admin, switch the language to English in the account menu, add your data sources, turn the tables into datasets, joining them if needed, then rebuild each dashboard by dragging charts onto the canvas. Share finished dashboards by public link, with a password and an expiry date if they hold sensitive figures.

  DataLens also needs your data in a database it supports, such as PostgreSQL, ClickHouse, MySQL or SQL Server, since it reads no spreadsheets. Sign in as admin with the password Cloudgate created and open the demo workbook to see how connections, datasets and charts fit together. Then connect your database, describe each table once as a dataset with the calculated fields your workbooks used, and rebuild the charts in its wizard. Add colleagues in the admin panel; they start as viewers until you make them editors.

  Shaper reads Excel, CSV and Parquet files directly, as well as PostgreSQL and MySQL once you connect them in SQL. Sign in as admin, then rebuild each dashboard as SQL, one query per chart, number, table or filter, with dropdowns and date pickers for the filters your workbooks had. Everyone signed in can edit, so share finished dashboards with viewers by a public link or a link with a password.
  Rill rebuilds dashboards from code. Open its address, start a project, upload the CSV or Parquet files behind your workbooks or connect their database, then write a SQL model and a metrics view for each and build Explore or Canvas dashboards from them. Keep the address private, since anyone who can open it can edit the project.
faq:
  - q: "Can Metabase read Excel or CSV files?"
    a: "Metabase can upload CSV files into a connected database, but it mainly reads data that already sits in a database or warehouse, while Tableau also reads spreadsheets and extracts directly."
  - q: "Should I choose Metabase, Apache Superset, DataEase, DataLens or Shaper?"
    a: "Choose Metabase if people without SQL will build their own charts and everyone needs their own login. Choose Apache Superset if your team knows SQL and wants more chart types and a full SQL editor in an app with no paid edition. Choose DataEase if one person builds polished dashboards or wall screens from databases or Excel files and shares them by link. Choose DataLens if your data sits in PostgreSQL, ClickHouse or another SQL database it supports and you want drag-and-drop dashboards built on shared datasets, on a server with at least 4 GB of memory. Choose Shaper if someone on your team writes SQL and you want dashboards as code, PDF reports or dashboards embedded in your own app."
  - q: "Can Metabase do what Tableau does?"
    a: "For dashboards, filters and scheduled reports, Metabase covers what most teams use Tableau for. For highly designed visual analysis, Tableau has more chart types and design control."
  - q: "Is Rill a good Tableau alternative?"
    a: "For fast dashboards on event data built by someone comfortable with SQL, yes. Rill builds them from SQL and YAML files on its own DuckDB engine, but it has no drag-and-drop designer, and the self-hosted app has no user accounts or sharing, so it suits one analyst or a small team rather than company-wide viewers."
---

Tableau, owned by Salesforce, is a data visualisation tool used to build detailed, interactive dashboards. It reads databases, spreadsheets and many other sources, and is popular with analysts who design visual reports.

Teams look for an alternative mainly because of licence costs: Tableau is sold per user, with different prices for people who build, explore or only view dashboards, so sharing numbers across a company gets expensive. It also takes training to use well. A self-hosted tool such as Metabase lets everyone see and explore dashboards with no price per viewer, and keeps your business data on your own server.
