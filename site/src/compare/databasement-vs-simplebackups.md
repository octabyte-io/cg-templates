---
app: databasement
vs: simplebackups
vsUrl: https://simplebackups.com
title: "Databasement vs SimpleBackups: price, features"
description: "Databasement vs SimpleBackups: Databasement is free, open source and self-hosted; SimpleBackups is a paid hosted service. Compare price, databases and restores."
lede: "Databasement or SimpleBackups comes down to cost and scope: Databasement is a free, open-source database backup app that runs on your own server with no job limit, while SimpleBackups is a hosted service with a free one-job plan and paid plans from $49 a month ($39 billed yearly). Databasement suits teams that only need database backups and restores. SimpleBackups suits teams that also want server, file and SaaS app backups, hourly schedules and included storage."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid edition; you pay only for the server and your storage"
    vs: "Free for 1 backup job; Lite $49, Plus $99 and Max $299 a month (20% less yearly)"
  - label: Hosting
    app: "On your own server"
    vs: "SimpleBackups' hosted service; an optional agent runs on your servers"
  - label: Source code
    app: "Open source, MIT"
    vs: "Proprietary"
  - label: Databases
    app: "MySQL, MariaDB, PostgreSQL, SQL Server, MongoDB, SQLite, Firebird, Redis and Valkey"
    vs: "MySQL, PostgreSQL, MongoDB and Redis, self-hosted or managed"
  - label: Schedules
    app: "Daily or weekly, with day-based or GFS retention"
    vs: "Daily on Free; up to every 12 hours, 1 hour or 5 minutes on paid plans"
  - label: Storage
    app: "Server disk, S3-compatible, Azure Blob, SMB, SFTP or FTP; none included"
    vs: "Your own S3, R2, B2 or server storage, or SimpleStorage (1 GB free, 50 GB on Lite)"
  - label: Other backups
    app: "Databases only"
    vs: "Servers, files, server snapshots, Git repositories and SaaS apps such as Notion and Linear"
  - label: Private databases
    app: "SSH tunnel or a remote agent with no inbound port"
    vs: "SSH or a headless agent inside your network"
chooseApp:
  - "You want no monthly plan and no limit on backup jobs or database size."
  - "You back up SQL Server, SQLite or Firebird, which Databasement covers alongside MySQL, PostgreSQL and MongoDB."
  - "You want the backup tool and its database passwords on your own server, with backups going straight to your disk or bucket."
  - "You need an open-source licence (MIT) you can read and audit."
  - "You want team workspaces and sign-in with Google, GitHub, GitLab or OpenID Connect without paying for seats."
chooseVs:
  - "You also need to back up server files, whole servers, Git repositories or SaaS apps such as Notion and Linear."
  - "You need backups more often than once a day: SimpleBackups runs them up to every hour on Plus and every 5 minutes on Max."
  - "You want storage included instead of bringing your own bucket."
  - "You want a managed service with support, anomaly detection and a disaster recovery dashboard instead of running a server yourself."
moving: "Databasement has no importer for SimpleBackups, so you set it up afresh. Create the admin account, add each database server and test the connection, using an SSH tunnel or the remote agent for databases that are not open to the internet. Add a storage volume, such as the S3 bucket SimpleBackups already writes to, then give each database a daily or weekly schedule and a retention policy, and add a notification channel for failures. Your SimpleBackups jobs, schedules and history do not carry over. Run a backup and a test restore before you cancel SimpleBackups, and keep your old backups until the new ones cover the period you need."
faq:
  - q: Is Databasement better than SimpleBackups?
    a: "Databasement is better than SimpleBackups for teams that want free, self-hosted database backups with no job limit, and for SQL Server, SQLite or Firebird. SimpleBackups is better for teams that also back up servers, files or SaaS apps, need hourly backups, or want a managed service with storage included."
  - q: Is Databasement free?
    a: "Yes. Databasement is free and open source under the MIT licence, with no paid edition and no limit on jobs, while SimpleBackups is free only for one backup job. To run Databasement you need Cloudgate and a server, which hosted Cloudgate can provide, plus storage for the backups."
  - q: How much does SimpleBackups cost compared with Databasement?
    a: "As of December 2026, SimpleBackups is free for 1 backup job and 1 GB of storage, then $49 a month for Lite, $99 for Plus and $299 for Max, or 20% less billed yearly. Databasement has no licence fee; you pay only for the server and storage it uses."
  - q: Can I import my SimpleBackups jobs into Databasement?
    a: "No. Databasement has no importer for SimpleBackups, so you add your database servers, storage and schedules again. You can point Databasement at the same S3 bucket, and you keep your old SimpleBackups backups until the new ones cover the period you need."
  - q: Does Databasement back up server files like SimpleBackups?
    a: "No. Databasement backs up databases only, while SimpleBackups also backs up server files, whole servers, Git repositories and SaaS apps. If you need file backups next to Databasement, use a separate file backup tool."
  - q: Can Databasement and SimpleBackups back up databases behind a firewall?
    a: "Yes, both can. Databasement connects through an SSH tunnel or a remote agent that connects out over HTTPS, and SimpleBackups connects over SSH or through a headless agent inside your network, so neither needs an open database port."
sources:
  - title: SimpleBackups pricing
    url: https://simplebackups.com/pricing
  - title: SimpleBackups database backups
    url: https://simplebackups.com/database-backup
  - title: SimpleBackups home page
    url: https://simplebackups.com/
  - title: Databasement on GitHub
    url: https://github.com/David-Crty/databasement
  - title: Databasement documentation
    url: https://david-crty.github.io/databasement/
---

### Databasement and SimpleBackups pricing

As of December 2026, SimpleBackups has five plans, priced in US dollars per month:

- **Basic**: free, with 1 backup job, daily backups, 1 GB of SimpleStorage, up to 30 kept copies and databases up to 1 GB.
- **Lite**: $49 a month, with 5 jobs, 50 GB of storage, backups up to every 12 hours and 5 team members.
- **Plus**: $99 a month, with 20 jobs, 200 GB of storage, backups up to every hour and 10 team members.
- **Max**: $299 a month, with 100 jobs, 1 TB of storage, backups up to every 5 minutes and unlimited team members.
- **Enterprise**: custom pricing, with SAML single sign-on.

Billed yearly, each paid plan costs 20% less ($39, $79 and $239 a month). Extra jobs cost $10 a month for each 5, and storage you bring yourself is never metered.

Databasement has no plans at all. It is free under the MIT licence, with no limit on databases, jobs or team members. Your cost is the server it runs on and the disk or bucket that holds the backups.

### Hosting and where backups go

SimpleBackups is a hosted service: you manage jobs in its web app, and it reaches your databases over SSH or through an agent you install. Backups go to its own SimpleStorage or to storage you connect, such as AWS S3, Cloudflare R2, Backblaze B2 or your own server.

Databasement runs on your own server, so the app, its schedules and your saved database passwords stay with you. Backups go to the server's disk, S3-compatible storage, Azure Blob Storage, a Samba share, or SFTP and FTP. It comes with no storage, so you bring your own, and you look after the server and keep its encryption key safe.

### Databases, schedules and restores

Both tools back up MySQL, PostgreSQL, MongoDB and Redis. Databasement adds MariaDB, Microsoft SQL Server, SQLite, Firebird and Valkey. It restores every engine except Redis and Valkey, to the same database or to another server, such as production onto staging, and can repeat a restore on a schedule.

SimpleBackups restores a backup in a few clicks to the original server, a new server or another provider, and gives you a restore command for the terminal. It encrypts every backup with AES-256; Databasement can compress backups with gzip or zstd, or encrypt them with AES-256.

Schedules differ most. Databasement runs daily or weekly backups with day-based or GFS retention, for example 7 daily, 4 weekly and 12 monthly copies. SimpleBackups runs daily backups on its free plan and more often on paid plans, down to every 5 minutes on Max.

### What SimpleBackups covers that Databasement does not

- **Servers and files.** SimpleBackups backs up file systems and takes whole server and volume snapshots. Databasement backs up databases only.
- **SaaS apps and Git.** SimpleBackups backs up Notion, Linear, Knack, GitHub, GitLab and Gitea.
- **Included storage.** Every SimpleBackups plan includes SimpleStorage.
- **Managed extras.** Paid plans add anomaly detection, a disaster recovery dashboard, storage replication and, on Max, white glove support.

Databasement has its own extras: a daily check that every backup file still exists, team workspaces with roles, sign-in with Google, GitHub, GitLab or OpenID Connect, a REST API and an MCP server.
