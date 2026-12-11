---
app: traceway
vs: sentry
vsUrl: https://sentry.io
title: "Traceway vs Sentry: price, features, hosting"
description: "Traceway vs Sentry: Traceway is free, MIT-licensed and self-hosted; Sentry is a cloud service billed by plan and usage. Compare price, SDKs and features."
lede: "Traceway or Sentry comes down to who runs it and how you pay: Traceway is free, MIT-licensed and runs on your own server with no usage fee, while Sentry is a cloud service with monthly quotas of errors, spans and replays. Traceway suits small teams that want errors, traces, logs and session replay in one light app. Sentry suits teams that want a managed service, SDKs for more platforms, AI debugging and many ready-made integrations."
checked: 2026-12
glance:
  - label: Price
    app: "Free with every feature; you pay only for the server"
    vs: "Free Developer plan for 1 user; Team from $26 and Business from $80 a month billed yearly; usage over quota billed extra"
  - label: Hosting
    app: "On your own server, one container from 2 GB of memory; Traceway Cloud is the maker's paid hosted option"
    vs: "Sentry's cloud; a self-hosted edition needs 4 CPU cores and 16 GB of memory, with no support"
  - label: Source code
    app: "Open source, MIT"
    vs: "Functional Source License, which becomes Apache 2.0 after two years"
  - label: How apps send data
    app: "Any OpenTelemetry SDK, or Traceway's SDKs for browser and mobile apps"
    vs: "Sentry's own SDKs for 22 platforms, including game engines and consoles"
  - label: Error tracking
    app: "Issues from grouped exceptions, source maps, dSYM, R8 and Dart symbols, mobile crashes"
    vs: "Issues with suspect commits, release health and Seer AI to explain and fix errors"
  - label: Beyond errors
    app: "Traces, logs, metrics, dashboards, session replay, AI tracing, uptime checks, status pages, on-call"
    vs: "Traces, logs, metrics, dashboards, session replay, profiling, AI agent tracing, cron and uptime monitors"
  - label: Data kept
    app: "30 days by default, limited only by your disk"
    vs: "30-day lookback on Developer; up to 90 days on Team and Business"
  - label: Import from Sentry
    app: "None, and Sentry's SDKs do not work with it"
    vs: "Not needed"
chooseApp:
  - "You want no bill per error, span, replay or seat: self-hosted Traceway has no quotas."
  - "You want crash reports, logs and session recordings kept on your own server."
  - "You want error tracking, traces, logs, uptime checks, status pages and on-call in one app instead of several services."
  - "Your apps already use OpenTelemetry, or you want to avoid one vendor's SDK."
  - "You need an open-source licence (MIT) with no paid edition holding features back."
chooseVs:
  - "You want a managed service: Sentry runs, scales and updates it, while Traceway on your server is yours to look after."
  - "You need SDKs Traceway lacks, such as Unity, Unreal Engine, Godot, PlayStation, Nintendo Switch or Xbox."
  - "You rely on integrations: Sentry links issues to GitHub, GitLab, Jira and Linear, finds suspect commits and alerts PagerDuty, Opsgenie or Microsoft Teams."
  - "You want AI help with errors: Sentry's Seer explains failures and suggests fixes."
  - "Your team is mature on Sentry's SDKs, release health and years of issue history."
moving: "Traceway has no importer for Sentry, and it does not accept Sentry's SDKs, so each app changes its instrumentation. Open your Traceway address and register; the first account creates the organization. Create a project for each app, then replace the Sentry SDK with the OpenTelemetry SDK for your server language, or with Traceway's SDK for React, Vue, Svelte, plain JavaScript, Flutter, Android, iOS or React Native, sending to Traceway's /api/otel address with the project token. Upload source maps or debug symbols as Traceway's docs describe, and recreate alerts in Slack, a webhook or Telegram (email alerts need a mail server set first). Run both side by side until new errors show up in Traceway. Past Sentry issues, releases and replays stay in Sentry."
faq:
  - q: Is Traceway better than Sentry?
    a: "Traceway is better than Sentry for small teams that want errors, traces, logs and session replay on their own server with no usage fee. Sentry is better for teams that want a managed service, SDKs for game engines and consoles, AI debugging and many ready-made integrations."
  - q: Is Traceway free?
    a: "Yes. Traceway is free and open source under the MIT licence, with every feature in the self-hosted version and no limit on errors or users, while Sentry's free plan is for one user and 5,000 errors a month. To run Traceway you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: Does Traceway work with Sentry's SDKs?
    a: "No. Traceway takes data from OpenTelemetry SDKs and from its own browser and mobile SDKs, so moving from Sentry to Traceway means swapping the Sentry SDK in each app. Traceway cannot import past Sentry issues."
  - q: How much does Sentry cost compared with Traceway?
    a: "As of December 2026, Sentry's Team plan is $26 a month billed yearly ($29 monthly) and Business is $80 a month billed yearly ($89 monthly), each with 50,000 errors and usage over the quota billed extra. Self-hosted Traceway has no licence fee or quota; you pay only for the server."
  - q: Can I self-host Sentry instead of Traceway?
    a: "Yes, but self-hosted Sentry is heavier: it asks for at least 4 CPU cores and 16 GB of memory, comes with no support, and lacks Seer and some cloud features. Traceway runs as one container from 2 GB of memory under the MIT licence."
  - q: Does Traceway have session replay like Sentry?
    a: "Yes. Traceway records session replays for websites and for Flutter, iOS and Android apps, next to Core Web Vitals and the errors from the same visit, as Sentry does for web and mobile."
sources:
  - title: Sentry pricing
    url: https://sentry.io/pricing/
  - title: Self-hosted Sentry
    url: https://develop.sentry.dev/self-hosted/
  - title: Sentry platforms and SDKs
    url: https://docs.sentry.io/platforms/
  - title: Sentry product features
    url: https://docs.sentry.io/product/
  - title: Sentry integrations
    url: https://docs.sentry.io/organization/integrations/
  - title: Traceway README
    url: https://github.com/tracewayapp/traceway/blob/main/README.md
  - title: Traceway Cloud pricing
    url: https://tracewayapp.com/cloud
  - title: Traceway hardware requirements
    url: https://docs.tracewayapp.com/server/hardware-requirements
  - title: Traceway DuckDB server and data retention
    url: https://docs.tracewayapp.com/server/duckdb
---

### Traceway and Sentry pricing

As of December 2026, Sentry has four plans:

- **Developer**: free for 1 user, with 5,000 errors, 5 million spans, 50 session replays and 5 GB of logs a month, 1 uptime monitor and a 30-day lookback.
- **Team**: $26 a month billed yearly, or $29 billed monthly, for unlimited users, with 50,000 errors a month and up to a 90-day lookback.
- **Business**: $80 a month billed yearly, or $89 billed monthly, adding SAML and SCIM sign-in, code owners and advanced quota management.
- **Enterprise**: priced by Sentry's sales team.

Usage above a plan's quota is billed pay-as-you-go, so the bill grows with your error, span and replay volume.

Self-hosted Traceway has no licence fee, no quota and no seat limit. Your cost is the server: Traceway needs at least 2 CPU cores and 2 GB of memory, and suggests 4 to 8 GB for comfortable use. Its maker also sells Traceway Cloud, with a free Starter plan and Premium at $24.99 a month.

### Hosting: your server or Sentry's cloud

Sentry is mainly a cloud service. You can self-host it under the Functional Source License, but it asks for at least 4 CPU cores, 16 GB of memory plus 16 GB of swap, and comes with no guarantees or dedicated support. It also lacks Seer, spike protection and some mobile stack trace features.

Traceway runs as one container on a server you choose, and keeps everything in one volume. The trade-off is that you look after the server, its updates and its backups. Telemetry and session recordings are kept 30 days by default.

### Error tracking and SDKs

Both tools group exceptions into issues, make stack traces readable with source maps and mobile debug symbols, and catch native crashes and app hangs from mobile apps.

The big difference is how data gets in. Sentry has its own SDKs for 22 platforms, from Python and JavaScript to Unity, Unreal Engine, PlayStation and Xbox. Traceway is built on OpenTelemetry: server apps use any OpenTelemetry SDK, and browser and mobile apps use Traceway's SDKs for React, Vue, Svelte, Flutter, iOS, Android and React Native. Sentry's SDKs do not send to Traceway.

### What Traceway puts in one app

Beyond errors, Traceway has distributed traces, logs linked to traces, endpoint latency with an impact score, metrics and dashboards (with PromQL and Grafana import), Core Web Vitals and session replay, and tracing for AI model calls. It also runs HTTP and TCP uptime checks, public status pages, incidents, on-call schedules with escalations, and SLOs. Alerts go to Slack, email, webhooks, GitHub, Telegram or Pushover.

### What Sentry has that Traceway lacks

- **Seer.** Sentry's AI explains why code failed and suggests fixes.
- **Integrations.** Sentry links issues to GitHub, GitLab, Bitbucket, Jira and Linear, points to suspect commits, and alerts PagerDuty, Opsgenie and Microsoft Teams.
- **Release health and profiling.** Sentry tracks crash-free sessions per release and profiles CPU use in production.
- **More platforms.** Game engines and consoles are covered by Sentry's SDKs.
- **A managed service.** Sentry scales and updates the service for you.
