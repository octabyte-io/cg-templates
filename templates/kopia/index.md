---
tagline: Encrypted file backups on storage you choose, managed in your browser.
category: files-photos
alternativeTo: [arq, backblaze-computer-backup, crashplan]
ease: some-setup
easeNote: You sign in, choose where backups are kept, and set the repository password to the one Cloudgate generated.
license: Apache-2.0
goodFor: Small teams that want encrypted backups of their computers on storage they choose
features:
  - title: Keep a history of your files
    text: Snapshots save chosen folders again and again, uploading only what changed since the last one.
  - title: Lock backups with your own password
    text: Everything is encrypted with a password only you hold before it is stored.
  - title: Store backups where you like
    text: Use a disk on the server, Amazon S3 or compatible storage, Backblaze B2, Google Cloud, Azure, SFTP or WebDAV.
  - title: Save space automatically
    text: Identical files are stored once, even across several computers, and backups are compressed.
  - title: Decide how long to keep backups
    text: Keep, for example, 14 daily, 8 weekly and 12 monthly snapshots, and Kopia removes older ones.
  - title: Get a file back in seconds
    text: Browse any snapshot in your browser and download the file you need.
  - title: Back up every computer
    text: The free KopiaUI app for Windows, macOS and Linux backs up laptops and desktops to the same storage.
switching:
  gain:
    - No subscription per computer; you pay only for your server and storage
    - You pick the storage, and can move it to another provider later
    - Only you hold the encryption password
    - The same tool backs up Windows, macOS and Linux
  different:
    - You set up the storage, folders and retention yourself
    - Lose the repository password and the backups cannot be read
    - The screens are plainer than paid backup apps, and there is no phone app
    - It backs up files and folders, not a full image of a computer
faq:
  - q: Is Kopia free?
    a: Yes, Kopia is free and open source under the Apache 2.0 licence, with no paid edition. You pay only for your server and for the storage your backups use, such as an S3 or Backblaze B2 bucket.
  - q: Is Kopia a good alternative to Arq or Backblaze?
    a: Yes, if you want encrypted backups on storage you choose with no subscription per computer. Like Arq, you keep your own encryption password and pick the storage. Unlike Backblaze's computer backup, you set up the storage, folders and retention yourself.
  - q: How do I sign in to Kopia the first time?
    a: You sign in as admin with the server password shown in the app's variables in Cloudgate. Kopia then asks where to keep backups and for a repository password; type the repository password Cloudgate generated, because Kopia needs that exact password to reopen your backups after a restart.
  - q: What happens if I lose the Kopia repository password?
    a: Your backups cannot be restored without it, because Kopia encrypts everything with that password and keeps no copy it can recover. Keep the repository password from Cloudgate's variables in your password manager.
  - q: Where can Kopia store my backups?
    a: Kopia can keep backups on a disk of the server itself, or in Amazon S3 or any S3-compatible storage, Backblaze B2, Google Cloud Storage, Azure Blob Storage, an SFTP or WebDAV server, or through Rclone. Cloud storage is safer, because a copy on the same server is lost if the server is.
  - q: Can I move my old Arq or Backblaze backups into Kopia?
    a: No, Kopia does not import backups from other backup products. Keep your old backups until Kopia has made its own snapshots of the same files, then cancel the old service.
  - q: How do I back up self-hosted Kopia?
    a: Back up Kopia's kopia-config volume, which holds the repository connection, and its kopia-repository volume, which holds the backups themselves if you chose the server's disk, and keep a copy of the REPOSITORY_PASSWORD and SERVER_PASSWORD variables too. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together.
screenshots:
  - src: screenshots/snapshots.webp
    alt: "The Kopia Snapshots page for a repository on the server's disk, listing two backed-up folders of a bakery, harbor-bakery and harbor-bakery-website, with their owner, size, last snapshot two minutes ago, next snapshot in four hours, and Policy and Snapshot Now buttons"
    caption: "Every backed-up folder, with its size and when it was last and next backed up."
  - src: screenshots/snapshot-history.webp
    alt: "The list of snapshots of the harbor-bakery folder in Kopia, with each snapshot's start time, its ID, retention tags such as latest, daily, weekly and monthly, its size and the number of files and folders"
    caption: "A folder's snapshot history, tagged by the retention rule that keeps each one."
  - src: screenshots/retention-policy.webp
    alt: "The Kopia policy editor for the harbor-bakery folder, Snapshot Retention section, keeping 14 daily, 8 weekly and 12 monthly snapshots set here, and 10 latest, 48 hourly and 3 annual snapshots from the global policy, with sections for files, compression and scheduling below"
    caption: "A policy decides how many hourly, daily, weekly, monthly and yearly snapshots to keep."
  - src: screenshots/storage-types.webp
    alt: "Kopia's Select Storage Type screen with buttons for Local Directory or NAS, Google Cloud Storage, Amazon S3 or Compatible Storage, Backblaze B2, Azure Blob Storage, SFTP Server, Rclone Remote, WebDAV Server, Kopia Repository Server and Use Repository Token"
    caption: "On first run you choose where the backups are kept."
---

Self-hosted Kopia is a free, open-source backup tool that keeps encrypted snapshots of your files on storage you choose, an alternative to paid backup services such as Arq, Backblaze and CrashPlan. Each snapshot uploads only what changed, files that appear twice are stored once, and everything is locked with a password that only you hold.

This template runs Kopia's backup server with its web console. In your browser you choose where the backups live, from a disk on the server to an Amazon S3, Backblaze B2, Google Cloud or Azure bucket, then browse every snapshot, download a single file from any day, and set how long to keep hourly, daily, weekly and monthly copies. A bakery, for example, could keep two weeks of daily snapshots of its recipes and invoices and a year of monthly ones, and get yesterday's price list back in a minute.

Your computers back up with the free KopiaUI app for Windows, macOS and Linux, or Kopia's command line, sending snapshots to the same storage so they show up in one place.

Cloudgate installs Kopia on a server Cloudgate provides or one you connect and gives it a secure web address. Sign in as admin, pick your storage, and use the repository password Cloudgate generated: without it, nobody can restore the backups.
