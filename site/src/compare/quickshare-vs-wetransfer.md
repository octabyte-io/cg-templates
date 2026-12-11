---
app: quickshare
vs: wetransfer
vsUrl: https://wetransfer.com
title: "Quickshare vs WeTransfer: price, links, apps"
description: "Quickshare vs WeTransfer: Quickshare is free, self-hosted folder sharing with links that never expire; WeTransfer is a paid cloud service with expiring links."
lede: "Quickshare or WeTransfer comes down to how long a share should last: Quickshare is a free, open-source app on your own server that shares whole folders by link or QR code until you stop them, while WeTransfer is a cloud service whose free plan sends 3 GB a month by links that last up to 3 days. Quickshare suits people and small teams who keep and hand out files from one private place. WeTransfer suits people who want emailed transfers, passwords and phone apps."
checked: 2026-12
glance:
  - label: Price
    app: "Free and open source, with no paid edition; you pay only for the server and its disk"
    vs: "Free for personal use; Starter $10, Ultimate $25 and Teams $25 per user a month, billed monthly"
  - label: Hosting
    app: "On your own server"
    vs: "WeTransfer's own cloud service"
  - label: Source code
    app: "Open source, LGPL-3.0-only"
    vs: "Proprietary"
  - label: What you share
    app: "Whole folders, by link or QR code; single files can't be shared on their own"
    vs: "One transfer of files, by email or by link"
  - label: Link expiry and passwords
    app: "No expiry and no password; a share stays open until you stop it"
    vs: "Up to 3 days on Free and Starter; any expiry and passwords on Ultimate"
  - label: Size and space
    app: "100 MB per user to start; the admin raises it up to what the server's disk holds"
    vs: "3 GB in 30 days on Free, 300 GB on Starter, unlimited transfers on Ultimate"
  - label: Emails and download alerts
    app: "None; you send the link or QR code yourself"
    vs: "Emails the link and confirms when the recipient downloads"
  - label: Apps
    app: "Web app that adapts to phone browsers; no phone or desktop app"
    vs: "Website, plus iPhone and Android apps"
chooseApp:
  - "You want a share link that keeps working until you stop it, with no 3-day expiry."
  - "You want to hand someone a whole folder, or a QR code they scan on a phone."
  - "You want each person in your family or team to have their own folder and space limit."
  - "You want your files on your own server, with no monthly plan or per-user fee."
  - "You need an open-source licence (LGPL-3.0)."
chooseVs:
  - "You want WeTransfer to email the link for you and tell you when it was downloaded."
  - "You want a password or an expiry date on a link; Quickshare shares have neither."
  - "You want iPhone and Android apps; Quickshare works only in the browser."
  - "You send single files and want the recipient to get them as one download, not file by file."
  - "You want a managed service with no server to update or back up."
moving: "There is nothing to import: WeTransfer transfers are temporary, so download anything you still need before the links run out. In Quickshare, sign in as admin with the password from the app's variables page, then raise the 100 MB space limit in Settings if you will upload more. Make a folder for each thing you send, upload the files and share the folder; send its link or QR code by email or chat yourself. Quickshare has no emails, download alerts, passwords or expiry, so stop each share on the Sharings tab once the files have been collected."
faq:
  - q: Is Quickshare better than WeTransfer?
    a: "Quickshare is better than WeTransfer if you want a private place on your own server to keep files and share whole folders by a link or QR code that lasts until you stop it, at no per-user cost. WeTransfer is better if you want emailed transfers, download alerts, passwords, expiry dates and phone apps without running a server."
  - q: Is Quickshare free?
    a: "Yes. Quickshare is free and open source under the GNU LGPL version 3, with no paid edition, while WeTransfer is free only for personal use and its paid plans start at $10 a month. To run Quickshare you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: Do Quickshare links expire like WeTransfer links?
    a: "No. A Quickshare share has no expiry date and no password; it stays open until you stop it on the Sharings tab. WeTransfer links last up to 3 days on the Free and Starter plans, and WeTransfer Ultimate lets you choose any expiry."
  - q: Can I import my WeTransfer transfers into Quickshare?
    a: "No, Quickshare has no WeTransfer importer, and WeTransfer transfers expire anyway. Download the files you still need from WeTransfer before their links run out, then upload them to a folder in Quickshare and share that folder."
  - q: Does Quickshare have a phone app like WeTransfer?
    a: "No. Quickshare has no phone or desktop app, but its web page adapts to phone screens, and people can scan a shared folder's QR code to open it on a phone. WeTransfer has iPhone and Android apps as well as its website."
  - q: Is Quickshare the same as Quick Share on Android?
    a: "No. Quickshare is a self-hosted file sharing web app made by the developer ihexxa, which you run on your own server. Quick Share is the nearby-sharing feature built into Android and Samsung phones, and it is not related to Quickshare or WeTransfer."
sources:
  - title: WeTransfer pricing
    url: https://wetransfer.com/pricing
  - title: WeTransfer plan limits
    url: https://wetransfer.com/help-center/subscriptions/plan-limits
  - title: How long WeTransfer transfers are available
    url: https://wetransfer.com/help-center/how-to/transfer-availability
  - title: How to send a WeTransfer transfer
    url: https://wetransfer.com/help-center/how-to/send-a-transfer
  - title: Quickshare on GitHub
    url: https://github.com/ihexxa/quickshare
  - title: Quickshare documentation
    url: https://github.com/ihexxa/quickshare/blob/main/docs/doc.md
---

### Quickshare and WeTransfer pricing

As of November 2026, WeTransfer's pricing page listed five plans in US dollars:

- **Free**: $0, for personal, non-commercial use. Up to 10 transfers or 3 GB in any 30 days, with links that last up to 3 days.
- **Starter**: $10 a month billed monthly. Up to 10 transfers or 300 GB in any 30 days, still with links that last up to 3 days.
- **Ultimate**: $25 a month billed monthly, or $19 a month billed yearly. Unlimited transfers, any expiry you choose, and passwords.
- **Teams**: $25 per user a month billed monthly, or $19 billed yearly, with at least 2 users, plus shared workspaces, admin tools and up to 5 TB of storage.
- **Enterprise**: a custom price.

Quickshare has no paid edition and no fee per user. You pay for the server and its disk, and the disk is your only storage limit.

### Folder links instead of transfers

WeTransfer sends a transfer: you pick files, and WeTransfer emails a download link to the recipient or gives you a link to share. You get a confirmation when they download.

Quickshare works the other way round. Your files live in folders on your server, and you share a folder. Anyone with its link, or its QR code, can open it and download the files without an account. Only folders can be shared, not single files, and people download files one at a time; there is no download of a whole folder as one zip. The Sharings tab lists every shared folder, and one click stops a share.

### Expiry, passwords and privacy

A WeTransfer link lasts up to 3 days on Free and Starter. Ultimate lets you set any expiry and add a password.

A Quickshare share has no expiry date and no password. It stays open until you stop it, so share only what is meant to be passed on, and stop shares you no longer need. In return, the files never leave your own server.

### Space, users and uploads

Quickshare gives each person you add their own home folder, a user or admin role, and a space and speed limit. Each user starts with 100 MB of space and a speed limit of 1 MB per second for uploads and downloads, and the admin raises both in Settings. You can upload hundreds of files at once, and re-upload a stopped file to carry on where it left off.

WeTransfer's free plan allows 3 GB in 30 days, Starter 300 GB, and Ultimate and Teams have no transfer cap. Teams adds shared workspaces for colleagues.

### Apps and phones

WeTransfer has a website plus iPhone and Android apps. Quickshare is a web app only: its page adapts to phone browsers, and a QR code makes a shared folder easy to open on a phone, but there is no phone app, no desktop sync and no file history or trash. Quickshare is still under active development, so later versions may change.
