---
app: zenko-cloudserver
vs: amazon-s3
vsUrl: https://aws.amazon.com/s3/
title: "Zenko CloudServer vs Amazon S3: cost, features"
description: "Zenko CloudServer vs Amazon S3: CloudServer is free S3 storage with versioning and object lock on your server; Amazon S3 bills per GB, request and download."
lede: "Zenko CloudServer or Amazon S3 comes down to a fixed server cost against pay-as-you-go storage: Zenko CloudServer is free, open-source storage from Scality that speaks the S3 API on your own server, while Amazon S3 bills for every gigabyte stored, every request and data sent out beyond a monthly allowance. CloudServer suits teams used to S3 tools who want versioning and object lock. Amazon S3 suits teams that want a web console, many users and copies across data centres."
checked: 2026-12
glance:
  - label: Price
    app: "Free and open source, with no paid edition; you pay for the server and its disk"
    vs: "S3 Standard from $0.023 per GB a month in US East, plus requests and data sent out"
  - label: Hosting
    app: "On your own server"
    vs: "AWS's cloud, in the region you choose"
  - label: Source code
    app: "Open source, Apache-2.0"
    vs: "Proprietary"
  - label: S3 API
    app: "S3-compatible: the AWS command line, SDKs, s3cmd, Cyberduck and rclone work with a custom endpoint"
    vs: "The original S3 API"
  - label: Copies of your data
    app: "One copy on one server in this setup"
    vs: "S3 Standard stores data across at least 3 Availability Zones"
  - label: Versioning and object lock
    app: "Both supported"
    vs: "Both available"
  - label: Users and access
    app: "One access key for everything, plus bucket policies; separate users need Scality's proprietary Vault"
    vs: "IAM users and roles, bucket policies and access control lists"
  - label: Web console
    app: "None; you manage buckets and files with S3 tools"
    vs: "AWS Management Console"
chooseApp:
  - "You want a fixed monthly cost: no per-GB, per-request or download charges, only your server."
  - "You want versioning and object lock on your own disk, for backups that can't be deleted before a date you set."
  - "Your tools already speak S3, so they work by changing the address and keys."
  - "You want an S3 address for testing an app's uploads without a paid cloud account."
  - "You want an Apache-2.0 open-source store with no paid edition of its own."
chooseVs:
  - "You want a web console to browse buckets and files; Zenko CloudServer has no web interface."
  - "You need separate users and keys for each person or app; this CloudServer setup has one access key."
  - "You want Amazon to keep copies across several data centres; this CloudServer setup keeps one copy on one server."
  - "You need storage classes such as Glacier for cheap long-term archives, or lifecycle rules that move and expire files."
  - "Your apps already run in AWS and use other AWS services with S3."
moving: "There is no importer, so copy your data with an S3 tool. Create a bucket in Zenko CloudServer for each Amazon S3 bucket you move, using the AWS command line or rclone with CloudServer's address, the access key and secret key from setup, the region us-east-1 and path-style addresses. Turn on versioning or object lock when you create a bucket if you need them. Then use rclone, which talks to both, to copy or sync each bucket from Amazon S3 to CloudServer. Large buckets take time, and Amazon charges for data sent out to the internet beyond the first 100 GB each month. Point each app and backup tool at CloudServer's address and key. IAM users and roles, older object versions, storage classes and lifecycle rules do not carry over, and bucket policies need setting again. Check that new files arrive, then stop writing to Amazon S3, and back up CloudServer's two volumes elsewhere."
faq:
  - q: Is Zenko CloudServer better than Amazon S3?
    a: "Zenko CloudServer is better than Amazon S3 for teams that want S3-compatible storage with versioning and object lock on their own server for a fixed cost, with no charges per gigabyte, request or download. Amazon S3 is better for teams that want a web console, separate users, archive storage classes and copies across several data centres."
  - q: Is Zenko CloudServer free?
    a: "Yes. Zenko CloudServer is free and open source under the Apache 2.0 licence, while Amazon S3 is billed by use. Managing many separate users needs Scality's proprietary Vault, which is not included. To run Zenko CloudServer you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does Amazon S3 cost compared with Zenko CloudServer?
    a: "As of December 2026, Amazon S3 Standard in US East (N. Virginia) costs $0.023 per GB a month for the first 50 TB, plus $0.005 per 1,000 uploads and $0.0004 per 1,000 downloads, and data sent to the internet is charged beyond 100 GB a month. Zenko CloudServer has no licence fee; you pay for the server and its disk."
  - q: Is Zenko CloudServer compatible with Amazon S3?
    a: "Yes. Zenko CloudServer speaks the Amazon S3 API, so the AWS command line and SDKs, s3cmd, Cyberduck, rclone and apps with an S3 storage setting connect to it once you set the endpoint address, access key and secret key. It supports buckets, multipart uploads, versioning, object lock, bucket policies and CORS."
  - q: Does Zenko CloudServer support object lock like Amazon S3?
    a: "Yes. Zenko CloudServer, like Amazon S3, can create a bucket with object lock and a retention period, so files can't be deleted before that date, and it can keep older versions of files with versioning. In this setup it keeps one copy on one server, so back it up elsewhere too."
  - q: Can I move my files from Amazon S3 to Zenko CloudServer?
    a: "Yes, with an S3 tool such as rclone, which copies bucket by bucket from Amazon S3 to Zenko CloudServer. There is no one-click import, and Amazon charges for data downloaded out of S3 beyond the monthly free allowance."
sources:
  - title: Amazon S3 pricing
    url: https://aws.amazon.com/s3/pricing/
  - title: Amazon S3 storage classes
    url: https://aws.amazon.com/s3/storage-classes/
  - title: AWS price list for Amazon S3 (US East)
    url: https://b0.p.awsstatic.com/pricing/2.0/meteredUnitMaps/s3/USD/current/s3.json
  - title: Zenko CloudServer
    url: https://www.zenko.io/cloudserver/
  - title: Zenko CloudServer README (9.6.5)
    url: https://github.com/scality/cloudserver/blob/9.6.5/README.md
  - title: Zenko CloudServer tested clients (9.6.5)
    url: https://github.com/scality/cloudserver/blob/9.6.5/docs/CLIENTS.rst
  - title: Zenko CloudServer bucket policies (9.6.5)
    url: https://github.com/scality/cloudserver/blob/9.6.5/docs/BUCKET_POLICIES.md
  - title: Zenko CloudServer licence (9.6.5)
    url: https://github.com/scality/cloudserver/blob/9.6.5/LICENSE
---

### Zenko CloudServer and Amazon S3 pricing

Amazon S3 is billed by use. As of December 2026, AWS's price list for S3 Standard in US East (N. Virginia) shows:

- **Storage**: $0.023 per GB a month for the first 50 TB, then $0.022 and $0.021 for larger amounts.
- **Requests**: $0.005 per 1,000 uploads, copies and listings, and $0.0004 per 1,000 downloads.
- **Data sent out**: the first 100 GB a month to the internet is free, then charged per GB.

Other regions and storage classes have their own prices.

Zenko CloudServer has no licence fee, no paid edition and no charge per gigabyte or request. Your cost is the server and its disk, the same each month however often files are read. It uses about 600 MB of memory when idle, so a server with 2 GB is a sensible start. Scality sells other storage products, and a proprietary add-on called Vault for many users, but CloudServer itself is free under the Apache 2.0 licence.

### The S3 API and the tools that use it

Zenko CloudServer, formerly called S3 Server, is an S3 API server: buckets, uploads and downloads, multipart uploads, copies and tags. The project lists the AWS command line, s3cmd, Cyberduck, CloudBerry and S3 libraries for JavaScript, Java, Python, Ruby and PHP as tested clients, and its docs cover s3fs for opening a bucket as a folder and Duplicity for backups. rclone works too. Use the region us-east-1 and path-style addresses.

Amazon S3 is where the API comes from, so every S3 feature and tool works with it first, and it works with the rest of AWS.

### Versioning, object lock and bucket policies

Zenko CloudServer shares several data-protection features with Amazon S3. It can:

- **Keep older versions** of a file when versioning is on for a bucket.
- **Lock files against deletion** with object lock and a retention period, for backups that can't be wiped.
- **Apply bucket policies**, for example to make one bucket readable by anyone with a link.
- **Set CORS rules**, so web pages can upload straight to a bucket.

Amazon S3 adds IAM users and roles, eight storage classes from S3 Standard to S3 Glacier Deep Archive, and lifecycle rules that move or expire files. In Zenko CloudServer, expiring files relies on other Zenko services not included here.

### Users, keys and the web console

Zenko CloudServer has no web interface and no sign-in page. Opening its address in a browser shows an S3 Access Denied message, which is normal. You create buckets and look at files with S3 tools such as the AWS command line, rclone or Cyberduck. This setup has one access key for everything; separate users need Scality's proprietary Vault.

Amazon S3 has the AWS Management Console, IAM for users and permissions, and the wider set of AWS tools around it.

### Durability and copies of your data

Amazon S3 Standard stores data across at least three Availability Zones and is designed for 99.999999999% durability and 99.99% availability.

This Zenko CloudServer setup runs on one server and keeps one copy, in two volumes: one for files and one for the bucket list and file index. A failed disk can lose data unless you back up both volumes together, somewhere else.
