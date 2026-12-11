---
app: signoz
vs: datadog
vsUrl: https://www.datadoghq.com
title: "SigNoz vs Datadog: price, APM and hosting"
description: "SigNoz vs Datadog: SigNoz is free, open-source APM, logs and traces on your own server; Datadog is a cloud service billed per host. Compare price and features."
lede: "SigNoz or Datadog comes down to who runs the monitoring and how you pay: self-hosted SigNoz is free, open-source software that keeps traces, logs and metrics on your own server, while Datadog is a cloud service charged per host and per product. SigNoz suits developer teams that use OpenTelemetry and want application monitoring without a growing bill. Datadog suits teams that want a managed service with more products and integrations."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no limit on hosts, users or data; you pay for the server and its disk"
    vs: "Free for 5 hosts with 1 day of history; Pro from $15 and Enterprise from $23 per host a month, billed yearly"
  - label: Hosting
    app: "On your own server; SigNoz also sells SigNoz Cloud"
    vs: "Datadog's cloud only, in a region you choose"
  - label: Source code
    app: "Open source, MIT (the community build in this template)"
    vs: "Proprietary"
  - label: Application monitoring (APM) and tracing
    app: "p50, p90 and p99 latency, error rates, flame graphs and waterfalls, included"
    vs: "APM from $31 per host a month, billed yearly"
  - label: Logs
    app: "Log search with a query builder, linked to traces, included"
    vs: "Ingestion from $0.10 per GB and indexing from $1.70 per million events a month"
  - label: Collecting data
    app: "OpenTelemetry libraries in your apps send traces, logs and metrics"
    vs: "The Datadog Agent and libraries; it also accepts OpenTelemetry data"
  - label: Extra products
    app: "None of session replay, synthetic tests, security monitoring or profiling"
    vs: "Session replay, synthetic tests, security monitoring, profiling, on-call and more"
  - label: Mobile apps
    app: "None; use SigNoz in a phone's browser"
    vs: "iPhone and Android apps"
chooseApp:
  - "You want no bill per host, per product or per gigabyte: self-hosted SigNoz has no licence fee and no data limit."
  - "You want traces, logs and metrics on your own server, in one app."
  - "Your apps already use OpenTelemetry, or you want to avoid tying them to one vendor's agent."
  - "You need an open-source licence (MIT) you can read and audit."
chooseVs:
  - "You want monitoring managed for you, without running ClickHouse, sizing disks or handling updates."
  - "You use products SigNoz does not have, such as session replay, synthetic tests, security monitoring, profiling or on-call."
  - "You rely on Datadog's over 1,000 integrations with ready-made dashboards; in SigNoz, ready-made integration dashboards are a paid extra."
  - "You need single sign-on, detailed roles, audit logs or anomaly detection without buying a SigNoz plan."
  - "Your team checks dashboards and alerts on iPhone or Android apps."
moving: "There is no import from Datadog into SigNoz: dashboards, monitors and history stay behind. The data side moves more easily if your apps already use OpenTelemetry, since Datadog accepts OpenTelemetry data too: point the exporter at the ingestion address Cloudgate gives SigNoz, over HTTPS with OTLP over HTTP. Apps that use Datadog's own tracing libraries need OpenTelemetry's library for their language instead. Open SigNoz and sign up straight away, since the first account becomes the admin, then rebuild the dashboards and alerts you rely on. Run both side by side until they agree, then remove the Datadog agents. In this template, log pipelines made in the SigNoz web app are not applied, so shape logs before you send them."
faq:
  - q: Is SigNoz better than Datadog?
    a: "SigNoz is better than Datadog for teams that want free, self-hosted application monitoring, with traces, logs and metrics in one open-source app and no per-host bill. Datadog is better for teams that want a managed service with more products, such as session replay and security monitoring, over 1,000 integrations and phone apps."
  - q: Is SigNoz free?
    a: "Yes. Self-hosted SigNoz is free and open source under the MIT licence, with no limit on hosts or data, while Datadog charges per host above its 5-host free tier. SigNoz also sells SigNoz Cloud and paid plans with extras such as single sign-on. To run SigNoz you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does Datadog cost compared with SigNoz?
    a: "As of December 2026, Datadog Infrastructure Monitoring costs from $15 per host a month on Pro and $23 on Enterprise, billed yearly, and APM from $31 per host a month, with logs extra. Self-hosted SigNoz has no licence fee; you pay for a server with at least 4 GB of memory and enough disk for your data."
  - q: Can I import my Datadog data into SigNoz?
    a: "No. SigNoz has no importer for Datadog dashboards, monitors or history, so you rebuild the ones you need. Apps already sending OpenTelemetry data to Datadog can be pointed at SigNoz by changing where they send it."
  - q: Does SigNoz need the Datadog agent or its own agent?
    a: "Neither. SigNoz receives data through OpenTelemetry, the open standard with libraries for Java, Python, Node.js, Go, .NET, PHP, Ruby and other languages. Datadog mainly uses its own agent and libraries, and also accepts OpenTelemetry data."
  - q: Does SigNoz have everything Datadog has?
    a: "No. SigNoz covers the core of Datadog: application performance, distributed tracing, logs, metrics, dashboards and alerts. It has no session replay, synthetic tests, security monitoring, profiling or on-call, and far fewer ready-made integrations than Datadog."
sources:
  - title: Datadog pricing
    url: https://www.datadoghq.com/pricing/
  - title: Datadog and OpenTelemetry
    url: https://docs.datadoghq.com/opentelemetry/
  - title: Datadog sites
    url: https://docs.datadoghq.com/getting_started/site/
  - title: Datadog mobile app
    url: https://docs.datadoghq.com/mobile/
  - title: SigNoz pricing
    url: https://signoz.io/pricing/
  - title: SigNoz Docker install
    url: https://signoz.io/docs/install/docker/
  - title: SigNoz source code and licence
    url: https://github.com/SigNoz/signoz/blob/v0.154.0/LICENSE
---

### SigNoz and Datadog pricing

As of December 2026, Datadog prices each product separately. Infrastructure Monitoring is charged per host a month:

- **Free tier**: up to 5 hosts, with 1 day of metric history.
- **Pro**: from $15 per host a month billed yearly, or $18 on demand.
- **Enterprise**: from $23 per host a month billed yearly, or $27 on demand.

Application monitoring (APM) starts at $31 per host a month. Log ingestion starts at $0.10 per GB, and indexing at $1.70 per million log events a month billed yearly, with 15 days of retention by default.

Self-hosted SigNoz has no licence fee and no limit on hosts, users or data. Your cost is the server: SigNoz asks for at least 4 GB of memory, and its database keeps every trace, log and metric you send, so the disk grows with your data. SigNoz also sells SigNoz Cloud, from $49 a month including $49 of usage, then $0.30 per GB of traces and logs kept 15 days and $0.10 per million metric samples. Its Enterprise plan, which includes self-hosted SigNoz with support, starts at $4,000 a month.

### Hosting: your server or Datadog's cloud

Datadog runs only in its own cloud, in a region you choose. You send data there, and Datadog stores it, keeps it running and updates it.

Self-hosted SigNoz runs on a server you choose, together with the ClickHouse database that stores your data, so traces and logs never leave it. The trade-off is that you look after it: size the disk, set how long data is kept, take backups and apply updates.

### OpenTelemetry or the Datadog Agent

SigNoz is built on OpenTelemetry, the open standard for sending traces, logs and metrics. A developer adds the OpenTelemetry library for the app's language once, and the data goes to SigNoz with no vendor agent. There is no agent that discovers everything on its own.

Datadog collects most data with its own agent and tracing libraries, and it also accepts OpenTelemetry data. Apps already instrumented with OpenTelemetry can therefore send to either tool.

### APM, tracing and logs

Both cover the core of application monitoring. SigNoz shows each service's p50, p90 and p99 response times, error rates and requests per second, traces as flame graphs and waterfalls, log search with a query builder, dashboards built with a query builder, PromQL or ClickHouse SQL, exceptions with stack traces, and alerts to Slack, PagerDuty, email or a webhook. You can jump from a log line to its trace.

In Datadog these are separate products, each with its own price, alongside many more.

### What Datadog has that SigNoz lacks

- **More products.** Session replay, synthetic tests, security monitoring, profiling and on-call are not in SigNoz.
- **Integrations.** Datadog lists over 1,000 integrations. In SigNoz, ready-made integration dashboards and one-click AWS integrations are in the paid plans.
- **Account features.** SAML single sign-on, detailed roles, audit logs and anomaly detection are paid SigNoz features.
- **Phone apps.** Datadog has iPhone and Android apps; SigNoz works in a phone's browser.
