---
apps:
  databasement:
    fit: "Covers SnapShooter's database backups from your own server: MySQL, MariaDB, PostgreSQL, SQL Server, MongoDB, SQLite, Firebird and Redis on daily or weekly schedules, with retention rules, failure alerts and restores to the same or another server. Backups go to its disk or to S3-compatible, Azure, SMB or SFTP storage. It does not take server or volume snapshots or back up files, and it runs backups at most daily rather than hourly."
    import: no
  databasus:
    fit: "Backs up PostgreSQL, MySQL, MariaDB, MongoDB and SQLite on hourly, daily, weekly, monthly or cron schedules, with retention by time, count or grandfather-father-son, AES-256-GCM encryption, alerts by email, Slack, Telegram, Discord, Teams or webhook, and storage on its disk, S3-compatible, Azure Blob, FTP or SFTP. It goes deepest on PostgreSQL, with incremental backups and point-in-time recovery on PostgreSQL 17 and newer, and adds workspaces with roles. It does not take server or volume snapshots, and it has no SQL Server or Redis support."
    import: no
moving: |
  There is no import from SnapShooter, so set Databasement up afresh. Create the admin account, add each database server and test the connection, using an SSH tunnel for databases that are not open to the internet. Add a storage volume, such as the S3-compatible bucket or DigitalOcean Space you already back up to, then give each database a schedule and a retention policy and add a notification channel for failures. Run a backup and a test restore before you turn off SnapShooter's database jobs, and keep SnapShooter or your cloud provider's own backups for server snapshots and files.

  Databasus starts afresh too. Open its address and sign up: the first account administers the server. Download the master key it offers and keep it away from the server, because without it no backup can be decrypted. Add a storage, such as the S3-compatible bucket or DigitalOcean Space you already use, then add each database, through an SSH tunnel if it is not open to the internet, and set its schedule, retention and notifications. Run a backup and restore it into a test database before you turn off SnapShooter's database jobs.
faq:
  - q: "Can Databasement take server snapshots like SnapShooter?"
    a: "No. Databasement backs up databases only. Use your cloud provider's snapshots or a file backup tool for servers, volumes and files."
  - q: "Which databases does Databasement back up?"
    a: "MySQL, PostgreSQL, MariaDB, Microsoft SQL Server, MongoDB, SQLite, Firebird and Redis or Valkey. It restores all of them except Redis and Valkey."
  - q: "Can Databasement store backups in DigitalOcean Spaces?"
    a: "Yes. Spaces is S3-compatible, and Databasement stores backups in any S3-compatible storage, as well as on its own disk, Azure Blob Storage, a Samba share, or SFTP and FTP."
  - q: "Should I choose Databasement or Databasus?"
    a: "Choose Databasus for PostgreSQL, where it adds incremental backups and point-in-time recovery on PostgreSQL 17 and newer, plus workspaces with roles. Choose Databasement if you also back up SQL Server, Firebird or Redis, which Databasus does not support."
  - q: "Why does Databasus ask me to download a master key?"
    a: "Because it encrypts your backups with it. Keep a copy away from the server: without the key, neither Databasus's own backup nor your database backups can be decrypted."
---

SnapShooter is DigitalOcean's backup service: it backs up servers, volumes, databases and applications on DigitalOcean and other cloud providers, connecting to your servers over SSH and keeping backups in S3-compatible storage or its own. DigitalOcean bought SnapShooter in 2023, and it is priced by plan.

Teams look for a SnapShooter alternative for their databases when they want backups run from a server they control, with no plan to pay for. Self-hosted Databasement schedules database backups with retention rules, alerts you when one fails and restores any backup from the browser. It covers databases only, so server snapshots and files need another tool.

Databasus is the other self-hosted choice, built around PostgreSQL: scheduled, encrypted backups with point-in-time recovery on PostgreSQL 17 and newer, as well as MySQL, MariaDB, MongoDB and SQLite, run hourly if you need, with no plan to pay for.
