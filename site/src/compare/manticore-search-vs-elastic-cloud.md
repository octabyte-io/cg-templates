---
app: manticore-search
vs: elastic-cloud
vsUrl: https://www.elastic.co/cloud
title: "Manticore Search vs Elastic Cloud: pricing"
description: "Manticore Search vs Elastic Cloud: free, open-source search you query with SQL on your own server, against Elastic's paid hosted Elasticsearch and Kibana."
lede: "Manticore Search or Elastic Cloud comes down to cost and the Elastic stack: Manticore Search is a free, open-source search database you run on your own server and query with SQL, while Elastic Cloud is Elastic's paid hosted Elasticsearch, with Kibana and its Observability and Security apps. Manticore suits developers who want light full-text, vector and log search with no usage bill. Elastic Cloud suits teams who want a managed service and rely on Kibana 8."
checked: 2026-12
glance:
  - label: Price
    app: "Free and open source, with no paid edition; you pay only for the server"
    vs: "Hosted from $99 a month (Standard) to $184 (Enterprise); Serverless billed by usage"
  - label: Hosting
    app: "On your own server; the makers offer no hosted version"
    vs: "Elastic's managed service on AWS, Google Cloud and Azure; Elasticsearch can also be self-managed"
  - label: Source code
    app: "Open source, GPL-3.0-or-later"
    vs: "Elasticsearch source under AGPLv3, SSPL or Elastic License 2.0; Elastic Cloud is a paid service"
  - label: How you search
    app: "SQL over the MySQL protocol, or a JSON HTTP API"
    vs: "Elasticsearch's own JSON query language"
  - label: Search features
    app: "Full-text ranking, filters, facets, fuzzy search, autocomplete, geo, vector and hybrid search"
    vs: "Full-text, vector and hybrid search, with machine learning on Platinum and Enterprise"
  - label: Dashboards
    app: "No web screen; works with Grafana, Superset, Kibana 7.6 or OpenSearch Dashboards (with limits)"
    vs: "Kibana included, with Observability and Security apps"
  - label: Log shipping
    app: "Accepts Elasticsearch-style bulk writes from Logstash, Filebeat, Fluent Bit and Vector"
    vs: "Takes data from Elastic's own Logstash and Filebeat"
  - label: Support and uptime
    app: "No SLA; the makers sell support, consulting and training"
    vs: "Support on every tier; 99.95% monthly uptime SLA on Platinum and Enterprise"
chooseApp:
  - "You want no monthly bill that grows with your data: self-hosted Manticore Search costs only the server."
  - "You want your records, logs and visitors' searches on your own server."
  - "You want a light server, queried with plain SQL from any MySQL client."
  - "You want every feature, including vector and hybrid search, in one open-source edition with no paid tier."
  - "Your log shippers already write to Elasticsearch and you want them to keep working with small changes."
chooseVs:
  - "You want a managed service, with no server, upgrades or backups to look after."
  - "You rely on Kibana 8, or on Elastic's Observability and Security apps, which Manticore Search does not run."
  - "You need a 99.95% uptime SLA and 24/7 support, which Elastic offers on Platinum and Enterprise."
  - "You want machine learning jobs, cross-cluster replication or SAML single sign-on from one vendor."
  - "Your team is not technical: Manticore Search has no web screen, so a developer runs it."
moving: "There is no migration tool from Elastic Cloud to Manticore Search, so you reload your data. Sign in to Manticore's API as admin with the password Cloudgate shows, create a table for each Elasticsearch index with the fields you search and filter on, and re-send your documents in the same Elasticsearch bulk format, or point Logstash, Filebeat, Fluent Bit or Vector at Manticore's address. A developer then rewrites your app's searches as SQL or Manticore JSON queries. Kibana dashboards do not carry over: rebuild the ones you need in Grafana or OpenSearch Dashboards. Compare results side by side, then turn off your Elastic Cloud deployment."
faq:
  - q: Is Manticore Search better than Elastic Cloud?
    a: "Manticore Search is better than Elastic Cloud for developers who want free, light full-text, vector and log search on their own server, queried with SQL. Elastic Cloud is better for teams who want a managed service with Kibana 8, Elastic's Observability and Security apps, and a support SLA."
  - q: Is Manticore Search free?
    a: "Yes. Manticore Search is free and open source under the GPL-3.0-or-later licence, with no paid edition, while Elastic Cloud Hosted starts at $99 a month. To run Manticore Search you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does Elastic Cloud cost compared with Manticore Search?
    a: "As of December 2026, Elastic Cloud Hosted starts at $99 a month on Standard, $114 on Gold, $131 on Platinum and $184 on Enterprise, for a 120 GB, two-zone setup. Elastic Cloud Serverless is billed by usage. Self-hosted Manticore Search has no fee; you pay only for the server."
  - q: Can I move from Elasticsearch to Manticore Search?
    a: "Yes, with a developer. Manticore Search has no import tool, but it accepts Elasticsearch's bulk write format, so you re-send your documents or point log shippers at it. Searches must be rewritten in SQL or Manticore's JSON format, and Kibana dashboards do not move from Elastic Cloud."
  - q: Does Manticore Search work with Kibana?
    a: "Only Kibana 7.6 is tested and recommended for Manticore Search; Kibana 8, which Elastic Cloud runs, is not supported. Manticore Search also works with Grafana, Apache Superset and, with some limits, OpenSearch Dashboards."
  - q: Is Manticore Search faster than Elasticsearch?
    a: "Manticore Search's makers say so in their own benchmarks, for example about 3.85 times faster than tuned Elasticsearch on more than 100 million Hacker News comments, but they note results depend on the workload. Test Manticore Search and Elasticsearch with your own data before you decide."
sources:
  - title: Elastic Cloud Hosted pricing
    url: https://www.elastic.co/pricing/cloud-hosted
  - title: Elastic Cloud Serverless pricing
    url: https://www.elastic.co/pricing/serverless-search
  - title: Elastic Cloud
    url: https://www.elastic.co/cloud
  - title: Elastic licensing FAQ
    url: https://www.elastic.co/pricing/faq/licensing
  - title: Manticore Search on GitHub
    url: https://github.com/manticoresoftware/manticoresearch
  - title: Manticore Search and Kibana
    url: https://manual.manticoresearch.com/Integration/Kibana
---

### Manticore Search and Elastic Cloud pricing

As of December 2026, Elastic's pricing page shows two ways to buy Elastic Cloud, both paid monthly as you go or prepaid:

- **Hosted**: priced by the resources you use. Elastic quotes "as low as" $99 a month on **Standard**, $114 on **Gold**, $131 on **Platinum** and $184 on **Enterprise**, based on a production setup with 120 GB of storage across two zones.
- **Serverless**: billed by usage, from as low as $0.09 per compute unit an hour for search and $0.14 for ingest, plus storage from $0.047 per GB a month. Elastic's example puts a small 2 GB development project at about $24 to $27 a month.

New accounts get a 14-day free trial with no credit card.

Manticore Search has no licence fee and no usage fee. Your cost is the server, and the memory it needs grows with your tables. An empty Manticore uses about 40 MB, and columnar storage keeps tables larger than memory searchable.

### Hosting and licence: managed service or your own server

Elastic Cloud runs Elasticsearch and Kibana for you on AWS, Google Cloud or Azure, and handles capacity and upgrades. Elasticsearch itself can also be self-managed: its source is available under AGPLv3, SSPL or the Elastic License 2.0, and Elastic sells self-managed subscriptions licensed by node and memory.

Manticore Search is open source under GPL-3.0-or-later, with no paid edition and no hosted version from its makers. It runs on your own server, so your data stays with you, and you look after updates and backups.

### Searching: SQL against Elasticsearch queries

Both do full-text search with ranking, filters, facets, geo search, and vector and hybrid search. Manticore Search is SQL-first: any MySQL client can connect, and there is also a JSON HTTP API and official libraries for PHP, Python, JavaScript, Java, Go, Rust and more. It adds fuzzy search, spelling correction, autocomplete and Chinese word segmentation, and can sync data from MySQL, PostgreSQL or Kafka.

Elasticsearch has its own JSON query language. Code written for it does not run against Manticore, so moving means rewriting your searches.

### Logs and the Elastic stack

Manticore Search accepts Elasticsearch-style bulk writes, so Logstash, Filebeat, Fluent Bit and Vector can send logs to it. What it does not have is the rest of the Elastic stack:

- **Kibana 8.** Manticore supports only Kibana 7.6, and even then Canvas, Maps, APM, SIEM and the monitoring apps do not work. Grafana, Apache Superset and OpenSearch Dashboards are the usual chart tools.
- **Observability and Security apps.** Elastic Cloud includes log analytics, infrastructure monitoring and SIEM. Manticore is a search database only.
- **Paid-tier features.** Elastic adds alerting with Watcher and reporting on Gold, machine learning and cross-cluster replication on Platinum, and SAML single sign-on and searchable snapshots on Enterprise.

### Support and uptime guarantees

Elastic includes support on every tier, from a three-business-day target on Standard to 24/7 support on Platinum, and offers a 99.95% monthly uptime SLA on Platinum and Enterprise. Manticore Search has no SLA; its makers sell support, consulting and training. A self-hosted Manticore server is as available as you make it; replication across several servers helps.
