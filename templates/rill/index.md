---
tagline: Self-hosted Rill turns your data into fast dashboards with SQL.
category: analytics
alternativeTo: [looker, tableau, power-bi]
ease: some-setup
easeNote: You open the address, start a project, add your data, then build dashboards with SQL and simple settings files or the editors in the app.
license: Apache-2.0
goodFor: A developer or analyst building fast dashboards on event and time-based data with SQL
features:
  - title: Bring in your data
    text: Upload CSV or Parquet files, or connect S3, Google Cloud Storage, PostgreSQL, MySQL, BigQuery, Snowflake, ClickHouse and more.
  - title: Shape it with SQL
    text: Clean and join data in SQL models and see quick stats for each column as you work.
  - title: Define your numbers once
    text: Set up measures such as revenue or sign-ups and the ways to slice them, once, so every dashboard counts the same way.
  - title: Explore in seconds
    text: Filter, compare periods and drill into time series and top lists, with answers fast enough to click around freely.
  - title: Build chart dashboards
    text: Lay out line, bar, donut, heatmap and KPI charts on a canvas dashboard for a team overview.
  - title: Keep everything as files
    text: Every model, metric and dashboard is a plain SQL or YAML file you can copy, version in Git or have an AI coding assistant edit.
switching:
  gain:
    - No fee per seat, viewer or dashboard
    - Your data stays on your server
    - Dashboards answer quickly, even on large event data
    - Everything is a file you can version and review
  different:
    - The self-hosted app has no user accounts or sharing; that is in the paid Rill Cloud
    - No scheduled email reports or alerts in the self-hosted app
    - Built by writing SQL and settings files, not drag-and-drop
    - Your Looker, Tableau or Power BI reports do not move across
faq:
  - q: Is Rill free?
    a: Yes, Rill Developer is free and open source under the Apache 2.0 licence, with no limit on dashboards or data. Rill Cloud, the maker's hosted service, is paid per seat and adds sign-in, sharing, alerts, reports and AI chat.
  - q: Is Rill a good alternative to Looker or Tableau?
    a: Partly. Rill gives a developer or analyst fast dashboards and one shared set of metrics at no cost, much like Looker's modelling layer, but self-hosted Rill has no user accounts, sharing or scheduled reports. For dashboards a whole company signs in to, Metabase or Superset fit better.
  - q: Does self-hosted Rill have a login?
    a: No, Rill Developer has no sign-in of its own, so anyone who has the web address can open and change the project. Keep the address private, or put a sign-in such as Authelia or authentik in front of it.
  - q: What data can Rill connect to?
    a: Rill reads CSV and Parquet files, cloud storage such as S3, Google Cloud Storage and Azure, and databases and warehouses such as PostgreSQL, MySQL, BigQuery, Snowflake, Redshift, Databricks and ClickHouse. It also reads Google Sheets, Salesforce and Kafka.
  - q: Do I need to know SQL to use Rill?
    a: Yes, to build. Models and metrics are written in SQL and short settings files, though the app has visual editors for metrics and dashboards; people who only explore finished dashboards need no SQL.
  - q: What server size do I need for Rill?
    a: A server with 2 GB of memory is enough to start, because Rill and its built-in DuckDB database run as one app. Memory use grows with the data you load, so larger datasets need a bigger server.
  - q: How do I back up self-hosted Rill?
    a: "Back up Rill's one volume (rill-data), which holds the project's SQL and settings files and the DuckDB database with your loaded data. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies the volume to S3-compatible storage on a schedule, and Restore puts it back."
screenshots:
  - src: screenshots/canvas-dashboard.webp
    alt: "A Rill canvas dashboard for ad analytics over the last seven days, with a line chart of advertising spend for apps and sites, a donut chart of player sizes, a heatmap of spend by device type and day, and a bar chart of average bid price by device against a target"
    caption: "A canvas dashboard: several chart types on one page, with time and filter controls on top."
    credit: { text: "Rill · Apache-2.0", url: https://github.com/rilldata/rill/blob/main/docs/static/img/build/dashboard/canvas/custom-viz/overview.png }
  - src: screenshots/metrics-editor.webp
    alt: "The Rill metrics editor for an auction metrics file, with pickers for the model and time column, a table of measures such as requests and average bid floor with their SQL, a list of dimensions, and an edit panel for a measure's format"
    caption: "The metrics editor: define each measure and dimension once for every dashboard."
    credit: { text: "Rill · Apache-2.0", url: https://github.com/rilldata/rill/blob/main/docs/static/img/build/metrics-view/metrics-editor.png }
---

Self-hosted Rill is an open-source business intelligence tool that turns your data into fast, interactive dashboards, and a free alternative to Looker, Tableau and Power BI for developers and analysts. You bring in data, shape it with SQL, define your measures once, and Rill builds dashboards you can filter and compare in a click.

Rill works best on time-based data such as sales, ad clicks, app events or sensor readings. An online shop, for example, could load its daily order exports, define revenue, orders and average basket once, and see each day's sales by product and country, compared with last month, without waiting for a report.

Rill comes with its own DuckDB database, so small and medium datasets need nothing else, and it connects to files, cloud storage, PostgreSQL, MySQL, BigQuery, Snowflake and ClickHouse. Every model and dashboard is a plain file, which makes it easy to keep in Git or to let an AI coding assistant build. The self-hosted app has no sign-in, so it suits one person or a small team on a private address.

Cloudgate installs Rill Developer on your server with a secure web address, so your data and dashboards stay with you.
