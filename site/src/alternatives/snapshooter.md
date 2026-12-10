---
apps:
  databasement:
    fit: "Covers SnapShooter's database backups from your own server: MySQL, MariaDB, PostgreSQL, SQL Server, MongoDB, SQLite, Firebird and Redis on daily or weekly schedules, with retention rules, failure alerts and restores to the same or another server. Backups go to its disk or to S3-compatible, Azure, SMB or SFTP storage. It does not take server or volume snapshots or back up files, and it runs backups at most daily rather than hourly."
    import: no
moving: |
  There is no import from SnapShooter, so set Databasement up afresh. Create the admin account, add each database server and test the connection, using an SSH tunnel for databases that are not open to the internet. Add a storage volume, such as the S3-compatible bucket or DigitalOcean Space you already back up to, then give each database a schedule and a retention policy and add a notification channel for failures. Run a backup and a test restore before you turn off SnapShooter's database jobs, and keep SnapShooter or your cloud provider's own backups for server snapshots and files.
faq:
  - q: "Can Databasement take server snapshots like SnapShooter?"
    a: "No. Databasement backs up databases only. Use your cloud provider's snapshots or a file backup tool for servers, volumes and files."
  - q: "Which databases does Databasement back up?"
    a: "MySQL, PostgreSQL, MariaDB, Microsoft SQL Server, MongoDB, SQLite, Firebird and Redis or Valkey. It restores all of them except Redis and Valkey."
  - q: "Can Databasement store backups in DigitalOcean Spaces?"
    a: "Yes. Spaces is S3-compatible, and Databasement stores backups in any S3-compatible storage, as well as on its own disk, Azure Blob Storage, a Samba share, or SFTP and FTP."
---

SnapShooter is DigitalOcean's backup service: it backs up servers, volumes, databases and applications on DigitalOcean and other cloud providers, connecting to your servers over SSH and keeping backups in S3-compatible storage or its own. DigitalOcean bought SnapShooter in 2023, and it is priced by plan.

Teams look for a SnapShooter alternative for their databases when they want backups run from a server they control, with no plan to pay for. Self-hosted Databasement schedules database backups with retention rules, alerts you when one fails and restores any backup from the browser. It covers databases only, so server snapshots and files need another tool.
