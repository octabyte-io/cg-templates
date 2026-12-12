---
apps:
  databasement:
    fit: "Backs up MySQL, PostgreSQL, MongoDB and Redis like SimpleBackups, and adds MariaDB, SQL Server, SQLite and Firebird, on daily or weekly schedules with retention rules, failure alerts and restores to the same or another server. It runs on your own server with no limit on jobs, reaches private databases through an SSH tunnel or an agent, and keeps backups on its disk or in S3-compatible, Azure, SMB or SFTP storage. It does not back up server files or SaaS apps and comes with no storage of its own."
    import: no
  portabase:
    fit: "Backs up PostgreSQL, MySQL, MariaDB, MongoDB, SQLite, Redis, Valkey, Firebird and SQL Server, and also Docker volumes and folders of files, on cron schedules with retention by count, by age or by hourly, daily, weekly, monthly and yearly copies, alerts to email, Slack, Microsoft Teams, Discord and others, and restores from the browser. A small agent on each server runs the backups, so no database port is opened, and one backup can go to several storage places at once, from S3 to Google Drive or SFTP. It does not back up SaaS apps, and you install the agent yourself and bring the storage."
    import: no
moving: |
  There is no import from SimpleBackups, so set Databasement up afresh. Create the admin account, add each database server and test the connection, using an SSH tunnel for databases that are not open to the internet. Add a storage volume, such as the S3 bucket you already use, then give each database a schedule and a retention policy, for example 7 daily, 4 weekly and 12 monthly backups, and add a notification channel for failures. Run a backup and a test restore to another database before you turn SimpleBackups off, and keep your old backups until the new ones cover the period you need.

  Portabase has no import from SimpleBackups either. Sign in with the admin email you chose and the password Cloudgate shows, and follow its setup steps: add a storage place, such as the S3 bucket you already use, and an alert channel. Then create an agent, install it on each server that holds databases with the key the dashboard gives you, and give each database a cron schedule and a retention policy. Add the Docker volumes or folders you also backed up with SimpleBackups, then run a backup and a test restore before you turn SimpleBackups off.
faq:
  - q: "Which databases does Databasement back up?"
    a: "MySQL, PostgreSQL, MariaDB, Microsoft SQL Server, MongoDB, SQLite, Firebird and Redis or Valkey. It restores all of them except Redis and Valkey."
  - q: "Can Databasement back up server files or SaaS apps like SimpleBackups?"
    a: "No. Databasement backs up databases only. For files and folders, use a file backup tool alongside it."
  - q: "Where does Databasement keep my backups?"
    a: "On the server's own disk or in storage you add: Amazon S3 or another S3-compatible service, Azure Blob Storage, a Samba share, or SFTP and FTP. Each backup can be compressed or encrypted with AES-256."
  - q: "Can Databasement back up databases behind a firewall?"
    a: "Yes. It connects through an SSH tunnel to a bastion host, or through a small remote agent that connects out over HTTPS, so no database port needs to be opened."
  - q: "Can Portabase back up server files like SimpleBackups?"
    a: "Partly. Portabase backs up folders of files and Docker volumes on servers where its agent runs, as well as databases. It does not back up SaaS apps."
  - q: "Should I choose Databasement or Portabase?"
    a: "Choose Databasement for the quickest start: it connects to your databases directly or through an SSH tunnel, with nothing to install next to them. Choose Portabase to back up databases on several servers from one dashboard with no database port opened, or to back up Docker volumes and folders of files as well; it needs a small agent on each server that holds data."
---

SimpleBackups is a hosted service that runs scheduled backups of databases, such as MySQL, PostgreSQL, MongoDB and Redis, as well as server files and SaaS apps, and stores them in its own storage or yours. Its free plan allows one backup job, and more jobs and storage come in monthly plans.

Teams look for a SimpleBackups alternative when they need more backup jobs than their plan allows, or want backups handled on their own server. Self-hosted Databasement schedules database backups with retention rules, alerts you when one fails and restores any backup from the browser, with no job limit or plan. It covers databases only, so server files and SaaS apps need another tool.

Portabase covers the same ground with a different setup: a small agent on each server runs the backups and sends them to your storage, so no database port is opened, and it backs up Docker volumes and folders of files as well as databases. It has no SaaS app backups either.
