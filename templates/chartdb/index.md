---
tagline: Turn your database into a diagram with one query, then edit it.
category: developer-tools
alternativeTo: [dbdiagram, drawsql]
ease: easy
easeNote: There is no account to create; open the address, pick your database type and paste the result of ChartDB's query, or start an empty diagram.
license: AGPL-3.0-only
goodFor: Developers and data teams who want to see and document a database they already have
features:
  - title: Draw your database from one query
    text: Run the read-only query ChartDB shows you, paste the result, and every table, column and relationship appears on the canvas.
  - title: Start from SQL or DBML
    text: Paste CREATE TABLE statements or a DBML file instead, or open a ChartDB file someone exported.
  - title: Edit on the canvas or in code
    text: Change tables, fields, indexes and relationships with the mouse, or in the DBML editor beside the diagram.
  - title: Organise big schemas
    text: Group tables into coloured areas, add notes, filter what you see and let ChartDB arrange the layout.
  - title: Get the SQL back
    text: Export SQL for your own database, or convert a PostgreSQL design to MySQL, MariaDB or SQL Server.
  - title: Share as an image or file
    text: Export the diagram as PNG, JPG or SVG, or as a JSON file to back it up or open on another computer.
  - title: Learn from examples
    text: Open any of 50 example diagrams, such as the databases behind Laravel, Django and BookStack.
switching:
  gain:
    - No account, plan or table limit
    - Diagrams stay in your own browser and your database password never leaves you
    - A diagram of a live database from one query, not only from SQL files
    - A DBML editor next to the diagram, as in dbdiagram.io
  different:
    - Diagrams are saved in each person's browser, with no shared team space
    - No share links, version history or real-time editing
    - Converting SQL between most database types needs your own OpenAI key
    - It does not stay in sync with your database; run the query again after changes
faq:
  - q: Is ChartDB free?
    a: Yes, ChartDB is free and open source under the AGPL-3.0 licence, and the self-hosted version has no account, plan or table limit. Real-time collaboration, version history, automatic sync with your database and the AI assistant belong to ChartDB's paid cloud plans and are not part of the self-hosted version.
  - q: Does ChartDB need my database password?
    a: No. ChartDB shows you a read-only query to run in your own database tool, and you paste the result into ChartDB. It never connects to your database, so it never sees your password.
  - q: Where does self-hosted ChartDB save my diagrams?
    a: In your own web browser, not on the server. Each person's diagrams stay on their own computer, so use Backup and Export Diagram to save a JSON file you can keep or open elsewhere. Clearing your browser data removes the diagrams.
  - q: Is ChartDB a good alternative to dbdiagram.io?
    a: Yes, if you want a diagram of a database you already have, with no account or plan. ChartDB has a DBML editor beside the diagram, as dbdiagram.io does, and also imports a live database with one query. It has no shared online workspace, share links or version history.
  - q: Which databases does ChartDB support?
    a: PostgreSQL (including Supabase and Timescale), MySQL, SQL Server, MariaDB, SQLite (including Cloudflare D1), CockroachDB and ClickHouse, plus Oracle through SQL import and a generic type for others.
  - q: Do I need an OpenAI key to use ChartDB?
    a: No. Drawing, editing, importing and exporting SQL for the same database all work without one. An OpenAI key, or another OpenAI-compatible AI service, is only needed to convert a diagram's SQL between most database types; PostgreSQL to MySQL, MariaDB or SQL Server works without AI.
  - q: Do I need to sign in to ChartDB?
    a: No, ChartDB has no accounts. Anyone who opens the address can use it, and each person's diagrams stay in their own browser.
screenshots:
  - src: screenshots/diagram-editor.webp
    alt: "The ChartDB editor showing a bike store PostgreSQL database: a Tables sidebar listing brands, categories, customers, order_items, orders, products, staffs and stores with coloured bars, and a canvas with those tables, their columns and types, joined by relationship lines, above a toolbar with save, fit, zoom, undo and redo"
    caption: "A database drawn from one query, ready to edit."
    credit: { text: "ChartDB · AGPL-3.0", url: "https://github.com/chartdb/chartdb/blob/v1.21.0/public/chartdb.png" }
---

Self-hosted ChartDB is a free, open-source database diagram editor that draws your existing database from one query, an alternative to dbdiagram.io and DrawSQL with no account. You run the read-only query it shows you, paste the result, and every table, column and relationship appears on a canvas you can rearrange, annotate and edit.

It works with PostgreSQL, MySQL, SQL Server, MariaDB, SQLite, CockroachDB and ClickHouse, and also reads SQL and DBML files. A developer taking over the booking system of a small hotel, for example, could draw its database from one query, group the tables for rooms, guests and payments into coloured areas, and export a picture for the owner. When the design changes, ChartDB writes the SQL to build it.

ChartDB keeps diagrams in the browser of the person who made them, not on the server, and it never connects to your database. Export a diagram as JSON to back it up or move it, or as PNG, JPG or SVG to share it. There are no share links or live co-editing. If you would rather draw a new database by hand, [drawDB](/templates/drawdb/) is a close cousin.

Cloudgate installs ChartDB on a server Cloudgate provides or one you connect and gives it a secure web address. There is no sign-in, so anyone with the address can use it.
