---
apps:
  traceway:
    fit: "Covers Sentry's main job: exceptions grouped and ranked into issues, stack traces made readable with source maps, dSYM, R8 and Dart symbols, and native crashes, ANRs and app hangs from mobile apps, with session replay, distributed traces, logs, uptime checks and alerts in the same app. Your apps send data with OpenTelemetry or Traceway's browser and mobile SDKs, not Sentry's SDKs, so each app's setup changes. Telemetry is kept 30 days by default, and Traceway is a young project, at version 2 since September 2026."
    import: no
moving: |
  There is no import from Sentry, and Traceway does not accept Sentry's SDKs, so each app changes its instrumentation. Open Traceway's address and register; the first account creates the organization. Create a project for each app, then replace the Sentry SDK with the OpenTelemetry SDK for your server-side language, or with Traceway's SDK for React, Vue, Svelte, plain JavaScript, Flutter, Android, iOS or React Native, sending to Traceway's /api/otel address with the project token. Set up source maps or debug symbols as Traceway's documentation describes, so stack traces stay readable, and recreate your alerts in Slack, a webhook or Telegram; email alerts need mail server settings first. Keep Sentry running until new errors show up in Traceway. Past Sentry issues stay in Sentry.
faq:
  - q: "Does Traceway work with Sentry's SDKs?"
    a: "No. Traceway takes data from OpenTelemetry SDKs and from its own browser and mobile SDKs, so moving from Sentry means swapping the SDK in each app."
  - q: "Can I self-host Sentry itself instead?"
    a: "Yes, but it is heavy and not open source. Sentry publishes its code under the Functional Source License, which turns into Apache 2.0 after two years, and its self-hosted setup asks for at least 16 GB of memory and 4 CPU cores. Traceway is under the MIT licence and runs as one container from 2 GB of memory."
  - q: "Does Traceway have session replay like Sentry?"
    a: "Yes. Traceway records session replays for websites and for Flutter, iOS and Android apps, next to Core Web Vitals from every visit and the errors from the same session."
  - q: "How long does Traceway keep errors?"
    a: "30 days by default, for telemetry and session recordings alike. Self-hosted Traceway has no monthly allowance of errors, spans or replays, so what you keep depends on your server's disk."
  - q: "Can Traceway also replace Datadog or New Relic?"
    a: "For many small teams, yes: Traceway has traces, logs, metrics, dashboards and endpoint performance as well as error tracking. Compare it with SigNoz and other monitoring apps on the [Datadog alternatives](/alternatives/datadog/) page."
developer: "Partly. Cloudgate installs Traceway on your server and gives it a secure web address, but a developer swaps the Sentry SDK in each app for OpenTelemetry or Traceway's SDK, much as setting up Sentry needed."
---

Sentry is a hosted error tracking and application monitoring service: its SDKs catch errors and crashes in your web, server and mobile apps and send them to Sentry, which groups them into issues, alerts your team and adds tracing, session replay, logs and uptime checks. Its free Developer plan has one user and 5,000 errors a month, and its paid plans include a monthly allowance of errors, spans, replays and logs and bill for usage beyond it.

Teams look for a Sentry alternative when the bill grows with their error and replay volume, or when they want crash reports and user sessions kept on their own servers. Self-hosted Traceway groups errors into issues the way Sentry does and adds session replay, traces, logs, uptime checks, status pages and on-call in one MIT-licensed app, with no usage fee. It is built on OpenTelemetry rather than Sentry's SDKs, so plan on a developer changing each app's setup. If you also use Datadog or New Relic for traces and logs, the Datadog alternatives page compares Traceway with SigNoz and other monitoring apps.
