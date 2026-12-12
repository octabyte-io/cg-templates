---
tagline: Self-hosted, encrypted PostgreSQL backups on a schedule you choose.
category: developer-tools
alternativeTo: [simplebackups, snapshooter]
ease: some-setup
easeNote: You sign up as the admin, download the master key, then add a database, choose where backups go and set a schedule.
license: Apache-2.0
goodFor: Developers and small teams who want scheduled, encrypted PostgreSQL backups from a web app
features:
  - title: Back up your databases on a schedule
    text: Hourly, daily, weekly, monthly or a custom schedule, at the time you pick.
  - title: Go deep on PostgreSQL
    text: Backs up PostgreSQL 12 to 19, with full, incremental and continuous backups for point-in-time recovery on PostgreSQL 17 and newer.
  - title: Cover your other databases too
    text: Also backs up MySQL, MariaDB, MongoDB and SQLite, plus files and folders, and works with Neon and Supabase.
  - title: Keep backups where you choose
    text: Store them on the server's disk, in Amazon S3 or compatible storage such as Cloudflare R2, Azure Blob Storage, a NAS, or over FTP or SFTP.
  - title: Keep the right copies
    text: Keep backups for a set time, a set number, or as daily, weekly and monthly copies, with a size limit if you want one.
  - title: Lock every backup
    text: Every backup is encrypted with AES-256-GCM, and Databasus connects with a read-only database user by default.
  - title: Hear when something fails
    text: Get an alert by email, Telegram, Slack, Discord, Microsoft Teams, Mattermost or webhook.
  - title: Work as a team
    text: Workspaces with viewer, member, admin and owner roles, an audit log and two-step sign-in.
switching:
  gain:
    - No monthly plan and no limit on databases, schedules or backups
    - Backups go straight to your own disk or bucket, encrypted
    - Point-in-time recovery for PostgreSQL 17 and newer
    - Several storage places for the same database
  different:
    - It backs up databases and files, not whole servers or SaaS apps
    - There is no SQL Server, Oracle or Redis support
    - You provide the storage and keep the master key safe yourself
    - There is no import of jobs from another backup service, so you add databases and schedules again
faq:
  - q: Is Databasus free?
    a: Yes, Databasus is free and open source under the Apache 2.0 licence, with no paid edition and no limit on databases or backups. You pay only for your server and for the storage your backups use, such as an S3 bucket.
  - q: Is Databasus the same as Postgresus?
    a: Yes, Databasus is the new name of Postgresus, renamed in December 2025 when it grew beyond PostgreSQL. It is the same project from the same maintainer, now also backing up MySQL, MariaDB, MongoDB and SQLite.
  - q: Is Databasus a good alternative to SimpleBackups?
    a: Yes, if you mainly run PostgreSQL and want scheduled, encrypted backups without a monthly plan. Like SimpleBackups, it sends database backups to storage you choose and alerts you on failure; unlike it, Databasus runs on your own server, adds point-in-time recovery for PostgreSQL 17 and newer, but does not back up whole servers and comes with no storage of its own.
  - q: Which databases can Databasus back up?
    a: "Databasus backs up PostgreSQL 12 to 19, MySQL 5.7 to 9, MariaDB 5.5 to 13, MongoDB 4.2 to 9 and SQLite 3, including managed PostgreSQL such as Neon and Supabase, plus files and folders. Full, incremental and point-in-time backups need PostgreSQL 17 or newer; older versions get regular dump backups."
  - q: How do I sign in to Databasus the first time?
    a: "Open your Databasus web address straight after installing and sign up; the first account becomes the admin, and there is no default password. Databasus then asks you to download its master key. Keep it somewhere off the server, because without it no backup can be decrypted."
  - q: Where does Databasus keep backups, and are they encrypted?
    a: Databasus keeps backups on the server's own disk or in storage you add, such as Amazon S3, Cloudflare R2, Azure Blob Storage, a NAS, FTP or SFTP. Every backup is encrypted with AES-256-GCM using the master key, and Databasus also backs up its own settings to the same storage.
  - q: How do I back up self-hosted Databasus?
    a: "Back up its one volume, databasus-data, which holds its settings, any backups kept on local disk and the master key file, secret.key; keep a separate copy of the master key too. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/dashboard.webp
    alt: "The Databasus dashboard in light mode, with a list of three databases stored on local disk and S3, a grid of health checks with a few failures, a Make backup right now button and a table of daily backups with their status, size of about 5 GB and duration of about 2 minutes"
    caption: "The dashboard: your databases, their health checks and every backup with its size and status."
    credit: { text: "Databasus · Apache-2.0", url: "https://github.com/databasus/databasus/blob/v3.79.0/assets/dashboard.svg" }
  - src: screenshots/dashboard-dark.webp
    alt: "The same Databasus dashboard in dark mode, listing databases, health checks and recent backups"
    caption: "The same dashboard in the dark theme."
    credit: { text: "Databasus · Apache-2.0", url: "https://github.com/databasus/databasus/blob/v3.79.0/assets/dashboard-dark.svg" }
---

Databasus is a free, open-source, self-hosted PostgreSQL backup tool that replaces paid services such as SimpleBackups and SnapShooter. Formerly called Postgresus, it backs up PostgreSQL, MySQL, MariaDB, MongoDB and SQLite databases on a schedule from a web app, encrypts every backup and tells you when one fails.

You add each database once, choose where its backups go and how many to keep, and Databasus does the rest. A small online shop, for example, could back up its PostgreSQL database every night to an S3 bucket, keep seven daily, four weekly and twelve monthly copies, and get a Telegram message if a night's backup fails. On PostgreSQL 17 and newer it can also keep continuous backups, so you can go back to a moment between nightly copies.

Backups can go to the server's disk, Amazon S3 or compatible storage such as a self-hosted [Garage](/templates/garage/) on another server, Azure Blob Storage, a NAS, or FTP and SFTP. If you need SQL Server or Redis backups, [Databasement](/templates/databasement/) covers those, and the [backup and restore guide](/guides/backup-and-restore/) explains backing up the app itself.

Cloudgate installs Databasus on a server Cloudgate provides or one you connect and gives it a secure web address. Open it straight away to create the admin account, then download the master key and keep it safe.
