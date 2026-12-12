---
apps:
  seaweedfs:
    fit: "Speaks the same S3 API, so the AWS command line and SDKs, rclone, restic and apps that store uploads in S3 work with it by changing the address and keys. It has buckets, S3 users, groups and access policies, server-side encryption and a web Admin UI with a file browser. This setup runs on one server and keeps one copy of your data, without the copies across data centres, storage classes and the rest of AWS that Amazon S3 comes with."
    import: no
  garage:
    fit: "Speaks the same S3 API, so rclone, restic, Kopia, Duplicati, the AWS command line and apps such as Nextcloud keep working once you change the address and keys. It is lighter and simpler than SeaweedFS: one small program with a web interface for buckets, access keys with per-bucket permissions and bucket size limits, but no file browser, no file versioning, object lock or bucket policies. This setup runs on one server with one copy of your data, without Amazon's copies across data centres."
    import: no
  zenko-cloudserver:
    fit: "Speaks the S3 API, so the AWS command line and SDKs, rclone, s3cmd, Cyberduck and apps with an S3 storage setting work once you change the address and keys. Unlike SeaweedFS and Garage it keeps file versions, locks files against deletion with object lock, and applies bucket policies and CORS rules. It has no web interface at all and one access key for everything, and this setup keeps one copy of your data on one server."
    import: no
moving: |
  There is no importer, so copy your data with an S3 tool. In SeaweedFS's Admin UI, create a bucket for each Amazon S3 bucket you move, then use rclone, which talks to both, to copy or sync each bucket from Amazon S3 to your SeaweedFS S3 address with the access key and secret key from setup. Large buckets take time, and Amazon may charge for the data you download out of S3. Then change each app and backup tool to the SeaweedFS S3 address and keys; most S3 tools have a setting for a custom endpoint, and SeaweedFS accepts any region name, such as us-east-1. Check that new files arrive, then stop writing to Amazon S3. Set up backups of the SeaweedFS server too, because one server holds one copy.

  Moving to Garage works the same way. Sign in to its web interface with the admin token, create a bucket for each Amazon S3 bucket and an access key allowed to write to them, then copy each bucket with rclone to Garage's S3 address, using the region name garage and path-style addresses. Point your apps and backup tools at Garage, check that new files arrive, then stop writing to Amazon S3 and back up Garage's volumes elsewhere.

  Moving to Zenko CloudServer works the same way, without a web interface. Create each bucket with an S3 tool such as the AWS command line, using CloudServer's S3 address and the access key and secret key Cloudgate generated, and turn on versioning or object lock when you create a bucket that needs them. Copy each bucket with rclone, point your apps and backup tools at the new address and keys, and back up the server's volume elsewhere, because one server holds one copy.
faq:
  - q: "Do my S3 tools and apps work with SeaweedFS?"
    a: "Most do. SeaweedFS speaks the S3 API, so the AWS command line and SDKs, rclone, restic and apps that offer S3-compatible storage connect to it once you set the endpoint address, access key and secret key. Use path-style addresses where a tool asks, and any region name."
  - q: "Is SeaweedFS as safe for my data as Amazon S3?"
    a: "Not in this setup. Amazon S3 stores copies of your data across several data centres; this SeaweedFS template runs on one server with one copy, so a failed disk can lose data unless you back the server up. SeaweedFS can replicate data across several servers, which is beyond this one-server setup."
  - q: "Does SeaweedFS have a web page to browse my files?"
    a: "Yes. Its Admin UI shows storage use and buckets, manages S3 users and policies, and has a file browser to upload, download and organise files in a bucket. It is not a Dropbox-style app with sync and phone apps."
  - q: "Should I choose SeaweedFS or Garage?"
    a: "Choose SeaweedFS if you want a file browser in the web interface, S3 users, groups and access policies, and server-side encryption. Choose Garage for lighter, simpler S3 storage on a modest server, managed through buckets and per-bucket access keys, if you can do without file versioning, object lock and bucket policies. Both work with the same S3 tools."
  - q: "Does Garage have a web page to browse my files?"
    a: "No. Garage's web interface manages buckets, access keys and storage health, not the files inside buckets. Browse files with an S3 tool such as Cyberduck or rclone."
  - q: "Can I move my files from Amazon S3 to SeaweedFS?"
    a: "Yes, with an S3 tool such as rclone, which copies bucket by bucket from Amazon S3 to your SeaweedFS address. There is no one-click import, and Amazon may charge for the data you download out of S3."
  - q: "Does Zenko CloudServer have a web interface?"
    a: "No. Zenko CloudServer has no web pages at all: you create buckets and manage files with S3 tools such as the AWS command line, rclone or Cyberduck. Opening its address in a browser shows an S3 access-denied message, which is normal."
  - q: "When should I choose Zenko CloudServer over SeaweedFS or Garage?"
    a: "When you need file versions, object lock or bucket policies and are happy to work only through S3 tools. Zenko CloudServer has no web interface and one access key for every app; SeaweedFS and Garage both have a web interface and separate keys."
developer: "No. Cloudgate installs SeaweedFS or Garage and gives it one web address for its web interface and another for S3. Anyone comfortable with an app's settings can create a bucket and paste the S3 address and keys into a backup tool or an app that supports S3 storage. Your own software needs a developer only to change its S3 endpoint, as it would for any S3-compatible service."
---

Amazon S3 is Amazon Web Services' object storage: apps, websites and backup tools keep files in buckets and reach them through the S3 API, which many other storage products also support. It is billed for each gigabyte stored, for requests, and for data sent out to the internet beyond a monthly free allowance, so the bill grows with how much you keep and how often it is read.

Teams look for an Amazon S3 alternative when storage and download costs climb, when backups and uploads should stay on a server they control, or when they want S3 storage without an AWS account. Self-hosted SeaweedFS gives you your own S3-compatible storage, so the same tools and apps keep working, for one fixed server cost. Garage does the same job in a lighter package, with fewer features: no file browser, versioning or bucket policies. In these setups each runs on one server with one copy of your data, so you back it up yourself.

Zenko CloudServer, Scality's open-source S3 server, adds file versioning, object lock and bucket policies, but it has no web interface, so you manage it only through S3 tools, with one access key.
