---
apps:
  openobserve:
    fit: "Covers New Relic's core in one app: log search, metrics you query with SQL or PromQL, traces from apps instrumented with OpenTelemetry, dashboards, alerts to Slack, Microsoft Teams or a webhook, and browser monitoring with page speed, errors and session replays. It has no New Relic language agents or hosted integrations, so apps send traces over OpenTelemetry and you run the log and metric senders yourself; single sign-on, custom roles and incidents are in its paid Enterprise edition."
    import: no
moving: |
  There is no import from New Relic, so OpenObserve starts empty and you run both side by side for a while. Sign in with the admin email you chose and the password Cloudgate generated, then open Data sources for ready-made settings for the OpenTelemetry Collector, Fluent Bit, Vector and other senders. Instrument your apps with OpenTelemetry, or point existing OpenTelemetry exporters at OpenObserve instead of New Relic, install a log sender on each server, and add the browser script for real-user monitoring. Rewrite your key NRQL queries in SQL as dashboards and alerts, then remove the New Relic agents.
faq:
  - q: "Do New Relic agents work with OpenObserve?"
    a: "No. OpenObserve takes traces and metrics over OpenTelemetry, so apps use OpenTelemetry's open-source libraries instead of New Relic's agents, and logs come from senders such as Fluent Bit or Vector."
  - q: "Can OpenObserve run NRQL queries?"
    a: "No. OpenObserve uses SQL for logs and traces and PromQL for metrics. NRQL is close to SQL, so most queries translate with small changes."
  - q: "Does OpenObserve charge per user like New Relic?"
    a: "No. The open-source edition has no user or data limit, and every user has full access. Custom roles and single sign-on are in the paid Enterprise edition."
---

New Relic is a hosted observability platform: agents and integrations send application traces, metrics, logs and browser data to New Relic, which shows them on dashboards, alerts on them and lets you query everything in its NRQL language.

Teams look for a New Relic alternative because it charges for the data you send each month and for each full-platform user beyond its free allowance, so costs grow with traffic and team size, and because their telemetry, which often holds customer details, leaves their servers. Self-hosted OpenObserve keeps logs, metrics, traces and real-user data on your own server in one app, with no charge per gigabyte or per user.
