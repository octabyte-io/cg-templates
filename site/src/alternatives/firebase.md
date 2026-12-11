---
apps:
  insforge:
    fit: "Gives an app what Firebase does in one backend on your own server: sign-up and sign-in with email or Google and GitHub, file storage, functions that run on a request, a schedule or a database change, and live updates over WebSockets, with SDKs for the web, iOS and Android. Its database is relational Postgres with a ready-made API, joins and transactions rather than Firebase's document database, and its MCP server lets AI coding agents set it up. It is a young project with fewer integrations, needs your own email server for sign-up emails, and has no tool to import a Firebase project."
    import: no
moving: |
  InsForge has no Firebase importer, so plan the move as a small rebuild of the backend. Sign in to the InsForge dashboard with the admin username and the password Cloudgate generated, and add your own email server under Authentication, Custom SMTP so sign-up and password-reset emails go out. Then design tables for your Firestore or Realtime Database collections; an AI coding agent connected through InsForge's MCP server can do much of this from your existing code. Export your Firebase data, turn each collection into CSV files and import them into the matching tables, or load them with SQL. Copy files from Cloud Storage into InsForge storage buckets, rewrite Cloud Functions as InsForge's TypeScript edge functions, and switch your app from the Firebase SDK to InsForge's SDK. There is no tool to bring Firebase accounts across, so plan for existing users to set a new password or sign in again with Google or GitHub.
faq:
  - q: "Can Firebase be self-hosted?"
    a: "No. Firebase runs only on Google's servers; its local emulators are for testing, not for running a live app. InsForge gives you a Firebase-style backend that runs on your own server."
  - q: "Can InsForge import my Firebase project?"
    a: "No. There is no import tool, so you export your Firebase data, import it into InsForge tables as CSV files or with SQL, and switch your app to InsForge's SDK. There is no tool for user accounts either, so users set a new password."
  - q: "What database does InsForge use instead of Firestore?"
    a: "Postgres. Instead of Firestore's documents and collections, your data lives in tables with relations, joins and transactions, and every table gets a ready-made web API, with row-level security on new tables by default."
  - q: "Does InsForge have Firebase features such as push notifications or analytics?"
    a: "No. InsForge covers the backend: database, sign-in, file storage, functions and live updates, plus an AI model gateway. Firebase extras such as Cloud Messaging, Crashlytics and Analytics need separate tools; for app analytics, see the Firebase Analytics alternatives."
---

Firebase is Google's hosted platform for building apps: a document database (Cloud Firestore) and the older Realtime Database, sign-in, file storage, Cloud Functions and hosting, with extras such as push notifications, crash reports and analytics.

People look for an alternative for three reasons. Firebase cannot be self-hosted, so the app's data and users live on Google's servers. Its Blaze plan bills by use, by reads, writes, function calls, storage and bandwidth beyond free limits, and Cloud Functions need that paid plan, which makes costs hard to predict as an app grows. And Firestore's document model makes joins and reports harder than a relational database. A self-hosted InsForge gives an app a Postgres database, sign-in, storage, functions and live updates on your own server, for one fixed server cost.
