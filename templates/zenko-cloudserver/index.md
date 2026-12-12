---
tagline: Self-hosted S3 storage with file versions and locks against deletion.
category: files-photos
alternativeTo: [amazon-s3, minio]
ease: some-setup
easeNote: There is no web interface; point your backup tool, app or S3 client at the S3 address with the access key and secret key from setup.
license: Apache-2.0
goodFor: Teams that want S3 storage with file versions and object lock, and are fine without a web interface
features:
  - title: Store files in S3 buckets
    text: Keep backups, app uploads and other files in buckets on your own disk, created from any S3 tool.
  - title: Works with S3 tools
    text: The AWS command line, s3cmd, Cyberduck, CloudBerry and other S3 clients and libraries connect to it as they would to Amazon S3.
  - title: Keep older versions of files
    text: Turn on versioning for a bucket and every upload keeps the earlier copies, so an overwritten file can be brought back.
  - title: Lock files against deletion
    text: Create a bucket with object lock and set how long files must be kept, so they can't be deleted before that date.
  - title: Decide who can read a bucket
    text: Bucket policies can keep a bucket private or let anyone download its files by link.
  - title: An S3 address for testing apps
    text: Developers can test an app's S3 uploads against their own server instead of a paid cloud account.
switching:
  gain:
    - No storage, request or download fees, only your server
    - Your files stay on a disk you control
    - Versioning, object lock and bucket policies, under the Apache 2.0 licence
  different:
    - No web interface; you manage buckets and files with S3 tools
    - One access key for everything, with no separate users or per-app keys
    - One server holds one copy of your data, so you back it up yourself
faq:
  - q: Is Zenko CloudServer free?
    a: Yes, Zenko CloudServer is free and open source under the Apache 2.0 licence, and you pay only for your server and its disk. Managing many separate users needs Scality's proprietary Vault, which this template does not include.
  - q: Is Zenko CloudServer a good alternative to Amazon S3 or MinIO?
    a: Yes, if you are comfortable with S3 tools. Zenko CloudServer speaks the Amazon S3 language and supports versioning, object lock and bucket policies, with no per-gigabyte or download fees. It has no web interface and one access key, and here it runs on one server with one copy of your data; Garage and SeaweedFS add a web interface.
  - q: How do I sign in to self-hosted Zenko CloudServer the first time?
    a: "You don't sign in; Zenko CloudServer has no web interface or admin account. Use the S3 address with the access key and secret key Cloudgate generated, S3_ACCESS_KEY and S3_SECRET_KEY on the stack's Variables tab ([user guide](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file)), the region us-east-1 and path-style addresses. Opening the address in a browser shows an Access Denied message, which is normal. The built-in sample keys are turned off."
  - q: Which apps and backup tools work with Zenko CloudServer?
    a: Any app or tool that supports S3-compatible storage. The project lists the AWS command line, s3cmd, Cyberduck and CloudBerry, S3 libraries for JavaScript, Java, Python, Ruby and PHP, s3fs for opening a bucket as a folder, and Duplicity for backups.
  - q: Can I move my files from Amazon S3 or MinIO to Zenko CloudServer?
    a: Yes, with an S3 copy tool. Zenko CloudServer has no importer, but a tool such as rclone can copy each bucket from Amazon S3 or MinIO to it because all of them speak S3. Amazon may charge for the data you download out of S3.
  - q: Does Zenko CloudServer support versioning and object lock?
    a: Yes, Zenko CloudServer supports both. Turn on versioning for a bucket to keep every earlier copy of a file, and create a bucket with object lock so its files can't be deleted until the date you set.
  - q: How do I back up self-hosted Zenko CloudServer?
    a: "Back up its two volumes together: cloudserver-data, which holds your files, and cloudserver-metadata, which holds the bucket list and the index of files. Keep a copy of the S3_ACCESS_KEY and S3_SECRET_KEY variables too. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies both volumes from the same moment to S3-compatible storage on a schedule, and Restore puts them back; send it to storage on another server, not to this one."
screenshots: []
---

Self-hosted Zenko CloudServer is free, open-source S3-compatible object storage from Scality, an alternative to Amazon S3 and MinIO that keeps backups, app uploads and other files in buckets on your own server. Tools and apps that store files in Amazon S3 connect to it the same way, with no storage or download fees.

It keeps earlier versions of files, can lock files against deletion until a date you choose, and lets bucket policies decide who can read a bucket. A small accounting firm, for example, could send its nightly backups to a bucket with object lock, so they can't be deleted for 30 days, and turn on versioning for a shared documents bucket.

There is no web interface: you work with it through S3 tools such as the AWS command line, s3cmd, Cyberduck or rclone, and through apps with an S3 storage setting. It has one access key for everything. If you want a web interface and a key for each app, [Garage](/templates/garage/) and [SeaweedFS](/templates/seaweedfs/) are S3 stores you can run with Cloudgate too; see all [Amazon S3 alternatives](/alternatives/amazon-s3/).

Cloudgate installs Zenko CloudServer on a server Cloudgate provides or one you connect, with a secure web address for the S3 connection. It runs on one server with one copy of your data, so back it up elsewhere.
