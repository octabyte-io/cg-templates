---
tagline: Self-hosted log and trace search that speaks Elasticsearch.
category: monitoring
alternativeTo: [elastic-cloud, datadog, splunk]
ease: some-setup
easeNote: You sign in with the username admin and the generated password, then point a log sender such as Vector, Fluent Bit or the OpenTelemetry Collector at Quickwit.
license: Apache-2.0
goodFor: Dev and ops teams that want fast log and trace search on their own server, with Grafana or Jaeger on top
features:
  - title: Search every log line
    text: Full-text search across your logs in a web query editor, with a field list, a date range and each match shown in full.
  - title: Keep your Elasticsearch tools
    text: Quickwit understands Elasticsearch's search and bulk upload requests, so many existing clients and log senders work with a new address.
  - title: Follow a request through your apps
    text: Traces sent over OpenTelemetry are stored and searched too, and you can view them in Jaeger.
  - title: Chart your logs in Grafana
    text: An official Grafana data source lets you build dashboards on top of your Quickwit logs and traces.
  - title: Send logs from the tools you use
    text: Works with the OpenTelemetry Collector, Vector, Fluent Bit and Docker logs, as well as Kafka, Kinesis and Pulsar.
  - title: Start without a schema
    text: Send logs as they are and search any field, or set a strict layout for an index when you want one.
  - title: Decide how long logs stay
    text: Retention policies drop old logs on a schedule, and delete tasks remove specific records when you need to.
switching:
  gain:
    - No fee per gigabyte or per host, only your own server
    - Your logs, which often hold customer details, stay on your server
    - One app to run instead of an Elasticsearch, Logstash and Kibana cluster
    - Many Elasticsearch clients and log senders keep working with a new address
  different:
    - Nothing is imported; you point your senders at Quickwit and start fresh
    - No alerts, dashboards or metrics of its own; you add Grafana for charts
    - No user accounts or roles; everyone shares one sign-in
    - New indexes beyond the OpenTelemetry ones are set up with a short config file, not in the web page
faq:
  - q: Is Quickwit free?
    a: Yes, Quickwit is free and open source under the Apache 2.0 licence, with no paid edition and no limit on data. Datadog bought the company in January 2025 and moved the project from AGPL to Apache 2.0, so you can run it for any purpose. You pay only for your server.
  - q: Is Quickwit a good alternative to Elasticsearch for logs?
    a: Yes, for searching logs and traces it is, and it runs as one app instead of an Elasticsearch cluster with Kibana. It accepts Elasticsearch's bulk uploads and its most-used search requests, but it is built for logs and traces, not as a general search engine, and your existing indexes don't move across.
  - q: Can Quickwit replace Datadog or Splunk for logs?
    a: Partly. Quickwit covers log and trace search on your own server with no fee per gigabyte, but it has no alerts, dashboards or metrics of its own. Pair it with Grafana for charts, or pick an all-in-one app such as OpenObserve or SigNoz if you want alerts built in.
  - q: How do I sign in to Quickwit the first time?
    a: Your browser asks for a username and password before Quickwit opens, because Quickwit has no login of its own. Use the username admin and the ADMIN_PASSWORD on the app's Variables page in Cloudgate ([where to find it](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file)); log senders and Grafana use the same pair.
  - q: How do I send logs to Quickwit?
    a: You point a log sender you already use, such as Vector, Fluent Bit or the OpenTelemetry Collector, at your Quickwit address with the admin username and password. Senders that write to Elasticsearch can use Quickwit's Elasticsearch-compatible upload instead.
  - q: What server size do I need for Quickwit?
    a: A server with 4 GB of memory is enough for light logging, and Quickwit's makers recommend 8 GB or more for steady indexing. Give it plenty of disk too, because Quickwit keeps a cache of up to 100 GB by default next to your logs.
  - q: How do I back up self-hosted Quickwit?
    a: "Back up Quickwit's one data volume (quickwit-data), which holds your indexes and their settings, and keep a copy of the ADMIN_PASSWORD variable. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies the volume to S3-compatible storage on a schedule, and Restore puts it back."
screenshots:
  - src: screenshots/log-search.webp
    alt: "The Quickwit query editor searching an OpenTelemetry log index for logs from one Kubernetes container, with 165 hits found in 0.16 seconds, the Query editor, Indexes, Cluster and Node info links on the left, a field list of timestamp, severity, body, attributes and resource, and the newest log line opened to show its full record"
    caption: "Log search: type a query, pick an index and open any matching line in full."
    credit: { text: "Quickwit · Apache-2.0", url: "https://github.com/quickwit-oss/quickwit/blob/main/docs/assets/screenshot-ui-otel-logs.png" }
  - src: screenshots/query-editor.webp
    alt: "The Quickwit query editor showing every log in an OpenTelemetry log index, 101 hits, with a long list of fields such as service name, severity, body, trace ID and span ID, and one Docker container log opened to show its message and container details"
    caption: "Every field in an index is listed, so you can search on any of them."
    credit: { text: "Quickwit · Apache-2.0", url: "https://github.com/quickwit-oss/quickwit/blob/main/docs/assets/images/screenshot-quickwit-ui-docker-compose-logs.png" }
---

Self-hosted Quickwit is an open-source search engine for the logs and traces your apps and servers produce, and a lighter alternative to Elasticsearch, Datadog log management or Splunk for searching them. You send logs to it, and it indexes them so you can find any line in seconds from its web query editor, from Grafana, or from tools that already speak Elasticsearch's language.

It focuses on one job: storing and searching log and trace data. A small online shop could send the logs from its web server and checkout app to Quickwit, then search for one customer's order number to see every step and every error on its way through, without paying a monthly fee for each gigabyte of logs.

Quickwit works with common log senders such as Vector, Fluent Bit and the OpenTelemetry Collector, shows traces in Jaeger and charts in Grafana. It has no alerts or user accounts of its own, so teams that want those built in may prefer an all-in-one tool.

Cloudgate installs Quickwit on a server Cloudgate provides or one you connect, puts a password prompt in front of it and gives it a secure web address. Your logs stay on your server.
