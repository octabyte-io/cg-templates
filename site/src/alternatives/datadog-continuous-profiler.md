---
apps:
  pyroscope:
    fit: "Does the same job: your services send profiles all the time, and its web screen shows CPU, memory allocation, goroutine, lock and other profiles over time as flame graphs and tables, with a sandwich view of callers and callees. SDKs cover Go, Java, Python, Ruby, Node.js, .NET and Rust, and Grafana Alloy collects profiles with eBPF without code changes. Comparison and diff flame graphs, links from traces to profiles and line-by-line source views need Grafana alongside it, and there are no automated insights like Datadog's."
    import: no
moving: |
  Nothing moves from Datadog: profiles are short-lived, so you start sending new ones to Pyroscope and compare the two for a few days. Sign in with the username admin and the password Cloudgate shows. Replace the Datadog profiler in each service with the Pyroscope SDK for its language, or run Grafana Alloy to profile without code changes, and point it at your Pyroscope address with the same username and password. Tag each service with the same names you used in Datadog, such as service and environment, so you can filter the same way. To compare two time ranges, view diff flame graphs or jump from a trace to its profile, add Pyroscope as a data source in Grafana. Pyroscope keeps profiles for 31 days in this template.
faq:
  - q: "Which languages does Pyroscope profile?"
    a: "Go, Java, Python, Ruby, Node.js, .NET and Rust, through its SDKs. Grafana Alloy can also profile programs with eBPF, and Pyroscope accepts profiles sent over OpenTelemetry."
  - q: "Do I need Grafana to use Pyroscope?"
    a: "No. Pyroscope has its own web screen with flame graphs, tables and label filters. Grafana adds comparison and diff flame graphs, links from traces to profiles and line-by-line source views."
  - q: "Is Grafana Pyroscope free?"
    a: "Yes. Pyroscope is open source under the AGPL-3.0 licence, with no paid features in the self-hosted server. Grafana Labs sells a hosted version as Grafana Cloud Profiles."
---

Datadog Continuous Profiler is the profiling part of Datadog's application monitoring: an agent library in each service records which functions use CPU, memory and other resources in production, and Datadog shows them as flame graphs next to its traces. When we checked Datadog's pricing page in December 2026, it was sold per profiled host, standalone from $19 a host each month or as part of APM Enterprise from $40 a host.

Teams look for an alternative when a per-host price makes profiling every service too expensive, or when they want to profile without sending data to Datadog. Grafana Pyroscope does the same job on your own server with no per-host fee, and fits teams that already use Grafana. If you use Datadog for more than profiling, see the [Datadog alternatives](/alternatives/datadog/).
