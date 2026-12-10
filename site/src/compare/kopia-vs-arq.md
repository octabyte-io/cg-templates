---
app: kopia
vs: arq
vsUrl: https://www.arqbackup.com/
title: "Kopia vs Arq: price, storage and features"
description: "Kopia vs Arq: Kopia is free, open source and runs on Linux too; Arq is a paid Mac and Windows app. Compare price, storage, encryption and restores."
lede: "Kopia or Arq comes down to cost and platforms: Kopia is free and open source on Windows, macOS and Linux, while Arq is a paid backup app for Mac and Windows. Both encrypt your files with a password only you hold and send them to storage you choose. Kopia suits people who want no licence fee, Linux support and a web console on their own server. Arq suits people who want a polished app, whole-drive backup in one click and paid support."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid edition; you pay for your server and storage"
    vs: "Arq 7 $59.99 per computer with one year of updates; Arq Premium $69.99 a year for 5 computers and 1 TB"
  - label: Hosting and storage
    app: "Your storage: a server disk or NAS, S3 or compatible, Backblaze B2, Google Cloud, Azure, SFTP, WebDAV or Rclone"
    vs: "Your storage: NAS, external disk, S3 or compatible, B2, Google Drive, Dropbox, OneDrive and more; or Arq's cloud on Premium"
  - label: Source code
    app: "Open source, Apache-2.0"
    vs: "Proprietary"
  - label: Computers
    app: "Windows, macOS and Linux, with the KopiaUI app or the command line"
    vs: "Mac and Windows"
  - label: Encryption
    app: "AES-256 or ChaCha20 before data leaves the computer, with your repository password"
    vs: "AES-256 before upload, with an encryption password that never leaves your computer"
  - label: What it backs up
    app: "Folders you choose, deduplicated and compressed"
    vs: "Folders you choose, your user data or all drives, from an APFS or VSS snapshot"
  - label: Retention
    app: "Keep latest, hourly, daily, weekly, monthly and yearly snapshots, set per folder, user, computer or globally"
    vs: "Keep everything, thin hourly to monthly records as they age, or cap the storage used"
  - label: Restore
    app: "Download files from any snapshot in the web console, or restore with KopiaUI or the command line"
    vs: "Restore from the app; Arq Premium adds web access to your files"
chooseApp:
  - "You want no licence fee or subscription: Kopia is free on every computer you back up."
  - "You need Linux, or a mix of Windows, macOS and Linux machines backing up the same way."
  - "You want a web console on your own server to see every snapshot and set retention policies in one place."
  - "You want open-source software (Apache-2.0) whose code anyone can read and audit."
  - "You want deduplication across computers that share one repository, so the same file is stored once."
chooseVs:
  - "You want a finished desktop app with a one-click option to back up all drives or all user data."
  - "You want consistent backups from APFS or VSS snapshots and email reports set up from the app."
  - "You want Arq Premium's built-in storage and web access to your files, with no storage account of your own."
  - "You want paid support by email from the company that makes the app, and a 90-day refund window."
  - "You back up Macs and want limits such as no backups on low data mode or cellular networks."
moving: "Kopia can't read Arq's backups, so keep Arq's backup set until Kopia has built up its own history. In the Kopia web console, choose your storage, such as the same S3 or Backblaze B2 account in a new bucket or folder, and set the repository password to the one Cloudgate generated. Then install KopiaUI on each computer, connect it to the same storage with that password, pick the folders Arq was backing up and set a schedule and retention policy similar to Arq's thinning rules. Arq's backup plans, exclude rules and email report settings do not carry over, so set them up again in Kopia. Keep the repository password somewhere safe: without it no one, Kopia included, can restore your files."
faq:
  - q: Is Kopia better than Arq?
    a: "Kopia is better than Arq for people who want free, open-source backups on Windows, macOS and Linux with a web console on their own server. Arq is better for Mac and Windows users who want a polished app, whole-drive backup in one click, email reports and paid support."
  - q: Is Kopia free?
    a: "Yes. Kopia is free and open source under the Apache 2.0 licence, with no paid edition, while Arq 7 costs $59.99 per computer. To run Kopia's server you need Cloudgate and a server, which hosted Cloudgate can provide, plus the storage your backups use."
  - q: How much does Arq cost compared with Kopia?
    a: "As of December 2026, Arq 7 costs $59.99 per computer, which you keep forever, with one year of updates; more years of updates cost $25 per computer a year. Arq Premium costs $69.99 a year for up to 5 computers with 1 TB of storage. Kopia has no licence fee; you pay only for your server and storage."
  - q: Can I import my Arq backups into Kopia?
    a: "No. Kopia cannot read or import Arq backups. Keep your Arq backups until Kopia has made its own snapshots of the same folders, then stop the Arq backup plan."
  - q: Does Arq run on Linux?
    a: "No. Arq is backup software for Mac and Windows. Kopia runs on Windows, macOS and Linux, so it is the option of the two for Linux computers and servers."
  - q: Do Kopia and Arq both encrypt backups?
    a: "Yes. Kopia and Arq both encrypt your files before they leave the computer, with a password that only you hold. If you lose that password, neither Kopia nor Arq can restore the backups."
sources:
  - title: Arq pricing
    url: https://www.arqbackup.com/pricing/
  - title: Arq 7 Pricing FAQ
    url: https://www.arqbackup.com/documentation/arq7/English.lproj/arq7Pricing.html
  - title: Arq 7 vs Arq Premium
    url: https://www.arqbackup.com/documentation/arq7/English.lproj/arq7ArqPremium.html
  - title: Creating a backup plan in Arq
    url: https://www.arqbackup.com/documentation/arq7/English.lproj/createBackupPlan.html
  - title: Arq storage locations
    url: https://www.arqbackup.com/documentation/arq7/English.lproj/storageLocations.html
  - title: Arq data format
    url: https://www.arqbackup.com/documentation/arq7/English.lproj/dataFormat.html
  - title: Kopia features
    url: https://kopia.io/docs/features/
  - title: Kopia installation
    url: https://kopia.io/docs/installation/
  - title: Kopia repository server
    url: https://kopia.io/docs/repository-server/
  - title: Kopia licence
    url: https://github.com/kopia/kopia/blob/master/LICENSE
---

### Kopia and Arq pricing

As of December 2026, Arq comes in two forms:

- **Arq 7**: $59.99 per computer. You keep the app forever, with one year of updates included. After that, updates cost $25 per computer a year ($40 for the family pack), and you can stop paying and keep the version you have. You bring your own storage. Buying for several computers gives a discount.
- **Arq Premium**: $69.99 a year for the Arq app on up to 5 computers, with 1 TB of Arq's cloud storage and web access to your files. Storage over 1 TB is billed monthly per GB.

Both come with a 30-day free trial. Prices are in US dollars.

Kopia has no licence fee and no paid edition. Your costs are the server that runs Kopia's web console and the storage your backups use, such as an S3 or Backblaze B2 bucket. With Arq 7 you also pay your storage provider; with Arq Premium the first 1 TB is included.

### Where Kopia and Arq store your backups

Both tools follow the same idea: you pick the storage and you hold the encryption password.

Kopia writes to a disk on the server or a NAS, Amazon S3 or any S3-compatible storage, Backblaze B2, Google Cloud Storage, Azure Blob Storage, an SFTP or WebDAV server, or other services through Rclone (experimental).

Arq writes to Amazon S3 and Glacier, Backblaze B2, Google Cloud Storage, Google Drive, Dropbox, OneDrive, SharePoint, pCloud, Storj, Wasabi, Minio and other S3-compatible services, SFTP, a network volume or an external disk. Arq Premium adds Arq's own cloud storage.

Both can use object locks on cloud storage so backups can't be deleted or changed for a set time.

### Kopia and Arq on Windows, macOS and Linux

Arq is a desktop app for Mac and Windows. It has no Linux version.

Kopia runs on Windows, macOS and Linux, with the free KopiaUI desktop app or the `kopia` command line. Cloudgate's template runs Kopia's server with a web console, where you choose the storage, browse every snapshot, download a single file and set retention policies. Several computers can back up to the same repository, and a file they share is stored once.

### Backups, retention and restores

Arq can back up all drives, your user data or folders you pick, with standard exclusions. It backs up from an APFS snapshot on macOS or a VSS snapshot on Windows, so files are saved as of one moment. It can send email reports, pause on battery power, run scripts before and after a backup and, on a Mac, skip backups on cellular or low data mode networks.

Kopia backs up the folders you choose, uploading only what changed and compressing the data. Its policies set the schedule, ignore rules, compression and how many latest, hourly, daily, weekly, monthly and yearly snapshots to keep.

Arq keeps every backup record by default, and can thin them as they age or delete the oldest to stay under a storage limit.

### What Arq has that Kopia lacks

- **A polished app.** Arq's setup walks you through one backup plan; with Kopia you set up storage, folders and policies yourself.
- **Whole-drive backup in one click.** Kopia backs up the folders you choose.
- **Built-in storage and web access.** Arq Premium includes storage and lets you get files from a browser without your own server.
- **Paid support.** Arq offers email support from its makers; Kopia relies on its open-source community.
