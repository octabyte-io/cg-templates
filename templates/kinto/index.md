---
tagline: Self-hosted JSON storage with permissions and offline sync.
category: developer-tools
alternativeTo: [firebase]
ease: some-setup
easeNote: You sign in to Kinto Admin as admin with the generated password, create the accounts and buckets your app needs, then point your app at the server's address.
license: Apache-2.0
goodFor: Developers who want a small JSON backend with per-record permissions and offline sync
features:
  - title: Store your app's data as JSON
    text: Keep records in buckets and collections and read or write them over a plain web API, with no server code to write.
  - title: Decide who can read and write
    text: Set read, write and create permissions on each bucket, collection, group or single record, for named accounts or groups.
  - title: Sync data between devices
    text: Every change gets a timestamp, so apps fetch only what changed since their last sync, and conflicting writes are refused rather than overwritten.
  - title: Keep working offline
    text: The kinto.js library stores data in the browser while offline and syncs it when the connection is back.
  - title: Check data against a schema
    text: Add a JSON schema to a collection to reject bad records, and Kinto Admin turns it into a ready-made entry form.
  - title: Manage everything in a web admin
    text: Kinto Admin lets you browse, search, create and edit records, and set schemas, permissions and groups in the browser.
  - title: Run on PostgreSQL
    text: Data and permissions live in a PostgreSQL database on your own server.
switching:
  gain:
    - No bill per read, write or user; you pay only for your server
    - Your app's data stays on a server you control
    - Offline-first sync in the browser with the kinto.js library
    - Open-source code under Apache-2.0, first built by Mozilla
  different:
    - "Much narrower than Firebase: no file storage, server functions, push notifications or analytics"
    - Apps poll for changes instead of getting live updates
    - Sign-in is Kinto's own accounts only; Google and other social sign-ins are not set up
    - There is no importer, so Firebase data and code have to be moved by hand
faq:
  - q: Is Kinto free?
    a: Yes, Kinto is free and open source under the Apache-2.0 licence, with no paid edition, hosted plan or locked features. You pay only for your server.
  - q: Is Kinto a good alternative to Firebase?
    a: Yes, for the narrow job of storing JSON data with per-record permissions and syncing it to web apps that work offline. It has no file storage, server functions, push notifications, live updates or analytics, so for a fuller Firebase replacement look at Supabase or Parse Server; Kinto's own documentation says the same.
  - q: How do I sign in to Kinto the first time?
    a: Open your Kinto address followed by /v1/admin/, choose "Kinto Account Auth" and sign in as admin with the password Cloudgate generated, which is on the app's Variables page. Open sign-up is turned off, so only the admin can create other accounts and buckets.
  - q: Does Kinto work offline?
    a: Yes, if your web app uses the kinto.js library, which keeps data in the browser while offline and syncs it when the connection returns. Kinto does not merge conflicting changes itself; your app chooses whether the server's copy, the device's copy or a manual fix wins.
  - q: Can I store files in Kinto?
    a: No, Kinto stores JSON records only. File attachments need the separate kinto-attachment plugin, which this template does not include.
  - q: Is Kinto still maintained?
    a: Yes, Kinto had several releases in 2026, the latest in December, and Mozilla, which first built it, uses it to send settings and blocklists to Firefox.
  - q: How do I back up self-hosted Kinto?
    a: "Back up the kinto-db-data volume, which holds the PostgreSQL database with all your records, accounts and permissions, and keep a copy of the USERID_HMAC_SECRET and DEFAULT_BUCKET_HMAC_SECRET variables, which Kinto needs to recognise its accounts and their personal buckets, and of ADMIN_PASSWORD. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule."
screenshots:
  - src: screenshots/records.webp
    alt: "Kinto Admin's records list for the products collection of a corner-bakery bucket: a table of nine bakery products such as sourdough loaf, butter croissant and lemon tart, with name, price, category, in-stock and last-modified columns, edit and delete buttons on each row, Create record and Bulk create buttons, a quick search box, and a sidebar listing the bucket's app-settings, stores and products collections"
    caption: "Kinto Admin: a collection's records as a searchable table you can edit."
  - src: screenshots/schema.webp
    alt: "The products collection's Attributes tab in Kinto Admin, with numbered setup steps and a JSON schema editor that makes name and price required and limits category to Bread, Pastry, Cake and Drinks"
    caption: "A JSON schema that checks every record in the collection."
  - src: screenshots/record-form.webp
    alt: "The Add a new record form for corner-bakery/products, generated from the JSON schema, with required Name and Price fields, a Category dropdown, an In stock checkbox and Create record, Cancel and Edit raw JSON buttons"
    caption: "An entry form Kinto Admin builds from the schema."
  - src: screenshots/permissions.webp
    alt: "The products collection's Permissions tab in Kinto Admin, with read, write and record:create checkboxes for anonymous users, authenticated users and a staff group, and the account:admin principal with write permission"
    caption: "Read and write permissions set per collection, group or account."
---

Self-hosted Kinto is a small, open-source JSON storage service for web and phone apps, and a lightweight alternative to the data part of Firebase. Your app saves JSON records over a plain web API, Kinto checks who may read or change each one, and devices sync only what changed since they last asked. It was first built by Mozilla, which still uses it to send settings to Firefox.

Kinto suits a developer who wants a ready-made backend for a small app, or a place to keep app content and settings that someone edits in a browser. A bakery's web developer could keep the product list, prices and stock in Kinto: staff update them in Kinto Admin, and the shop's ordering page picks up the changes and keeps working on a patchy connection thanks to the kinto.js library.

It is deliberately narrow: no file storage, server functions, push notifications or live updates, and Kinto's own documentation points to fuller backends such as Supabase for those. Cloudgate installs Kinto and its PostgreSQL database on a server Cloudgate provides or one you connect, with a secure web address. Sign in to Kinto Admin as admin, create accounts and buckets for your app, and point it at the server.
