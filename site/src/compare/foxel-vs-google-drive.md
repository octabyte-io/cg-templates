---
app: foxel
vs: google-drive
vsUrl: https://workspace.google.com/products/drive/
title: "Foxel vs Google Drive: price, apps, sharing"
description: "Foxel vs Google Drive: Foxel is a free, self-hosted drive that joins all your storage in one place; Google Drive is a per-user cloud. Compare price and apps."
lede: "Foxel or Google Drive comes down to where your files live: Foxel is a free, open-source web drive on your own server that shows your disk, S3 buckets, WebDAV and cloud drives, Google Drive included, as one set of folders, while Google Drive is Google's cloud, charged per user for business. Foxel suits small teams and households with files spread over several places. Google Drive suits teams that want sync and phone apps and Docs, Sheets and Slides."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid edition; you pay for the server and any storage you connect"
    vs: "15 GB free per Google account; Workspace from $7 per user a month on a yearly plan"
  - label: Hosting
    app: "On your own server, with files on its disk or in storage you connect"
    vs: "Google's cloud only"
  - label: Source code
    app: "Open source, MIT"
    vs: "Proprietary"
  - label: Storage
    app: "The server's disk plus S3, WebDAV, SFTP, FTP, SMB, Google Drive, OneDrive, Dropbox and more, in one folder tree"
    vs: "30 GB, 2 TB or 5 TB per user, pooled, on Business Starter, Standard and Plus"
  - label: Desktop and mobile apps
    app: "None; use the browser, or a WebDAV app on a computer or phone once the admin turns WebDAV on"
    vs: "Drive for desktop for Windows and macOS; Drive apps for iPhone and Android"
  - label: Share links
    app: "Public or password-protected links that expire after the days you set; no account needed to open them"
    vs: "Share with people as viewer, commenter or editor, or with anyone who has the link"
  - label: Document editing
    app: "None; photos, videos, music, PDFs, Office files and text open to view through free viewer apps"
    vs: "Google Docs, Sheets and Slides built in, and Office files edited in place"
  - label: Permissions
    app: "Admin, User, Viewer and custom roles, read, write, delete and share rules per folder, and an audit log"
    vs: "Sharing settings on each file, folder and shared drive"
chooseApp:
  - "You want no per-user fee: Foxel is free under the MIT licence, with no paid edition and no user limit."
  - "Your files are spread over a server, storage buckets and several cloud drives, and you want them in one set of folders in the browser."
  - "You want files you keep on the server, and the logins to your other drives, to stay on your own server."
  - "You want per-folder permissions and an audit log of every action without paying for a higher plan."
  - "You want to reach the same files over WebDAV or an S3-compatible address from Finder, Windows or rclone."
chooseVs:
  - "You want files synced to every computer: Drive for desktop works on Windows and macOS, and Foxel has no sync app."
  - "Your team works from phones: Google Drive has iPhone and Android apps, and Foxel works only in the browser or through WebDAV apps."
  - "You write and edit documents together: Google Docs, Sheets and Slides are built in, and Foxel opens documents to view only."
  - "You want to give people comment or edit access to a file, not only a link to view and download it."
  - "You want a managed service where Google runs the servers, updates and backups instead of you."
moving: "Foxel can connect your Google Drive account as a storage place, so it appears as a folder next to the server's own disk. From there you copy or move files and folders into Foxel's local storage in the browser, and a background task queue shows the progress. Google Docs, Sheets and Slides files are safest exported first with Google Takeout, which turns them into Word, Excel and PowerPoint files, then uploaded. Create accounts and roles for each person before you share. Share links, sharing settings, comments and version history do not carry over, so share again from Foxel."
faq:
  - q: Is Foxel better than Google Drive?
    a: "Foxel is better than Google Drive for people who want a free web drive on their own server that joins their disk, storage buckets and cloud drives in one set of folders, with per-folder permissions. Google Drive is better for teams that need sync apps on every computer and phone and built-in Docs, Sheets and Slides."
  - q: Is Foxel free?
    a: "Yes. Foxel is free and open source under the MIT licence, with no paid edition, while Google Drive gives 15 GB free and charges per user for business plans. To run Foxel you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does Google Drive cost compared with Foxel?
    a: "As of December 2026, every Google account gets 15 GB free, and Google Workspace costs $7, $14 or $22 per user a month on a yearly plan for Business Starter, Standard and Plus, or $8.40, $16.80 and $26.40 billed monthly. Foxel has no licence fee; you pay only for your server and any storage you connect."
  - q: Can Foxel connect to my Google Drive?
    a: "Yes. A Foxel admin can add a Google Drive account as a storage place, and it shows up as a folder beside the server's disk, OneDrive, Dropbox, S3 buckets and other storage. You can browse it in Foxel and copy or move files from Google Drive into Foxel's own storage."
  - q: Does Foxel sync files to my computer like Google Drive?
    a: "No. Google Drive syncs through Drive for desktop on Windows and macOS, while Foxel has no desktop or phone app. With Foxel you work in the browser, or the admin turns on WebDAV so you can open your files as a network drive in Finder, Windows or a phone's WebDAV app."
sources:
  - title: Google Workspace pricing
    url: https://workspace.google.com/pricing
  - title: Google Workspace payment plans and prices
    url: https://knowledge.workspace.google.com/admin/billing/compare-flexible-and-annual-fixed-term-payment-plans?hl=en
  - title: Google Drive features
    url: https://workspace.google.com/products/drive/
  - title: Google storage and Google One
    url: https://support.google.com/googleone/answer/9004014?hl=en
  - title: Share files from Google Drive
    url: https://support.google.com/drive/answer/2494822?hl=en
  - title: Google Drive for desktop
    url: https://support.google.com/drive/answer/10838124?hl=en
  - title: Foxel source code and README
    url: https://github.com/DrizzleTime/Foxel
  - title: Foxel licence (MIT)
    url: https://raw.githubusercontent.com/DrizzleTime/Foxel/v2.4.0/LICENSE
  - title: Foxel website
    url: https://foxel.cc
---

### Foxel and Google Drive pricing

As of December 2026, every Google account gets 15 GB of storage free, shared between Google Drive, Gmail and Google Photos. For business, Google Drive comes with Google Workspace, priced per user a month in US dollars:

- **Business Starter**: $7 on a yearly plan, or $8.40 billed monthly, with 30 GB per user.
- **Business Standard**: $14 yearly, or $16.80 monthly, with 2 TB per user.
- **Business Plus**: $22 yearly, or $26.40 monthly, with 5 TB per user.
- **Enterprise**: priced through Google's sales team.

Business plans are sold for up to 300 users, and storage is pooled across the team.

Foxel is free under the MIT licence. It has no paid edition, no user limit and no storage plan. Your cost is the server, its disk and any storage buckets you connect.

### One drive for all your storage

Google Drive keeps every file on Google's servers. Foxel keeps files where you choose, and can show many places as one set of folders: the server's own disk, S3-compatible buckets, WebDAV, SFTP, FTP and SMB servers, Google Drive, OneDrive, Dropbox, Telegram, Seafile, Cloudreve, AList and OpenList, and several Chinese cloud drives. You can copy, move, zip and unzip files from one place into another in the browser. The trade-off is that you look after the server, its updates and its backups, where Google does that for Drive.

### Sync and apps

Google Drive for desktop runs on Windows and macOS. It can stream files or mirror a full copy, and lets you work offline. Drive also has apps for iPhone and Android.

Foxel is a web app with no desktop or phone app. The admin can turn on WebDAV, so Finder, Windows, rclone and phone WebDAV apps can open the files as a network drive, and an S3-compatible address for tools that speak S3.

### Sharing and permissions

Google Drive shares with named people as viewer, commenter or editor, or with anyone who has the link.

Foxel shares a file or folder with a public or password-protected link that expires after the number of days you set, and the person opening it needs no account. Inside Foxel, people get Admin, User, Viewer or custom roles, with read, write, delete and share rules for each folder, and an audit log records every action.

### Previews, editing and AI search

Google Drive includes Docs, Sheets and Slides, and edits Office files and PDFs in place. Foxel opens photos, videos, music, PDFs, Office files, Markdown and text in the browser through free viewer apps the admin adds from its App Center, but it does not edit documents together. Foxel can also search photos and documents by what is in them, and run an AI assistant for file tasks, once the admin connects an AI provider such as OpenAI, Anthropic or a self-run Ollama. Both are off until then.
