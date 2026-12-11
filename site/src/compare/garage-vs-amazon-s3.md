---
app: garage
vs: amazon-s3
vsUrl: https://aws.amazon.com/s3/
title: "Garage vs Amazon S3: cost, features, hosting"
description: "Garage vs Amazon S3: Garage is free, light S3-compatible storage on your own server; Amazon S3 bills per GB, request and download. Compare cost and features."
lede: "Garage or Amazon S3 comes down to a fixed server cost against pay-as-you-go storage: Garage is free, open-source object storage that speaks the S3 API on your own server, while Amazon S3 bills for every gigabyte stored, every request and data downloaded beyond a monthly allowance. Garage suits small teams that want light, simple storage for backups and app uploads. Amazon S3 suits teams that need versioning, object lock, archive classes or the rest of AWS."
checked: 2026-12
glance:
  - label: Price
    app: "Free and open source, with no paid edition; you pay for the server and its disk"
    vs: "S3 Standard from $0.023 per GB a month in US East, plus requests and data sent out"
  - label: Hosting
    app: "On your own server; Garage has no cloud service of its own"
    vs: "AWS's cloud, in the region you choose"
  - label: Source code
    app: "Open source, AGPL-3.0"
    vs: "Proprietary"
  - label: S3 API
    app: "S3-compatible: rclone, restic, the AWS command line and apps work with a custom endpoint"
    vs: "The original S3 API"
  - label: Copies of your data
    app: "One copy on one server in this setup; Garage can replicate across several servers"
    vs: "S3 Standard stores data across at least 3 Availability Zones"
  - label: Versioning and object lock
    app: "Not supported in version 2.6.0"
    vs: "Both available"
  - label: Access control
    app: "Access keys with read, write or owner rights per bucket; no bucket policies or ACLs"
    vs: "IAM, bucket policies and access control lists"
  - label: Web console
    app: "Web interface for buckets, access keys and storage health; no file browser"
    vs: "AWS Management Console"
chooseApp:
  - "You want a fixed monthly cost: no per-GB, per-request or download charges, only your server."
  - "You want backups and app uploads on a disk you control, outside any AWS account."
  - "You want something light: Garage asks for 1 GB of memory and runs as one small program."
  - "Your tools already speak S3, so they work by changing the address and keys."
  - "You want an AGPL-3.0 open-source store with no paid edition or locked features."
chooseVs:
  - "You need file versioning or object lock, for example for backups that can't be deleted; Garage 2.6.0 has neither."
  - "You want Amazon to keep copies across several data centres; this Garage setup keeps one copy on one server."
  - "You need storage classes such as Glacier for cheap long-term archives, or bucket policies and IAM."
  - "You want nothing to run: no disks to replace, updates or backups of the storage server."
  - "Your apps already run in AWS and use other AWS services with S3."
moving: "There is no importer, so copy your data with an S3 tool. Sign in to Garage's web interface with the admin token, create a bucket for each Amazon S3 bucket you move and an access key allowed to write to them, then use rclone, which talks to both, to copy or sync each bucket from Amazon S3 to Garage's S3 address, with the region name garage and path-style addresses. Large buckets take time, and Amazon charges for data sent out to the internet beyond the first 100 GB each month. Then point each app and backup tool at Garage's address and keys. Bucket policies, IAM permissions, object versions and lifecycle rules other than expiry do not carry over. Check that new files arrive, then stop writing to Amazon S3, and back up Garage's volumes elsewhere."
faq:
  - q: Is Garage better than Amazon S3?
    a: "Garage is better than Amazon S3 for small teams that want light S3-compatible storage on their own server for a fixed cost, with no charges per gigabyte, request or download. Amazon S3 is better for teams that need versioning, object lock, archive storage classes, copies across data centres or the rest of AWS."
  - q: Is Garage free?
    a: "Yes. Garage is free and open source under the AGPL 3.0 licence, with no paid edition or locked features, while Amazon S3 is billed by use. To run Garage you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does Amazon S3 cost compared with Garage?
    a: "As of December 2026, Amazon S3 Standard in US East (N. Virginia) costs $0.023 per GB a month for the first 50 TB, plus $0.005 per 1,000 uploads and $0.0004 per 1,000 downloads, and data sent to the internet is charged beyond 100 GB a month. Garage has no licence fee; you pay for the server and its disk."
  - q: Is Garage compatible with Amazon S3?
    a: "Yes, for most uses. Garage speaks the S3 API, so rclone, restic, Kopia, the AWS command line and apps such as Nextcloud connect to it once you set the endpoint, access key and secret key. Garage does not support S3 versioning, object lock, bucket policies, ACLs or storage classes."
  - q: Does Garage support versioning and object lock like Amazon S3?
    a: "No. Garage 2.6.0 keeps no older versions of files and cannot lock files against deletion, both of which Amazon S3 offers. If you need older copies or backups that can't be deleted, keep a separate backup of Garage or use Amazon S3."
  - q: Can I move my files from Amazon S3 to Garage?
    a: "Yes, with an S3 tool such as rclone, which copies bucket by bucket from Amazon S3 to Garage. There is no one-click import, and Amazon charges for data downloaded out of S3 beyond the monthly free allowance."
sources:
  - title: Amazon S3 pricing
    url: https://aws.amazon.com/s3/pricing/
  - title: Amazon S3 storage classes
    url: https://aws.amazon.com/s3/storage-classes/
  - title: AWS price list for Amazon S3 (US East)
    url: https://b0.p.awsstatic.com/pricing/2.0/meteredUnitMaps/s3/USD/current/s3.json
  - title: Garage
    url: https://garagehq.deuxfleurs.fr/
  - title: Garage features
    url: https://garagehq.deuxfleurs.fr/documentation/reference-manual/features/
  - title: Garage S3 compatibility
    url: https://garagehq.deuxfleurs.fr/documentation/reference-manual/s3-compatibility/
  - title: Garage v2.6.0 release
    url: https://git.deuxfleurs.fr/Deuxfleurs/garage/releases/tag/v2.6.0
  - title: Garage licence (v2.6.0)
    url: https://git.deuxfleurs.fr/Deuxfleurs/garage/raw/tag/v2.6.0/LICENSE
---

### Garage and Amazon S3 pricing

Amazon S3 is billed by use. As of December 2026, AWS's price list for S3 Standard in US East (N. Virginia) shows:

- **Storage**: $0.023 per GB a month for the first 50 TB, then $0.022 and $0.021 for larger amounts.
- **Requests**: $0.005 per 1,000 uploads, copies and listings, and $0.0004 per 1,000 downloads.
- **Data sent out**: the first 100 GB a month to the internet is free, then charged per GB.

Other regions and storage classes have their own prices. New AWS customers can get up to $200 in Free Tier credits that apply to S3.

Garage has no licence fee, no paid edition and no charge per gigabyte or request. Your cost is the server and its disk, the same each month however often files are read. Garage's makers list modest needs: 1 GB of memory, 16 GB of disk and any x86_64 processor from the last ten years, or ARM.

### The S3 API

Garage speaks the S3 API, with buckets, multipart uploads, presigned URLs and CORS. rclone, restic, Kopia, Duplicati, the AWS command line and apps such as Nextcloud and Mastodon work with it by changing the endpoint address and keys. Use the region name garage and path-style addresses.

Amazon S3 is where the API comes from, so every S3 feature and tool works with it first, and it works with the rest of AWS.

### What Amazon S3 has that Garage lacks

Garage's own compatibility list shows these S3 features are missing in version 2.6.0:

- **Versioning**: Garage keeps no older versions of a file.
- **Object lock**: files can't be locked against deletion, so there are no immutable backups.
- **Bucket policies and ACLs**: Garage uses its own access keys with read, write or owner rights per bucket instead.
- **Storage classes**: one store on your disk, with no archive tier like Glacier.
- **Lifecycle rules**: only expiring files and cleaning up unfinished uploads.
- **Tagging** of buckets and files.

Amazon S3 offers eight storage classes, from S3 Standard to S3 Glacier Deep Archive, and lifecycle rules that move data between them.

### Durability and copies of your data

Amazon S3 Standard stores data across at least three Availability Zones and is designed for 99.999999999% durability and 99.99% availability, with a 99.9% availability SLA.

Garage is built to keep copies on several servers in different places, but this setup runs on one server and keeps one copy. A failed disk can lose data unless you back the server up elsewhere.

### Managing your storage

Garage has a built-in web interface, added in version 2.6.0, where you sign in with an admin token. It shows storage health and space left, and lets you create buckets and access keys, choose which key can use which bucket, and set a size limit per bucket. It has no file browser, so you look at files with an S3 tool such as Cyberduck or rclone. Garage also stores duplicate data once and can compress it.

Amazon S3 has the AWS Management Console, IAM for users and permissions, and the wider set of AWS tools around it.
