---
tagline: Self-hosted reactive Python notebooks, saved as plain Python files.
category: developer-tools
alternativeTo: [google-colab]
ease: easy
easeNote: Sign in with the password Cloudgate creates, shown on the app's variables page, then create your first notebook from the file browser.
license: Apache-2.0
goodFor: Analysts, researchers and teachers who want tidy Python notebooks and data apps on their own server
features:
  - title: Notebooks that stay in step
    text: Change a cell or move a slider and marimo re-runs every cell that depends on it, so results never go out of date.
  - title: Plain Python files
    text: Each notebook is saved as a normal .py file you can keep in Git, run as a script or reuse in another notebook.
  - title: SQL next to your Python
    text: Query dataframes, DuckDB, SQLite, PostgreSQL, MySQL, CSV files or Google Sheets in SQL cells and get a dataframe back.
  - title: Explore tables without code
    text: Page, search, filter and sort large tables, with a small chart for every column.
  - title: Sliders, dropdowns and charts
    text: Add sliders, dropdowns, tables and chat boxes that are linked to your Python variables, with no extra code to wire them up.
  - title: Present a notebook as an app
    text: Switch a notebook to app view or slides, with the code hidden and the sliders and charts still working.
  - title: Bring your Jupyter notebooks
    text: Convert Jupyter .ipynb files into marimo notebooks, and export to HTML, .ipynb, Markdown or PDF.
  - title: AI help in the editor
    text: Get code suggestions from your own AI provider's API key or a local model.
switching:
  gain:
    - Free and open source under the Apache-2.0 licence, with no paid tiers
    - Your notebooks and data stay on a server you control
    - Results always match the code, because dependent cells re-run for you
    - Notebooks are plain Python files that are easy to compare, review and reuse
  different:
    - No free GPUs or extra computing power; notebooks run on your own server's size
    - One shared password and no user accounts, so it suits one person or a small trusted group
    - Python and SQL only, with no R or Julia
    - Packages you install from a notebook are lost when the app is recreated; your notebooks are kept
faq:
  - q: Is marimo free?
    a: Yes, marimo is free and open source under the Apache-2.0 licence, and every feature is in the self-hosted app. You pay only for your server.
  - q: Is marimo a good alternative to Google Colab?
    a: Yes, if you want Python notebooks on your own server with your data kept there. Colab gives you Google's computers, including GPUs, and sharing through Google accounts; self-hosted marimo runs on the server you choose, with one shared password and no user accounts.
  - q: How is marimo different from Jupyter?
    a: marimo is reactive, so running a cell re-runs the cells that depend on it and there is no hidden state, while Jupyter runs cells only when you tell it to. marimo saves notebooks as plain Python files instead of .ipynb, and supports Python and SQL only, while Jupyter also has kernels for languages such as R and Julia.
  - q: Can I open my Jupyter notebooks in marimo?
    a: Yes, marimo's convert command turns a Jupyter .ipynb file, including one downloaded from Google Colab, into a marimo notebook. A converted notebook may need small fixes, for example where two cells define the same variable, which marimo does not allow.
  - q: How do I sign in to marimo the first time?
    a: Open the app's address and type the password Cloudgate created, shown on the app's variables page; there is no user name. You then see the notebooks folder, empty at first, where you create your first notebook.
  - q: Can several people share one marimo?
    a: Not as separate users. marimo has one shared password and no accounts, roles or live co-editing, and anyone with the password can run any Python code in the app. Share the password only with people you trust, or give each person their own installation.
  - q: What server size do I need for marimo?
    a: Cloudgate starts marimo on a medium server with 2 GB of memory, because notebooks hold their data in memory. Choose a larger server if you work with big datasets.
  - q: How do I back up self-hosted marimo?
    a: "Back up the notebooks volume (marimo-notebooks), which holds your notebooks as .py files and any data files next to them, and keep a copy of the MARIMO_PASSWORD variable. Packages you install from a notebook are not kept when the app is recreated, so list them in the notebook. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back ([how to set it up](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack))."
screenshots:
  - src: screenshots/notebook-editor.webp
    alt: "The marimo editor in three columns: on the left, Python cells with dropdowns to choose the iris dataset, the X and Y columns and a plot type, above an interactive table of 150 rows with a small chart per column; in the middle, an Altair bar chart of sepal width against sepal length and the cells that define the dropdowns; on the right, an empty cell"
    caption: "A notebook laid out in columns, with dropdowns, a table and a chart that update together."
    credit: { text: "marimo · Apache-2.0", url: "https://github.com/marimo-team/marimo/blob/0.26.1/docs/_static/docs-multi-column.png" }
  - src: screenshots/dependency-graph.webp
    alt: "marimo's Dependencies panel showing a tree of five cells, from a = 20 through a slider and b = slider.value to print(f), beside the notebook with the slider, the cell f = 20 + c + b showing 42, and a bar to add a Python, Markdown, SQL or AI-generated cell"
    caption: "The dependency graph shows which cells re-run when one changes."
    credit: { text: "marimo · Apache-2.0", url: "https://github.com/marimo-team/marimo/blob/0.26.1/docs/_static/docs-dependency-graph.png" }
  - src: screenshots/dataframe-viewer.webp
    alt: "marimo's interactive table of a 406-row cars dataset, with small histograms above the miles per gallon, cylinders, displacement and horsepower columns, row checkboxes, page controls and a Download menu"
    caption: "Browse, filter and download a large table without writing code."
    credit: { text: "marimo · Apache-2.0", url: "https://github.com/marimo-team/marimo/blob/0.26.1/docs/_static/docs-dataframe-output.png" }
  - src: screenshots/sql-cell.webp
    alt: "A marimo SQL cell running SELECT * FROM df WHERE b < {max_b_value} with a Python variable, on in-memory DuckDB, and its four-row result table with Columns, Visualize, Explore and Export controls"
    caption: "A SQL cell that uses a Python variable and returns a table."
    credit: { text: "marimo · Apache-2.0", url: "https://github.com/marimo-team/marimo/blob/0.26.1/docs/_static/readme-sql-cell.png" }
---

marimo is a free, open-source reactive Python notebook that you self-host: an alternative to Google Colab and Jupyter that keeps your notebooks and data on your own server. When you change a cell or move a slider, marimo re-runs every cell that depends on it, so the numbers, charts and tables on screen always match the code.

Each notebook is saved as a plain Python file, which makes it easy to keep in Git, run as a script or present as a small app or slides with the code hidden. SQL cells sit next to Python, and large tables can be searched, filtered and sorted without code. A small shop's analyst, for example, could build a sales notebook with a date slider and a chart, then show it in app view at the Monday meeting.

marimo works with pandas, Polars, DuckDB, SQLite, PostgreSQL and MySQL, converts Jupyter notebooks and exports to HTML, Markdown and PDF. One honest note: there is a single shared password and no user accounts, and anyone with it can run any Python code in the app, so keep it private.

Cloudgate installs marimo on a server Cloudgate provides or one you connect, keeps your notebooks on lasting storage and gives it a secure web address. Sign in with the password shown on the app's variables page.
