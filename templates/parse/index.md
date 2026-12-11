---
tagline: A self-hosted backend for your phone and web apps, like Firebase.
category: developer-tools
alternativeTo: [firebase, back4app]
ease: some-setup
easeNote: You sign in to Parse Dashboard with your chosen username and generated password, then point your app at Parse Server using its address and App ID.
license: Apache-2.0 AND Parse-Dashboard
goodFor: Developers who want a Firebase-style backend for their app on their own server
features:
  - title: Store your app's data
    text: Save and query objects in classes, with permissions per object and per class, and edit them in a spreadsheet-like data browser.
  - title: Sign users up and in
    text: User accounts, sessions and roles are built in, with password rules and account lockout you can turn on.
  - title: Use REST or GraphQL
    text: Every class you create gets a REST API and a GraphQL API straight away, with no extra code.
  - title: Connect any app
    text: Official libraries for JavaScript, iOS, Android, Flutter, .NET, PHP and Unity talk to your server.
  - title: Change settings without a release
    text: Config parameters let you change values your app reads, such as opening hours or a banner, from the dashboard.
  - title: Try queries in the browser
    text: REST, GraphQL and JavaScript consoles in Parse Dashboard let you test requests against your real data.
  - title: Add your own server logic
    text: Cloud Code runs your functions, save triggers and background jobs next to your data.
switching:
  gain:
    - No bill per read, write or user; you pay only for your server
    - Your app's data stays on a server you control
    - The same Parse libraries Back4App uses, so a Back4App app keeps its code
    - Open-source server code you can read and keep running
  different:
    - A Firebase app needs its data and sign-in code rewritten for Parse; there is no importer
    - No analytics, crash reports, web hosting or A/B testing as Firebase has
    - Push notifications, emails, social sign-in and live updates need extra setup
    - You look after the server, backups and upgrades yourself
faq:
  - q: Is Parse Server free?
    a: Yes, Parse Server is free and open source under the Apache-2.0 licence, with no paid edition. Parse Dashboard, its admin screen, is also free to use under its own licence from Parse, LLC, which allows changes only for your own internal use. You pay only for your server.
  - q: Is Parse Server a good alternative to Firebase?
    a: Yes, if you want a database, user sign-in, file storage, server functions and remote settings for your app on your own server, with no fee per read or user. It does not include Firebase's analytics, crash reports or web hosting, and moving a Firebase app means rewriting its data and sign-in code for the Parse libraries.
  - q: Can I move my app from Back4App to my own Parse Server?
    a: Yes, because Back4App runs Parse Server, your app keeps its code and only needs the new server address and keys. You move the data yourself by exporting the database from Back4App and importing it into your own server.
  - q: How do I sign in to Parse Dashboard the first time?
    a: Open the Parse Dashboard address and sign in with the username you chose during setup (admin unless you changed it) and the password Cloudgate generated, which is shown on the app's Variables page. There is no sign-up screen.
  - q: How do I connect my app to Parse Server?
    a: Give the Parse library in your app two things, the Parse Server address followed by /parse and the App ID that Cloudgate generated, which you'll find on the Variables page. Keep the master key secret; it gives full access to all data and belongs only on your own servers.
  - q: What server size do I need for Parse Server?
    a: A server with 2 GB of memory is a good start, because Parse Server, Parse Dashboard and their MongoDB database run together. You can move to a bigger server as your app's users grow.
  - q: How do I back up self-hosted Parse Server?
    a: "Back up the parse-db-data volume, which holds the MongoDB database with all your app's data and its uploaded files, and keep a copy of the PARSE_APP_ID and PARSE_MASTER_KEY variables, which your apps and the dashboard need. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule."
screenshots:
  - src: screenshots/data-browser.webp
    alt: "Parse Dashboard's data browser showing the Product class of a bakery app: a table of ten products such as sourdough loaf, butter croissant and lemon tart, with columns for price, name, in stock, stock and category, and a sidebar listing the Order, Product, _User and _Role classes"
    caption: "The data browser: every class of your app as an editable table."
  - src: screenshots/config.webp
    alt: "The Parse Dashboard Config screen listing five app parameters with their type and value, including openingHours set to Tue-Sun 7:00-15:00, holidayBannerOn set to true and maxPreorderDays set to 7"
    caption: "Config parameters your app reads, changed without a new release."
  - src: screenshots/api-console.webp
    alt: "The Parse Dashboard REST API console with fields for the request type, endpoint, a Use Master Key switch, a Run as user field, query parameters and a results panel"
    caption: "The API console for trying requests against your data."
  - src: screenshots/apps.webp
    alt: "The Your Apps screen in Parse Dashboard after sign-in, with one app card for a bakery app showing its server address, Parse Server version 9.12.0, 4 users and 0 installations"
    caption: "Your apps at a glance after signing in."
---

Parse Server is an open-source backend for phone and web apps, and a self-hosted alternative to Firebase and Back4App. It gives your app a database, user sign-up and sign-in, file storage, a REST and GraphQL API and your own server functions, all on a server you control. Parse Dashboard, the admin screen that comes with it, lets you browse and edit your data like a spreadsheet.

It began as the open-source version of the hosted Parse service and is now kept up by the Parse community. Developers use it so they don't pay per read, write or user, and so their app's data stays with them. A bakery could build its own ordering app on Parse Server: products and orders live in the database, customers sign in with their own accounts, and the opening hours shown in the app change from the dashboard with no new release.

Your app talks to Parse Server through official libraries for JavaScript, iOS, Android, Flutter, .NET, PHP and Unity. Cloudgate installs Parse Server, Parse Dashboard and their MongoDB database on a server Cloudgate provides or one you connect, with a secure web address for each. Sign in to the dashboard, then point your app at the server with its App ID.
