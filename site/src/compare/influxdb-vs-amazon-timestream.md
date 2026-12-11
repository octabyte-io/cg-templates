---
app: influxdb
vs: amazon-timestream
vsUrl: https://aws.amazon.com/timestream/
title: "InfluxDB vs Amazon Timestream: price, hosting"
description: "InfluxDB vs Amazon Timestream: InfluxDB is free, open source and runs on your server; Timestream is AWS's metered service. Compare price, scaling and migration."
lede: "InfluxDB or Amazon Timestream comes down to who runs the database: self-hosted InfluxDB is free, open source and runs on your own server with no usage fees, while Timestream is AWS's managed service, billed by the hour or by usage. InfluxDB suits developers, homelabs and IoT teams whose data fits on one server. Timestream suits teams already on AWS that want backups, upgrades, failover and scaling handled for them."
checked: 2026-12
glance:
  - label: Price
    app: "Free; you pay only for the server it runs on"
    vs: "Pay as you go; for example $0.956 an hour for a db.influx.2xlarge instance, plus storage"
  - label: Hosting
    app: "On your own server"
    vs: "AWS only, in the AWS Region you choose"
  - label: Source code
    app: "Open source, MIT licence"
    vs: "Proprietary AWS service; its InfluxDB engines are open-source InfluxDB run by AWS"
  - label: Engines
    app: "InfluxDB 2 with its built-in web UI"
    vs: "Timestream for InfluxDB (InfluxDB 2 or 3); LiveAnalytics is closed to new customers"
  - label: Queries
    app: "Flux and InfluxQL, in the web UI, the API or Grafana"
    vs: "Flux and InfluxQL on InfluxDB 2; SQL with time series functions on LiveAnalytics"
  - label: Scaling and availability
    app: "One server, no clustering; you grow it by moving to a bigger server"
    vs: "Multi-AZ failover and read replicas; InfluxDB 3 Enterprise clusters; LiveAnalytics scales on its own"
  - label: Backups and upgrades
    app: "Yours to run, with influx backup or volume backups"
    vs: "AWS backs up the database and keeps the software up to date"
  - label: Moving from Timestream
    app: "Export LiveAnalytics data to S3 and write it into a bucket; no one-click import"
    vs: "Not needed"
chooseApp:
  - "You want no usage or instance bill: InfluxDB is free, and your only cost is the server."
  - "You want your metrics and sensor data on your own server, outside AWS."
  - "Your data fits on one server, as it does for a homelab, a few servers or a fleet of sensors."
  - "You want the same InfluxDB 2 web UI, Flux, InfluxQL and API that AWS's managed InfluxDB offers, without an AWS account."
  - "You want an open-source licence (MIT) you can read and audit."
chooseVs:
  - "You want AWS to run the database: automatic backups, software updates and no host to look after."
  - "You need high availability: Timestream for InfluxDB offers Multi-AZ deployments with a standby in another Availability Zone, and read replicas."
  - "You need more than one server can give: AWS runs InfluxDB 3 Enterprise clusters with up to 4 writer nodes and 13 reader nodes."
  - "Your data already flows through AWS IoT Core, Kinesis or Amazon MSK, or you use Amazon SageMaker AI on it."
  - "You already run Timestream for LiveAnalytics and want its serverless scaling and SQL without changing anything."
moving: "From Timestream for LiveAnalytics there is no one-click import. AWS's migration guide exports your tables to Amazon S3 and then loads them into InfluxDB, and the same files can be written into a self-hosted InfluxDB bucket, with Timestream's dimensions becoming InfluxDB tags and its measures becoming fields. From Timestream for InfluxDB 2 the move is simpler, because both run the same InfluxDB 2 API: Telegraf, your devices and your code need only the new address and an API token. In both cases, set a retention period on each bucket, rebuild your dashboards and alerts, and run both side by side for a while before you stop writing to Timestream. SQL queries from LiveAnalytics do not carry over; rewrite them in InfluxQL or Flux."
faq:
  - q: Is InfluxDB better than Amazon Timestream?
    a: "Self-hosted InfluxDB is better than Amazon Timestream when you want no usage fees and your data on your own server, and one server can hold it. Amazon Timestream is better when you want AWS to handle backups, upgrades, failover and scaling, or when your data already lives in AWS."
  - q: Is InfluxDB free?
    a: "Yes. InfluxDB OSS 2 is free and open source under the MIT licence, with nothing behind a paywall, while Amazon Timestream charges for instance hours, storage or usage. To run InfluxDB you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: Is Amazon Timestream being discontinued?
    a: "Partly. AWS closed Amazon Timestream for LiveAnalytics to new customers on 20 June 2025; existing customers can keep using it. AWS now recommends Amazon Timestream for InfluxDB, its managed InfluxDB service; self-hosted InfluxDB is the same open-source database, run on your own server."
  - q: Is self-hosted InfluxDB the same as Amazon Timestream for InfluxDB?
    a: "It is the same open-source database. Amazon Timestream for InfluxDB runs InfluxDB 2 or InfluxDB 3 for you on AWS, with backups, updates and optional failover; self-hosted InfluxDB 2 runs on your server with the same web UI and API, and you look after it yourself."
  - q: Can I move my data from Amazon Timestream to InfluxDB?
    a: "Yes, with some work. AWS documents exporting Amazon Timestream for LiveAnalytics data to Amazon S3 and loading it into InfluxDB; there is no one-click import. From Amazon Timestream for InfluxDB 2, InfluxDB uses the same API, so your writers need only a new address and token."
  - q: How much does Amazon Timestream cost compared with InfluxDB?
    a: "As of December 2026, AWS's pricing examples show Amazon Timestream for InfluxDB at $0.956 an hour for a db.influx.2xlarge instance (about $1.91 with Multi-AZ), plus storage from $0.10 per GB a month. Self-hosted InfluxDB has no licence or usage fee; you pay only for your server."
sources:
  - title: Amazon Timestream pricing
    url: https://aws.amazon.com/timestream/pricing/
  - title: What is Timestream for InfluxDB?
    url: https://docs.aws.amazon.com/timestream/latest/developerguide/timestream-for-influxdb.html
  - title: Timestream for LiveAnalytics availability change
    url: https://docs.aws.amazon.com/timestream/latest/developerguide/AmazonTimestreamForLiveAnalytics-availability-change.html
  - title: What is Timestream for LiveAnalytics?
    url: https://docs.aws.amazon.com/timestream/latest/developerguide/what-is-timestream.html
  - title: Timestream migration guide
    url: https://docs.aws.amazon.com/timestream/latest/developerguide/migration-guide.html
  - title: Timestream for InfluxDB 3 clusters FAQ
    url: https://docs.aws.amazon.com/timestream/latest/developerguide/faq-clusters.html
  - title: InfluxDB OSS 2 documentation
    url: https://docs.influxdata.com/influxdb/v2/
  - title: InfluxDB on GitHub
    url: https://github.com/influxdata/influxdb
---

### InfluxDB and Amazon Timestream pricing

As of December 2026, Amazon Timestream has two engines, priced differently. AWS's pricing page shows its prices as worked examples and names no Region, and it shows no free tier.

**Timestream for InfluxDB** is billed per instance hour, in 1-second steps with a 10-minute minimum, plus storage:

- **db.influx.2xlarge** (8 vCPUs, 64 GiB): $0.956 an hour, or $1.913 with Multi-AZ.
- **db.influx.8xlarge** (32 vCPUs, 256 GiB): $3.825 an hour, or $7.65 with Multi-AZ.
- **Storage**: from $0.10 per GB a month (3K IOPS, Single-AZ) to $1.00 (16K IOPS, Multi-AZ).

The smallest class, db.influx.medium, has 1 vCPU and 8 GiB of memory; the pricing page doesn't show its hourly rate.

**Timestream for LiveAnalytics**, for existing customers, is billed by use: $0.50 per million 1 KiB writes, $0.036 per GB-hour in the memory store, $0.03 per GB a month in the magnetic store (100 GB minimum per account and Region), and $0.518 per TCU-hour for queries.

Self-hosted InfluxDB OSS 2 has no licence fee and no charge per write, query or gigabyte. You pay for the server, and InfluxData publishes no official minimum size, so a small server is enough for a homelab or a few hosts.

### Timestream for LiveAnalytics or Timestream for InfluxDB

AWS closed Timestream for LiveAnalytics to new customers on 20 June 2025. It keeps running for existing customers, and AWS recommends Timestream for InfluxDB to new ones. So for most people today, "InfluxDB vs Amazon Timestream" means running InfluxDB yourself or paying AWS to run it.

Timestream for InfluxDB runs open-source InfluxDB 2, with the same web UI, API, Flux and InfluxQL, or InfluxDB 3 in a Core or Enterprise edition. AWS gives no host access: you use the database through its API and UI.

### Scaling, availability and upkeep

This is where Timestream earns its price. On Timestream for InfluxDB, AWS backs up the database, keeps the software up to date and, with Multi-AZ, keeps a standby in a second Availability Zone for failover. It offers read replicas, storage up to 16 TiB, and InfluxDB 3 Enterprise clusters of up to 4 writer and 13 reader nodes. LiveAnalytics is serverless and scales on its own.

Self-hosted InfluxDB OSS 2 runs on one server. There is no clustering or failover, and you look after backups, upgrades and disk space. Memory use grows with series cardinality, the number of unique tag combinations, on both your server and AWS's.

### Querying, dashboards and alerts

InfluxDB 2 has a web UI with a Data Explorer for charts without code, a script editor, dashboards, scheduled tasks that downsample old data, retention periods per bucket, and checks that send alerts. Telegraf collects data, and [Grafana](../../templates/grafana/) reads from it with its built-in InfluxDB data source. Timestream for InfluxDB 2 has the same UI.

LiveAnalytics works differently: you query with SQL and built-in time series functions, recent data sits in a memory store and older data moves to a cheaper magnetic store on its own. You chart it in Grafana or in BI tools over JDBC, and it takes data from AWS IoT Core, Kinesis, Amazon MSK and Telegraf.

### Where your data lives

With Timestream, your data stays in AWS, in the Region you pick; LiveAnalytics encrypts it at rest and in transit. With self-hosted InfluxDB, it stays on the server you run, with whichever provider you choose, and nothing is metered.
