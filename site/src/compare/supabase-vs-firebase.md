---
app: supabase
vs: firebase
vsUrl: https://firebase.google.com
title: "Supabase vs Firebase: price, features, hosting"
description: "Supabase vs Firebase: Supabase is open source, built on Postgres and runs on your own server; Firebase is Google's hosted backend billed by usage."
lede: "Supabase or Firebase comes down to data model and control: self-hosted Supabase is an open-source backend on a Postgres SQL database that runs on your own server with no usage bill, while Firebase is Google's hosted backend on a document database, billed by reads, writes and storage beyond its free quotas. Supabase suits developers who want SQL and their own server. Firebase suits phone apps that need offline sync, push notifications, analytics and crash reporting."
checked: 2026-12
glance:
  - label: Price
    app: "Free and open source; you pay only for the server"
    vs: "Free Spark plan with daily quotas; Blaze plan billed by usage beyond them"
  - label: Hosting
    app: "On your own server; Supabase also sells a hosted Supabase Cloud"
    vs: "Google's cloud only; no self-hosted edition"
  - label: Source code
    app: "Open source, Apache-2.0"
    vs: "Proprietary service"
  - label: Database
    app: "Postgres: SQL tables you can join, with pgvector for embeddings"
    vs: "Cloud Firestore and the Realtime Database, both document (NoSQL) stores"
  - label: Access rules
    app: "Row Level Security policies in SQL, shared by data, files and live updates"
    vs: "Firebase Security Rules, written separately for Firestore and Storage"
  - label: Offline sync on phones
    app: "None built in"
    vs: "Firestore keeps working offline; on by default on Android and Apple"
  - label: Server-side code
    app: "Edge Functions exist in Supabase but are not part of this template"
    vs: "Cloud Functions, on the Blaze plan only"
  - label: Push, analytics, crash reports
    app: "None built in"
    vs: "Cloud Messaging, Analytics and Crashlytics, at no cost"
chooseApp:
  - "You want no bill per read, write or function call: self-hosted Supabase costs only the server it runs on."
  - "Your data fits tables: Postgres gives you joins, SQL queries and standard dump and restore."
  - "You want your users, data and files on a server you control, with code you can read under Apache-2.0."
  - "You want one set of access rules, written in SQL, protecting data, files and live updates together."
  - "You want instant REST and GraphQL APIs from your tables and image resizing for uploads built in."
chooseVs:
  - "Your phone app must keep working without a connection: Firestore's offline sync is built in, and Supabase has none."
  - "You need push notifications, analytics or crash reporting: Firebase includes Cloud Messaging, Analytics and Crashlytics at no cost."
  - "You want Google to run and scale the backend instead of looking after a server yourself."
  - "You need server-side functions now: Cloud Functions are part of Firebase's Blaze plan, while this Supabase template leaves Edge Functions out."
  - "Your app is small enough to stay inside the Spark plan's free daily quotas."
moving: "Supabase publishes open-source migration tools for Firebase. One exports your Firebase Auth users and recreates them in Supabase, so people keep signing in; another copies Firestore collections into Postgres tables, which Supabase suggests loading as JSON first and then splitting into proper tables; a third copies Cloud Storage files into Supabase Storage. Your app's code still changes to use the Supabase client libraries (JavaScript, Flutter, Swift or Python), and Firebase Security Rules are rewritten as Row Level Security policies in SQL. Cloud Functions do not carry over to this template, so move that logic into your own service. Keep Firebase for push notifications, analytics or crash reporting if you rely on them."
faq:
  - q: Is Supabase better than Firebase?
    a: "Supabase is better than Firebase for developers who want a SQL database, open-source code and a backend on their own server with no usage bill. Firebase is better for phone apps that need offline sync, push notifications, analytics and crash reporting, run by Google."
  - q: Is Supabase free?
    a: "Yes. Self-hosted Supabase is free and open source under the Apache-2.0 licence, with no limits on users, rows or files beyond what your server holds, while Firebase bills by usage above its free quotas. To run Supabase you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does Firebase cost compared with Supabase?
    a: "As of December 2026, Firebase's free Spark plan includes 1 GiB of Firestore data, 50,000 document reads and 20,000 writes a day; the Blaze plan bills usage beyond that at Google Cloud rates. Self-hosted Supabase has no usage fee; you pay only for the server."
  - q: Can I migrate from Firebase to Supabase?
    a: "Yes, partly with tools. Supabase's open-source migration tools move Firebase Auth users, Firestore collections and Cloud Storage files into Supabase. Your app's code and security rules still need rewriting for Supabase."
  - q: Can I self-host Firebase?
    a: "No. Firebase is a Google-hosted service with no self-hosted edition. Supabase is a self-hosted option: it runs on your own server with Docker, giving you a database, logins, APIs, live updates and file storage. [InsForge](../../templates/insforge/), also in this catalogue, is another, built on Postgres for apps written with AI coding agents."
  - q: Does Supabase work offline like Firebase?
    a: "No. Firebase's Cloud Firestore keeps data available offline on Android, Apple and, when turned on, the web. Supabase has no offline-first sync built in, so an app that must work without a connection needs its own local storage and sync."
sources:
  - title: Firebase pricing
    url: https://firebase.google.com/pricing
  - title: Cloud Firestore billing and free quota
    url: https://firebase.google.com/docs/firestore/pricing
  - title: Cloud Storage for Firebase Blaze plan requirement
    url: https://firebase.google.com/docs/storage/faqs-storage-changes-announced-sept-2024
  - title: Firestore offline data
    url: https://firebase.google.com/docs/firestore/manage-data/enable-offline
  - title: Supabase vs Firebase
    url: https://supabase.com/alternatives/supabase-vs-firebase
  - title: Self-hosting Supabase with Docker
    url: https://supabase.com/docs/guides/self-hosting/docker
  - title: Supabase pricing
    url: https://supabase.com/pricing
  - title: Supabase licence
    url: https://github.com/supabase/supabase/blob/master/LICENSE
---

### Supabase and Firebase pricing

As of December 2026, Firebase has two plans:

- **Spark** (no cost): Cloud Firestore with 1 GiB of stored data, 50,000 document reads, 20,000 writes and 20,000 deletes a day, and 10 GiB of outbound data a month. Authentication is free up to 50,000 monthly active users. Cloud Functions are not available, and since February 3, 2026 Cloud Storage for Firebase needs the Blaze plan too.
- **Blaze** (pay as you go): the same free usage, then Google Cloud rates for Firestore and Storage. Cloud Functions include 2 million calls a month, then $0.40 per million.

Analytics, Cloud Messaging and Crashlytics are free on both plans.

Self-hosted Supabase has no licence or usage fee. Your cost is the server: Supabase asks for at least 4 GB of memory and 2 CPU cores, and recommends 8 GB or more. Supabase also sells a hosted Supabase Cloud, with a Free plan (500 MB database, 50,000 monthly active users, paused after a week without activity) and Pro from $25 a month.

### Database: Postgres tables or Firestore documents

Supabase is built on Postgres, a relational database. You design tables in a spreadsheet-like editor or with SQL, join them in queries, and get a REST and GraphQL API for each one. Postgres can still hold JSON in a column for data with no fixed shape, and pgvector stores embeddings for AI search.

Firebase stores data as documents in Cloud Firestore, a NoSQL database, or in the older Realtime Database. Moving to Supabase means deciding how those documents become tables, which the migration tools help with.

### Hosting and control

Firebase runs only on Google's cloud. Google runs and scales the service, and your bill follows your traffic.

Self-hosted Supabase runs on a server you choose, so your users, data and files stay with you. In exchange you look after the server, its updates and its backups, and self-hosted Supabase runs one project per install, without the branching and point-in-time recovery of Supabase Cloud.

### What Firebase has that this Supabase template lacks

- **Offline sync.** Firestore caches data on the phone and syncs it when the connection returns.
- **Push, analytics and crash reports.** Cloud Messaging, Google Analytics and Crashlytics come with Firebase.
- **Server-side code.** Cloud Functions run on the Blaze plan. Supabase has Edge Functions, but this template leaves them out, along with the connection pooler and the logs screens.
- **A managed service.** Google runs it; with Supabase on your own server, you do.

### What Supabase adds

Supabase uses one set of access rules, Row Level Security in SQL, for tables, files and live updates, where Firebase writes separate Security Rules for Firestore and Storage. It resizes images on the fly, signs users in with email, magic links, phone or social logins, and has official client libraries for JavaScript, Flutter, Swift and Python.
