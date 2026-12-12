---
tagline: Self-hosted database backups for every server, from one dashboard.
category: developer-tools
alternativeTo: [simplebackups, snapshooter]
ease: some-setup
easeNote: You sign in with the admin email you chose and the password Cloudgate shows, then install a small Portabase agent on each server that holds databases and give each database a schedule.
license: Apache-2.0
goodFor: Teams and agencies backing up databases on several servers, with no database port left open
features:
  - title: Back up all your databases in one place
    text: PostgreSQL, MySQL, MariaDB, MongoDB, SQLite, SQL Server, Firebird, Redis and Valkey, plus Docker volumes and folders of files.
  - title: Keep databases private
    text: A small agent on each server runs the backups and reports to the dashboard, so no database has to be open to the internet.
  - title: Run backups on a schedule
    text: Choose when each database is backed up, such as every night at 2 AM or every six hours, or press Backup now.
  - title: Keep the right copies
    text: Keep the last few backups, keep them for a set number of days, or keep daily, weekly, monthly and yearly copies.
  - title: Store backups where you choose
    text: On the server, in Amazon S3 or compatible storage, Google Drive, Azure, Google Cloud Storage, SFTP, WebDAV, FTP or a Samba share, or several at once.
  - title: Restore from the browser
    text: Put any backup back on its database in a few clicks, or import a backup file made elsewhere.
  - title: Hear about failures
    text: Get an alert by email, Slack, Discord, Telegram, Microsoft Teams, ntfy, Pushover, Gotify or webhook when a backup or restore fails.
  - title: Work as a team
    text: Organisations, projects and roles, optional backup encryption, and sign-in with Google, GitHub or your own OpenID Connect provider.
switching:
  gain:
    - No monthly plan and no limit on databases, servers or backups
    - Backups go straight to your own disk or storage, and can go to several places at once
    - Databases stay private, because the agent on each server reaches out to the dashboard
    - Docker volumes and folders of files are covered alongside databases
  different:
    - You install an agent on each server that holds databases, which is a technical step
    - You provide the storage; backups stay on the server until you add another destination
    - Redis and Valkey backups are saved but can't be restored from the app
    - There is no import of jobs from another backup service, so you set up schedules again
faq:
  - q: Is Portabase free?
    a: Yes, Portabase is free and open source under the Apache 2.0 licence, with no paid edition and no limit on databases, servers or backups. You pay only for your server and for the storage your backups use, such as an S3 bucket.
  - q: Is Portabase a good alternative to SimpleBackups?
    a: Yes, if you want scheduled database backups and restores without a monthly plan. Like SimpleBackups, Portabase backs up MySQL, PostgreSQL, MongoDB and Redis and folders of files to storage you choose; unlike it, Portabase runs on your own server through an agent on each database server, and it does not back up SaaS apps or come with storage of its own.
  - q: Which databases can Portabase back up and restore?
    a: Portabase backs up PostgreSQL, MySQL, MariaDB, MongoDB, SQLite, Microsoft SQL Server, Firebird, Redis and Valkey, as well as Docker volumes and folders of files. It restores all of them except Redis and Valkey. A restore replaces the data in the target database, so make sure you pick the right one.
  - q: Do my databases need to be open to the internet for Portabase?
    a: No. A Portabase agent installed next to your databases runs the backups and contacts the dashboard itself, and the dashboard never connects to your databases, so they can stay on a private network or behind a firewall.
  - q: Where does Portabase keep backups?
    a: Portabase keeps backups on its own server by default, and you can add Amazon S3 or another S3-compatible service, Google Drive, Azure Blob Storage, Google Cloud Storage, SFTP, WebDAV, FTP or a Samba share. One backup can be sent to several destinations at once, and backups can be encrypted.
  - q: How do I sign in to Portabase the first time?
    a: "Cloudgate creates the admin account for you: sign in with the admin email you entered at install and the password shown on the app's Variables page. Portabase then walks you through naming your organisation, adding storage and alerts, and connecting your first agent. Anyone else who signs up waits until an admin approves them."
  - q: How do I back up self-hosted Portabase?
    a: "Back up its two volumes together: the PostgreSQL database (portabase-db-data), with your agents, databases, schedules, users and the list of backups, and the data volume (portabase-data), with backups kept on the server's own storage. Keep a copy of the PROJECT_SECRET variable, which encrypts saved passwords and the link to your agents, and of POSTGRES_PASSWORD. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/dashboard.webp
    alt: "The Portabase dashboard for a bakery's organisation, with cards showing 2 of 2 agents online, 4 of 4 databases online and 43 of 44 backups available, a 30-day chart of backup size and count, a backup success rate of 97.7%, and storage use split by PostgreSQL, MySQL, MariaDB and SQLite databases"
    caption: "The dashboard: which servers and databases are online, recent backups and how much storage they use."
  - src: screenshots/backups.webp
    alt: "The Portabase page for a PostgreSQL database called shop-orders, with cards for 14 available backups and a 100% success rate, above a list of nightly backups with their size, duration, date and a green success status"
    caption: "One database's backups, each ready to download or restore."
  - src: screenshots/backup-schedule.webp
    alt: "The Portabase Backup schedule dialog with automatic backups switched on and set to run every day at 2 AM, shown as the expression 0 2 * * *"
    caption: "Setting when a database is backed up automatically."
---

Portabase is a free, open-source, self-hosted database backup tool that replaces paid services such as SimpleBackups and SnapShooter. From one web dashboard it backs up your PostgreSQL, MySQL, MariaDB, MongoDB, SQLite, SQL Server, Firebird and Redis databases on a schedule, keeps the copies you choose, and restores any backup from the browser. It also covers Docker volumes and folders of files.

The dashboard holds the settings, and a small Portabase agent on each server that holds databases does the work, so your databases never have to be open to the internet. A bakery with an online shop, for example, could back up its order database and its WordPress site every night to an S3 bucket, keep a week of daily copies and a year of monthly ones, and get a Slack message if a backup fails.

Backups can stay on the server or go to S3-compatible storage such as a self-hosted [Garage](/templates/garage/), Google Drive, Azure, SFTP and more, encrypted if you like. If you'd rather not install an agent, [Databasement](/templates/databasement/) connects to databases directly. The [backup and restore guide](/guides/backup-and-restore/) covers backing up Portabase itself.

Cloudgate installs Portabase on a server Cloudgate provides or one you connect, with the database it needs, and gives it a secure web address. Sign in with your admin email, then connect your first agent.
