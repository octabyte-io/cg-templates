---
tagline: A self-hosted backend server that stores and searches your app's data.
category: developer-tools
alternativeTo: [firebase]
ease: some-setup
easeNote: Para has no screen at its own address; a developer connects with the root app's keys from Cloudgate, through Para's command-line tool, a client library or the Para Web Console.
license: Apache-2.0
goodFor: Developers who want a small self-hosted backend with search built in, for prototypes and apps
features:
  - title: Store data without a schema
    text: Your app sends plain JSON objects of any shape to Para's REST API, and new types such as "article" or "order" become API resources on the fly, with no tables or migrations to set up.
  - title: Search everything you store
    text: Every object is indexed for full-text search as it's saved, with no separate search service to run.
  - title: Sign your users in
    text: Users sign in with a password, passwordless sign-in, with Google, GitHub, Facebook, Microsoft and other accounts, or through LDAP and SAML, and get JSON Web Tokens for later requests.
  - title: Control who can do what
    text: Permissions decide which users and clients may read or change each type of object, and validation rules check data before it's saved.
  - title: Run several apps on one server
    text: Each app gets its own separate data, search index and cache, so one Para server can back a website, a phone app and an internal tool.
  - title: React to changes with webhooks
    text: Para sends signed webhooks when objects are created, updated or deleted, so other tools can follow along.
  - title: Use the language you know
    text: Official client libraries cover Java, JavaScript and TypeScript, Python, PHP, C#, iOS and Android, and any tool that sends web requests can use the API.
  - title: Let AI agents work with your data
    text: A built-in MCP server, off until you switch it on, lets AI assistants read or change your data with the same permissions as any other client.
switching:
  gain:
    - Your app's data and users stay on your own server, with no bill per read, write or stored object
    - Full-text search over every object, built in
    - One server can host several separate apps
    - Open source under the Apache-2.0 licence
  different:
    - It's a developer tool with no screen of its own; you manage data through code, the command-line tool or the hosted Para Web Console
    - No live updates, push notifications, offline phone sync, analytics, hosting or cloud functions like Firebase has
    - No tool to import a Firebase project, so moving means rewriting your app's backend calls
    - A smaller project and community than Supabase or Parse Server
faq:
  - q: Is Para free?
    a: Yes, Para is free and open source under the Apache-2.0 licence, with no paid self-hosted edition; when you host it yourself you pay only for your server. Its makers, Erudika, also sell a hosted Para Cloud, which this template doesn't use.
  - q: Is Para a good alternative to Firebase?
    a: "Yes, for the data and sign-in side of an app, if you're happy to write code against its API. Para stores your app's objects, searches them, signs users in and checks permissions on your own server, but it has no live updates, push notifications, offline phone sync, analytics or cloud functions, and no Firebase importer. The [Firebase alternatives](/alternatives/firebase/) page compares it with Supabase, Parse Server and InsForge."
  - q: How do I sign in to Para the first time?
    a: "With the root app's keys: the access key is app:para and the secret key is the PARA_ROOT_SECRET value Cloudgate generated, shown in the app's [sign-in details](https://cloudgate.octabyte.io/docs/guide/get-started#sign-in-to-your-new-app). Enter them, with your Para address, in Para's command-line tool (para-cli setup), a client library or the Para Web Console. Opening the address in a browser only shows a short JSON greeting."
  - q: Does Para have an admin screen?
    a: Not on your server. The Para Web Console is a web page from Erudika at console.paraio.org where you enter your server's address and keys to browse and edit objects, users and permissions; Para's README says the secret key never leaves your browser, which signs a token locally instead.
  - q: What is the difference between Para and Supabase?
    a: "Para is a single small server that stores schemaless JSON objects and indexes every one for full-text search, with its database built in; [Supabase](/templates/supabase/) is a larger backend on a Postgres database, with tables you design, a full dashboard, file storage and live updates. Para has no dashboard of its own and no live updates. Both are open source under Apache-2.0."
  - q: Which database does Para use?
    a: This template uses Para's built-in H2 database and Lucene search index, kept on your server, so there's no separate database to run. Para can also use PostgreSQL, MySQL, MongoDB, Cassandra or DynamoDB through plugins, which need a custom build and aren't part of this template.
  - q: How do I back up self-hosted Para?
    a: "Back up the para-data volume, which holds Para's database and search index, and keep a copy of the PARA_ROOT_SECRET variable, the root app's secret key. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies the volume to S3-compatible storage on a schedule, and Restore puts it back."
screenshots: []
---

Para is a self-hosted, open-source backend server, a backend as a service you run yourself for web and phone apps, and a free alternative to the data and sign-in side of Firebase. Your app talks to its REST API: it saves objects as plain JSON with no schema to design, indexes every one for full-text search, and handles user sign-in, permissions and validation. One Para server can host several apps, each with its own separate data.

It suits developers who want a backend running quickly without managing a database cluster. A small agency building a booking app for a client, for example, could store bookings and customers in Para, let customers sign in with Google, and search past bookings by name, without designing tables first.

Para has no screen at its own address. Developers use its client libraries for Java, JavaScript, Python, PHP, C#, iOS and Android, the Para command-line tool, or the Para Web Console, a page from its makers where you enter your server's address and keys. It also sends webhooks and has an MCP server for AI assistants.

Cloudgate installs Para on a server Cloudgate provides or one you connect, with its built-in database and search index, gives it a secure web address and generates the root app's secret key.
