---
tagline: A self-hosted backend your AI coding agent can set up and run.
category: developer-tools
alternativeTo: [firebase]
ease: some-setup
easeNote: You sign in with the admin username and generated password, then follow the dashboard's steps to connect your AI coding tool, and add your own email server before your app sends sign-up emails.
license: Apache-2.0
goodFor: Developers building apps with AI coding agents who want the backend on their own server
features:
  - title: Get a database with an API built in
    text: Every table you create in its Postgres database gets a ready-made web API, with a table editor, CSV import and export, and a SQL editor in the dashboard.
  - title: Let your AI coding agent do the setup
    text: Its MCP server lets Claude Code, Cursor, Windsurf and other AI coding tools read your schema and logs and create tables, storage buckets and functions for you.
  - title: Sign your users in
    text: Email and password and OAuth logins such as Google and GitHub, with the user list in the dashboard and row-level security on new tables by default.
  - title: Store your app's files
    text: Create public or private buckets for photos and uploads, kept on your server's disk or in any S3-compatible storage you connect.
  - title: Run code on the server
    text: Edge functions in TypeScript run on a request, on a schedule or when a row in the database changes.
  - title: Update screens live
    text: Realtime channels send database changes, messages and who's online to connected browsers and apps over WebSockets.
  - title: Call AI models from your app
    text: A model gateway gives your app one OpenAI-compatible API to many AI models through your own OpenRouter key.
  - title: Back up your database
    text: A Backup & Restore page takes database backups by hand or on a schedule you choose.
switching:
  gain:
    - Your app's data and users stay on your own server, with no usage-based bill
    - Relational Postgres with joins and transactions instead of Firebase's document database
    - Open source under the Apache-2.0 licence
    - Built for AI coding agents, with an MCP server that hands them your backend's context
  different:
    - A young project, with a smaller community and fewer integrations than Supabase or Firebase
    - There's no import tool for Firebase or Supabase, so you move data with SQL or CSV files
    - Self-hosted, emails need your own email server and AI calls need your own OpenRouter key, and the InsForge command-line tool works only with InsForge's cloud
    - It sends anonymous usage statistics by default, which you can turn off
faq:
  - q: Is InsForge free?
    a: Yes, InsForge is free and open source under the Apache-2.0 licence; when you host it yourself you pay only for your server. Its makers also sell a managed cloud with paid plans, which this template doesn't use.
  - q: Is InsForge a good alternative to Firebase?
    a: "Yes, if you want a Firebase-style backend on your own server with a relational database. InsForge gives you sign-in, file storage, functions and realtime on Postgres, with tables, joins and transactions, where Firebase uses a NoSQL document database and can't be self-hosted. There's no tool to import a Firebase project, so you move your data yourself. To weigh it against Supabase, the other self-hosted option, see the [Firebase alternatives](/alternatives/firebase/) and [InsForge vs Firebase](/compare/insforge-vs-firebase/)."
  - q: What is the difference between InsForge and Supabase?
    a: "InsForge and Supabase are both open-source backends built on Postgres under the Apache-2.0 licence, with sign-in, storage, edge functions and realtime, and both run on your own server; [Supabase](/templates/supabase/) is also in this catalogue. InsForge is designed for AI coding agents to operate, with an MCP server and a built-in AI model gateway, while Supabase has been around longer, has a larger community, more sign-in options and migration tools for Firebase, and is built for developers who work in its dashboard and command line."
  - q: How do I sign in to InsForge the first time?
    a: "You sign in to the InsForge dashboard with the admin username you chose at setup (admin unless you changed it) and the generated password; there's no sign-up page. Cloudgate shows both in the app's [sign-in details](https://cloudgate.octabyte.io/docs/guide/get-started#sign-in-to-your-new-app)."
  - q: How do I connect Claude Code or Cursor to InsForge?
    a: Follow the Getting Started steps on the InsForge dashboard, which install the InsForge MCP server in your AI coding tool, with a one-click button for Cursor and instructions for Claude Code and others. You then send your agent a short prompt from the dashboard to check the connection, and it can start building on your backend.
  - q: Can a self-hosted InsForge send sign-up and password-reset emails?
    a: Yes, once you add your own email server under Authentication, Custom SMTP. Until you do, a self-hosted InsForge sends no verification, magic-link or password-reset emails, because the ready-made email sender works only on InsForge's cloud.
  - q: How do I back up self-hosted InsForge?
    a: "Back up InsForge's database volume (insforge-db-data), which holds your tables, users and settings, and its storage volume (insforge-storage), which holds uploaded files and InsForge's own database backups, and keep a copy of the ENCRYPTION_KEY and JWT_SECRET variables, without which stored secrets can't be read and everyone is signed out. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back."
screenshots:
  - src: screenshots/dashboard.webp
    alt: "The InsForge project dashboard: status Healthy, agent Not Connected, Getting Started steps to install the InsForge MCP server in Cursor and a prompt to send to the agent, a diagram showing the database with 2 tables, and the Backend Advisor panel with security, performance and health tabs; the sidebar lists Authentication, Database, Storage, SQL Editor, Functions, Realtime, Model Gateway and more"
    caption: "The dashboard, with the steps to connect your AI coding agent."
  - src: screenshots/database-table-editor.webp
    alt: "The InsForge table editor showing a bakery's products table with ten rows such as sourdough loaf, butter croissant and carrot cake, with name, category, price and in-stock columns, and Add Record, Import CSV and Export CSV buttons"
    caption: "Browsing and editing a table, with CSV import and export."
  - src: screenshots/storage-buckets.webp
    alt: "The InsForge Storage page with a product-photos bucket holding five JPEG photos of bakery products, with their sizes, file type and upload dates, and an Upload File button"
    caption: "A storage bucket for an app's uploaded photos."
  - src: screenshots/authentication-users.webp
    alt: "The InsForge Authentication Users list with four sample users, their example.com email addresses, the Email sign-in provider, email verification status and created dates, next to the Auth Methods and Custom SMTP menu"
    caption: "Your app's signed-up users, with sign-in methods and email settings beside them."
---

InsForge is an open-source, self-hosted backend for apps built with AI coding agents, and a free alternative to Firebase and Supabase Cloud. Like [Supabase](/templates/supabase/), which is also open source and in this catalogue, it runs on Postgres; InsForge is the one built for AI agents to set up. One server gives your app a Postgres database with a ready-made API, user sign-in, file storage, edge functions, live updates and access to AI models, all managed from one web dashboard.

What sets it apart is its MCP server: tools such as Claude Code, Cursor and Windsurf connect to it, read your database layout, settings and logs, and create tables, storage buckets and functions themselves. A bakery owner building an ordering app with an AI agent, for example, could ask it for a products table, an orders table and a bucket for product photos, and then check the result in the dashboard.

Apps talk to InsForge through its JavaScript, Swift and Kotlin libraries or its web API. Some extras use your own accounts when you host it yourself: an email server for sign-up and password-reset emails, an OpenRouter key for AI models, and Stripe for payments.

Cloudgate installs InsForge on a server Cloudgate provides or one you connect, together with its database and function runner, gives it a secure web address, and generates the admin password and secret keys. Sign in to the dashboard, then connect your AI coding tool.
