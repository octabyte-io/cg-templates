---
apps:
  kopia:
    fit: "Keeps encrypted, deduplicated snapshots of the folders you choose on storage you pick, which can be a Backblaze B2 bucket, Amazon S3, Google Cloud, Azure, SFTP or a NAS, with your own schedule and rules for how long to keep hourly, daily, weekly, monthly and yearly copies. There is no per-computer fee, and several computers can share one repository. It takes more setup than Backblaze's set-and-forget app: you install KopiaUI on each computer, choose the folders, and pay your storage provider separately."
    import: no
  backrest:
    fit: "Backs up the folders you choose as encrypted, deduplicated restic snapshots, to storage you pick, which can be a Backblaze B2 bucket, with your own schedule, retention rules, scheduled integrity checks and alerts when a backup fails. There is no per-computer fee. Each computer runs its own free Backrest, for Windows, macOS or Linux, or plain restic, writing to the same storage, and the Cloudgate copy shows every snapshot in one place; in Cloudgate it can only back up its own storage, not your computers directly. It takes more setup than Backblaze's app, and you pay for storage separately."
    import: no
moving: |
  Kopia can't bring over your Backblaze backups, so keep your Backblaze Computer Backup subscription until Kopia has a few weeks of snapshots. Create a storage bucket, for example in Backblaze B2, then in the Kopia web console choose that storage and set the repository password to the one Cloudgate generated. Install KopiaUI on each computer, connect it to the same bucket with that password, add the folders you want backed up and set a schedule. Unlike Backblaze, Kopia only backs up what you choose, so check that your documents, photos and other important folders are all on the list.

  For Backrest, open its web address and create the admin account, then add your storage, such as a Backblaze B2 bucket, as a restic repository with a password you keep safe. Install Backrest on each computer, add the same repository and make a plan with the folders to back up, a schedule and how many daily, weekly and monthly copies to keep. Keep your Backblaze subscription until Backrest has a few weeks of snapshots.
faq:
  - q: "Can I still keep my backups at Backblaze?"
    a: "Yes. Kopia can store its encrypted backups in a Backblaze B2 bucket, as well as Amazon S3, Google Cloud, Azure, SFTP, WebDAV or a disk on your server. You pay Backblaze for B2 storage instead of a per-computer subscription."
  - q: "Is Kopia set-and-forget like Backblaze?"
    a: "Once it is set up, mostly yes: KopiaUI takes snapshots on your schedule and Kopia runs its own maintenance. Getting there takes more steps than Backblaze, because you choose the storage, the folders and how long backups are kept."
  - q: "What happens if I lose my Kopia password?"
    a: "Your backups can't be restored. Kopia encrypts everything with your repository password before it leaves the computer, and there is no way to recover it, so store the password Cloudgate generated somewhere safe."
  - q: "Should I choose Kopia or Backrest to replace Backblaze?"
    a: "Choose Kopia if you want a desktop app on each computer that feels closest to Backblaze's. Choose Backrest if you prefer restic's open backup format and one web page with schedules, integrity checks and backup alerts; each computer runs its own Backrest or restic. Both can store backups in Backblaze B2."
---

Backblaze Computer Backup, formerly Backblaze Personal Backup, backs up a Mac or Windows computer to Backblaze's cloud for a subscription per computer. It is designed to be set-and-forget: it backs up most of the computer by itself, with little to choose.

People look for an alternative when they pay for several computers, want Linux covered, or want to choose where backups live, what is kept and for how long. Kopia does the backup with encrypted, deduplicated snapshots on storage you pick, including Backblaze's own B2 storage, with no per-computer fee and a web console on your server. In return you do the setup yourself and pay for storage separately. Backrest, also free and open source, can keep restic backups in that same Backblaze B2 storage and shows them on one web page, with schedules, integrity checks and alerts when a backup fails.
