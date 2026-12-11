---
apps:
  chartdb:
    fit: "Does DrawSQL's main job, a clear diagram of a database's tables, columns and relationships, and can draw a database you already have from the result of one read-only query, without your database password, as well as from SQL or DBML. You edit tables on the canvas or as DBML in a side editor, export SQL, DBML, PNG, JPG or SVG, and there is no table limit. DrawSQL keeps diagrams online for sharing, with real-time editing on its Growth plan; self-hosted ChartDB keeps each person's diagrams in their own browser, with no share links, team space or real-time editing."
    import: partly
moving: |
  ChartDB cannot open DrawSQL diagrams directly, but it reads SQL. On a paid DrawSQL plan, export each diagram as SQL and import it from ChartDB's menu. If you are on DrawSQL's free plan, which has no export, or the database already exists, skip DrawSQL altogether: pick the database type in ChartDB, run the read-only query ChartDB shows, and paste the result to draw the diagram from the database itself. The layout, colours and notes do not carry over, so arrange the diagram and group tables into areas again. ChartDB keeps diagrams in your browser, so back each one up as a JSON file from its Backup menu and keep the files where your team can find them.
faq:
  - q: "Can ChartDB import my DrawSQL diagrams?"
    a: "Partly, through SQL. Export a diagram from DrawSQL as SQL and import it into ChartDB, which draws the tables and relationships; the layout, colours and notes do not carry over. DrawSQL's free plan has no export, so on that plan draw the database again with ChartDB's read-only query or import the SQL that created it."
  - q: "Does ChartDB need my database password?"
    a: "No. ChartDB shows a read-only query; you run it in your own database tool and paste the result into ChartDB, which draws the diagram from it."
  - q: "Can my team edit the same diagram in ChartDB?"
    a: "Not at the same time. Self-hosted ChartDB keeps each person's diagrams in their own browser, with no accounts, share links or real-time editing, so share diagrams as exported JSON or SQL files. Real-time collaboration is part of ChartDB's paid cloud plans, not the self-hosted app."
  - q: "Which databases does ChartDB support?"
    a: "PostgreSQL, MySQL, SQL Server, MariaDB, SQLite, CockroachDB, ClickHouse and Oracle, plus a generic type. DrawSQL imports SQL for MySQL, PostgreSQL, SQL Server and MariaDB."
---

DrawSQL is a hosted tool for drawing database entity-relationship diagrams in the browser and sharing them with your team. It imports SQL for MySQL, PostgreSQL, SQL Server and MariaDB. When we checked its pricing page in December 2026, the free plan allowed public diagrams only, up to 15 tables, with no export to SQL, JSON or images; Starter cost $19 a month for 10 private diagrams of up to 50 tables, Growth $59 a month for 5 users with real-time editing, and Large $179 a month.

People look for a DrawSQL alternative when a diagram outgrows 15 tables, when it should stay private without a subscription, or when their database designs should live on their own server. Self-hosted ChartDB draws a database you already have from one read-only query, or from SQL or DBML, with no account, plan or table limit. It keeps diagrams in each person's browser rather than a shared online workspace, so it suits developers and small teams who share diagrams as files.
