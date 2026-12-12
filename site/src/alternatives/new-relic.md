---
apps:
  signoz:
    fit: "Covers New Relic's core: application performance charts with p50, p90 and p99 response times, error rates and requests per second, distributed traces as flame graphs and waterfalls, log search linked to traces, metrics dashboards, exception tracking and alerts. New Relic has more products and ready-made integrations, and its agents instrument your apps for you; SigNoz expects OpenTelemetry in your apps, and single sign-on, detailed roles and audit logs are in its paid plans."
    import: no
  openobserve:
    fit: "Covers New Relic's core in one app: log search, metrics you query with SQL or PromQL, traces from apps instrumented with OpenTelemetry, dashboards, alerts to Slack, Microsoft Teams or a webhook, and browser monitoring with page speed, errors and session replays. It has no New Relic language agents or hosted integrations, so apps send traces over OpenTelemetry and you run the log and metric senders yourself; single sign-on, custom roles and incidents are in its paid Enterprise edition."
    import: no
  traceway:
    fit: "Covers New Relic's core: endpoint response times at p50, p95 and p99 with Apdex, distributed traces, logs, metrics, errors grouped into issues, browser monitoring with Core Web Vitals and session replay, and alerts, in one app that runs from 2 GB of memory. Apps send data over OpenTelemetry or Traceway's SDKs rather than New Relic's agents, telemetry is kept 30 days by default, and it is a young project with fewer integrations."
    import: no
  hyperdx:
    fit: "HyperDX, now called ClickStack, covers New Relic's debugging core in one app on ClickHouse: log and trace search, live tail, trace waterfalls linked to their logs, a service map, metrics dashboards, alerts and browser session replays linked to backend traces. It has no New Relic agents or ready-made integrations, so apps send data over OpenTelemetry, and its makers recommend at least 4 GB of memory and 2 cores."
    import: no
moving: |
  There is no import from New Relic. Open the SigNoz address and sign up straight away, since the first account becomes the admin. Then add OpenTelemetry to each app with the library for its language, such as Java, Python, Node.js, Go, .NET, PHP or Ruby, and point it at the second web address Cloudgate gives SigNoz for incoming data, over HTTPS with OTLP over HTTP. Rebuild the dashboards and alert conditions your team relies on, sending alerts to Slack, PagerDuty, email or a webhook, and run both side by side until the numbers match before you remove the New Relic agents.

  There is no import from New Relic, so OpenObserve starts empty and you run both side by side for a while. Sign in with the admin email you chose and the password Cloudgate generated, then open Data sources for ready-made settings for the OpenTelemetry Collector, Fluent Bit, Vector and other senders. Instrument your apps with OpenTelemetry, or point existing OpenTelemetry exporters at OpenObserve instead of New Relic, install a log sender on each server, and add the browser script for real-user monitoring. Rewrite your key NRQL queries in SQL as dashboards and alerts, then remove the New Relic agents.

  There is no import into Traceway either. Open its address and register; the first account creates the organization. Create a project, replace each New Relic agent with OpenTelemetry for that app's language and point it at Traceway's /api/otel address with the project token, and add Traceway's browser SDK for page speed and session replay. Recreate your alerts and dashboards, importing any Grafana dashboards you have, run both side by side until they agree, then remove the New Relic agents.

  HyperDX starts empty too. Open HyperDX's address and register: the first person creates the account and the team, and teammates are invited from there. Then add OpenTelemetry, or HyperDX's SDKs for the browser, Node.js or Python, to each app and point it at the second web address Cloudgate gives HyperDX for incoming data, over OTLP on HTTP with the ingestion API key from the team settings; requests without the key are refused. Rewrite your key NRQL queries as HyperDX searches or SQL charts, set up alerts, run both side by side, then remove the New Relic agents.
faq:
  - q: "Does SigNoz have distributed tracing like New Relic?"
    a: "Yes. SigNoz shows each request's path across your services as a flame graph and a waterfall, with the time spent in each step, and you can jump from a log line to the trace it belongs to."
  - q: "Can SigNoz monitor servers and Kubernetes as well as apps?"
    a: "Yes. It tracks CPU, memory, disk and network for hosts, and for Kubernetes clusters, nodes and pods, next to your application data."
  - q: "Can SigNoz use New Relic's agents?"
    a: "No. SigNoz takes data in the OpenTelemetry format, so you replace New Relic's agents with OpenTelemetry libraries in each app. Once that is done you are not tied to one vendor's agent."
  - q: "What server does SigNoz need to replace New Relic?"
    a: "At least 4 GB of memory, which is what Cloudgate gives it. Its ClickHouse database stores every trace, log and metric you send, so plan the disk for your data volume and how long you keep it, and choose a bigger server for busy systems."
  - q: "Do New Relic agents work with OpenObserve?"
    a: "No. OpenObserve takes traces and metrics over OpenTelemetry, so apps use OpenTelemetry's open-source libraries instead of New Relic's agents, and logs come from senders such as Fluent Bit or Vector."
  - q: "Can OpenObserve run NRQL queries?"
    a: "No. OpenObserve uses SQL for logs and traces and PromQL for metrics. NRQL is close to SQL, so most queries translate with small changes."
  - q: "Does OpenObserve charge per user like New Relic?"
    a: "No. The open-source edition has no user or data limit, and every user has full access. Custom roles and single sign-on are in the paid Enterprise edition."
  - q: "Do New Relic agents work with Traceway?"
    a: "No. Traceway takes data from OpenTelemetry SDKs and its own browser and mobile SDKs, so each app swaps New Relic's agent for OpenTelemetry."
  - q: "Does Traceway charge per user like New Relic?"
    a: "No. Self-hosted Traceway is free under the MIT licence, with no user, host or data fee. Its makers sell a hosted Traceway Cloud for teams that don't want to run it."

  - q: "Does HyperDX have session replay like New Relic?"
    a: "Yes. HyperDX, now called ClickStack, records browser sessions with its browser SDK and links each replay to the backend traces and logs behind it, so you can see what a user did before an error."
  - q: "Can HyperDX run NRQL queries?"
    a: "No. HyperDX uses its own search syntax, such as level:err, with SQL over ClickHouse when you need it, so NRQL queries need rewriting."
---

New Relic is a hosted observability platform: agents and integrations send application performance data, traces, logs and metrics from your software to New Relic, which shows them on dashboards and alerts your team. It is priced by the users who need full access and by the amount of data you send, with a free allowance to start.

Teams look for a New Relic alternative when the bill grows with every engineer who needs access and every gigabyte their apps produce, or when they want their telemetry kept on their own servers. Self-hosted SigNoz covers the same core, application performance, traces, logs, metrics and alerts in one app, with no user or data fee, and it is built on the OpenTelemetry standard, so your instrumentation is not tied to one vendor. The trade-off is that you run the server and size its disk yourself.

OpenObserve is another self-hosted option: logs, metrics, traces and real-user monitoring of your website in one app, searched with SQL, with no charge per gigabyte or per user. It is lighter to run, while SigNoz goes deeper on application performance charts.

Traceway is a lighter third option: endpoint performance, traces, logs, errors grouped into issues and browser monitoring with session replay in one MIT-licensed app that runs from 2 GB of memory.

HyperDX, now called ClickStack, is built for debugging: it searches logs and traces together on ClickHouse and links browser session replays to them, with no user or data fee, though it needs a server with at least 4 GB of memory.
