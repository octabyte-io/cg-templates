---
apps:
  parse:
    fit: "Covers Firebase's core backend jobs: a database of objects with permissions per object and per class, user accounts and roles, file storage, Cloud Code functions and triggers, remote config values, and, once you set them up, real-time queries and push through Apple and Google. Its API is different, so apps are rewritten for the Parse libraries, and it has no analytics, crash reporting, web hosting or A/B testing."
    import: no
moving: |
  There is no importer from Firebase, so moving is a rewrite of your app's backend calls. Sign in to Parse Dashboard with the username you chose and the password Cloudgate created, and note the App ID on the app's Variables page. A developer then points the Parse library for your platform, such as JavaScript, iOS, Android, Flutter, .NET, PHP or Unity, at your Parse Server address followed by /parse, recreates your collections as classes, loads your exported data through Parse's REST API, and moves Cloud Functions to Cloud Code. Sign-in is part of the rewrite, so plan how existing users will sign in again. Push notifications, password-reset emails, social sign-in and real-time queries each need extra settings first. Run both backends side by side until the new version of your app is out.
faq:
  - q: "Can Parse Server replace Firestore and Firebase Authentication?"
    a: "Yes, for most apps. Parse stores your app's data as objects in classes, with queries, relations and permissions, and has user accounts, sessions and roles built in. It is a different API, so your app's code changes, and sign-in with services such as GitHub needs an auth adapter set up first."
  - q: "Does Parse Server have real-time updates and push notifications?"
    a: "Yes, but neither is switched on in this template. Live Queries send real-time updates to apps that subscribe once you enable them, and push notifications go through Apple's and Google's services with your own credentials."
  - q: "What does Firebase do that Parse Server doesn't?"
    a: "Analytics, crash reporting, web hosting and A/B testing. Parse covers the backend: data, users, files, server functions and remote config. For app analytics and crash reports on your own server, [Countly](/templates/countly/) is in the catalogue."
  - q: "Is Parse Server open source?"
    a: "Parse Server is, under the Apache-2.0 licence. Parse Dashboard, its admin screen, comes under its own free licence from Parse, LLC, which allows changes only for your own internal use, so the dashboard is not open source."
cost: "Yes. Parse Server has no paid edition, and Parse Dashboard is free to use under its own licence from Parse, LLC. You pay only for your server, with no charge per read, write or user."
developer: "Yes. Parse is a backend: Cloudgate installs Parse Server and Parse Dashboard with their addresses and keys, but a developer has to build or change your app to use the Parse libraries, and set up push, email and social sign-in if you need them."
---

Firebase is Google's backend for phone and web apps: Firestore and the Realtime Database, Authentication, Cloud Storage, Cloud Functions, Cloud Messaging and Remote Config, with analytics, crash reporting and hosting alongside, all on Google's servers and billed by use.

Developers look for an alternative because costs grow with every read, write and user as an app takes off, and because the app's data and user accounts live with Google. Self-hosted Parse Server does the core backend jobs on your own server for one fixed cost and keeps the data in your own database. It began as the code behind Facebook's former hosted Parse service and is now kept up by the Parse community.
