---
tagline: Self-hosted SigNoz puts traces, logs and metrics in one place.
category: monitoring
alternativeTo: [datadog, new-relic]
ease: some-setup
easeNote: The first person to open SigNoz creates the admin account; then a developer points your apps' OpenTelemetry data at its ingestion address.
license: MIT
goodFor: Developer and platform teams that want Datadog-style application monitoring, tracing and logs on their own server
features:
  - title: See how each service performs
    text: Application performance charts show response times at p50, p90 and p99, error rates, requests per second and the slowest endpoints.
  - title: Follow one request end to end
    text: Distributed tracing shows a request's path across your services as a flame graph and a waterfall, with the time spent in each step.
  - title: Search all your logs
    text: Filter and group logs with a visual query builder, and jump from a log line to the trace it belongs to.
  - title: Build dashboards
    text: Chart any metric with the query builder, PromQL or ClickHouse SQL, and save dashboards for your team.
  - title: Watch servers and Kubernetes
    text: Track CPU, memory, disk and network for hosts, and for clusters, nodes and pods.
  - title: Get alerted
    text: Set alerts on metrics, logs, traces or exceptions and send them to Slack, PagerDuty, email or a webhook.
  - title: Catch exceptions
    text: Errors from your apps are grouped by type, each with its stack trace.
  - title: Use open standards
    text: SigNoz is built on OpenTelemetry, so apps already instrumented with it can send data without a vendor agent.
switching:
  gain:
    - No bill per host, per user or per GB of data; you pay for your server
    - Traces, logs and metrics stay on your own server
    - Open-source code under the MIT licence
    - OpenTelemetry instrumentation, so you are not tied to one vendor's agent
  different:
    - Fewer features than Datadog, with no session replay, synthetic tests, security monitoring or profiling
    - Apps need OpenTelemetry instrumentation; there is no auto-discovering agent
    - Single sign-on, detailed roles, audit logs, anomaly detection and ready-made integration dashboards are paid extras
    - You size the server's disk for the data you keep, and look after updates yourself
faq:
  - q: Is SigNoz free?
    a: Yes, the SigNoz community edition that this template installs is free and open source under the MIT licence, with no limit on hosts or data. You pay only for your server. SigNoz also sells SigNoz Cloud and paid plans that add features such as single sign-on, detailed roles, audit logs and anomaly detection, which are not in the free edition.
  - q: Is SigNoz a good alternative to Datadog?
    a: Yes, for application monitoring. SigNoz covers Datadog's core of performance charts, distributed tracing, log search, metrics, dashboards and alerts in one app. Datadog has more products, such as session replay, synthetic tests and security monitoring, and many more ready-made integrations, and it needs no server of your own.
  - q: How do I sign in to SigNoz the first time?
    a: Open your SigNoz address and sign up; the first person to do this creates the admin account and the organisation, so do it right after setup. There is no default password. The admin then invites colleagues from the settings.
  - q: How do I send my app's data to SigNoz?
    a: Instrument your app with OpenTelemetry, which has libraries for Java, Python, Node.js, Go, .NET, PHP, Ruby and other languages, and point it at your SigNoz ingestion address over HTTPS (OTLP over HTTP). Cloudgate gives SigNoz a second web address for this, next to the address of the SigNoz screens.
  - q: Can I set up log pipelines in the SigNoz screens?
    a: Not in this template. Its data collector runs with a fixed configuration, so log pipelines you create in the SigNoz web app are not applied to incoming logs. Logs, traces and metrics you send are stored and searchable as they arrive.
  - q: Can I move my dashboards from Datadog to SigNoz?
    a: No, there is no automatic import from Datadog. You rebuild the dashboards and alerts you need in SigNoz, and change your apps to send OpenTelemetry data; SigNoz dashboards themselves can be exported and imported as JSON.
  - q: What server size do I need for SigNoz?
    a: SigNoz asks for at least 4 GB of memory, so Cloudgate gives it a large server with 4 GB. Its database keeps every trace, log and metric you send, so plan the disk for your data volume and how long you keep it, and choose a bigger server for busy systems.
  - q: How do I back up self-hosted SigNoz?
    a: "Back up the ClickHouse volume (signoz-clickhouse-data), which holds your traces, logs and metrics, the SigNoz data volume (signoz-data), whose SQLite database holds users, dashboards and alerts, and the ClickHouse Keeper volume (signoz-keeper-data), and keep a copy of the JWT_SECRET variable. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/apm-dashboard.webp
    alt: "The SigNoz application performance view for one service in dark mode, with a latency chart showing p50, p90 and p99 lines, an operations-per-second chart, an Apdex score chart and a Key Operations table listing documentLoad, resourceFetch and HTTP GET with their response times, call counts and error rates"
    caption: "Application performance for one service: latency, throughput, Apdex and its key operations."
    credit: { text: "SigNoz · MIT", url: "https://github.com/SigNoz/signoz/blob/v0.154.0/docs/readme-assets/monitor/apm.png" }
  - src: screenshots/trace-flamegraph.webp
    alt: "A single SigNoz trace of a POST /api/checkout request, shown as a flame graph of 53 spans across the load generator, frontend proxy, frontend and checkout services, with a waterfall below listing each span's duration and HTTP 200 status"
    caption: "One checkout request traced across four services, as a flame graph and a waterfall."
    credit: { text: "SigNoz · MIT", url: "https://github.com/SigNoz/signoz/blob/v0.154.0/docs/readme-assets/monitor/distributed-tracing.png" }
  - src: screenshots/metrics-dashboard.webp
    alt: "A SigNoz host metrics dashboard with a System Load Average chart for 1, 5 and 15 minutes over six hours, and charts of network usage in bytes and packets per second for each network interface"
    caption: "A dashboard of server load and network traffic."
    credit: { text: "SigNoz · MIT", url: "https://github.com/SigNoz/signoz/blob/v0.154.0/docs/readme-assets/monitor/metrics.png" }
  - src: screenshots/kubernetes-infrastructure.webp
    alt: "The SigNoz infrastructure view for a Kubernetes pod showing its namespace, cluster and node, tabs for Metrics, Logs, Traces and Events, a CPU usage chart in cores with average, maximum and minimum, and a CPU request and limit utilisation chart over three days"
    caption: "A Kubernetes pod's CPU use, with its logs, traces and events one tab away."
    credit: { text: "SigNoz · MIT", url: "https://github.com/SigNoz/signoz/blob/v0.154.0/docs/readme-assets/monitor/infrastructure.png" }
---

Self-hosted SigNoz is an open-source observability platform that collects your applications' traces, logs and metrics in one place, an alternative to Datadog and New Relic that runs on your own server. It shows how fast each service answers, where errors happen and what your servers are doing, with dashboards and alerts on top.

SigNoz is built on OpenTelemetry, the open standard for sending this kind of data, so a developer adds OpenTelemetry to an app once and the data flows to SigNoz with no vendor agent. An online shop, for example, could trace every checkout from the website through its payment and stock services, see which step slows down on busy evenings, and get a Slack alert when errors rise, without a bill that grows with every server or gigabyte.

SigNoz works in any web browser; there are no phone apps. Alerts go to Slack, PagerDuty, email or a webhook. Single sign-on, detailed roles, audit logs and anomaly detection are only in SigNoz's paid plans.

Cloudgate installs SigNoz on a server Cloudgate provides or one you connect, together with the ClickHouse database that stores your data, and gives it two secure web addresses: one for the SigNoz screens and one where your apps send their data. The first person to open SigNoz creates the admin account.
