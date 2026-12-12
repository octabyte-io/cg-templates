---
apps:
  garage:
    fit: "Speaks the same S3 API as MinIO, so rclone, restic, Kopia, Duplicati, the AWS command line and apps such as Nextcloud and Mastodon connect once you change the address and keys. Its web interface manages buckets, access keys with per-bucket read, write or owner rights, and bucket size limits, but has no file browser like the MinIO Console had. It has no file versioning, object lock or bucket policies, and this setup runs on one server with one copy of your data."
    import: no
  zenko-cloudserver:
    fit: "Speaks the S3 API like MinIO and, unlike Garage, keeps file versions, supports object lock and bucket policies, and takes CORS rules, so apps that relied on those MinIO features keep them. It has no admin console like MinIO's: buckets and files are managed only with S3 tools, and one access key serves every app, since separate users need Scality's proprietary Vault. This setup runs on one server with one copy of your data."
    import: no
moving: |
  There is no importer, so copy your data with an S3 tool. In Garage's web interface, sign in with the admin token, create a bucket for each MinIO bucket and an access key allowed to write to them. Then use rclone, which talks to both, to copy or sync each bucket from your MinIO address to Garage's S3 address, with the region name garage and path-style addresses. Change each app and backup tool to the Garage address and keys, check that new files arrive, then stop writing to MinIO. If your apps relied on MinIO's bucket policies, versioning or object lock, plan another way to cover them first, because Garage has none of those. Back up Garage's volumes to storage on another server, because one server holds one copy.

  Moving to Zenko CloudServer is the same copy, done entirely with S3 tools, since it has no web interface. Create each bucket with the AWS command line or rclone, using CloudServer's S3 address and the access key and secret key Cloudgate generated, turn on versioning or object lock where your MinIO buckets used them, and put your bucket policies back. Copy the data with rclone, point your apps at the new address and keys, and back up the server's volume elsewhere.
faq:
  - q: "Is MinIO still open source?"
    a: "MinIO's community edition code was published under the AGPL, but MinIO stopped publishing free ready-made builds in October 2025 and has since archived the code repository, so it no longer gets new releases. MinIO now points users to AIStor, its commercial product. Garage is open source under the AGPL and still developed."
  - q: "Do my MinIO tools and apps work with Garage?"
    a: "Most do. Garage speaks the S3 API, so tools and apps that worked with MinIO through S3 connect to Garage once you set its address, access key and secret key, the region name garage and path-style addresses. Tools that used MinIO's own admin features, rather than S3, need Garage's web interface instead."
  - q: "Does Garage have a console like MinIO's?"
    a: "Partly. Garage's web interface shows storage health and space left, and creates buckets, access keys and per-bucket permissions. It has no file browser, so browse and upload files with an S3 tool such as Cyberduck or rclone."
  - q: "Does Garage support versioning and object lock like MinIO?"
    a: "No. Garage 2.6.0 keeps no older versions of files, cannot lock files against deletion and has no bucket policies. If you need older copies, keep a separate backup."
  - q: "Can Garage spread data across several servers like MinIO?"
    a: "Yes, Garage is built to keep copies across several servers, even in different places, but this template runs it on one server with one copy of your data. Back the server up elsewhere."
  - q: "Does Zenko CloudServer support versioning and object lock like MinIO?"
    a: "Yes. Zenko CloudServer keeps file versions, locks files against deletion with object lock and applies bucket policies through the S3 API. It has no console for them, so you set them with S3 tools such as the AWS command line."
  - q: "Should I choose Garage or Zenko CloudServer?"
    a: "Choose Garage for light S3 storage managed from a web interface, with a separate access key for each app. Choose Zenko CloudServer if your apps need versioning, object lock or bucket policies and you are happy to manage everything through S3 tools with one access key."
---

MinIO is S3-compatible object storage that many teams ran on their own servers to keep backups, app uploads and other files in buckets. Its community edition was published under the AGPL, but MinIO stopped publishing free ready-made builds in October 2025 and has since archived the code repository; its commercial product is now AIStor.

People look for a MinIO alternative when they need S3 storage on their own server that still gets updates, without moving to a commercial licence. Self-hosted Garage, made by the French non-profit Deuxfleurs, is light S3-compatible storage under the AGPL: the same S3 tools and apps keep working, managed from a web interface of buckets and access keys. It has fewer features than MinIO, with no file browser, versioning, object lock or bucket policies, and in this setup it keeps one copy of your data on one server.

Zenko CloudServer, Scality's S3 server under the Apache 2.0 licence, keeps the MinIO features Garage lacks, file versioning, object lock and bucket policies, but it has no web interface at all and one access key for every app.
