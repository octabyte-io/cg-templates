---
tagline: "Self-hosted HyperDX, now ClickStack: search logs, traces and replays."
category: monitoring
alternativeTo: [datadog, new-relic]
ease: some-setup
easeNote: The first person to open HyperDX creates the account; then a developer points your apps' OpenTelemetry data at its second web address, with the ingestion key from the settings.
license: MIT
goodFor: Engineering teams that want to search logs, traces and session replays together on their own server
features:
  - title: Search everything in one box
    text: Find logs, traces and metrics with simple searches such as level:err, or switch to SQL when you need it.
  - title: Follow one request end to end
    text: A trace waterfall shows each step of a request across your services, with the logs, service map and surrounding events beside it.
  - title: Watch what a user saw
    text: Browser session replay is linked to the backend traces, so you can see the clicks that led to an error.
  - title: Watch logs live
    text: Live tail streams new logs and traces as they arrive.
  - title: Build dashboards
    text: Chart any field without learning a query language, and spot unusual changes and repeating log patterns.
  - title: Get alerted
    text: Set an alert in a few clicks and have it repeat every few minutes until someone deals with it.
  - title: Use open standards
    text: HyperDX takes OpenTelemetry data, with ready libraries for browsers, Node.js and Python and any OpenTelemetry language.
switching:
  gain:
    - No bill per host or per GB of data; you pay for your server
    - Logs, traces, metrics and session replays stay on your own server
    - Open-source code under the MIT licence
    - OpenTelemetry instrumentation, so you are not tied to one vendor's agent
  different:
    - Far fewer ready-made integrations than Datadog, and no agent that finds your servers on its own
    - Apps need OpenTelemetry instrumentation before any data arrives
    - Your Datadog or New Relic dashboards and history do not move across
    - You size the server's disk for the data you keep, and look after updates yourself
faq:
  - q: Is HyperDX free?
    a: Yes, HyperDX is free and open source under the MIT licence. You pay only for your server. ClickHouse also sells a paid, managed version on ClickHouse Cloud; you don't need it to run HyperDX on your own server.
  - q: Is HyperDX the same as ClickStack?
    a: Yes, HyperDX is now called ClickStack. ClickHouse bought HyperDX in March 2025, and the project's code, screens and docs now use the ClickStack name, often as "ClickStack (formerly HyperDX)". This template installs the same open-source app.
  - q: Is HyperDX a good alternative to Datadog?
    a: Yes, for debugging your own applications. HyperDX puts logs, traces, metrics, session replay, dashboards and alerts in one app, priced by your server instead of per host or per gigabyte. Datadog has many more ready-made integrations and an agent that discovers your servers, and it needs no server of your own.
  - q: How do I sign in to HyperDX the first time?
    a: Open your HyperDX address and create the account; the first person to do this sets up the team, so do it right after setup. There is no default password, and the password needs at least 12 characters with upper and lower case letters, a number and a symbol. Everyone else joins by invitation.
  - q: How do I send my app's data to HyperDX?
    a: Instrument your app with OpenTelemetry and point it at HyperDX's second web address over HTTPS (OTLP over HTTP), with the ingestion key from HyperDX's settings in the Authorization header. Data sent without the key is refused. Cloudgate gives HyperDX this second address next to the address of its screens.
  - q: What server size do I need for HyperDX?
    a: HyperDX's makers recommend at least 4 GB of memory and 2 CPU cores, so Cloudgate gives it a large server. Its ClickHouse database keeps every log, trace and replay you send, so plan the disk for your data volume and how long you keep it.
  - q: Does HyperDX send data to its makers?
    a: Yes, HyperDX sends anonymous usage statistics to its makers by default. Your logs, traces and replays stay on your server.
  - q: How do I back up self-hosted HyperDX?
    a: "Back up the ClickHouse volume (hyperdx-clickhouse-data), which holds your logs, traces, metrics and replays, and the MongoDB volume (hyperdx-mongo-data), which holds users, saved searches, dashboards and alerts, and keep a copy of the EXPRESS_SESSION_SECRET, TOKEN_ENCRYPTION_KEY, INGESTION_API_KEY and CLICKHOUSE_PASSWORD variables. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/trace-search.webp
    alt: "The HyperDX (ClickStack) trace search in dark mode: on the left a list of 3,817 spans grouped by status code with a small histogram, and on the right one POST request traced across 30 steps as a waterfall with timings, tabs for Trace, Trace Logs, Service Map, Surrounding Context and Session Replay, and the span's attributes such as service name and trace ID"
    caption: "Trace search: pick a request and see every step it took, with its logs and session replay one tab away."
    credit: { text: "HyperDX · MIT", url: "https://github.com/ClickHouse/ClickStack/blob/main/.github/images/search_splash.png" }
---

Self-hosted HyperDX, now called ClickStack, is an open-source observability app that collects your applications' logs, traces, metrics and browser session replays in one place, an alternative to Datadog and New Relic that runs on your own server. Its makers describe it as "Kibana, for ClickHouse": you search everything from one box, follow a request across services and set alerts.

HyperDX is built on OpenTelemetry, the open standard for sending this kind of data, so a developer adds it to an app once and the data flows in with no vendor agent. An online shop, for example, could see the clicks a customer made before a failed checkout, follow that request through its payment service to the slow step, and get an alert the next time errors rise, without a bill that grows with every server or gigabyte.

HyperDX works in any web browser; there are no phone apps. ClickHouse bought HyperDX in 2025 and now ships it as ClickStack, so its screens and docs use that name.

Cloudgate installs HyperDX on a server Cloudgate provides or one you connect, together with the ClickHouse database that stores your data, and gives it two secure web addresses: one for its screens and one where your apps send their data. The first person to open HyperDX creates the account.
