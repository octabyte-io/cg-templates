---
apps:
  parse:
    fit: "It is the open-source software Back4App is built on, so your classes, users, Cloud Code and app libraries stay the same, and moving is mostly a change of server address and keys. You give up Back4App's managed scaling, backups and support, and run the server yourself."
    import: partly
moving: |
  Because Back4App runs Parse Server, your data model moves as it is. Export your database and files from Back4App, which says it offers a command-line tool for this, restore the database into the MongoDB that runs with this template, and copy your Cloud Code across. Then change the server address, App ID and keys in your app to the ones on the app's Variables page in Cloudgate, and check sign-in, files and Cloud Code before you switch your users over. We have not tested a full move from Back4App, so try it first with a copy of your data.
faq:
  - q: "Is Back4App the same as Parse Server?"
    a: "Back4App is a hosted service built on open-source Parse Server. Running Parse Server yourself gives you the same API and libraries, without Back4App's managed hosting, backups and support."
  - q: "Do I have to change my app's code to leave Back4App?"
    a: "Mostly not. An app built with the Parse libraries needs the new server address, App ID and keys, then a test of sign-in, files and Cloud Code."
  - q: "What do I take on by self-hosting Parse instead of using Back4App?"
    a: "Running the server: backups, updates, and moving to a bigger server as your app grows, which Back4App handles for you. Push notifications, password-reset emails and social sign-in also need your own settings, as they do on any Parse Server."
cost: "Yes. Parse Server is free and open source under Apache-2.0, with no paid edition, and Parse Dashboard is free to use under its own licence from Parse, LLC. You pay only for your server instead of a Back4App plan."
developer: "For the move, yes. Cloudgate installs Parse Server and Parse Dashboard with their addresses and keys, but someone technical has to move the database and Cloud Code from Back4App and change the server address and keys in your app."
---

Back4App is a hosted backend service built on open-source Parse Server. It runs your Parse app's database, APIs, files and Cloud Code, and handles scaling, backups and support, as a paid managed service.

Developers look at self-hosting when they would rather pay for a server than a managed plan, or want their app's database on a server they control. Because Back4App uses Parse Server, running Parse yourself keeps the same API and libraries, which makes it one of the simplest moves away from a hosted backend.
