---
app: databasus
vs: simplebackups
vsUrl: https://simplebackups.com
title: "Databasus vs SimpleBackups: price, features"
description: "Databasus vs SimpleBackups: Databasus is free, open source and self-hosted; SimpleBackups is a paid hosted service. Compare price, PostgreSQL backups, storage."
lede: "Databasus or SimpleBackups comes down to cost and scope: Databasus is a free, open-source backup app that runs on your own server with no job limit, while SimpleBackups is a hosted service with a free one-job plan and paid plans from $49 a month ($39 billed yearly). Databasus suits teams that run PostgreSQL and want encrypted backups with point-in-time recovery. SimpleBackups suits teams that also back up servers and SaaS apps and want storage included."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid edition; you pay only for the server and your storage"
    vs: "Free for 1 backup job; Lite $49, Plus $99 and Max $299 a month (20% less yearly)"
  - label: Hosting
    app: "On your own server"
    vs: "SimpleBackups' hosted service; an optional agent runs on your servers"
  - label: Source code
    app: "Open source, Apache-2.0"
    vs: "Proprietary"
  - label: Databases
    app: "PostgreSQL 12 to 19, MySQL, MariaDB, MongoDB and SQLite, plus files and folders"
    vs: "MySQL, PostgreSQL, MongoDB and Redis, self-hosted or managed"
  - label: PostgreSQL recovery
    app: "Full, incremental and WAL backups with point-in-time recovery on PostgreSQL 17 and newer"
    vs: "Scheduled backups you restore in a few clicks or from the terminal"
  - label: Schedules
    app: "Hourly, daily, weekly, monthly or cron, on every database"
    vs: "Daily on Free; up to every 12 hours, 1 hour or 5 minutes on paid plans"
  - label: Storage
    app: "Server disk, S3-compatible, Azure Blob, NAS, FTP or SFTP; several at once; none included"
    vs: "Your own S3, R2, B2 or server storage, or SimpleStorage (1 GB free, 50 GB on Lite)"
  - label: Other backups
    app: "Files and folders next to a database; no whole servers or SaaS apps"
    vs: "Servers, files, server snapshots, Git repositories and SaaS apps such as Notion and Linear"
chooseApp:
  - "You want no monthly plan and no limit on backup jobs or database size."
  - "You run PostgreSQL and want incremental backups and point-in-time recovery, which Databasus offers on PostgreSQL 17 and newer."
  - "You want hourly or cron schedules without paying for a higher plan."
  - "You want the backup tool, its database passwords and the encryption key on your own server, with backups going straight to your disk or bucket."
  - "You need an open-source licence (Apache-2.0) you can read and audit."
chooseVs:
  - "You also need to back up whole servers, server snapshots, Git repositories or SaaS apps such as Notion and Linear."
  - "You back up Redis, which Databasus does not support."
  - "You want storage included instead of bringing your own bucket."
  - "You want a managed service with support, anomaly detection and a disaster recovery dashboard instead of running a server yourself."
moving: "Databasus has no importer for SimpleBackups, so you set it up afresh. Open Databasus and sign up: the first account administers the server. Download the master key it offers and keep it off the server, because without it no backup can be decrypted. Add a storage, such as the S3 bucket SimpleBackups already writes to, then add each database, through an SSH tunnel if it is not open to the internet, and set its schedule, retention and failure alerts. Your SimpleBackups jobs, schedules and history do not carry over. Run a backup and a test restore before you cancel SimpleBackups, and keep your old backups until the new ones cover the period you need."
faq:
  - q: Is Databasus better than SimpleBackups?
    a: "Databasus is better than SimpleBackups for teams that want free, self-hosted database backups with no job limit, and for PostgreSQL point-in-time recovery. SimpleBackups is better for teams that also back up servers or SaaS apps, need Redis backups, or want a managed service with storage included."
  - q: Is Databasus free?
    a: "Yes. Databasus is free and open source under the Apache 2.0 licence, with no paid edition and no limit on databases or backups, while SimpleBackups is free only for one backup job. To run Databasus you need Cloudgate and a server, which hosted Cloudgate can provide, plus storage for the backups."
  - q: How much does SimpleBackups cost compared with Databasus?
    a: "As of December 2026, SimpleBackups is free for 1 backup job and 1 GB of storage, then $49 a month for Lite, $99 for Plus and $299 for Max, or 20% less billed yearly. Databasus has no licence fee; you pay only for the server and storage it uses."
  - q: Can I import my SimpleBackups jobs into Databasus?
    a: "No. Databasus has no importer for SimpleBackups, so you add your databases, storage and schedules again. You can point Databasus at the same S3 bucket, and you keep your old SimpleBackups backups until the new ones cover the period you need."
  - q: Does Databasus support point-in-time recovery for PostgreSQL?
    a: "Yes, on PostgreSQL 17 and newer. Databasus takes full and incremental backups and streams WAL, so you can restore to a moment between scheduled backups; older PostgreSQL versions get regular dump backups. SimpleBackups runs scheduled backups, as often as every 5 minutes on its Max plan."
  - q: Is Databasus the same as Postgresus?
    a: "Yes. Databasus is the new name of Postgresus, renamed in December 2025 when it grew beyond PostgreSQL to MySQL, MariaDB, MongoDB and SQLite. It is the same project from the same maintainer, and the same free alternative to SimpleBackups."
sources:
  - title: SimpleBackups pricing
    url: https://simplebackups.com/pricing
  - title: SimpleBackups database backups
    url: https://simplebackups.com/database-backup
  - title: SimpleBackups home page
    url: https://simplebackups.com/
  - title: Databasus home page
    url: https://databasus.com/
  - title: Databasus on GitHub
    url: https://github.com/databasus/databasus
  - title: Databasus storages
    url: https://databasus.com/storages
  - title: Databasus security
    url: https://databasus.com/security
  - title: Databasus restore verification
    url: https://databasus.com/restore-verification
---

### Databasus and SimpleBackups pricing

As of December 2026, SimpleBackups has five plans, priced in US dollars per month:

- **Basic**: free, with 1 backup job, daily backups, 1 GB of SimpleStorage and databases up to 1 GB.
- **Lite**: $49 a month, with 5 jobs, 50 GB of storage, backups up to every 12 hours and 5 team members.
- **Plus**: $99 a month, with 20 jobs, 200 GB of storage, backups up to every hour and 10 team members.
- **Max**: $299 a month, with 100 jobs, 1 TB of storage, backups up to every 5 minutes and unlimited team members.
- **Enterprise**: custom pricing, with SAML single sign-on.

Billed yearly, each paid plan costs 20% less ($39, $79 and $239 a month).

Databasus has no plans at all. It is free under the Apache 2.0 licence, with no limit on databases, backups or team members. Your cost is the server it runs on and the disk or bucket that holds the backups.

### Hosting and where backups go

SimpleBackups is a hosted service: you manage jobs in its web app, and it reaches your databases over SSH or through an agent you install. Backups go to its own SimpleStorage or to storage you connect, such as AWS S3, Cloudflare R2, Backblaze B2 or your own server.

Databasus runs on your own server, so the app, its schedules and your saved database passwords stay with you. Backups go to the server's disk, Amazon S3 or compatible storage such as Cloudflare R2, Azure Blob Storage, a NAS, or FTP and SFTP, and one database can send them to several places at once. It comes with no storage, so you bring your own, and you look after the server and keep its master key safe.

### PostgreSQL backups and restores

Databasus is built around PostgreSQL. It backs up PostgreSQL 12 to 19 with regular dumps, and on PostgreSQL 17 and newer it adds full and incremental backups with WAL streaming, so you can recover to a point in time between backups. It also backs up MySQL, MariaDB, MongoDB and SQLite, and files and folders next to a database. It can test a backup by restoring it into a throwaway container and reporting row counts for each table.

SimpleBackups backs up MySQL, PostgreSQL, MongoDB and Redis, and restores a backup in a few clicks to the original server, a new server or another provider, or with a command in the terminal.

Both encrypt backups. Databasus encrypts each backup with AES-256-GCM using a key derived from its master key, connects with a read-only database user by default, and offers two-step sign-in. SimpleBackups encrypts every backup with AES-256.

### Schedules, retention and alerts

Databasus runs backups hourly, daily, weekly, monthly or on a cron schedule on every database, and keeps them for a set time, a set number, or as daily, weekly and monthly (GFS) copies. It alerts you by email, Telegram, Slack, Discord, Microsoft Teams or webhook.

SimpleBackups runs daily backups on its free plan and more often on paid plans, down to every 5 minutes on Max. Its free plan sends alerts by email and webhook, and paid plans add every notification channel and anomaly detection.

### What SimpleBackups covers that Databasus does not

- **Servers and SaaS apps.** SimpleBackups takes whole server and volume snapshots and backs up Notion, Linear, Knack, GitHub, GitLab and Gitea. Databasus backs up databases and the files next to them.
- **Redis.** SimpleBackups backs up Redis; Databasus does not.
- **Included storage.** Every SimpleBackups plan includes SimpleStorage.
- **Managed extras.** Paid plans add a disaster recovery dashboard, storage replication and, on Max, white glove support.

Databasus has its own extras: workspaces with viewer, member, admin and owner roles, audit logs, and a backup of its own settings to the same storage.
