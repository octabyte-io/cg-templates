---
tagline: Self-hosted SQL dashboards, PDF reports and embedded analytics.
category: analytics
alternativeTo: [power-bi, looker-studio, tableau, looker]
ease: some-setup
easeNote: You sign in with your admin email and the password Cloudgate created, connect your data in SQL, then write your first dashboard.
license: MPL-2.0
goodFor: Teams with someone who writes SQL who want dashboards and PDF reports, for themselves or inside their own app for customers
features:
  - title: Build a dashboard by writing SQL
    text: Each query becomes a chart, a headline number, a table or a filter, so one SQL file describes the whole dashboard.
  - title: Charts, numbers and filters
    text: Bar, line and pie charts, box plots, gauges and tables, with date pickers and dropdowns anyone can change.
  - title: Read your data where it is
    text: Query CSV, Excel and Parquet files, S3 storage, PostgreSQL and MySQL, or keep data in Shaper itself.
  - title: Send reports as PDF and spreadsheets
    text: Add buttons that download the whole dashboard as a PDF, or the data behind it as CSV, Excel or JSON.
  - title: Share with a link and a password
    text: Keep a dashboard private, make it public, or share a link that only opens with a password.
  - title: Show dashboards inside your own app
    text: Put dashboards into your web app or customer portal with your own styling, and each customer sees only their own data.
  - title: Run SQL on a schedule
    text: Scheduled tasks load and tidy data like a timer, and can post notifications, for example to Slack.
switching:
  gain:
    - Every feature is in the free release, with no licence per viewer
    - Your data and dashboards stay on your own server
    - Dashboards can be shown to your customers inside your own app
    - Dashboards are plain SQL, so they can be reviewed and kept in git
  different:
    - Every chart is written in SQL; there is no drag-and-drop editor
    - Connecting a database is done in SQL, not from a menu of connectors
    - No view-only accounts yet; viewers use share links or your own app
    - Power BI, Looker Studio or Tableau reports can't be imported; you rebuild them
faq:
  - q: Is Shaper free?
    a: Yes, Shaper is free and open source under the Mozilla Public License 2.0, and every feature is in it; there is no paid edition. Its maker, Taleshape, sells managed hosting and support as a service. You pay only for your server.
  - q: Is Shaper a good alternative to Power BI or Looker Studio?
    a: Yes, if someone on your team writes SQL and you want dashboards, PDF reports and share links with your data on your own server, at no licence cost. Power BI and Looker Studio have drag-and-drop editors and many ready-made connectors, which Shaper doesn't, and their reports can't be imported.
  - q: Do I need to know SQL to use Shaper?
    a: Yes, someone needs to write SQL to build each Shaper dashboard, because the queries are the dashboard. People who only look at the dashboards change filters, download files and open PDFs without writing any code.
  - q: Which data can Shaper read?
    a: Shaper reads CSV, JSON, Parquet and Excel files, on the server, over the web or in S3 storage, and connects to PostgreSQL, MySQL and SQLite databases. Extensions add sources such as Google Sheets, BigQuery and Snowflake. It can also store data itself, sent in through its API or loaded by a scheduled task.
  - q: Can I show Shaper dashboards to my customers?
    a: Yes, Shaper is built for that. You can share a dashboard as a public link or a password-protected link, or show it inside your own web app, where your app tells Shaper who is signed in so each customer sees only their own data.
  - q: How do I sign in to Shaper the first time?
    a: "Sign in with the admin email you gave when installing and the password Cloudgate created, which is on the stack's Variables tab ([user guide](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file)). Sign-in is required from the start, and the admin can then add colleagues or send them invite links."
  - q: How do I back up self-hosted Shaper?
    a: "Back up Shaper's one volume (shaper-data), which holds your users, dashboards, tasks, stored data and database connection secrets, and keep a copy of the SHAPER_ADMIN_PASSWORD variable. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies the volume to S3-compatible storage on a schedule, and Restore puts it back."
screenshots:
  - src: screenshots/dashboard.webp
    alt: "A Shaper dashboard called Corner Bakery: Sales with a date range filter, a store filter and PDF and CSV download buttons, three number tiles for revenue, items sold and average day, a stacked bar chart of weekly revenue by product, a pie chart of revenue by store, a line chart of items sold per week for two shops, and a best-sellers table"
    caption: "A sales dashboard with filters, headline numbers, charts and PDF and CSV downloads, all from SQL."
  - src: screenshots/sql-editor.webp
    alt: "The Shaper dashboard editor, with SQL queries in the top half that create a section title, date pickers, a store dropdown and PDF and CSV download buttons, the live dashboard preview below, a Run button, and a sidebar with the dashboard ID and a Private visibility menu"
    caption: "The editor: write SQL at the top and see the dashboard update below."
---

Self-hosted Shaper is a free, open-source tool that turns SQL queries into dashboards, PDF reports and data downloads, and it can replace paid tools such as Power BI or Looker Studio for teams that know SQL. Each query becomes one piece of the dashboard, such as a bar chart, a headline number, a table or a date filter, so the whole dashboard lives in one SQL file you can keep in git.

Someone who writes SQL builds the dashboard; everyone else opens it, changes the filters and downloads a PDF or a spreadsheet. A bakery with two shops could show weekly sales by product and by shop, then send the owner a password-protected link to the dashboard. A software company could show each customer only their own usage figures, inside its own app.

Shaper reads spreadsheets and data files, S3 storage and databases such as PostgreSQL and MySQL, and can store data itself. It works in the browser; there is no phone app. If nobody on your team writes SQL, a tool with a point-and-click builder such as Metabase is easier to start with.

Cloudgate installs Shaper on a server Cloudgate provides or one you connect and gives it a secure web address. You sign in with the admin email you chose and the password Cloudgate created.
