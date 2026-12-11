---
app: filerise
vs: dropbox
vsUrl: https://www.dropbox.com
title: "FileRise vs Dropbox: price, sharing and hosting"
description: "FileRise vs Dropbox: FileRise is a free, open-source web drive on your own server; Dropbox is per-user cloud storage with sync apps. Compare price and sharing."
lede: "FileRise or Dropbox comes down to sync: FileRise is a free, open-source web drive on your own server, with no per-user fee but no sync or phone app, while Dropbox is a paid cloud service that syncs files to every computer and phone. FileRise suits small teams and agencies that work in the browser and share files with clients by link. Dropbox suits teams that need files on their own disks, phone apps and nothing to run."
checked: 2026-12
glance:
  - label: Price
    app: "FileRise Core is free with no user limit; you pay for the server. A paid FileRise Pro add-on exists"
    vs: "Basic free with 2 GB; Plus $9.99 a month; Standard $15 and Advanced $24 per user a month, billed yearly"
  - label: Hosting
    app: "On your own server"
    vs: "Dropbox's own cloud"
  - label: Source code
    app: "FileRise Core open source, MIT; FileRise Pro paid"
    vs: "Proprietary"
  - label: Sync and apps
    app: "No desktop sync or phone app; the browser, or a network drive over WebDAV"
    vs: "Desktop apps with online-only files; iPhone and Android apps with camera uploads"
  - label: Share links
    app: "Password and expiry date on file and folder links, at no extra cost"
    vs: "Passwords and expiry dates on Standard and up"
  - label: Collect files
    app: "Request Files links: clients upload into a folder without seeing what is in it"
    vs: "File requests on every plan"
  - label: Permissions
    app: "Per person and per folder: view, upload, rename, delete, share and more"
    vs: "Shared and team folders with groups and roles on Standard and Advanced"
  - label: Undo mistakes
    app: "Recycle bin with time-based retention"
    vs: "Version history: 30 days on Basic and Plus, 180 on Standard, 365 on Advanced"
chooseApp:
  - "You want no price per user and no storage plan: your limit is your server's disk."
  - "You share with clients: password and expiry links and upload-only Request Files links are free in FileRise Core."
  - "You want to choose, folder by folder, what each person may view, upload, change or share."
  - "You want two-step codes and single sign-on (OIDC) without paying for a higher plan."
  - "You want your files kept as ordinary files on your own server, with no database to look after."
chooseVs:
  - "Your team needs files synced to each computer, with online-only files and offline work."
  - "You work from phones and want a real app with camera uploads."
  - "You need to roll files back to earlier versions: Dropbox keeps version history on every plan."
  - "You edit Office files in the browser, which this FileRise template does not include."
  - "You want a managed service with nothing to run, update or back up."
moving: "FileRise Core has no Dropbox importer; connecting Dropbox as a storage source is a FileRise Pro feature. On the free core, create the admin account on the first screen, add your colleagues and choose which folders each may see and change. Let the Dropbox desktop app download everything, with online-only files turned off, then drag whole folders into FileRise in the browser or copy them over WebDAV from Finder or Windows File Explorer. Files and folder names carry over; Dropbox's version history, comments, share links and file requests do not, so make new share and Request Files links in FileRise and send them to clients. Keep your Dropbox account until you have checked that everything arrived."
faq:
  - q: Is FileRise better than Dropbox?
    a: "FileRise is better than Dropbox for small teams that work in the browser and want folder-by-folder permissions, password-protected share links and client upload links on their own server with no per-user fee. Dropbox is better for teams that need desktop sync, phone apps, version history and a managed service."
  - q: Is FileRise free?
    a: "Yes. FileRise Core is free and open source under the MIT licence, with uploads, folder permissions, share links, Request Files links and WebDAV, while Dropbox is free only up to 2 GB. FileRise Pro is a separate paid add-on. To run FileRise you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does Dropbox cost compared with FileRise?
    a: "As of December 2026, Dropbox Plus is $9.99 a month for one person, and Standard is $15 and Advanced $24 per user a month billed yearly ($11.99, $18 and $30 billed monthly). FileRise Core has no licence fee at any team size; you pay only for the server it runs on."
  - q: Can I import my Dropbox files into FileRise?
    a: "Not with FileRise Core, which has no Dropbox importer; connecting Dropbox as a storage source is part of the paid FileRise Pro. On the free core, download your Dropbox files and drag the folders into FileRise in the browser, or copy them over WebDAV."
  - q: Can FileRise replace Dropbox file requests?
    a: "Yes. A FileRise Request Files link lets anyone upload into a folder without an account and without seeing the files already there, much like a Dropbox file request, and it can have a password and an expiry date."
  - q: Does FileRise have a sync or phone app like Dropbox?
    a: "No. FileRise works in the web browser, and its pages fit a phone's screen, but it has no desktop sync app and no phone app. With WebDAV turned on, FileRise files open as a network drive in Finder, Windows File Explorer or a phone app that supports WebDAV; Dropbox has its own desktop and phone apps."
sources:
  - title: Dropbox plans and pricing
    url: https://www.dropbox.com/plans
  - title: Dropbox version history
    url: https://help.dropbox.com/delete-restore/version-history-overview
  - title: Dropbox shared link passwords and expiry
    url: https://help.dropbox.com/share/link-expiration
  - title: Dropbox file requests
    url: https://help.dropbox.com/share/create-file-request
  - title: Dropbox online-only files
    url: https://help.dropbox.com/sync/make-files-online-only
  - title: FileRise
    url: https://filerise.net
  - title: FileRise on GitHub
    url: https://github.com/error311/FileRise
  - title: FileRise Pro
    url: https://filerise.net/pro/
---

### FileRise and Dropbox pricing

As of December 2026, Dropbox shows these plans, in US dollars:

- **Basic**: free, 2 GB, up to three devices.
- **Plus**: $9.99 a month billed yearly, or $11.99 monthly, for one person with 2 TB.
- **Standard**: $15 per user a month billed yearly, or $18 monthly, from 3 TB for the team.
- **Advanced**: $24 per user a month billed yearly, or $30 monthly, for 3 people or more, from 15 TB.
- **Enterprise**: on request.

FileRise Core, which this template installs, has no licence fee and no user limit. Your cost is the server and its disk. Its maker also sells FileRise Pro, a paid add-on with user groups, branded client upload portals, search across all storage, audit logs, automation and connections to cloud drives such as Dropbox and Google Drive. None of those are in the free core.

### A web drive, not a sync service

Dropbox puts a folder on every computer and keeps it in sync, with online-only files for things you rarely open, and phone apps that back up photos as you take them.

FileRise works in the browser. You drag in files or whole folders, and large uploads can pause and pick up again if the connection drops. Photos, videos and PDFs preview on the page, text files open in a built-in editor, and files can carry colour tags. There is no desktop sync app and no phone app, though the pages fit a phone's screen. With WebDAV turned on, the same files open as a network drive in Finder, Windows File Explorer or a WebDAV app, with the same permissions.

### Sharing with clients

Both tools share files with people who have no account. A FileRise link to a file or a folder can have a password and an end date, and a folder link can allow uploads. A Request Files link lets a client upload into a folder without seeing what is already there.

Dropbox has file requests on every plan. Passwords and expiry dates on shared links start on Standard.

### Permissions and sign-in

FileRise lets an admin set, for each person and each folder, whether they may view, upload, rename, copy, move, delete or share, and whether that passes down to subfolders. The same rules apply in the browser, the API and WebDAV. People can sign in with two-step codes or your company's single sign-on (OIDC).

Dropbox has shared and team folders, with groups and roles on Standard and Advanced. Single sign-on is on the Advanced plan.

### Where Dropbox does more

- **Sync and apps.** Desktop sync, online-only files and phone apps with camera uploads.
- **Version history.** Dropbox keeps 30 days on Basic and Plus, 180 on Standard and 365 on Advanced. FileRise keeps deleted files in a recycle bin for a set time.
- **Office editing.** Dropbox edits Microsoft Office files. FileRise can edit them only with your own ONLYOFFICE server, which this template does not include.
- **Extra tools.** Dropbox adds Transfer for large files, Replay for video review and Dash, its AI search.
- **No server to run.** Dropbox handles uptime, updates and backups. With FileRise, those are your job, with Cloudgate's help.
