---
tagline: A self-hosted, open-source Firebase alternative built on Postgres.
category: developer-tools
alternativeTo: [firebase]
ease: some-setup
easeNote: You sign in to the dashboard with the username supabase and the generated password, then connect your app with the project's web address and its public API key.
license: Apache-2.0
goodFor: Developers who want Firebase-style logins, APIs and storage on a Postgres database they control
features:
  - title: A full Postgres database
    text: Create and edit tables in a spreadsheet-like table editor, or write SQL in the built-in SQL editor.
  - title: User sign-up and login
    text: Email and password, magic links and social logins for your app, with rules in the database that decide who can read and change which rows.
  - title: Instant APIs from your tables
    text: Every table gets a ready-made REST and GraphQL API, so your web or phone app can read and write data without a backend of its own.
  - title: Live updates
    text: Apps can listen for database changes and send messages and presence to each other in real time.
  - title: File storage with image resizing
    text: Store uploads such as photos and documents, protected by the same access rules, and resize images on the fly.
  - title: Vector search for AI features
    text: Store embeddings next to your data with pgvector and search them by similarity.
  - title: Client libraries for many languages
    text: Official libraries for JavaScript and TypeScript, Flutter, Swift and Python, with community ones for others.
switching:
  gain:
    - A relational SQL database instead of a document store, which you can query and export with standard Postgres tools
    - No bill per read, write or user; you pay only for your server
    - Your users and data stay on a server you control
    - Open source under Apache-2.0, so you are not tied to one vendor
  different:
    - You run, update and back up the server yourself
    - No offline-first sync on phones like Firestore's, and no built-in push notifications, analytics or crash reporting
    - Edge Functions, the outside database connection and the logs screens are not part of this template
    - One project per install, and hosted-only features such as branching and point-in-time recovery are missing
faq:
  - q: Is self-hosted Supabase free?
    a: Yes, self-hosted Supabase is free and open source under the Apache-2.0 licence. You pay only for your server, and there are no limits on users, rows or file storage beyond what the server can hold.
  - q: Is Supabase a good alternative to Firebase?
    a: Yes, for developers who want Firebase's building blocks (logins, a database, file storage, live updates) on a SQL database they can host themselves. Supabase uses Postgres rather than a document store, so it suits structured data well, but it has no offline-first phone sync, push notifications or analytics like Firebase.
  - q: How do I sign in to the Supabase dashboard the first time?
    a: "Sign in to the dashboard (Supabase Studio) with the username supabase and the password Cloudgate generated, shown with the app's sign-in details. There is no separate admin account to create; the people who sign up are your own app's users."
  - q: What is missing from self-hosted Supabase compared with Supabase Cloud?
    a: "Self-hosted Supabase runs one project per install and has no branching, point-in-time recovery, read replicas or managed backups. This template also leaves out Edge Functions, the connection pooler with its outside database port, and the logs screens; your apps reach the data through the REST, GraphQL, realtime and storage APIs, and you can run SQL in Studio."
  - q: Can I move from Firebase to Supabase?
    a: Yes, Supabase publishes open-source migration tools that copy Firebase Auth users, turn Firestore collections into Postgres tables and move Firebase Storage files. Your app's code still needs to change to use the Supabase client libraries.
  - q: What server size do I need for self-hosted Supabase?
    a: At least 4 GB of memory and 2 CPU cores, which is what Supabase asks for; Supabase recommends 8 GB or more for apps with real traffic. Supabase runs several services side by side (database, logins, APIs, live updates, storage and the dashboard), so it needs a bigger server than most single apps.
  - q: How do I back up self-hosted Supabase?
    a: "Back up its database volume (supabase-db-data), which holds your tables and users, its file storage volume (supabase-storage), its database settings volume (supabase-db-config) and Studio's saved SQL snippets (supabase-snippets), and keep a copy of the stack's variables, especially POSTGRES_PASSWORD, JWT_SECRET, ANON_KEY and SERVICE_ROLE_KEY, or your apps' keys stop working. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/table-editor.webp
    alt: "The Supabase Studio table editor in dark mode, showing a countries table with id, created_at, code and name columns and rows for Afghanistan, Åland Islands and Albania, with Filter, Sort and Insert buttons above and 249 records counted below"
    caption: "The table editor: browse and edit your data like a spreadsheet."
    credit: { text: "Supabase · Apache-2.0", url: "https://github.com/supabase/supabase/blob/self-hosted/v0.8.6/apps/www/public/images/index/dashboard/supabase-table-editor.png" }
  - src: screenshots/sql-editor.webp
    alt: "The Supabase Studio SQL editor running a saved query that selects countries whose name starts with S, with the results grid below listing Samoa, San Marino and Saudi Arabia"
    caption: "The SQL editor: write, run and save queries against your database."
    credit: { text: "Supabase · Apache-2.0", url: "https://github.com/supabase/supabase/blob/self-hosted/v0.8.6/apps/www/public/images/index/dashboard/supabase-sql-editor.png" }
  - src: screenshots/auth-policies.webp
    alt: "The Supabase Studio Authentication Policies screen, showing the countries table with row level security enabled and a policy that lets all signed-in users read it, beside a menu with Users, Policies, Providers and Email Templates"
    caption: "Access rules: decide which signed-in users can read or change each table."
    credit: { text: "Supabase · Apache-2.0", url: "https://github.com/supabase/supabase/blob/self-hosted/v0.8.6/apps/www/public/images/index/dashboard/supabase-rls.png" }
---

Self-hosted Supabase is an open-source Firebase alternative: one backend for web and phone apps, with a Postgres database, user sign-up and login, ready-made APIs, live updates and file storage, all managed from one dashboard called Studio. It gives developers what Firebase gives them, on a SQL database and on their own server.

You design your tables in Studio's table editor or with SQL, and Supabase turns them into an API your app can call straight away. Access rules written in the database decide which signed-in user can see which rows, so the same rules protect your data, your files and your live updates. A small agency building a booking app for a hair salon, for example, could keep customers, appointments and uploaded photos in one Supabase, with each customer able to see only their own bookings.

Supabase has official client libraries for JavaScript and TypeScript, Flutter, Swift and Python, so it works with web apps and iPhone and Android apps. If you are leaving Firebase, its migration tools copy your users, Firestore data and stored files across.

Cloudgate installs Supabase on a server Cloudgate provides or one you connect, with a secure web address for the dashboard and the APIs. Sign in to Studio with the generated password, then copy the project's address and public key into your app.
