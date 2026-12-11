---
tagline: Light, self-hosted S3 storage for your backups and app uploads.
category: files-photos
alternativeTo: [amazon-s3, minio]
ease: some-setup
easeNote: Sign in to the web interface with the admin token, then point your backup tool or app at the S3 address with the access keys from setup.
license: AGPL-3.0-only
goodFor: Small teams that want light, simple S3 storage for backups and app uploads
features:
  - title: Store files in S3 buckets
    text: Keep backups, app uploads and other files in buckets on your own disk, starting with one bucket made for you.
  - title: Works with S3 tools you already use
    text: rclone, restic, Kopia, Duplicati, the AWS command line and apps such as Nextcloud and Mastodon connect to it as they would to Amazon S3.
  - title: Manage it in a web interface
    text: See storage health and space left, and create buckets and access keys from your browser.
  - title: Give each app its own key
    text: Allow each access key to read, write or own only the buckets it needs, so one app can't touch another's files.
  - title: Set a size limit per bucket
    text: Cap a bucket's size or number of files so one backup job can't fill the whole disk.
  - title: Light on your server
    text: One small program that runs on a modest server, with duplicate data stored only once.
switching:
  gain:
    - No storage, request or download fees, only your server
    - Your files stay on a disk you control
    - Works with the same S3 tools and apps
  different:
    - One server holds one copy of your data, so you back it up yourself
    - No file versioning, object lock or bucket policies
    - Its web interface manages buckets and keys, not the files in them
faq:
  - q: Is Garage free?
    a: Yes, Garage is free and open source under the AGPL 3.0 licence, with no paid edition or locked features. You pay only for your server and its disk.
  - q: Is Garage a good alternative to Amazon S3 or MinIO?
    a: Yes, for backups, app uploads and file storage on your own server. Garage speaks the same S3 language, so most tools that work with Amazon S3 or MinIO work with it, with no per-gigabyte or download fees. It has no file versioning, object lock or bucket policies, and here it runs on one server with one copy of your data.
  - q: How do I sign in to self-hosted Garage the first time?
    a: "You sign in to the Garage web interface with the admin token Cloudgate generated; there is no username. Garage has already made a first access key and a bucket named default-bucket: the key and its secret are S3_ACCESS_KEY and S3_SECRET_KEY on the stack's Variables tab in Cloudgate. Use them with the S3 address and the region name garage."
  - q: Which apps and backup tools work with Garage?
    a: Garage works with any tool that supports S3-compatible storage. Its own guides cover rclone, restic, Kopia, Duplicati, Duplicity, Synology Hyper Backup, the AWS command line, Cyberduck and apps such as Nextcloud, Mastodon, PeerTube and Matrix. Choose path-style addresses where a tool asks.
  - q: Can I move my files from Amazon S3 or MinIO to Garage?
    a: Yes, with an S3 copy tool. Garage has no importer, but rclone can copy each bucket from Amazon S3 or MinIO to Garage because all of them speak S3. Amazon may charge for the data you download out of S3.
  - q: Does Garage support versioning, object lock or public buckets?
    a: No, not in version 2.6.0. Garage keeps no older versions of files, can't lock files against deletion, and every request needs an access key, so a bucket can't be opened to the public. Keep a separate backup if you need older copies.
  - q: How do I back up self-hosted Garage?
    a: "Back up Garage's two volumes together: garage-meta, which holds the bucket list, keys and file index, and garage-data, which holds the files. Keep a copy of the GARAGE_RPC_SECRET, GARAGE_ADMIN_TOKEN, S3_ACCESS_KEY and S3_SECRET_KEY variables too. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies both volumes from the same moment to S3-compatible storage on a schedule, and Restore puts them back; send it to storage on another server, not to this Garage."
screenshots:
  - src: screenshots/overview.webp
    alt: "The Garage Web Admin Overview page showing 1 of 1 nodes connected with a green Cluster Healthy badge, 7 MB in 8 objects, 56 GB of data and metadata space available, cards for 4 buckets, 3 active access keys and 1 admin token, and a storage health row with disk usage bars, beside a sidebar of Buckets, Access Keys, Admin Tokens, Nodes and Layout"
    caption: "The overview: storage health, space left, buckets and keys at a glance."
  - src: screenshots/buckets.webp
    alt: "The Garage Web Admin Buckets page listing four buckets, invoices, website-uploads, nightly-backups and default-bucket, with creation date, space used, number of keys allowed and a Details link for each, plus a search box and a Create a bucket button"
    caption: "Every bucket with its size and the keys that can use it."
  - src: screenshots/bucket-keys.webp
    alt: "The website-uploads bucket page in Garage Web Admin showing 1.2 MB used, 3 objects, 2 keys allowed and website access disabled, with tabs for Keys allowed, Aliases, Website access and Settings, and a table giving the website-app key Read/Write and the default access key Read/Write/Owner"
    caption: "Choose which access keys can read or write each bucket."
  - src: screenshots/access-keys.webp
    alt: "The Garage Web Admin Access Keys page listing the keys website-app, laptop-backups and default access key with their key IDs, creation date, number of buckets each can use and no expiry, and a Create a key button"
    caption: "Give each app or backup job its own access key."
---

Self-hosted Garage is free, open-source S3-compatible object storage, an alternative to Amazon S3 and MinIO that keeps backups, app uploads and other files in buckets on your own server. Backup tools and apps connect to it as they would to Amazon S3, with no storage or download fees.

You manage it in a web interface: see storage health and space left, create buckets, and give each app or backup job its own access key that can use only its own buckets. A small accounting firm, for example, could send each laptop's nightly backup to one bucket and its client portal's uploads to another, each with its own key and a size limit.

Garage works with rclone, restic, [Kopia](/templates/kopia/), Duplicati, the AWS command line and self-hosted apps that store files in S3, such as [Nextcloud](/templates/nextcloud/) and [Mastodon](/templates/mastodon/). It is made by Deuxfleurs, a French non-profit, and runs on a modest server. It has no file versioning or object lock, and its web interface manages buckets and keys rather than the files inside them. [Garage vs Amazon S3](/compare/garage-vs-amazon-s3/) compares cost and features, and [SeaweedFS](/templates/seaweedfs/) is another S3-compatible store you can run with Cloudgate.

Cloudgate installs Garage on a server Cloudgate provides or one you connect, with two secure web addresses: one for the web interface and one for the S3 connection your tools use. It runs on one server with one copy of your data, so back it up elsewhere.
