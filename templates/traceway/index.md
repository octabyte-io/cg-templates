---
tagline: Errors, traces, logs and session replay in one self-hosted app.
category: monitoring
alternativeTo: [sentry, datadog, new-relic, logrocket]
ease: some-setup
easeNote: The first person to open Traceway creates the account and organization; then a developer adds a project and points your apps' OpenTelemetry data at it.
license: MIT
goodFor: Small software teams that want Sentry-style error tracking plus traces, logs and session replay in one light app
features:
  - title: See every error as an issue
    text: Exceptions are grouped and ranked into issues, with readable stack traces from source maps and mobile crash reports.
  - title: Follow one request end to end
    text: A trace waterfall shows each request's path across your services, its database queries and where it failed.
  - title: Find your slowest endpoints
    text: Every endpoint gets typical, slow and worst response times, Apdex and an impact score, so you fix what hurts most first.
  - title: Search your logs
    text: Logs are linked to their traces, with search, charts of any field and saved filters.
  - title: Watch real visitors
    text: Core Web Vitals from every visit and session replay for web, Flutter, iOS and Android apps.
  - title: Build dashboards
    text: Chart host, runtime and custom metrics with templates or PromQL, import Grafana dashboards, and embed a dashboard in your own admin panel.
  - title: Check uptime and share status
    text: HTTP and TCP uptime checks, public status pages on your own domain, and incident updates.
  - title: Get alerted and page the right person
    text: Alerts go to Slack, email, webhooks, GitHub, Telegram or Pushover, with on-call schedules, escalations and SLOs.
switching:
  gain:
    - Errors, traces, logs, metrics and session replay in one app, with no bill per event, host or seat
    - MIT open source with every feature included; there is no paid self-hosted edition
    - Your telemetry and session recordings stay on your own server
    - OpenTelemetry instrumentation, so you are not tied to one vendor's agent
  different:
    - Apps send OpenTelemetry or use Traceway's own browser and mobile SDKs; Sentry's SDKs do not work with it
    - Fewer products and ready-made integrations than Datadog, and no auto-discovering agent
    - This template keeps 30 days of data on one server and runs HTTP and TCP checks, not browser checks
    - Email alerts need an outgoing email server set up first; Slack, webhook and Telegram alerts work without one
faq:
  - q: Is Traceway free?
    a: Yes, Traceway is free and open source under the MIT licence, with every feature in the self-hosted version and no paid edition. You pay only for your server. Traceway Cloud is the maker's paid hosted service for people who don't want to run it themselves.
  - q: Is Traceway a good alternative to Sentry?
    a: Yes, if your apps can send OpenTelemetry data. Traceway groups exceptions into issues, reads source maps and mobile crash reports, and adds session replay, traces, logs and uptime checks in the same app. It does not accept Sentry's SDKs, so you change your apps' instrumentation instead of only swapping an address.
  - q: How do I sign in to Traceway the first time?
    a: Open your Traceway address and register; the first person to do this creates the account and the organization, so do it right after setup. There is no default password. Then create a project to get the token your apps send data with.
  - q: How do I send my app's data to Traceway?
    a: Use any OpenTelemetry SDK, which exists for Node.js, Python, Go, Java, .NET, PHP, Ruby, Rust and more, and point it at your Traceway address with the project token. Browser apps (React, Vue, Svelte) and mobile apps (Flutter, iOS, Android, React Native) use Traceway's own SDKs, which add session replay.
  - q: Can I move my dashboards from Datadog or Grafana to Traceway?
    a: Grafana dashboards, yes; Traceway can import them. There is no import from Datadog, New Relic or Sentry, so you rebuild alerts there and switch your apps to OpenTelemetry. Old history stays in the tool you are leaving.
  - q: What server size do I need for Traceway?
    a: Traceway needs at least 2 GB of memory, so Cloudgate gives it a medium server with 2 GB. The project suggests 4 to 8 GB for comfortable use with more data. It keeps 30 days of telemetry and session recordings by default, so plan the disk for what your apps send.
  - q: How do I back up self-hosted Traceway?
    a: "Back up the traceway-data volume, which holds the accounts and settings database, all telemetry, source maps and session recordings, and keep a copy of the JWT_SECRET variable. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back."
screenshots:
  - src: screenshots/issues.webp
    alt: "The Traceway Issues page for a demo shop's API, listing grouped exceptions such as checkout attempted with empty cart, assignment to entry in nil map, payment declined and unknown coupon code, each with a trend sparkline, event count and last-seen time"
    caption: "Issues: exceptions grouped and ranked, with how often each happens."
    credit: { text: "Traceway · MIT", url: "https://github.com/tracewayapp/traceway/blob/backend/v2.1.19/.github/screenshots/issues.png" }
  - src: screenshots/endpoints.webp
    alt: "The Traceway Endpoints page with a stacked area chart of time spent per endpoint and a table of endpoints such as GET /api/products and POST /api/checkout with calls, typical, slow and awful response times and Critical or High impact badges"
    caption: "Endpoints ranked by their impact on response time."
    credit: { text: "Traceway · MIT", url: "https://github.com/tracewayapp/traceway/blob/backend/v2.1.19/.github/screenshots/endpoints.png" }
  - src: screenshots/trace-waterfall.webp
    alt: "A Traceway trace of 14 spans across a shop backend and worker, 1.9 seconds end to end with 2 errors, shown as a waterfall of a product page request with database queries, a slow recommendations call and a failed email send, and a side panel with the selected span's details"
    caption: "One request followed across services, with the slow and failing steps marked."
    credit: { text: "Traceway · MIT", url: "https://github.com/tracewayapp/traceway/blob/backend/v2.1.19/.github/screenshots/span-waterfall.png" }
  - src: screenshots/logs.webp
    alt: "The Traceway Logs page with a bar chart of 1,625 log lines by level, a chart of an order total field over time, and a table of log messages with time, level, service and trace link"
    caption: "Logs with level counts, a chart of any field and links to their traces."
    credit: { text: "Traceway · MIT", url: "https://github.com/tracewayapp/traceway/blob/backend/v2.1.19/.github/screenshots/logs.png" }
---

Self-hosted Traceway is a free, open-source alternative to Sentry, Datadog and New Relic that collects your apps' errors, traces, logs, metrics and session replays in one app on your own server. It is built on OpenTelemetry, the open standard for sending this data, and every feature is included under the MIT licence.

When something breaks, Traceway groups the errors into issues, links each one to the request that caused it, and shows the logs and, for web and mobile apps, a replay of what the visitor did. A small online shop could see that checkouts failed for ten minutes, open the trace to find a slow payment call, and watch a replay of a customer hitting the error, without paying per event or per seat. The same app checks that your site is up, runs a public status page and pages whoever is on call.

Your developers connect any OpenTelemetry SDK, or Traceway's own SDKs for React, Vue, Svelte, Flutter, iOS and Android, and alerts reach Slack, email, Telegram or a webhook. Grafana dashboards can be imported. Cloudgate installs Traceway on a server Cloudgate provides or one you connect, and gives it a secure web address. The first person to open it creates the account.
