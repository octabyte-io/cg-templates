---
apps:
  drawdb:
    fit: "Does the same main job, designing a database and getting the SQL to build it, but you draw tables, fields and relationships with the mouse instead of writing DBML code. It imports SQL and DBML, exports SQL for MySQL, PostgreSQL, SQLite, MariaDB, SQL Server and Oracle as well as DBML, JSON and images, and flags mistakes such as missing primary keys. dbdiagram.io has a shared online workspace, share links, version history and real-time editing; self-hosted drawDB keeps each person's diagrams in their own browser and has none of those."
    import: partly
  chartdb:
    fit: "Works closer to dbdiagram.io's way than drawDB does: a DBML editor sits beside the diagram, and it can also draw a database you already have from the result of one read-only query, without your database password. It imports SQL and DBML, exports SQL, DBML and images, and covers PostgreSQL, MySQL, SQL Server, MariaDB, SQLite, CockroachDB, ClickHouse and Oracle. Like drawDB, self-hosted ChartDB keeps each person's diagrams in their own browser, with no share links, version history or real-time editing."
    import: partly
moving: |
  Export each diagram from dbdiagram.io as DBML, or as the SQL it generates, and import it into drawDB, which reads both. Check the tables, relationships and notes after the import, then arrange the layout, since drawDB draws the diagram itself. drawDB saves diagrams in your browser, not on the server, so export each finished diagram as JSON or SQL and keep the files in a shared folder or your code repository, where your team can open them. Keep dbdiagram.io until every diagram you need has moved.

  ChartDB reads DBML and SQL too: export each diagram from dbdiagram.io and import it from ChartDB's menu, then keep editing it as DBML beside the diagram. If the database already exists, you can skip the export: pick its type in ChartDB, run the read-only query ChartDB shows, and paste the result to get the diagram. The layout does not carry over either way. ChartDB also keeps diagrams in your browser, so back each one up as a JSON file from its Backup menu.
faq:
  - q: "Can drawDB open my dbdiagram.io diagrams?"
    a: "Yes, through DBML. Export a diagram's DBML or SQL from dbdiagram.io and import it into drawDB, which draws the tables and relationships. The layout and colours do not carry over, so you arrange the diagram again."
  - q: "Can I write code to draw diagrams in drawDB, as in dbdiagram.io?"
    a: "No. In drawDB you draw tables and relationships with the mouse and edit them in a side panel. It reads and writes DBML and SQL as files, but it has no code editor that draws the diagram as you type, as dbdiagram.io does. ChartDB has one: a DBML editor beside the diagram."
  - q: "Should I choose drawDB or ChartDB instead of dbdiagram.io?"
    a: "Choose ChartDB if you want to keep writing DBML beside the diagram, or to draw a database you already have from one read-only query. Choose drawDB if you would rather design a new database with the mouse, with a checker that flags mistakes and SQL for six databases written without AI."
  - q: "Can my team work on the same diagram in drawDB?"
    a: "Not at the same time. Self-hosted drawDB keeps each person's diagrams in their own browser, with no share links or real-time editing, so share the exported JSON or SQL file and take turns."
  - q: "Which databases can drawDB write SQL for?"
    a: "MySQL, PostgreSQL, SQLite, MariaDB, SQL Server and Oracle, plus a generic option for others. dbdiagram.io also generates SQL for several databases."
---

dbdiagram.io is a hosted tool for drawing database diagrams by writing code: you describe tables and relationships in DBML, its open-source database markup language, and the diagram updates as you type. It imports SQL, exports SQL, images and PDFs, and is made by Holistics. When we checked its pricing page in December 2026, the free plan allowed up to 10 diagram and doc projects for one editor; Personal Pro cost $8 a month and added version history, password-protected sharing and the AI assistant, and the Team plan cost $75 a month for 3 editors with a shared workspace.

People look for a dbdiagram.io alternative when they would rather draw than write code, when they need more diagrams than the free plan allows without a subscription, or when their database designs should stay on their own server. Self-hosted drawDB is a drag-and-drop editor that imports DBML and SQL and writes SQL for six databases, with no account or plan. It keeps diagrams in each person's browser, so it suits individuals and small teams who share diagrams as files rather than in a shared online workspace. ChartDB is closer to dbdiagram.io's code-first way of working, with a DBML editor beside the diagram, and it can draw an existing database from one query; it also keeps diagrams in each browser.
