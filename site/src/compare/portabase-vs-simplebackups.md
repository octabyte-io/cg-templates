---
app: portabase
vs: simplebackups
vsUrl: https://simplebackups.com
title: "Portabase vs SimpleBackups: price, features"
description: "Portabase vs SimpleBackups: Portabase is free, open source and self-hosted; SimpleBackups is a paid hosted service. Compare price, databases and storage."
lede: "Portabase or SimpleBackups comes down to cost and control: Portabase is a free, open-source backup app that runs on your own server with no job limit, while SimpleBackups is a hosted service with a free one-job plan and paid plans from $49 a month ($39 billed yearly). Portabase suits teams backing up databases, Docker volumes and folders on several servers. SimpleBackups suits teams that also want SaaS app backups, server snapshots, included storage and a managed service."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid edition; you pay only for the server and your storage"
    vs: "Free for 1 backup job; Lite $49, Plus $99 and Max $299 a month (20% less yearly)"
  - label: Hosting
    app: "Dashboard on your own server, with a small agent on each server that holds data"
    vs: "SimpleBackups' hosted service; an optional agent runs on your servers"
  - label: Source code
    app: "Open source, Apache-2.0"
    vs: "Proprietary"
  - label: Databases
    app: "PostgreSQL, MySQL, MariaDB, MongoDB, SQLite, SQL Server, Firebird, Redis and Valkey"
    vs: "MySQL, PostgreSQL, MongoDB and Redis, self-hosted or managed"
  - label: Schedules
    app: "A cron schedule per database, such as nightly or every 6 hours, or manual"
    vs: "Daily on Free; up to every 12 hours, 1 hour or 5 minutes on paid plans"
  - label: Storage
    app: "Server disk, S3-compatible, Google Drive, Azure, Google Cloud, SFTP, WebDAV, FTP or SMB; none included"
    vs: "Your own S3, R2, B2 or server storage, or SimpleStorage (1 GB free, 50 GB on Lite)"
  - label: Other backups
    app: "Docker volumes and folders of files"
    vs: "Servers, files, server snapshots, Git repositories and SaaS apps such as Notion and Linear"
  - label: Private databases
    app: "The agent reaches out to the dashboard, so no database port is opened"
    vs: "SSH or a headless agent inside your network"
chooseApp:
  - "You want no monthly plan and no limit on backup jobs, databases or servers."
  - "You back up MariaDB, SQL Server, SQLite, Firebird or Valkey, which Portabase covers alongside MySQL, PostgreSQL, MongoDB and Redis."
  - "You want the backup tool and its database passwords on your own server, with backups going straight to your disk or bucket, or to several places at once."
  - "You need an open-source licence (Apache-2.0) you can read and audit."
  - "You want organisations, projects and roles, and sign-in with Google, GitHub or your own OpenID Connect provider, without paying for seats."
chooseVs:
  - "You need to back up SaaS apps such as Notion and Linear, Git repositories, or whole server and volume snapshots."
  - "You want storage included instead of bringing your own bucket."
  - "You don't want to install an agent on each database server: SimpleBackups can also connect over SSH."
  - "You want a managed service with support, anomaly detection and a disaster recovery dashboard instead of running a server yourself."
moving: "Portabase has no importer for SimpleBackups, so you set it up afresh. Sign in, follow Portabase's setup steps to add a storage place, such as the S3 bucket SimpleBackups already writes to, and an alert channel for failures. Then create an agent, install it on each server that holds databases with the key the dashboard shows, and give each database a cron schedule and a retention policy. Add the Docker volumes or folders you backed up with SimpleBackups. Your SimpleBackups jobs, schedules and history do not carry over, but Portabase can import an outside backup file (.dump, .enc or .tar.gz) into a database. Run a backup and a test restore before you cancel SimpleBackups, and keep your old backups until the new ones cover the period you need."
faq:
  - q: Is Portabase better than SimpleBackups?
    a: "Portabase is better than SimpleBackups for teams that want free, self-hosted backups of databases, Docker volumes and folders on several servers, with no job limit. SimpleBackups is better for teams that also back up SaaS apps or Git repositories, want storage included, or want a managed service instead of running a server."
  - q: Is Portabase free?
    a: "Yes. Portabase is free and open source under the Apache 2.0 licence, with no paid edition and no limit on databases, servers or backups, while SimpleBackups is free only for one backup job. To run Portabase you need Cloudgate and a server, which hosted Cloudgate can provide, plus storage for the backups."
  - q: How much does SimpleBackups cost compared with Portabase?
    a: "As of December 2026, SimpleBackups is free for 1 backup job and 1 GB of storage, then $49 a month for Lite, $99 for Plus and $299 for Max, or 20% less billed yearly. Portabase has no licence fee; you pay only for the server and storage it uses."
  - q: Can I import my SimpleBackups jobs into Portabase?
    a: "No. Portabase has no importer for SimpleBackups, so you add your agents, databases, storage and schedules again. Portabase can import a single backup file made elsewhere into a database, and you keep your old SimpleBackups backups until the new ones cover the period you need."
  - q: Does Portabase back up files like SimpleBackups?
    a: "Partly. Portabase backs up Docker volumes and folders of files on servers where its agent runs, as well as databases. Unlike SimpleBackups, Portabase does not back up SaaS apps or Git repositories, or take whole server snapshots."
  - q: Do Portabase and SimpleBackups need an open database port?
    a: "No. A Portabase agent next to your databases runs the backups and contacts the Portabase dashboard itself, and SimpleBackups connects over SSH or through a headless agent inside your network, so neither needs a database open to the internet."
sources:
  - title: SimpleBackups pricing
    url: https://simplebackups.com/pricing
  - title: SimpleBackups database backups
    url: https://simplebackups.com/database-backup
  - title: SimpleBackups home page
    url: https://simplebackups.com/
  - title: Portabase home page
    url: https://portabase.io
  - title: Portabase dashboard guide
    url: https://portabase.io/docs/dashboard/guide
  - title: Portabase FAQ
    url: https://portabase.io/docs/faq
  - title: Portabase on GitHub
    url: https://github.com/Portabase/portabase
---

### Portabase and SimpleBackups pricing

As of December 2026, SimpleBackups has five plans, priced in US dollars per month:

- **Basic**: free, with 1 backup job, daily backups, 1 GB of SimpleStorage, up to 30 kept copies and databases up to 1 GB.
- **Lite**: $49 a month, with 5 jobs, 50 GB of storage, backups up to every 12 hours and 5 team members.
- **Plus**: $99 a month, with 20 jobs, 200 GB of storage, backups up to every hour and 10 team members.
- **Max**: $299 a month, with 100 jobs, 1 TB of storage, backups up to every 5 minutes and unlimited team members.
- **Enterprise**: custom pricing, with SAML single sign-on.

Billed yearly, each paid plan costs 20% less ($39, $79 and $239 a month). Extra jobs cost $10 a month for each 5, and storage you bring yourself is never metered.

Portabase has no plans at all. It is free under the Apache 2.0 licence, with no limit on databases, servers, backups or users. Your cost is the server the dashboard runs on and the disk or bucket that holds the backups.

### Hosting, agents and where backups go

SimpleBackups is a hosted service: you manage jobs in its web app, and it reaches your databases over SSH or through an agent you install. Backups go to its own SimpleStorage or to storage you connect, such as AWS S3, Cloudflare R2, Backblaze B2 or your own server.

Portabase has two parts. The dashboard runs on your own server and holds the schedules, storage, alerts and users. A small agent on each server that holds databases runs the backups and restores and contacts the dashboard itself, so the dashboard never connects to your databases and no port has to be opened. The agent is a technical step: you install it with the Portabase command-line tool or Docker.

Portabase keeps backups on its own server by default. You can add Amazon S3 or other S3-compatible storage, Google Drive, Azure Blob Storage, Google Cloud Storage, rclone, SFTP, WebDAV, FTP or a Samba share, and send one backup to several of them at once. It comes with no storage, so you bring your own.

### Databases, schedules and restores

Both tools back up MySQL, PostgreSQL, MongoDB and Redis. Portabase adds MariaDB, Microsoft SQL Server, SQLite, Firebird and Valkey, plus Docker volumes and folders of files. It restores every engine except Redis and Valkey from the browser, and a restore replaces the data in the target database. For PostgreSQL 17 and later, it can take incremental backups that save only the changed blocks.

SimpleBackups restores a backup in a few clicks to the original server, a new server or another provider, and gives you a restore command for the terminal. It encrypts every backup with AES-256; Portabase can encrypt backups too, as an option.

Each Portabase database gets a cron schedule, such as every night at 2 AM or every 6 hours, and a retention policy: keep the last few backups, keep them for a number of days, or keep hourly, daily, weekly, monthly and yearly copies. SimpleBackups runs daily backups on its free plan and more often on paid plans, down to every 5 minutes on Max. Portabase sends alerts to email, Slack, Discord, Telegram, Microsoft Teams, ntfy, Pushover, Gotify, a webhook and others.

### What SimpleBackups covers that Portabase does not

- **SaaS apps and Git.** SimpleBackups backs up Notion, Linear, Knack, GitHub, GitLab and Gitea.
- **Server snapshots.** SimpleBackups takes whole server and volume snapshots. Portabase backs up databases, Docker volumes and folders.
- **Included storage.** Every SimpleBackups plan includes SimpleStorage.
- **Managed extras.** Paid plans add anomaly detection, a disaster recovery dashboard, storage replication and, on Max, white glove support.

Portabase has its own extras: organisations and projects with roles, sign-in with Google, GitHub or OpenID Connect, charts of backup history and success rate, a REST API and an MCP server.
