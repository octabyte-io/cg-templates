---
app: kinto
vs: firebase
vsUrl: https://firebase.google.com/
title: "Kinto vs Firebase: price, offline sync, hosting"
description: "Kinto vs Firebase: Kinto is a free JSON store with offline sync on your server; Firebase is Google's full hosted backend. Compare price, features and migration."
lede: "Kinto or Firebase comes down to scope: Kinto is a small, free, open-source JSON store with per-record permissions and offline sync that runs on your own server, while Firebase is Google's full hosted backend, free within quotas and billed by use above them. Kinto suits developers of small web apps, or teams publishing app content and settings. Firebase suits apps that also need sign-in providers, file storage, functions, push notifications and analytics."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid edition; you pay only for the server"
    vs: "Free Spark plan with daily quotas; Blaze pay-as-you-go plan billed by use above them"
  - label: Hosting
    app: "On your own server, with a PostgreSQL database; the project sells no hosted plan"
    vs: "Google's cloud only"
  - label: Source code
    app: "Open source, Apache-2.0, first built by Mozilla"
    vs: "Proprietary hosted services"
  - label: Data
    app: "JSON records in buckets and collections over an HTTP API, with optional JSON schemas"
    vs: "Firestore (NoSQL documents) and the Realtime Database"
  - label: Access rules
    app: "Read, write and create permissions on each bucket, collection, group and record"
    vs: "Firebase Security Rules for Firestore, the Realtime Database and Storage"
  - label: Offline and live updates
    app: "kinto.js keeps web app data offline and syncs later; apps fetch changes rather than get live updates"
    vs: "Offline persistence on Android, Apple and web; realtime listeners push changes to apps"
  - label: Sign-in
    app: "Kinto's own accounts (OpenID Connect if you configure it)"
    vs: "Email, phone, Google, Apple, GitHub and more; 50,000 monthly users free"
  - label: Files, functions, push, analytics
    app: "None built in; file attachments need a separate plugin"
    vs: "Cloud Storage and Cloud Functions on Blaze; Cloud Messaging and Analytics at no cost"
chooseApp:
  - "You want no bill per read, write or user: Kinto costs only the server it runs on."
  - "Your app needs JSON storage with permissions on every record, and nothing more."
  - "You want a web app that keeps working offline and syncs later, with your choice of how conflicts are settled."
  - "You want a browser admin where staff edit app content and settings, with forms built from a JSON schema."
  - "You want your data on your own server, in code you can read under Apache-2.0."
chooseVs:
  - "Your app needs sign-in with Google, Apple or phone numbers, file storage, server functions or push notifications, which Kinto doesn't include."
  - "You want analytics, crash reports, web hosting and A/B testing next to the backend."
  - "You want changes pushed to apps the moment they happen through realtime listeners, instead of apps asking for changes."
  - "You don't want to run a server: Google handles scaling, updates and backups for Firebase."
  - "Your phone app is native: Firestore keeps data offline on Android and Apple by default, while Kinto's offline client is for the browser."
moving: "There is no importer from Firebase to Kinto, so moving is a small rebuild of your app's data layer. Sign in to Kinto Admin at your address followed by /v1/admin/ as admin, make a bucket for your app and a collection for each Firestore collection or Realtime Database path, and add a JSON schema where you want records checked. Export your data from Firebase as JSON and load it through Kinto's HTTP API, then set read and write permissions on buckets, collections or records to replace your security rules. Change your web app to use kinto.js or kinto-http.js. Firebase accounts do not carry over, so users get new Kinto accounts. Keep Firebase, or pick other tools, for sign-in providers, files, functions, push and analytics, which Kinto does not cover."
faq:
  - q: Is Kinto better than Firebase?
    a: "Kinto is better than Firebase for a small web app or app settings that need JSON storage, per-record permissions and offline sync on your own server, with no usage bill. Firebase is better for apps that need a full backend: sign-in providers, file storage, functions, push notifications, analytics and live updates, run by Google."
  - q: Is Kinto free?
    a: "Yes. Kinto is free and open source under the Apache-2.0 licence, with no paid edition or hosted plan, while Firebase is free only within its Spark plan quotas. To run Kinto you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does Firebase cost compared with Kinto?
    a: "As of December 2026, Firebase's Spark plan is free within quotas such as 50,000 Firestore reads and 20,000 writes a day, and the Blaze plan bills use above them at Google Cloud rates. Cloud Functions and Cloud Storage need Blaze. Kinto has no usage fees; you pay only for its server."
  - q: Can I import my Firebase data into Kinto?
    a: "Not with a ready-made tool: Kinto has no Firebase importer. You export your data from Firebase as JSON, load it into Kinto collections through Kinto's HTTP API, and change your app's data code to use kinto.js or another Kinto client."
  - q: Does Kinto work offline like Firebase?
    a: "Yes, Kinto works offline in web apps: its kinto.js library keeps data in the browser's IndexedDB while offline and syncs when the connection returns, letting the app choose whether the server's copy, the device's copy or a manual fix wins. Firebase's Firestore keeps data offline on Android and Apple by default, and on the web once you turn it on."
  - q: Is Kinto a full Firebase replacement?
    a: "No. Kinto replaces only the data part of Firebase: JSON records, permissions and sync. It has no file storage without a plugin, no functions, push notifications, analytics or live updates, and Kinto's own documentation points to fuller open-source backends such as Supabase for those."
sources:
  - title: Firebase pricing
    url: https://firebase.google.com/pricing
  - title: Firebase build products
    url: https://firebase.google.com/products-build
  - title: Firebase Authentication
    url: https://firebase.google.com/docs/auth
  - title: Firestore offline data
    url: https://firebase.google.com/docs/firestore/manage-data/enable-offline
  - title: Kinto overview
    url: https://docs.kinto-storage.org/en/stable/overview.html
  - title: Kinto FAQ
    url: https://docs.kinto-storage.org/en/stable/faq.html
  - title: Kinto Admin
    url: https://docs.kinto-storage.org/en/stable/kinto-admin.html
  - title: Kinto on GitHub
    url: https://github.com/Kinto/kinto
---

### Kinto and Firebase pricing

As of December 2026, Firebase has two plans:

- **Spark**: free, with no payment method. Firestore includes 1 GiB of storage, 50,000 reads, 20,000 writes and 20,000 deletes a day. Authentication is free up to 50,000 monthly active users, and the Realtime Database allows 100 simultaneous connections and 1 GB of storage.
- **Blaze**: pay as you go. You get the same free amounts, then pay Google Cloud rates for use above them. Cloud Functions and Cloud Storage are only on Blaze: Functions include 2 million calls a month, then cost $0.40 per million.

Analytics and Cloud Messaging have no charge. From September 1, 2026, Remote Config charges $0.000006 a request above 100,000 a day.

Kinto has no licence fee, no paid edition and no charge per read, write or user. Your cost is the server that runs Kinto and its PostgreSQL database.

### Hosting: your own server or Google's cloud

Firebase runs only on Google's cloud, so Google looks after scaling, updates and backups. Kinto runs on a server you choose, and your records, accounts and permissions sit in your own PostgreSQL database. The trade-off is that you look after that server, its backups and upgrades.

### Data and permissions in Kinto and Firebase

Kinto keeps JSON records in buckets and collections and serves them over a plain HTTP API. You can add a JSON schema to a collection to reject bad records, and set read, write and create permissions on each bucket, collection, group or single record. Kinto Admin, a web admin built in, lets you browse, search and edit records and manage schemas, permissions and groups.

Firebase offers Firestore, a NoSQL document database, and the Realtime Database, protected by Firebase Security Rules. Its console edits data too, and Firebase adds sign-in, file storage and functions around it.

### Offline sync and live updates

Every Kinto object has a timestamp, so apps fetch only what changed since their last sync, and the server refuses a write that would overwrite someone else's newer change. The kinto.js library stores data in the browser while offline and syncs when the connection returns, with a choice of server wins, client wins or a manual fix for conflicts. Kinto does not push changes to apps; they ask for them.

Firestore keeps data offline on Android and Apple by default and on the web once you turn it on, and its realtime listeners send changes to apps as they happen.

### What Firebase has that Kinto lacks

- **Sign-in providers.** Firebase Authentication has email, phone, Google, Apple, GitHub and other sign-ins. Kinto has its own accounts, and OpenID Connect if you configure it.
- **Files and functions.** Firebase has Cloud Storage and Cloud Functions. Kinto stores JSON only; file attachments need the separate kinto-attachment plugin, and it runs no server code.
- **Push, analytics and crash reports.** Firebase includes Cloud Messaging, Analytics and Crashlytics. Kinto has none.
- **Reports across records.** Kinto's FAQ says its API has no aggregation and probably never will.
- **A managed service.** No server to run or upgrade.

For a fuller Firebase replacement on your own server, [Supabase](../../templates/supabase/) and [Parse Server](../../templates/parse/) are also in the catalogue.
