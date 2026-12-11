---
tagline: Self-hosted database backups on a schedule, restored in a few clicks.
category: developer-tools
alternativeTo: [simplebackups, snapshooter]
ease: some-setup
easeNote: You create the admin account straight away, then add a database server, choose where backups are kept and set a schedule.
license: MIT
goodFor: Teams and agencies that run their own MySQL, PostgreSQL or MongoDB databases
features:
  - title: Back up all your databases in one place
    text: MySQL, PostgreSQL, MariaDB, SQL Server, MongoDB, SQLite, Firebird and Redis or Valkey, each tested before you save it.
  - title: Run backups on a schedule
    text: Daily or weekly backups that keep, for example, 7 daily, 4 weekly and 12 monthly copies and delete older ones.
  - title: Restore in a few clicks
    text: Put a backup back on the same database, or copy production onto a staging server, now or on a schedule.
  - title: Keep backups where you choose
    text: Store them on the server's disk, in Amazon S3 or compatible storage, Azure, a Samba share, or over SFTP or FTP.
  - title: Lock backups with encryption
    text: Compress backups, or encrypt them with AES-256 before they leave the server.
  - title: Hear about failures
    text: Get an alert by email, Slack, Discord, Telegram, Pushover, Gotify or webhook when a backup fails.
  - title: Check backups are still there
    text: Databasement checks every day that each backup file still exists and flags any that has gone missing.
  - title: Work as a team
    text: Separate workspaces and roles, sign-in with Google, GitHub, GitLab or OpenID Connect, and two-step sign-in.
switching:
  gain:
    - No monthly plan and no limit on databases, jobs or backups
    - Backups go straight to your own disk or bucket
    - SQL Server, SQLite and Firebird alongside MySQL, PostgreSQL and MongoDB
    - Restores to another server, such as production onto staging, are built in
  different:
    - It backs up databases only, not server files or whole servers
    - You provide the storage and keep the app's encryption key safe yourself
    - Redis and Valkey backups are saved but can't be restored from the app
    - There is no import of jobs from another backup service, so you add servers and schedules again
faq:
  - q: Is Databasement free?
    a: Yes, Databasement is free and open source under the MIT licence, with no paid edition and no limit on databases or backups. You pay only for your server and for the storage your backups use, such as an S3 bucket.
  - q: Is Databasement a good alternative to SimpleBackups?
    a: Yes, if you want scheduled database backups and restores without a monthly plan. Like SimpleBackups, it backs up MySQL, MariaDB, PostgreSQL, MongoDB and Redis to storage you choose; unlike it, Databasement runs on your own server, adds SQL Server, SQLite and Firebird, but does not back up server files or SaaS apps and comes with no storage of its own.
  - q: Which databases can Databasement back up and restore?
    a: Databasement backs up MySQL, MariaDB, PostgreSQL, Microsoft SQL Server, MongoDB, SQLite, Firebird, Redis and Valkey. It restores all of them except Redis and Valkey. A restore replaces the target database, so pick the target with care.
  - q: Where does Databasement keep backups, and are they encrypted?
    a: "Databasement keeps backups on the server's own disk or in storage you add: Amazon S3 or another S3-compatible service, Azure Blob Storage, a Samba share, or SFTP and FTP. Each backup can be compressed or encrypted with AES-256. Keep a copy of the app's APP_KEY variable, because encrypted backups and saved database passwords can't be read without it."
  - q: How do I sign in to Databasement the first time?
    a: "Open your Databasement web address straight after installing and create the admin account on the sign-up screen; there is no default password. Sign-up closes as soon as the first account exists, so don't share the address before you have done it. Later users are added by the admin."
  - q: What server size do I need for Databasement?
    a: A small server is enough to start, because Databasement is one light web app, a worker that runs the backups and its own PostgreSQL database, which Cloudgate sets up together. Allow extra disk space if you keep backups on the server rather than in a bucket.
  - q: How do I back up self-hosted Databasement?
    a: "Back up its two volumes together: the PostgreSQL database (databasement-db-data), with your servers, schedules, users and the list of snapshots, and the data volume (databasement-data), with backups kept on local storage. Keep a copy of the APP_KEY and DB_PASSWORD variables, which a restored copy still needs. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/dashboard.webp
    alt: "The Databasement dashboard in dark mode, with cards for 90 verified snapshots, total storage and a 100% success rate, a bar chart of backup jobs over the last 14 days, a list of the latest completed backups of SQLite, MongoDB, Redis, PostgreSQL and MySQL databases, and a job status ring chart"
    caption: "The dashboard: recent backup jobs, their success rate and how much storage the backups use."
    credit: { text: "Databasement · MIT", url: "https://github.com/David-Crty/databasement" }
---

Databasement is a free, open-source, self-hosted database backup manager that replaces paid services such as SimpleBackups and SnapShooter. It backs up your MySQL, PostgreSQL, MariaDB, SQL Server, MongoDB, SQLite, Firebird and Redis databases on a schedule from a web app, and restores any backup in a few clicks. You add each database server once, choose where the backups are kept and set how often they run.

Every backup shows up as a snapshot you can download, restore to the same database or copy to another server. A small web agency, for example, could back up every client's shop database each night to an S3 bucket, keep a month of copies, get a Slack message if a backup fails, and refresh its staging site from last night's production backup before testing an update.

Backups can go to the server's disk, Amazon S3 or compatible storage such as a self-hosted [Garage](/templates/garage/) on another server, Azure, a Samba share, or SFTP and FTP, compressed or encrypted. It also reaches databases in private networks through an SSH tunnel, and has an API for scripts. [Databasement vs SimpleBackups](/compare/databasement-vs-simplebackups/) compares price, databases and restores, and the [backup and restore guide](/guides/backup-and-restore/) covers backing up the app itself.

Cloudgate installs Databasement on a server Cloudgate provides or one you connect, with the worker and database it needs, and gives it a secure web address. Open it straight away to create the admin account.
