---
app: hyperdx
vs: datadog
vsUrl: https://www.datadoghq.com
title: "HyperDX vs Datadog: price, replay and hosting"
description: "HyperDX vs Datadog: HyperDX (now ClickStack) is free, open-source logs, traces and session replay on your server; Datadog bills per host, GB and session."
lede: "HyperDX or Datadog comes down to who runs it and how you pay: HyperDX, now called ClickStack, is a free, open-source app that keeps logs, traces, metrics and session replays on your own server, while Datadog is a cloud service billed per host, per gigabyte and per session. HyperDX suits developer teams that use OpenTelemetry and want to debug their own apps without a growing bill. Datadog suits teams that want a managed service, over 1,000 integrations and phone apps."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no limit on hosts, users or data; you pay for the server and its disk"
    vs: "Free for 5 hosts with 1 day of history; Pro from $15 and Enterprise from $23 per host a month, billed yearly"
  - label: Hosting
    app: "On your own server; ClickHouse also sells a managed service on ClickHouse Cloud"
    vs: "Datadog's cloud only, in a region you choose"
  - label: Source code
    app: "Open source, MIT"
    vs: "Proprietary"
  - label: Logs and traces
    app: "Search, live tail and trace waterfalls in one app, included"
    vs: "Separate products: APM from $31 per host a month; logs from $0.10 per GB plus indexing"
  - label: Session replay
    app: "Included, linked to backend traces, with its browser library"
    vs: "Add-on from $2.50 per 1,000 sessions a month, billed yearly, on top of RUM"
  - label: Search
    app: "Simple searches such as level:err, or SQL over ClickHouse"
    vs: "Datadog's own query and log search syntax"
  - label: Collecting data
    app: "OpenTelemetry libraries and its own browser, Node.js and Python libraries"
    vs: "The Datadog Agent, over 1,000 integrations; it also accepts OpenTelemetry data"
  - label: Mobile apps
    app: "None; use HyperDX in a phone's browser"
    vs: "iPhone and Android apps"
chooseApp:
  - "You want no bill per host, per gigabyte or per session: self-hosted HyperDX has no licence fee and no data limit."
  - "You want logs, traces, metrics and session replays on your own server, in one app."
  - "You debug by searching: one box for every signal, and a click from a user's session to the backend trace."
  - "Your apps already use OpenTelemetry, or you want to avoid tying them to one vendor's agent."
  - "You need an open-source licence (MIT) you can read and audit."
chooseVs:
  - "You want monitoring managed for you, without running ClickHouse, sizing disks or handling updates."
  - "You rely on Datadog's over 1,000 integrations and its agent, which pick up servers, cloud services and databases for you."
  - "You use products HyperDX does not have, such as synthetic tests, security monitoring or on-call."
  - "Your team checks dashboards and alerts on iPhone or Android apps."
moving: "There is no import from Datadog into HyperDX: dashboards, monitors and history stay behind. The data side moves more easily if your apps already use OpenTelemetry, since Datadog accepts OpenTelemetry data too: point the exporter at the ingestion address Cloudgate gives HyperDX, over HTTPS with OTLP over HTTP and the ingestion key from HyperDX's settings. Apps that use Datadog's own tracing libraries need OpenTelemetry's library for their language instead, and session replay needs HyperDX's browser library in place of Datadog's. Open HyperDX and create the account straight away, then rebuild the dashboards and alerts you rely on. Run both side by side until they agree, then remove the Datadog agents."
faq:
  - q: Is HyperDX better than Datadog?
    a: "HyperDX is better than Datadog for developer teams that want free, self-hosted debugging, with logs, traces, metrics and session replays in one open-source app and no bill per host or gigabyte. Datadog is better for teams that want a managed service, over 1,000 integrations, more products such as security monitoring, and phone apps."
  - q: Is HyperDX free?
    a: "Yes. Self-hosted HyperDX is free and open source under the MIT licence, with no limit on hosts, users or data, while Datadog charges per host above its 5-host free tier. ClickHouse also sells a paid managed version. To run HyperDX you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: Is HyperDX the same as ClickStack?
    a: "Yes. ClickHouse bought HyperDX in March 2025 and now ships it as ClickStack, often written \"ClickStack (formerly HyperDX)\". Comparing ClickStack with Datadog is the same as comparing HyperDX with Datadog."
  - q: How much does Datadog cost compared with HyperDX?
    a: "As of December 2026, Datadog Infrastructure Monitoring costs from $15 per host a month on Pro and $23 on Enterprise, billed yearly, APM from $31 per host a month, and Session Replay from $2.50 per 1,000 sessions, with logs extra. Self-hosted HyperDX has no licence fee; you pay for a server with at least 4 GB of memory and enough disk for your data."
  - q: Can I import my Datadog data into HyperDX?
    a: "No. HyperDX has no importer for Datadog dashboards, monitors or history, so you rebuild the ones you need. Apps already sending OpenTelemetry data to Datadog can be pointed at HyperDX by changing where they send it."
  - q: Does HyperDX have session replay like Datadog?
    a: "Yes. HyperDX records what a user did in the browser, such as clicks, scrolls, console logs and network requests, and links each session to the backend traces it caused. Datadog Session Replay does the same job as a paid add-on to its Real User Monitoring."
sources:
  - title: Datadog pricing list
    url: https://www.datadoghq.com/pricing/list/
  - title: Datadog pricing
    url: https://www.datadoghq.com/pricing/
  - title: Datadog and OpenTelemetry
    url: https://docs.datadoghq.com/opentelemetry/
  - title: Datadog mobile app
    url: https://docs.datadoghq.com/mobile/
  - title: ClickStack overview
    url: https://clickhouse.com/docs/use-cases/observability/clickstack/overview
  - title: ClickStack session replay
    url: https://clickhouse.com/docs/use-cases/observability/clickstack/session-replay
  - title: ClickStack (ClickHouse)
    url: https://clickhouse.com/clickstack
  - title: ClickStack source code and licence
    url: https://github.com/ClickHouse/ClickStack
  - title: ClickHouse acquires HyperDX
    url: https://clickhouse.com/blog/clickhouse-acquires-hyperdx-the-future-of-open-source-observability
---

### HyperDX and Datadog pricing

As of December 2026, Datadog prices each product separately. Infrastructure Monitoring is charged per host a month:

- **Free tier**: up to 5 hosts, with 1 day of metric history.
- **Pro**: from $15 per host a month billed yearly, or $18 on demand.
- **Enterprise**: from $23 per host a month billed yearly, or $27 on demand.

Application monitoring (APM) starts at $31 per host a month. Log ingestion is $0.10 per GB, and indexing from $1.70 per million log events a month for 15 days of retention, billed yearly. Real User Monitoring starts at $0.15 per 1,000 sessions, and the Session Replay add-on at $2.50 per 1,000 sessions, both billed yearly.

Self-hosted HyperDX has no licence fee and no limit on hosts, users or data. Your cost is the server: its makers recommend at least 4 GB of memory and 2 CPU cores, and its ClickHouse database keeps every log, trace and replay you send, so the disk grows with your data. ClickHouse also sells a fully managed service on ClickHouse Cloud.

### Hosting: your server or Datadog's cloud

Datadog runs only in its own cloud, in a region you choose. You send data there, and Datadog stores it, keeps it running and updates it.

Self-hosted HyperDX runs on a server you choose, with ClickHouse for your data, MongoDB for users and dashboards, and an OpenTelemetry Collector that receives the data. Logs, traces and replays never leave it. The trade-off is that you look after it: size the disk, set how long data is kept, take backups and apply updates.

### Search, traces and session replay

HyperDX is built for finding why something broke. You search logs, traces and metrics from one box with simple searches such as `level:err`, or write SQL when you need it, and live tail streams new events as they arrive. A trace waterfall shows each step of a request with its logs, a service map and the events around it. Dashboards chart any field without a query language, log patterns group repeating lines, and alerts take a few clicks.

Session replay is where HyperDX stands out. Its browser library records clicks, scrolls, inputs, console logs and network requests, and links each session to the backend traces it caused, so you can go from a user's failed checkout to the slow database query and back. In Datadog the same view spans Real User Monitoring, Session Replay and APM, each priced on its own.

### OpenTelemetry or the Datadog Agent

HyperDX takes data over OpenTelemetry, the open standard, with its own libraries for browsers, Node.js and Python. A developer adds a library to each app once; there is no agent that discovers your servers on its own.

Datadog collects most data with its own agent and over 1,000 integrations, and it also accepts OpenTelemetry data. Apps already instrumented with OpenTelemetry can therefore send to either tool.

### What Datadog has that HyperDX lacks

- **Integrations and an agent.** Datadog's agent and over 1,000 integrations pick up hosts, cloud services and databases with little setup. HyperDX needs each app instrumented.
- **More products.** Synthetic tests, security monitoring and on-call are not in HyperDX.
- **A managed service.** Datadog runs everything for you; self-hosted HyperDX is yours to run.
- **Phone apps.** Datadog has iPhone and Android apps; HyperDX works in a phone's browser.
