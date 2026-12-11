---
tagline: Draw your database in the browser and get the SQL to build it.
category: developer-tools
alternativeTo: [dbdiagram]
ease: easy
easeNote: There is nothing to set up and no account to create; open the address and start drawing.
license: AGPL-3.0-only
goodFor: Developers and students planning a database, with no account needed
features:
  - title: Draw tables and relationships
    text: Add tables, fields, keys and the links between them on an endless canvas, with notes and colour-coded areas.
  - title: Get the SQL for your database
    text: Export ready-to-run SQL for MySQL, PostgreSQL, SQLite, MariaDB, SQL Server or Oracle.
  - title: Turn existing SQL into a diagram
    text: Import SQL or DBML and see your current database drawn out.
  - title: Catch mistakes early
    text: drawDB flags duplicate names, missing primary keys, empty fields and circular references.
  - title: Use views, enums and custom types
    text: Model more than plain tables, including PostgreSQL custom types.
  - title: Save and share as files
    text: Export a diagram as an image, SQL, DBML or JSON to keep, share or import again.
switching:
  gain:
    - No account, plan or fee
    - Your diagrams never leave your own browser
    - SQL for six databases, plus DBML and JSON
  different:
    - Diagrams are saved in each person's browser, not in a shared cloud space
    - No share links, version history or real-time editing in the self-hosted version
    - It draws database diagrams only, not general charts
faq:
  - q: Is drawDB free?
    a: Yes, the drawDB editor is free and open source under the AGPL-3.0 licence, with no account needed. Cloud saving, version history, share links, GitHub sync, the AI assistant and live collaboration are paid features of drawdb.app and are not part of the self-hosted version.
  - q: Where does self-hosted drawDB save my diagrams?
    a: In your own web browser. drawDB keeps diagrams in the browser's storage on your computer, not on the server, so export a diagram as JSON or SQL to keep a copy or move it to another computer. Clearing your browser data removes them.
  - q: Is drawDB a good alternative to dbdiagram.io?
    a: Yes, for designing a database and getting its SQL. drawDB has a drag-and-drop editor, imports DBML and exports SQL for six databases, with no account or plan. It has no shared online workspace, so each person keeps their own diagrams.
  - q: Which databases does drawDB support?
    a: drawDB writes SQL for MySQL, PostgreSQL, SQLite, MariaDB, SQL Server and Oracle, and has a generic option for others.
  - q: Can I draw a diagram of a database I already have?
    a: Yes. Paste the SQL that creates your tables, or a DBML file, into drawDB's import and it draws the diagram for you.
  - q: Do I need to sign in to drawDB?
    a: No, there are no accounts. Anyone who opens the address can use it, and each person's diagrams stay in their own browser.
screenshots:
  - src: screenshots/diagram-editor.webp
    alt: "The drawDB editor in dark mode with a Bank schema diagram: tables for accounts, customers, transactions, transfers, investments and loans joined by one-to-many lines, a side panel editing the fields of the transactions table, and a tooltip showing that transactions.id is a primary, unique, not null, auto-increment integer"
    caption: "Draw tables and relationships, then export the SQL."
    credit: { text: "drawDB · AGPL-3.0", url: "https://github.com/drawdb-io/drawdb/blob/v1.9.0/drawdb.png" }
---

Self-hosted drawDB is a free, open-source database diagram editor, an alternative to dbdiagram.io that runs in your browser with no account. You draw tables, fields and the relationships between them, and drawDB writes the SQL to create that database, or reads your existing SQL and draws the diagram.

It writes SQL for MySQL, PostgreSQL, SQLite, MariaDB, SQL Server and Oracle, and checks your design for mistakes such as missing primary keys. A developer building a booking system for a small hotel, for example, could sketch rooms, guests and bookings, show the diagram to the owner, and then export the SQL to start the build.

drawDB keeps each diagram in the browser of the person who drew it, not on the server, so nothing you design leaves your computer. To share a diagram or move it to another computer, export it as an image, SQL, DBML or JSON. The self-hosted version has no share links, version history or live collaboration. To draw a database you already have from one query, see [ChartDB](/templates/chartdb/).

Cloudgate installs drawDB on a server Cloudgate provides or one you connect and gives it a secure web address. There is no sign-in, so anyone with the address can use it.
