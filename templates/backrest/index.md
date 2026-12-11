---
tagline: A web dashboard for restic backups, with schedules and restores.
category: files-photos
alternativeTo: [backblaze-computer-backup, crashplan, arq]
ease: some-setup
easeNote: You create the admin account, then add the storage that holds your restic backups as a repository.
license: GPL-3.0-only
goodFor: Small teams that want restic backups on storage they choose, checked and restored from one web page
features:
  - title: See every backup at a glance
    text: A dashboard shows each backup plan, when it last ran, when it runs next and any that failed.
  - title: Store backups where you like
    text: Use Amazon S3 or compatible storage, Backblaze B2, Azure, Google Cloud, SFTP or any rclone remote.
  - title: Get a file back from any day
    text: Browse each snapshot folder by folder and download the files you need.
  - title: Keep only the copies you need
    text: Keep, for example, 14 daily, 8 weekly and 12 monthly snapshots, and older ones are removed.
  - title: Check backups on a schedule
    text: Backrest verifies your backups and frees unused space on the schedules you set.
  - title: Hear when something goes wrong
    text: Send backup alerts to Slack, Discord, Gotify or Healthchecks.io, or to email through Shoutrrr.
  - title: Keep your existing restic backups
    text: Connect a restic repository you already have and its snapshots appear, ready to browse.
switching:
  gain:
    - No subscription per computer; you pay only for your server and storage
    - You pick the storage, and can store backups in a Backblaze B2 bucket if you like
    - Only you hold the repository password that encrypts the backups
    - Backups use restic's open format, which the restic command line can also read
  different:
    - You set up the storage, folders, schedules and retention yourself
    - Each computer needs its own Backrest or restic to send its backups
    - Lose the repository password and the backups cannot be read
    - It backs up files and folders, not a full image of a computer, and has no phone app
faq:
  - q: Is Backrest free?
    a: Yes, Backrest is free and open source under the GPL 3.0 licence, with no paid edition. You pay only for your server and for the storage your backups use, such as an S3 or Backblaze B2 bucket.
  - q: Is Backrest a good alternative to Backblaze or CrashPlan?
    a: Yes, if you want restic's encrypted backups on storage you pick, managed from a web page, with no fee per computer. Backrest is a web interface for restic, so you can still keep backups in a Backblaze B2 bucket. Unlike Backblaze's or CrashPlan's computer backup, you set up the storage, folders, schedule and retention yourself.
  - q: How do I sign in to Backrest the first time?
    a: The first person to open Backrest's web address names the instance and creates the admin username and password, so open it right after Cloudgate installs it. The instance name tags every backup and cannot be changed later.
  - q: What can Backrest back up when Cloudgate runs it?
    a: Backrest backs up the folders it can see on its own server, and in Cloudgate those are only its own storage, not your other apps or your computers. Use it as the place to connect restic repositories, check and tidy them on a schedule, and browse or download any file; each computer sends its own backups with the free Backrest app for Windows, macOS and Linux, or with restic.
  - q: Can I bring my backups from Backblaze, CrashPlan or Arq into Backrest?
    a: No, Backrest reads only restic backups, so it can't import from Backblaze, CrashPlan or Arq. Existing restic repositories do work, and their snapshots show up after you add them. Keep your old service until Backrest's plans have built up their own history.
  - q: What happens if I lose the restic repository password?
    a: Your backups cannot be restored without it, because restic encrypts everything with that password and keeps no copy it can recover. Keep the repository password, and the storage keys you entered, in your password manager.
  - q: How do I back up self-hosted Backrest?
    a: "Back up the backrest-config volume, which holds your settings, users, repository passwords and storage keys, and the backrest-data volume with the backup history; backrest-repos holds the backups themselves if you keep a repository on the server's disk. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/dashboard.webp
    alt: "The Backrest dashboard for a bakery, with a banner saying Everything's backed up, last backup just now, next in 10 hours, and two plan cards: Bakery Files, backed up daily at 02:00 and keeping 14 daily, 8 weekly and 12 monthly snapshots, and Bakery Website, backed up on Mondays and keeping the last 10, each with a 30-day history strip, followed by a list of recent completed backups and their sizes"
    caption: "The dashboard shows every backup plan, when it last ran and when it runs next."
  - src: screenshots/snapshot-details.webp
    alt: "The bakery-files plan in Backrest, with its backups listed by month and day, including one scheduled for 02:00 tomorrow, and the selected snapshot's details: its ID, host, tags, the recipes and invoices folders it covers, and how many files were added, changed or unchanged"
    caption: "Each plan lists its backups by date, with what every snapshot contains."
  - src: screenshots/snapshot-browser.webp
    alt: "Backrest's Snapshot Browser opened on a bakery's backup, showing the harbor-bakery folder with invoices and recipes, and recipe files such as cinnamon-buns.txt, croissants.txt and sourdough.txt with their sizes and a menu beside each to restore or download it"
    caption: "Browse a snapshot folder by folder and download the file you need."
  - src: screenshots/add-repository.webp
    alt: "The Add Restic Repository dialog in Backrest, with a repo name, Auto Unlock and Shared switches, a Repository URI field whose help lists a local path, S3 and SFTP, a password field, sections for scheduling, hooks and advanced options, and Test Configuration and Submit buttons"
    caption: "Add the storage where your backups live, or connect a restic repository you already have."
---

Self-hosted Backrest is a free, open-source web interface and scheduler for restic backups, an alternative to paid backup services such as Backblaze, CrashPlan and Arq. restic keeps encrypted snapshots of your files and uploads only what changed; Backrest puts it all on one web page, so you never need the command line.

You add the storage your backups live in, such as Amazon S3, Backblaze B2, Azure, Google Cloud or an SFTP server, then set backup plans with a schedule and how many daily, weekly and monthly copies to keep. Backrest checks the backups and frees unused space on a schedule, alerts Slack, Discord or Healthchecks.io when a backup fails, and lets you browse any snapshot and download a single file. A bakery, for example, could keep two weeks of daily copies of its recipes and invoices and a year of monthly ones, and get last Tuesday's price list back in a minute.

Your computers back themselves up with the free Backrest app for Windows, macOS and Linux, or with restic. Add the same storage here and their snapshots appear, ready to browse.

Cloudgate installs Backrest on a server Cloudgate provides or one you connect and gives it a secure web address. The first person to open it creates the admin account, so open it right after setup.
