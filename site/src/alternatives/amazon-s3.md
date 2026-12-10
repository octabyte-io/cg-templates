---
apps:
  seaweedfs:
    fit: "Speaks the same S3 API, so the AWS command line and SDKs, rclone, restic and apps that store uploads in S3 work with it by changing the address and keys. It has buckets, S3 users, groups and access policies, server-side encryption and a web Admin UI with a file browser. This setup runs on one server and keeps one copy of your data, without the copies across data centres, storage classes and the rest of AWS that Amazon S3 comes with."
    import: no
moving: |
  There is no importer, so copy your data with an S3 tool. In SeaweedFS's Admin UI, create a bucket for each Amazon S3 bucket you move, then use rclone, which talks to both, to copy or sync each bucket from Amazon S3 to your SeaweedFS S3 address with the access key and secret key from setup. Large buckets take time, and Amazon may charge for the data you download out of S3. Then change each app and backup tool to the SeaweedFS S3 address and keys; most S3 tools have a setting for a custom endpoint, and SeaweedFS accepts any region name, such as us-east-1. Check that new files arrive, then stop writing to Amazon S3. Set up backups of the SeaweedFS server too, because one server holds one copy.
faq:
  - q: "Do my S3 tools and apps work with SeaweedFS?"
    a: "Most do. SeaweedFS speaks the S3 API, so the AWS command line and SDKs, rclone, restic and apps that offer S3-compatible storage connect to it once you set the endpoint address, access key and secret key. Use path-style addresses where a tool asks, and any region name."
  - q: "Is SeaweedFS as safe for my data as Amazon S3?"
    a: "Not in this setup. Amazon S3 stores copies of your data across several data centres; this SeaweedFS template runs on one server with one copy, so a failed disk can lose data unless you back the server up. SeaweedFS can replicate data across several servers, which is beyond this one-server setup."
  - q: "Does SeaweedFS have a web page to browse my files?"
    a: "Yes. Its Admin UI shows storage use and buckets, manages S3 users and policies, and has a file browser to upload, download and organise files in a bucket. It is not a Dropbox-style app with sync and phone apps."
  - q: "Can I move my files from Amazon S3 to SeaweedFS?"
    a: "Yes, with an S3 tool such as rclone, which copies bucket by bucket from Amazon S3 to your SeaweedFS address. There is no one-click import, and Amazon may charge for the data you download out of S3."
developer: "No. Cloudgate installs SeaweedFS and gives it a web address for its Admin UI and another for S3. Anyone comfortable with an app's settings can create a bucket and paste the S3 address and keys into a backup tool or an app that supports S3 storage. Your own software needs a developer only to change its S3 endpoint, as it would for any S3-compatible service."
---

Amazon S3 is Amazon Web Services' object storage: apps, websites and backup tools keep files in buckets and reach them through the S3 API, which many other storage products also support. It is billed for each gigabyte stored, for requests, and for data sent out to the internet beyond a monthly free allowance, so the bill grows with how much you keep and how often it is read.

Teams look for an Amazon S3 alternative when storage and download costs climb, when backups and uploads should stay on a server they control, or when they want S3 storage without an AWS account. Self-hosted SeaweedFS gives you your own S3-compatible storage, so the same tools and apps keep working, for one fixed server cost. In this setup it runs on one server with one copy of your data, so you back it up yourself.
