---
tagline: Self-hosted Elixir notebooks your team can edit together, live.
category: developer-tools
alternativeTo: [google-colab]
ease: easy
easeNote: Sign in with the password Cloudgate creates, shown on the app's variables page, then open a guide from the Learn section or start a new notebook.
license: Apache-2.0
goodFor: Elixir teams who want shared, runnable notebooks and small internal apps on their own server
features:
  - title: Code and notes in one place
    text: Mix Markdown text with Elixir code cells you run one at a time, and see each result right under its cell.
  - title: Edit together, live
    text: Several people can work in the same notebook at once and see each other's cursors and results.
  - title: Charts, tables and maps
    text: Show results as interactive charts, tables, maps and diagrams, and add inputs and forms to change them.
  - title: Smart cells for common jobs
    text: Query PostgreSQL, MySQL or BigQuery, plot a chart or build a map by filling in a form instead of writing the code.
  - title: Results you can trust
    text: Cells run in a set order, packages are part of the notebook, and Livebook marks any result that is out of date.
  - title: Notebooks that fit in Git
    text: Each notebook is saved as a readable .livemd Markdown file that is easy to share, compare and review.
  - title: Turn a notebook into an app
    text: Deploy a notebook as a small app with the code hidden, such as a form your colleagues fill in, with its own password if you like.
  - title: Python cells too
    text: Recent versions can run Python cells next to Elixir, although Elixir remains the main language.
switching:
  gain:
    - Free and open source under the Apache-2.0 licence
    - Your notebooks and data stay on a server you control
    - Real-time co-editing of the same notebook, built in
    - Notebooks are Markdown files that are easy to keep in Git
  different:
    - Built for Elixir; Python support is newer and not the focus
    - No GPUs on tap as with Colab; notebooks get only the memory and processors of your server
    - One shared password; separate accounts, single sign-on and audit logs come with the paid Livebook Teams
    - Jupyter and Colab notebooks cannot be imported
faq:
  - q: Is Livebook free?
    a: Yes, Livebook is free and open source under the Apache-2.0 licence, including notebooks, live co-editing, Smart cells and apps inside your own Livebook. Livebook Teams is a separate paid service from the same makers that adds app servers, single sign-on, audit logs and shared team secrets; you don't need it to use Livebook.
  - q: Is Livebook a good alternative to Google Colab?
    a: Yes, if you work in Elixir and want notebooks on your own server. Colab is a Python notebook on Google's computers, with GPUs on its paid plans; Livebook is built for Elixir, runs on the server you choose with no free GPUs, and lets several people edit one notebook at the same time.
  - q: How is Livebook different from Jupyter, and can I open Jupyter notebooks in it?
    a: Livebook is made for Elixir and saves notebooks as Markdown (.livemd) files, while Jupyter is mostly used for Python and saves .ipynb files. Livebook runs cells in a set order and marks out-of-date results, and has live co-editing built in. It has no converter for Jupyter or Colab notebooks, so code moves across by copy and paste.
  - q: How do I sign in to Livebook the first time?
    a: Open the app's address and type the password Cloudgate created, shown on the app's variables page; there is no user name and no setup wizard. You land on the home screen, where the Learn section has guides to start with.
  - q: Can several people use one Livebook?
    a: Yes, several people can open and edit the same notebook at once, but they all share one password and the same settings and files. Anyone who can sign in can run any code on the server, so share the password only with people you trust. Separate accounts and single sign-on need the paid Livebook Teams.
  - q: What server size do I need for Livebook?
    a: Cloudgate starts Livebook on a medium server with 2 GB of memory, because notebooks download and compile their packages and keep their data in memory. Choose a larger server for big datasets or machine learning models.
  - q: How do I back up self-hosted Livebook?
    a: "Back up the notebooks volume (livebook-notebooks), which holds your .livemd files, and the settings volume (livebook-config), which holds Livebook's settings and saved secrets, and keep a copy of the LIVEBOOK_PASSWORD and LIVEBOOK_SECRET_KEY_BASE variables. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back ([how to set it up](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack))."
screenshots:
  - src: screenshots/notebook-editor.webp
    alt: "The Livebook editor showing the Welcome to Livebook notebook: a sections list on the left, introduction text, and an Elixir code cell being edited by two people at once, with cursors labelled Amy and Jake, marked Evaluated with its result below"
    caption: "A notebook with text, code and results, edited by two people at the same time."
    credit: { text: "Livebook · Apache-2.0", url: "https://github.com/livebook-dev/livebook/blob/v0.19.12/.github/imgs/welcome.png" }
  - src: screenshots/notebook-app.webp
    alt: "A Livebook notebook deployed as an app called Counting GitHub Stars: a form with a GitHub repo field filled in with livebook-dev/kino, a blue Submit button and an empty results box, with no code shown"
    caption: "A notebook turned into a simple app, with the code hidden."
    credit: { text: "Livebook · Apache-2.0", url: "https://github.com/livebook-dev/livebook/blob/v0.19.12/docs/images/deployed_app.png" }
---

Self-hosted Livebook is a free, open-source code notebook for the Elixir language: an alternative to Google Colab and Jupyter that keeps your notebooks and data on your own server. Text, code and results sit together on one page, and several people can edit the same notebook at once, each with their own cursor.

Results show up as charts, tables, maps and forms, and Smart cells handle common jobs such as querying a database or plotting a chart without writing the code. Every notebook is saved as a readable Markdown file, so it fits in Git next to your project. A small software firm, for example, could keep a notebook that checks last week's orders in its PostgreSQL database, then turn it into a simple app the support team uses without seeing any code.

Livebook works with PostgreSQL, MySQL, BigQuery and Hugging Face, and recent versions can run Python cells next to Elixir. There is one shared password and no separate accounts; anyone who signs in can run any code on the server, so keep it private.

Cloudgate installs Livebook on a server Cloudgate provides or one you connect, keeps your notebooks on lasting storage and gives it a secure web address. Sign in with the password shown on the app's variables page.
