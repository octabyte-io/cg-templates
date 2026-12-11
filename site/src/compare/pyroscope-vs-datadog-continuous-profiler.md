---
app: pyroscope
vs: datadog-continuous-profiler
vsUrl: https://www.datadoghq.com/product/code-profiling/
title: "Pyroscope vs Datadog Profiler: price, hosting"
description: "Pyroscope vs Datadog Continuous Profiler: Pyroscope is a free, open-source profiler on your own server; Datadog charges per host. Compare price and features."
lede: "Grafana Pyroscope or Datadog Continuous Profiler comes down to cost and where profiles live: Pyroscope is free, open source and runs on your own server with no fee per host, while Datadog's profiler is a cloud service charged per profiled host. Pyroscope suits teams that use Grafana or want profiling without a vendor bill. Datadog suits teams already on Datadog APM that want profiles linked to traces and automated analysis in one place."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no fee per host or service; you pay only for the server"
    vs: "Standalone from $19 a host a month; in APM Enterprise from $40 a host a month"
  - label: Hosting
    app: "On your own server; Grafana Labs also sells Grafana Cloud Profiles"
    vs: "Datadog's cloud only"
  - label: Source code
    app: "Open source, AGPL-3.0"
    vs: "Proprietary"
  - label: Languages
    app: "SDKs for Go, Java, Python, Ruby, Node.js, .NET and Rust; eBPF and OpenTelemetry profiles"
    vs: "Go, Java, Node.js, PHP, Python, Ruby and .NET"
  - label: Comparing profiles
    app: "Comparison and diff flame graphs in Grafana, not in Pyroscope's own page"
    vs: "Comparison views across time ranges, environments and deployments"
  - label: Traces to profiles
    app: "With Grafana and Tempo, from a slow span to its profile"
    vs: "Built in when APM tracing and the profiler are both on"
  - label: Automated analysis
    app: "None; you read the flame graphs yourself"
    vs: "Automated Analysis finds performance problems and suggests next steps"
  - label: Retention
    app: "31 days in the Cloudgate template; you choose"
    vs: "Flame graphs kept 8 days, profile metrics one month"
chooseApp:
  - "You want to profile every service without paying per host."
  - "You want profiles of your code to stay on your own server."
  - "You already run Grafana and want profiles next to your dashboards, logs and traces."
  - "Your services are in Rust, or you want to profile with eBPF or OpenTelemetry instead of one vendor's agent."
  - "You want to keep profiles for longer than a week."
chooseVs:
  - "You already use Datadog APM, and want profiles linked to traces with no extra tools."
  - "You want Automated Analysis to point out performance problems and suggest fixes."
  - "You profile PHP services, which Datadog supports in its own libraries."
  - "You want comparison views built into the profiler instead of adding Grafana."
  - "You would rather not run a server, and want Datadog's support."
moving: "Nothing moves from Datadog: profiles are short-lived, so you start sending new ones to Pyroscope and run both for a few days. Sign in with the username admin and the password Cloudgate shows. In each service, replace the Datadog profiler with the Pyroscope SDK for its language, or run Grafana Alloy to profile without code changes, and point it at your Pyroscope address with the same username and password. Tag services with the names you used in Datadog, such as service and environment, so you can filter the same way. To compare time ranges, see diff flame graphs or jump from a trace to its profile, add Pyroscope as a data source in Grafana. Datadog monitors, notebooks and Automated Analysis do not carry over."
faq:
  - q: Is Pyroscope better than Datadog Continuous Profiler?
    a: "Grafana Pyroscope is better than Datadog Continuous Profiler for teams that want always-on profiling on their own server with no fee per host, especially if they use Grafana. Datadog Continuous Profiler is better for teams already on Datadog APM that want profiles tied to traces, built-in comparisons and Automated Analysis as a managed service."
  - q: Is Pyroscope free?
    a: "Yes. Grafana Pyroscope is free and open source under the AGPL-3.0 licence, with no paid features in the self-hosted server, while Datadog Continuous Profiler is charged per host. To run Pyroscope you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does Datadog Continuous Profiler cost compared with Pyroscope?
    a: "As of December 2026, Datadog sells Continuous Profiler standalone from $19 per host a month, or as part of APM Enterprise from $40 per host a month billed yearly ($48 on demand). Self-hosted Grafana Pyroscope has no licence fee; you pay only for the server."
  - q: Can I move my Datadog profiles to Pyroscope?
    a: "No. Grafana Pyroscope cannot import profiles from Datadog Continuous Profiler. Profiles are only useful for a short time, so you switch each service to a Pyroscope SDK or Grafana Alloy and start collecting new ones."
  - q: Do I need Grafana to use Pyroscope?
    a: "No. Grafana Pyroscope has its own web page with flame graphs, tables, label filters and a sandwich view of callers and callees. Grafana adds what Datadog Continuous Profiler has built in: comparison and diff flame graphs, and links from traces to profiles."
sources:
  - title: Datadog pricing (APM and Continuous Profiler)
    url: https://www.datadoghq.com/pricing/?product=continuous-profiler
  - title: Datadog Continuous Profiler documentation
    url: https://docs.datadoghq.com/profiler/
  - title: Datadog Automated Analysis
    url: https://docs.datadoghq.com/profiler/automated_analysis/
  - title: Grafana Pyroscope on GitHub
    url: https://github.com/grafana/pyroscope
  - title: Grafana Pyroscope
    url: https://grafana.com/oss/pyroscope/
  - title: Pyroscope UI documentation
    url: https://grafana.com/docs/pyroscope/latest/view-and-analyze-profile-data/pyroscope-ui/
---

### Pyroscope and Datadog pricing

As of December 2026, Datadog's pricing page shows two ways to buy Continuous Profiler:

- **Standalone**: from $19 per host a month.
- **APM Enterprise**: from $40 per host a month billed yearly, or $48 on demand. It includes everything in APM Pro plus Continuous Profiler, and covers four containers per profiled host on average, then $2 per container.

Self-hosted Grafana Pyroscope has no licence fee and no charge per host or service. Your cost is the server: Cloudgate runs it on a small server, which is enough for a few services, and more profiled apps need more memory and disk. Grafana Labs also sells a hosted version, Grafana Cloud Profiles.

### Profiling on your server or in Datadog's cloud

Both tools do continuous profiling: a library or agent in each service records which functions use CPU, memory and other resources all day, with little overhead, so you can look back at what the code was doing during a slowdown.

Datadog's profiler sends that data to Datadog's cloud, next to its traces, logs and metrics. Pyroscope keeps it on your own server. The trade-off is that you look after that server, its updates and its disk.

### Languages and how profiles are collected

Pyroscope has SDKs for Go, Java, Python, Ruby, Node.js, .NET and Rust. Grafana Alloy can profile programs with eBPF without code changes, and Pyroscope accepts profiles sent over OpenTelemetry.

Datadog's docs list Go, Java, Node.js, PHP, Python, Ruby and .NET, and a full-host profiler for Kubernetes that is in limited availability.

### Reading profiles

Pyroscope's own page shows a timeline, a flame graph and a top table for each service and profile type, with search, label filters and a sandwich view of callers and callees. Comparison and diff flame graphs, links from traces to profiles, and line-by-line source views are in Grafana, which you add alongside.

Datadog has comparison views across time ranges, environments and deployments built in, links profiles to APM traces automatically, and breaks results down by method, class and line number.

### What Datadog adds

- **Automated Analysis**, which finds performance problems in your profiles, explains them and suggests next steps.
- **One place for traces, logs and metrics**, if you already use Datadog for them.
- **Support and a managed service**, with no server to run.

Datadog keeps flame graphs for eight days and profile metrics for one month. Pyroscope keeps profiles for 31 days in the Cloudgate template, and you can change that.
