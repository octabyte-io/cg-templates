---
apps:
  kopia:
    fit: "Backs up the folders you choose on each computer as encrypted, deduplicated, compressed snapshots, to storage you pick, from a disk on your server to Amazon S3, Backblaze B2, Google Cloud, Azure or SFTP, with rules for how long to keep each copy and single-file restores. Several computers can share one repository, and Cloudgate's template gives you a web console to browse the snapshots. There is no subscription, but you set up and pay for the storage yourself, and each computer needs the KopiaUI app or the command-line tool."
    import: no
moving: |
  Kopia can't import CrashPlan backups, so keep CrashPlan running until Kopia has its own history, and restore anything you still need from CrashPlan first. In the Kopia web console, choose where the backups will live and set the repository password to the one Cloudgate generated. Install KopiaUI on each computer, connect it to the same storage with that password, choose the folders CrashPlan was backing up and set a schedule and retention policy. Store the repository password safely: without it the backups can't be restored.
faq:
  - q: "Can Kopia back up several computers?"
    a: "Yes. Several computers can back up to the same Kopia repository, and files that appear on more than one are stored once. Each computer runs KopiaUI or the kopia command-line tool."
  - q: "Where does Kopia keep my backups?"
    a: "Wherever you choose: a disk on your server, a NAS, Amazon S3 or compatible storage, Backblaze B2, Google Cloud Storage, Azure Blob Storage, SFTP or WebDAV. Everything is encrypted before it leaves your computer."
  - q: "Does Kopia back up whole disks?"
    a: "No. Kopia backs up files and folders, not whole-disk images, so you choose which folders to include."
---

CrashPlan is a subscription cloud backup service for computers: it backs up your files to CrashPlan's servers and keeps earlier versions you can restore.

People look for an alternative when they want to stop paying a subscription per computer, or to decide themselves where their backups are stored. Kopia keeps encrypted snapshots on storage you choose, with a password only you hold and rules you set for how long copies are kept, and a web console on your server shows them all. The trade-off is setup: you choose the storage, pay for it directly, and install the Kopia app on each computer.
