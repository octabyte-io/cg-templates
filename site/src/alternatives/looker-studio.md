---
apps:
  shaper:
    fit: "Builds dashboards from SQL on your own server: each query becomes a bar, line or pie chart, a headline number, a table or a filter, over CSV, Excel or Parquet files, S3 storage, PostgreSQL or MySQL. Viewers can download a dashboard as a PDF or its data as CSV or Excel, open it by a link that needs a password, or see it inside your own app, each customer only their own data. It has no drag-and-drop editor, no ready-made connectors for Google Analytics or Google Ads, and no view-only role, so viewers use share links."
    import: no
moving: |
  Looker Studio reports cannot be imported, so list the reports people open each week and rebuild those first. Export the data behind them as CSV from Google Sheets or BigQuery, or point Shaper at the database they read: Shaper reads CSV, Excel and Parquet files and S3 storage directly, and you connect PostgreSQL or MySQL with a few lines of SQL in a startup task. Then sign in as admin with the email you gave and the password Cloudgate created, write one SQL query per chart, number, table or filter, and add date pickers and dropdowns where viewers changed the date range or filters in Looker Studio. Share each finished dashboard as a public link, a link with a password, or inside your own app, since Shaper has no view-only accounts.
faq:
  - q: "Is Looker Studio the same as Google Data Studio?"
    a: "Yes. Google renamed Data Studio to Looker Studio in October 2022 and back to Data Studio in April 2026, and its paid edition, Looker Studio Pro, became Data Studio Pro. Existing reports and data sources carried over unchanged."
  - q: "Do I need to know SQL to use Shaper?"
    a: "Yes. Every chart, number, table and filter in Shaper is a SQL query, so someone on the team needs to write SQL. In return a whole dashboard lives in one SQL file you can keep in git."
  - q: "Can Shaper read Google Analytics, Google Ads or Google Sheets?"
    a: "Not with ready-made connectors like Looker Studio's. Shaper reads files, S3 storage and databases such as PostgreSQL and MySQL; export Google Analytics or Ads data to BigQuery or a CSV file first, or use one of the DuckDB extensions Shaper's documentation lists for BigQuery and Google Sheets."
  - q: "Can I share a Shaper dashboard with people outside my team?"
    a: "Yes. A dashboard can stay private, be made public, or be shared by a link that only opens with a password, and you can embed dashboards in your own web app, where each signed-in customer sees only their own data."
---

Looker Studio is Google's free tool for turning data into dashboards and reports in the browser. You drag charts and controls onto a report, connect it to sources such as Google Analytics, Google Sheets, Google Ads and BigQuery, and share it like a Google Doc. Google renamed it back to Data Studio in April 2026, and a paid Pro edition adds collaboration and administration features for companies.

People look for an alternative when their reports should not run through Google's cloud, for privacy, client confidentiality or compliance, or when they want dashboards inside their own product. Looker Studio is only available as Google's hosted service. A self-hosted Shaper keeps the data and the dashboards on your own server, adds password-protected links and embedding where each customer sees only their own data, and has no paid edition, as long as someone on the team writes SQL.
