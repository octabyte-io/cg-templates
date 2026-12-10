---
apps:
  kopia:
    fit: "Works the way Arq does: encrypted, deduplicated, compressed snapshots of the folders you choose, sent to storage you pick, such as a NAS, Amazon S3 or compatible storage, Backblaze B2, Google Cloud Storage, Azure, SFTP or WebDAV, with retention rules and single-file restores. It is free on Windows, macOS and Linux, and Cloudgate's template adds a web console on your server to browse snapshots and set policies. Its interface is plainer than Arq's, it backs up files and folders rather than whole disks, and it can't read Arq backups."
    import: no
moving: |
  Kopia can't read Arq's backups, so keep Arq's backup set until Kopia has built up its own history. In the Kopia web console, choose your storage, such as the same S3 or Backblaze B2 account in a new bucket or folder, and set the repository password to the one Cloudgate generated. Then install KopiaUI on each computer, connect it to the same storage with that password, pick the folders Arq was backing up and set a schedule and retention policy. Keep the repository password somewhere safe: without it no one, Kopia included, can restore your files.
faq:
  - q: "Does Kopia encrypt backups like Arq?"
    a: "Yes. Kopia encrypts everything with AES-256 or ChaCha20 before it leaves your computer, using a repository password that only you hold. If you lose that password, the backups can't be restored."
  - q: "Does Kopia run on Linux?"
    a: "Yes. Kopia's desktop app and command-line tool run on Windows, macOS and Linux, and Cloudgate's template runs its server with a web console."
  - q: "Does the Kopia server back up my computers by itself?"
    a: "No. The server and its web console manage a repository and show its snapshots; each computer backs up with the KopiaUI app or the kopia command-line tool, writing to the same storage."
---

Arq is a backup app for Mac and Windows that sends encrypted backups of your files to storage you choose, from a NAS to Amazon S3, Backblaze B2 or Google Cloud. It is paid software.

People look for an alternative when they want the same bring-your-own-storage approach for free, or need it on Linux too. Kopia is the closest open-source match: the same idea of encrypted, deduplicated snapshots on storage you control and a password only you know, on every desktop system, with a web console on your server to see every snapshot in one place. You pay your storage provider directly, and the interface is plainer.
