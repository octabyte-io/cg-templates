---
tagline: Publish SQLite data as a self-hosted website anyone can search.
category: research
alternativeTo: [socrata, opendatasoft]
ease: some-setup
easeNote: There is no sign-in; you copy your SQLite database files into Datasette's data folder and restart it to publish them.
license: Apache-2.0
goodFor: Journalists, researchers and councils publishing one or a few datasets
features:
  - title: Browse any table
    text: Every table in your database becomes a web page you can sort, page through and filter by column.
  - title: Narrow results with facets
    text: Facets count the values in a column, such as state or year, and narrow the rows with one click.
  - title: Search the text
    text: Tables with full-text search set up get a search box that finds rows by keyword.
  - title: Ask questions in SQL
    text: Write your own read-only SQL query in the browser and share the result as a link.
  - title: Download or connect
    text: Every table, row and query is also available as JSON and CSV, for spreadsheets and other tools.
  - title: Describe your data
    text: Add titles, descriptions, a licence and a source, shown on the pages and in the API.
switching:
  gain:
    - No subscription; Datasette is free, open-source software
    - Your data stays on your server, at your own address
    - A JSON and CSV API for every table and query, with nothing to set up
    - Visitors can run their own SQL queries, not just preset views
  different:
    - It publishes SQLite databases only, so spreadsheets and CSV files must be converted first
    - Read-only, with no upload button or editing in the browser in this version
    - No user accounts, so everything you publish is public
    - Suited to one or a few datasets, not a catalogue of thousands with dataset pages and organisations
faq:
  - q: Is Datasette free?
    a: Yes, Datasette is free, open-source software under the Apache-2.0 licence, with no paid edition. You pay only for your server. Datasette Cloud is a separate hosted service from the same team and is not needed to self-host it.
  - q: Is Datasette a good alternative to Socrata or Opendatasoft?
    a: Yes, for publishing one or a few datasets as a searchable website with an API. Datasette is lighter than Socrata or Opendatasoft (now Huwise) and has no dataset catalogue, organisations or managed hosting; for a full open data portal, CKAN is the closer match.
  - q: How do I sign in to Datasette the first time?
    a: No sign-in is needed. Self-hosted Datasette has no accounts or passwords, and everything it serves is public and read-only to anyone with its address. Keeping data private needs a sign-in plugin, which this template does not include.
  - q: How do I add my data to Datasette?
    a: "Copy SQLite database files (.db, .sqlite or .sqlite3) into Datasette's data folder, the datasette-data volume, then restart the app to publish them. There is no upload button in this version. In Cloudgate, the stack's Shell tab opens a command line inside the app ([open a shell](https://cloudgate.octabyte.io/docs/guide/compose-stacks#read-a-containers-logs-and-open-a-shell)). Spreadsheets and CSV files must first be turned into SQLite with a separate tool such as sqlite-utils."
  - q: Can visitors change my data in Datasette?
    a: No. Datasette shows your data read-only, so visitors can filter, search, run read-only SQL queries with a time limit, and download JSON or CSV, but they cannot edit or delete rows.
  - q: Can other apps use the data in Datasette?
    a: Yes. Every table, row and SQL query in Datasette is also available as JSON and as a CSV download, so spreadsheets, scripts and other tools can fetch the data from the same address.
  - q: How do I back up self-hosted Datasette?
    a: "Back up Datasette's one data volume (datasette-data), which holds your database files and any settings files you added. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/table.webp
    alt: "A Datasette table page for a sample table of places, with a filter form and Apply button, links to view the SQL and export the data as JSON or CSV, a list of suggested facets such as state, city and tags, and the first rows showing state CA, city San Francisco and neighbourhoods Mission and Dogpatch"
    caption: "A table page with filters, suggested facets and JSON and CSV export."
    credit: { text: "Datasette · Apache-2.0", url: "https://github.com/simonw/datasette/blob/0.65.7/docs/datasette-0.51.png" }
---

Self-hosted Datasette is free, open-source software that turns SQLite databases into a website anyone can browse, filter, search and query with SQL, plus a JSON and CSV API for every table. It is a lighter alternative to Socrata and Opendatasoft for publishing a few datasets on your own server.

Each table gets its own page with sorting, filters and facets that count and narrow rows by a column's values. Visitors can search the text of tables set up for it, write their own read-only SQL queries and share them as links, or download the results. A local newspaper, for example, could publish a database of council spending so readers can filter by department, count payments by supplier and download the rows behind a story.

Datasette is read-only and has no user accounts, so everything it serves is public. You add data by copying SQLite database files into its data folder; spreadsheets and CSV files are converted to SQLite first with a separate tool. Hundreds of community plugins add maps, charts, sign-in and uploads, but this template installs core Datasette without them.

Cloudgate installs Datasette on a server Cloudgate provides or one you connect and gives it a secure web address.
