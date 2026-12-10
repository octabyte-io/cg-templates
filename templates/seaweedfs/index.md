---
tagline: Your own S3-compatible storage for backups, uploads and files.
category: files-photos
alternativeTo: [amazon-s3]
ease: some-setup
easeNote: Sign in to the Admin UI, create a bucket, then point your backup tool or app at the S3 address with the access keys from setup.
license: Apache-2.0
goodFor: Teams that want their own S3 storage for backups and app uploads
features:
  - title: Store files in S3 buckets
    text: Create buckets and keep backups, app uploads and other files in them, on your own disk.
  - title: Works with S3 tools you already use
    text: The AWS command line and SDKs, rclone, restic and other S3 clients connect to it unchanged.
  - title: Manage it in a web Admin UI
    text: See storage use, create buckets, and add S3 users, groups and access policies from your browser.
  - title: Browse and upload files
    text: Open any bucket in the file browser to upload, download and organise files without an S3 tool.
  - title: Keep data encrypted
    text: Turn on server-side encryption for the objects you store.
  - title: Room to grow
    text: SeaweedFS can grow from one server to many by adding storage servers, though this setup runs on one.
switching:
  gain:
    - No storage, request or download fees, only your server
    - Your files stay on a disk you control
    - Works with the same S3 tools and apps
  different:
    - One server holds one copy of your data, so you back it up yourself
    - More to learn than a simple file app; it is built for tools that speak S3
    - You look after the server, its disk space and its updates
faq:
  - q: Is SeaweedFS free?
    a: Yes, SeaweedFS is free and open source under the Apache 2.0 licence, and you pay only for your server and its disk. Its makers also sell a separate Enterprise edition with extra repair and recovery features, which this template does not install.
  - q: Is SeaweedFS a good alternative to Amazon S3?
    a: Yes, for backups, app uploads and file storage on your own server. SeaweedFS speaks the same S3 language, so most tools that work with Amazon S3 work with it, with no per-gigabyte or download fees. It runs on one server here, so it has none of Amazon's built-in copies across data centres.
  - q: Which apps can store files in SeaweedFS?
    a: Any app or tool that supports S3-compatible storage. That includes backup tools such as restic and rclone, the AWS command line and SDKs, and many self-hosted apps that offer S3 for uploads, including Cloudgate's own backups.
  - q: How do I sign in to self-hosted SeaweedFS the first time?
    a: Open the Admin UI address and sign in as admin with the password Cloudgate generated. Your apps use the S3 address with the access key and secret key from the stack's Variables, which have full rights; add more S3 users with their own keys in the Admin UI.
  - q: Can I move my files from Amazon S3 to SeaweedFS?
    a: Yes, with an S3 copy tool. SeaweedFS has no importer of its own, but a tool such as rclone can copy a bucket from Amazon S3 to SeaweedFS because both speak S3.
  - q: Does SeaweedFS protect my files if a disk fails?
    a: Not on a single server. SeaweedFS can keep copies across several servers, but this template runs on one, so keep a backup of its data somewhere else.
  - q: How do I back up self-hosted SeaweedFS?
    a: "Back up its data volume (seaweedfs-data), which holds every bucket and file, together with the Admin UI's volume (seaweedfs-admin-data). Keep a copy of the ADMIN_PASSWORD, S3_ACCESS_KEY and S3_SECRET_KEY variables too. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together; send it to storage on a different server, not to this SeaweedFS."
screenshots:
  - src: screenshots/buckets.webp
    alt: "The SeaweedFS Admin UI Object Store Buckets page showing 3 buckets and 3.6 MB of storage, with a table of the buckets invoices, nightly-backups and website-uploads, their owner, creation date, size, quota, versioning, object lock and action buttons, and a sidebar of cluster, storage, object store and file browser pages"
    caption: "Buckets in the Admin UI, with size and settings for each."
  - src: screenshots/file-browser.webp
    alt: "The SeaweedFS Admin UI file browser inside the website-uploads bucket, folder images/menu, listing christmas-cake.jpg, croissant.jpg and sourdough.jpg with size, type and date, and buttons for New Folder, Upload and Export"
    caption: "Browse, upload and download files in a bucket."
---

Self-hosted SeaweedFS is a free, open-source storage system with an S3-compatible API, an alternative to Amazon S3 that keeps your files in buckets on your own server. Backup tools, apps and S3 clients connect to it exactly as they would to Amazon S3, with no fee for storage, requests or downloads.

You manage it in a web Admin UI: create buckets, add S3 users with their own keys, see how much space is used and browse files. A small design agency, for example, could send each laptop's nightly backup to one bucket and its website's image uploads to another, all on one server it controls.

SeaweedFS works with the AWS command line and SDKs, rclone, restic and the many self-hosted apps that can store uploads in S3. It can encrypt what it stores, and later grow from one server to several. Its makers also sell an Enterprise edition with extra repair features.

Cloudgate installs SeaweedFS on a server Cloudgate provides or one you connect, with two secure web addresses: one for the Admin UI and one for the S3 connection your tools use. Sign in as admin with the generated password.
