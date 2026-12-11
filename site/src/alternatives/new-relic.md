---
apps:
  signoz:
    fit: "Covers New Relic's core: application performance charts with p50, p90 and p99 response times, error rates and requests per second, distributed traces as flame graphs and waterfalls, log search linked to traces, metrics dashboards, exception tracking and alerts. New Relic has more products and ready-made integrations, and its agents instrument your apps for you; SigNoz expects OpenTelemetry in your apps, and single sign-on, detailed roles and audit logs are in its paid plans."
    import: no
moving: |
  There is no import from New Relic. Open the SigNoz address and sign up straight away, since the first account becomes the admin. Then add OpenTelemetry to each app with the library for its language, such as Java, Python, Node.js, Go, .NET, PHP or Ruby, and point it at the second web address Cloudgate gives SigNoz for incoming data, over HTTPS with OTLP over HTTP. Rebuild the dashboards and alert conditions your team relies on, sending alerts to Slack, PagerDuty, email or a webhook, and run both side by side until the numbers match before you remove the New Relic agents.
faq:
  - q: "Does SigNoz have distributed tracing like New Relic?"
    a: "Yes. SigNoz shows each request's path across your services as a flame graph and a waterfall, with the time spent in each step, and you can jump from a log line to the trace it belongs to."
  - q: "Can SigNoz monitor servers and Kubernetes as well as apps?"
    a: "Yes. It tracks CPU, memory, disk and network for hosts, and for Kubernetes clusters, nodes and pods, next to your application data."
  - q: "Can SigNoz use New Relic's agents?"
    a: "No. SigNoz takes data in the OpenTelemetry format, so you replace New Relic's agents with OpenTelemetry libraries in each app. Once that is done you are not tied to one vendor's agent."
  - q: "What server does SigNoz need to replace New Relic?"
    a: "At least 4 GB of memory, which is what Cloudgate gives it. Its ClickHouse database stores every trace, log and metric you send, so plan the disk for your data volume and how long you keep it, and choose a bigger server for busy systems."
---

New Relic is a hosted observability platform: agents and integrations send application performance data, traces, logs and metrics from your software to New Relic, which shows them on dashboards and alerts your team. It is priced by the users who need full access and by the amount of data you send, with a free allowance to start.

Teams look for a New Relic alternative when the bill grows with every engineer who needs access and every gigabyte their apps produce, or when they want their telemetry kept on their own servers. Self-hosted SigNoz covers the same core, application performance, traces, logs, metrics and alerts in one app, with no user or data fee, and it is built on the OpenTelemetry standard, so your instrumentation is not tied to one vendor. The trade-off is that you run the server and size its disk yourself.
