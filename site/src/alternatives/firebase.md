---
apps:
  supabase:
    fit: "Gives you Firebase's main building blocks in one self-hosted stack: a Postgres database with a table and SQL editor, user sign-up and login with social and magic-link sign-in, REST and GraphQL APIs generated from your tables, live updates over WebSockets and file storage with image resizing, plus client libraries for JavaScript, Flutter, Swift and Python. It stores data in SQL tables rather than Firestore's documents, and it has no offline-first phone sync, push notifications, analytics or crash reporting; Edge Functions are not part of this template."
    import: partly
  insforge:
    fit: "Gives an app what Firebase does in one backend on your own server: sign-up and sign-in with email or Google and GitHub, file storage, functions that run on a request, a schedule or a database change, and live updates over WebSockets, with SDKs for the web, iOS and Android. Its database is relational Postgres with a ready-made API, joins and transactions rather than Firebase's document database, and its MCP server lets AI coding agents set it up. It is a young project with fewer integrations, needs your own email server for sign-up emails, and has no tool to import a Firebase project."
    import: no
moving: |
  Supabase publishes open-source migration tools for Firebase. One exports your Firebase Auth users and imports them into Supabase, so people can keep signing in; another turns each Firestore collection into a Postgres table; a third copies the files in Firebase Storage into Supabase Storage. Plan your tables before you import, because nested documents become columns or related tables. Then change your app to use the Supabase client library with your new address and its public API key, and write Row Level Security policies in SQL to replace Firebase's security rules. Move one feature at a time, starting with sign-in and data, and keep Firebase for push notifications, analytics or crash reporting if you rely on them, since Supabase has none of those.

  InsForge has no Firebase importer, so moving to it is a small rebuild of the backend. Add your own email server under Authentication, Custom SMTP so sign-up and password-reset emails go out, design Postgres tables for your collections (an AI coding agent connected through InsForge's MCP server can do much of this from your code), and load your exported data as CSV files or with SQL. Then copy your files into InsForge storage buckets, rewrite Cloud Functions as its TypeScript edge functions and switch your app to InsForge's SDK. Firebase accounts do not carry over, so users set a new password or sign in again with Google or GitHub.
faq:
  - q: "Can I migrate from Firebase to Supabase?"
    a: "Yes, partly with tools. Supabase's open-source migration tools copy Firebase Auth users, turn Firestore collections into Postgres tables and move Firebase Storage files. Your app's code still changes to use the Supabase client libraries, and security rules are rewritten as Row Level Security policies."
  - q: "Is Supabase a NoSQL database like Firestore?"
    a: "No. Supabase is built on Postgres, a relational SQL database, so data lives in tables you can join, query with SQL and export with standard Postgres tools. Postgres can also store JSON in a column when part of your data has no fixed shape."
  - q: "Does Supabase work offline on phones like Firestore?"
    a: "No. Supabase has no offline-first sync built in, so an app that must keep working without a connection needs its own local storage and sync."
  - q: "Does self-hosted Supabase have everything Supabase Cloud has?"
    a: "No. Self-hosted Supabase runs one project per install, with no branching, point-in-time recovery, read replicas or managed backups, and this template leaves out Edge Functions and the logs screens."
  - q: "Supabase or InsForge?"
    a: "Both are open-source, self-hosted Firebase alternatives built on Postgres, with sign-in, file storage and live updates. Choose Supabase for the more mature project, with migration tools that bring Firebase users, Firestore data and Storage files across, and a larger community. Choose InsForge if an AI coding agent builds most of your app: its MCP server lets the agent create tables, buckets and functions, and this template includes its edge functions, but it has no Firebase importer."
  - q: "What server do I need to replace Firebase with Supabase?"
    a: "At least 4 GB of memory and 2 CPU cores, which Supabase asks for, and 8 GB or more for apps with real traffic, because it runs a database, logins, APIs, live updates, storage and a dashboard side by side."
---

Firebase is Google's hosted backend for web and phone apps: Firestore and the Realtime Database for data, Authentication for logins, Cloud Storage for files, Cloud Functions, and services such as push notifications, analytics and crash reporting. It is hosted only by Google, and beyond the free plan it bills by reads, writes, storage and function calls.

Developers look for a Firebase alternative when the bill grows with every read and write, when they want their users and data on a server they control, or when their data fits SQL tables better than documents. A self-hosted Supabase gives the same building blocks (logins, a database, instant APIs, live updates and file storage) on a full Postgres database, with no usage bill and open-source code under the Apache-2.0 licence. In exchange you run, update and back up the server yourself, and Firebase's offline phone sync, push notifications and analytics need other tools.

If an AI coding agent writes most of your app, [InsForge](../../templates/insforge/) is the other self-hosted option here: a newer open-source backend on Postgres, with sign-in, storage, edge functions and live updates, and an MCP server the agent uses to set it up.
