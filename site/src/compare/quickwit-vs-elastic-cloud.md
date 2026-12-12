---
app: quickwit
vs: elastic-cloud
vsUrl: https://www.elastic.co/cloud
title: "Quickwit vs Elastic Cloud: price, logs, hosting"
description: "Quickwit vs Elastic Cloud: Quickwit is free, open-source log search on your own server; Elastic Cloud bills by resources or GB. Compare price and features."
lede: "Quickwit or Elastic Cloud comes down to cost and scope: Quickwit is a free, open-source search engine for logs and traces that runs on your own server, while Elastic Cloud is Elastic's paid hosted Elasticsearch and Kibana, billed by the resources you run or the gigabytes you send. Quickwit suits teams that mainly search logs and traces. Elastic Cloud suits teams that want Kibana, alerts, machine learning and security tools in one managed service."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no fee per gigabyte or per host; you pay only for the server"
    vs: "Hosted from $99 a month (Standard); Serverless logs from $0.07 per GB sent plus storage"
  - label: Hosting
    app: "On your own server, with indexes on local disk or object storage such as S3"
    vs: "Elastic's cloud; Elasticsearch can also be self-managed"
  - label: Source code
    app: "Open source, Apache-2.0"
    vs: "Elasticsearch under AGPL-3.0, SSPL or the Elastic License 2.0; the cloud service is proprietary"
  - label: What it is for
    app: "Searching logs and traces that are only ever added"
    vs: "General search and analytics: logs, metrics, traces, security data and site search"
  - label: Dashboards and alerts
    app: "None built in; a web query editor, plus Grafana for dashboards and alerts"
    vs: "Kibana dashboards and alerting on every tier"
  - label: Elasticsearch compatibility
    app: "Bulk upload, search, multi search, scroll, cat indices and field caps requests"
    vs: "Full Elasticsearch API"
  - label: Traces
    app: "OpenTelemetry traces, viewed in Jaeger or Grafana"
    vs: "APM and OpenTelemetry traces in Kibana"
  - label: Sign-in and users
    app: "No users or roles; Cloudgate adds one shared sign-in"
    vs: "Users and roles; SAML single sign-on on the Enterprise tier"
chooseApp:
  - "Your Elastic bill grows with every gigabyte of logs, and you would rather pay only for a server."
  - "You mainly search logs and traces and don't need Elasticsearch as a general search engine."
  - "Your log senders already speak Elasticsearch or OpenTelemetry, so they need only a new address."
  - "Your logs hold customer details that should stay on your own server."
  - "You already use Grafana and want logs and traces next to your other dashboards."
chooseVs:
  - "You want Kibana: dashboards, alerting and log exploration in one place, without adding Grafana."
  - "You use Elasticsearch for more than logs, such as site search, metrics or security analytics."
  - "You need machine learning, cross-cluster replication or searchable snapshots, which Elastic sells on its higher tiers."
  - "You want users, roles and single sign-on rather than one shared password."
  - "You want a managed service with support contacts and a 99.95% uptime SLA on the Platinum and Enterprise tiers."
moving: "Quickwit cannot import your Elasticsearch indexes, so you send new data to it and run both side by side while your history in Elastic Cloud ages out. Sign in with the username admin and the password Cloudgate shows. Logs and traces sent over OpenTelemetry go into indexes Quickwit creates for them; for other data, create an index through its API with a short YAML config. Then point the OpenTelemetry Collector, Vector or Fluent Bit at your Quickwit address with the same login, or point senders that write to Elasticsearch at Quickwit's Elasticsearch-compatible bulk upload. Kibana dashboards, alert rules and Elastic integrations do not carry over: rebuild your main searches in Quickwit's query editor and your dashboards and alerts in Grafana."
faq:
  - q: Is Quickwit better than Elastic Cloud?
    a: "Quickwit is better than Elastic Cloud for teams that mainly search logs and traces and want no fee per gigabyte on their own server. Elastic Cloud is better for teams that need Kibana dashboards and alerts, machine learning, security tools or Elasticsearch as a general search engine, run as a managed service."
  - q: Is Quickwit free?
    a: "Yes. Quickwit is free and open source under the Apache 2.0 licence, with no paid edition and no limit on data, while Elastic Cloud is a paid service. To run Quickwit you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does Elastic Cloud cost compared with Quickwit?
    a: "As of December 2026, Elastic Cloud Hosted starts at $99 a month on the Standard tier, and Serverless Logs Essentials starts at $0.07 per GB sent in plus $0.017 per GB kept each month. Quickwit has no licence fee or per-gigabyte charge; you pay only for the server and its storage."
  - q: Can I move my Elasticsearch data to Quickwit?
    a: "Not directly. Quickwit has no importer for Elasticsearch indexes, so you point your log senders at Quickwit and keep Elastic Cloud read-only until the old logs are no longer needed. Senders that write to Elasticsearch can use Quickwit's Elasticsearch-compatible bulk upload."
  - q: Does Quickwit work with Kibana?
    a: "No. Kibana comes with Elastic Cloud, but Quickwit understands only part of the Elasticsearch API and has no Kibana of its own. You search in Quickwit's web query editor, build dashboards and alerts in Grafana with the Quickwit data source, and view traces in Jaeger."
  - q: Who maintains Quickwit, and is it still open source?
    a: "Datadog bought Quickwit in January 2025 and moved the project from the AGPL to the Apache 2.0 licence, so Quickwit can be used for any purpose and is still published on GitHub. Elastic Cloud, by comparison, is a proprietary service, though Elasticsearch's own code is offered under the AGPL-3.0 among other licences."
sources:
  - title: Elastic Cloud Hosted pricing
    url: https://www.elastic.co/pricing/cloud-hosted
  - title: Elastic Serverless Observability pricing
    url: https://www.elastic.co/pricing/serverless-observability
  - title: Elastic pricing overview
    url: https://www.elastic.co/pricing
  - title: Elastic licensing FAQ
    url: https://www.elastic.co/pricing/faq/licensing
  - title: Quickwit on GitHub
    url: https://github.com/quickwit-oss/quickwit
  - title: Quickwit Elasticsearch-compatible API
    url: https://quickwit.io/docs/reference/es_compatible_api
  - title: Datadog acquires Quickwit
    url: https://www.datadoghq.com/blog/datadog-acquires-quickwit/
---

### Quickwit and Elastic Cloud pricing

As of December 2026, Elastic Cloud comes in two forms.

**Elastic Cloud Hosted** is billed by the resources you run, pay as you go or prepaid. Elastic shows these starting prices a month, for 120 GB of storage across two zones:

- **Standard**: $99, with Elasticsearch, Kibana, alerting and limited support.
- **Gold**: $114, adding reporting and Watcher.
- **Platinum**: $131, adding advanced security, machine learning and a 99.95% uptime SLA.
- **Enterprise**: $184, adding searchable snapshots and SAML single sign-on.

**Elastic Cloud Serverless** for observability is billed by data. Logs Essentials starts at $0.07 per GB sent in and $0.017 per GB kept each month; Observability Complete starts at $0.09 per GB sent in and $0.019 per GB kept. The first 50 GB of data sent out each month is free, then $0.05 per GB.

Quickwit has no licence fee and no charge per gigabyte. Your cost is the server and its disk. Cloudgate runs it on a large server; Quickwit's own sizing guide asks for at least 8 GB of memory for heavy production indexing.

### Logs and traces, or everything Elasticsearch does

Elasticsearch is a general search and analytics engine. Teams use it for logs, metrics, traces, security data and search on their own sites, and Kibana gives them dashboards, alerts and log exploration on top.

Quickwit is narrower. It is built for logs and traces that are only ever added, never edited, and it keeps its indexes on cheap storage such as local disk or S3. It can start without a schema, keeps data until a retention policy removes it, and deletes specific records with delete tasks. It does not update single documents and has no metrics yet.

### Keeping your Elasticsearch tools

Quickwit accepts a subset of the Elasticsearch API: bulk uploads, search, multi search, scroll, cat indices and field caps. Many log senders and clients that write to Elasticsearch need only a new address. Quickwit also takes data from the OpenTelemetry Collector, Vector, Fluent Bit and Docker logs, and from Kafka, Kinesis and Pulsar.

Tools that need the full Elasticsearch API, Kibana among them, do not work with Quickwit.

### Dashboards, alerts and traces

Quickwit's web page is a query editor: pick an index, search, and open each match in full. For charts and alerts you add Grafana with the official Quickwit data source. Traces sent over OpenTelemetry are stored in Quickwit and viewed in Jaeger or Grafana.

Elastic Cloud has all of this in Kibana, plus APM, machine learning on the Platinum tier and above, and security tools.

### Hosting and licence

Elastic Cloud runs on Elastic's cloud. Elasticsearch itself can also be self-managed, and since 2024 its source code is offered under the AGPL-3.0 as well as the SSPL and the Elastic License 2.0.

Quickwit runs on your own server under the Apache 2.0 licence. It has no user accounts or roles, so Cloudgate puts one shared sign-in in front of it, and log senders use the same username and password.
