---
app: backrest
vs: backblaze-computer-backup
vsUrl: https://www.backblaze.com/cloud-backup
title: "Backrest vs Backblaze: price, storage, restores"
description: "Backrest vs Backblaze Computer Backup: free, open-source restic backups to storage you pick, or $99 a year per computer. Compare cost, setup and restores."
lede: "Backrest or Backblaze Computer Backup comes down to control against convenience: Backrest is free, open-source and sends encrypted restic backups to storage you choose, while Backblaze is $99 a year per computer for unlimited backup to its own cloud. Backrest suits people who want to pick the folders, schedule and storage, including Linux machines. Backblaze suits Mac and Windows users who want backup that runs by itself with nothing to set up."
checked: 2026-12
glance:
  - label: Price
    app: "Free; you pay for your server and for the storage your backups use"
    vs: "Personal Backup $99 a year per computer; Business Backup $99 a year per computer"
  - label: Hosting
    app: "Runs on your own server or computer; backups go to storage you choose"
    vs: "Backblaze's cloud only"
  - label: Source code
    app: "Open source, GPL-3.0"
    vs: "Proprietary"
  - label: Computers it backs up
    app: "Windows, macOS, Linux and FreeBSD, each running its own Backrest or restic"
    vs: "Mac and Windows, with a Backblaze app on each computer"
  - label: What gets backed up
    app: "Only the folders you add to a plan"
    vs: "Your files by default, minus the operating system, apps and some file types; attached external drives too"
  - label: Storage
    app: "Disk, Amazon S3 and compatible, Backblaze B2, Azure, Google Cloud, SFTP or any rclone remote"
    vs: "Unlimited data in Backblaze's cloud"
  - label: How long copies are kept
    app: "Your own rules, for example 14 daily, 8 weekly and 12 monthly snapshots"
    vs: "1 year of version history included; keeping versions forever costs extra"
  - label: Restores
    app: "Browse any snapshot in the web page and download or restore files"
    vs: "Web download, a USB hard drive by mail, and iPhone and Android apps"
chooseApp:
  - "You want no per-computer fee: Backrest is free, and you pay only for the server and storage."
  - "You want to choose where backups live, such as a Backblaze B2 bucket, Amazon S3 or an SFTP server, and hold the only password."
  - "You need to back up Linux machines, which Backrest and restic run on."
  - "You want your own schedules and rules for how many daily, weekly and monthly copies to keep."
  - "You want an open backup format: Backrest's backups are restic repositories that the restic command line can also read."
chooseVs:
  - "You want backup that starts by itself and finds your files without choosing folders or storage."
  - "You have one or two Mac or Windows computers with a lot of data: Backblaze charges per computer, not per terabyte."
  - "You want a USB hard drive of your files mailed to you after a big loss."
  - "You want phone apps to browse and download your backed-up files."
  - "You don't want to run a server, set up storage or look after a repository password."
moving: "Backrest can't read or import Backblaze Computer Backup's backups, so keep your Backblaze subscription until Backrest has a few weeks of snapshots. Open Backrest's web address and create the admin account, then add your storage, such as a Backblaze B2 bucket, as a restic repository with a password you keep safe. In Cloudgate, Backrest can back up only its own storage, not your computers, so install the free Backrest app for Windows, macOS or Linux on each computer, add the same repository and make a plan with the folders, a schedule and how many daily, weekly and monthly copies to keep. Their snapshots then show up in the Cloudgate copy, ready to browse. Unlike Backblaze, Backrest backs up only what you add, so check that your documents, photos and other important folders are on the list."
faq:
  - q: Is Backrest better than Backblaze Computer Backup?
    a: "Backrest is better than Backblaze Computer Backup if you want free backups to storage you choose, your own schedules and retention rules, and Linux support. Backblaze Computer Backup is better if you want unlimited backup of a Mac or Windows computer that runs by itself, with mailed drive restores and phone apps."
  - q: Is Backrest free?
    a: "Yes. Backrest is free and open source under the GPL-3.0 licence, with no paid edition, while Backblaze Computer Backup costs $99 a year per computer. With Backrest you pay for the storage your backups use. To run Backrest you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: Can I store Backrest backups in Backblaze?
    a: "Yes. Backrest can keep its restic backups in a Backblaze B2 bucket, which Backblaze prices at $6.95 per TB a month as of December 2026, with the first 10 GB free. That is a different service from Backblaze Computer Backup, which has its own app and per-computer price."
  - q: Can I import my Backblaze Computer Backup files into Backrest?
    a: "No. Backrest reads only restic repositories, so it can't import Backblaze Computer Backup's backups. Keep your Backblaze subscription until Backrest has built up its own history, then download anything you still need from Backblaze."
  - q: Can Backrest in Cloudgate back up my laptop?
    a: "Not directly. Backrest in Cloudgate backs up only its own storage. As with Backblaze Computer Backup, which needs its app on each computer, every laptop or desktop runs its own free Backrest, or restic, writing to the same repository, and the Cloudgate copy lets you browse and restore every snapshot from one web page."
  - q: What if I lose my Backrest or Backblaze password?
    a: "With Backrest, losing the restic repository password means the backups can't be restored. Backblaze Computer Backup is the same only if you set its optional private encryption key: Backblaze says it cannot help you if you forget it."
sources:
  - title: Backblaze Computer Backup pricing
    url: https://www.backblaze.com/cloud-backup/pricing
  - title: What Backblaze backs up
    url: https://www.backblaze.com/cloud-backup/features/what-gets-backed-up
  - title: Backblaze restore options
    url: https://www.backblaze.com/cloud-backup/features/restore
  - title: Backblaze external hard drives
    url: https://www.backblaze.com/computer-backup/docs/external-hard-drives
  - title: Backblaze mobile app
    url: https://www.backblaze.com/computer-backup/docs/backblaze-mobile-app
  - title: Backblaze security settings (Mac)
    url: https://www.backblaze.com/computer-backup/docs/configure-security-settings-mac
  - title: Backblaze B2 Cloud Storage pricing
    url: https://www.backblaze.com/cloud-storage/pricing
  - title: Backrest on GitHub
    url: https://github.com/garethgeorge/backrest
  - title: Backrest getting started
    url: https://garethgeorge.github.io/backrest/introduction/getting-started
  - title: Backrest restoring files
    url: https://garethgeorge.github.io/backrest/introduction/restore-files
---

### Backrest and Backblaze pricing

As of December 2026, Backblaze's pricing page shows:

- **Personal Backup**: $99 a year per computer, with unlimited data and 1 year of version history. A two-year plan is also offered.
- **Business Backup**: $99 a year per computer, with no limit on the number of computers and central billing.
- **Enterprise Control**: priced by quote.
- **Forever version history**: available for an added fee.

Backrest has no licence fee and no paid edition. Your costs are the server it runs on and the storage that holds the backups. If you use Backblaze B2, Backblaze charges $6.95 per TB a month, with the first 10 GB free, so the bill grows with how much you keep rather than with how many computers you back up.

### What gets backed up: automatic or your own plan

Backblaze Computer Backup is built to need no choices. Its app finds your photos, music, documents and other files by itself and keeps looking for new and changed files. It leaves out the operating system, application folders and some file types, and backs up external drives that are plugged in at least once every 30 days.

Backrest backs up only what you put in a plan. For each plan you pick the folders, exclude patterns, a schedule (an interval or a cron time) and how many copies to keep. It also checks the repository and frees unused space on schedules you set, and can alert Slack, Discord, Gotify or Healthchecks.io when a backup fails. More setup, more control.

### Where backups live and who holds the key

Backblaze stores everything in its own cloud and encrypts it in transit and at rest. You can add an optional private encryption key; without it, Backblaze says, the backup can't be viewed or restored.

Backrest is a web interface for restic, which encrypts every backup with your repository password before it leaves the computer. You choose the storage: a disk, Amazon S3 or compatible storage, Backblaze B2, Azure, Google Cloud, SFTP or any rclone remote. The backups are standard restic repositories, so the restic command line can read them without Backrest.

### Computers, phones and Cloudgate

Backblaze Computer Backup runs on Mac and Windows. Its iPhone and Android apps browse and download backed-up files but don't back up the phone.

Backrest runs on Windows, macOS, Linux, FreeBSD and Docker, and has no phone app. In Cloudgate, Backrest backs up only its own storage, not your other apps or your computers. Each computer runs its own Backrest or restic and writes to the same repository, and the Cloudgate copy becomes the place to browse every snapshot, check the repository on a schedule and get files back.

### Restoring files from Backrest and Backblaze

Backblaze offers free web downloads of one file or all of them, and a USB hard drive of up to 8 TB by mail for $279, refunded if you send the drive back within 30 days.

Backrest shows each plan's backups by date. Open a snapshot, browse it folder by folder and download a file or restore it to a path. Browsing snapshots on remote storage can be slow, and there is no mailed drive: a large restore comes down over your connection.
