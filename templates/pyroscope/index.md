---
title: "Pyroscope: self-hosted continuous profiling"
tagline: "Continuous profiling: see which code uses your CPU and memory."
category: monitoring
alternativeTo: [datadog-continuous-profiler, datadog]
ease: some-setup
easeNote: You sign in with the username admin and the generated password, then add a Pyroscope library or Grafana Alloy to your apps so they send profiles.
license: AGPL-3.0-only
goodFor: Developers who want to see which functions eat CPU and memory in production, with or without Grafana
features:
  - title: See where your app spends its time
    text: A flame graph and a sortable table show which functions use the most CPU, and how much.
  - title: Find what fills your memory
    text: Memory profiles show which code allocates the most, so you can spot leaks and wasteful work.
  - title: Watch it over time
    text: A timeline shows each service's CPU or memory use, and you can drag across a spike to see the code behind it.
  - title: Search and drill down
    text: Highlight any function in the flame graph, filter by labels such as environment or region, and see who calls a function and what it calls.
  - title: Profile most languages
    text: Libraries for Go, Java, Python, Ruby, Node.js, .NET and Rust, or Grafana Alloy and eBPF to profile apps without changing their code.
  - title: Use it in Grafana
    text: Add Pyroscope as a Grafana data source to compare time ranges, put profiles on dashboards and jump from a slow trace to its profile.
switching:
  gain:
    - No fee per host from Pyroscope, only your own server
    - Profiles of your code stay on your server
    - Works with OpenTelemetry and Grafana instead of one vendor's agent
    - Profiling is always on, so the data is there when something goes wrong
  different:
    - Your apps need a Pyroscope library or agent before anything shows up
    - Side-by-side and difference flame graphs are in Grafana, not Pyroscope's own page
    - No user accounts or roles; everyone shares one sign-in
    - Profiles only; logs, metrics and traces need other tools
faq:
  - q: Is Grafana Pyroscope free?
    a: Yes, Grafana Pyroscope is free and open source under the AGPL-3.0 licence, with no limit on services or users. Grafana Labs also sells a hosted version, Grafana Cloud Profiles; the self-hosted server Cloudgate installs costs nothing beyond your server.
  - q: Is Pyroscope a good alternative to Datadog's Continuous Profiler?
    a: Yes, for always-on CPU and memory profiling with flame graphs on your own server, with no fee per host. Datadog bundles profiling with its tracing, logs and automatic insights; with Pyroscope you add Grafana for comparison views and use other tools for logs and traces.
  - q: What is continuous profiling?
    a: Continuous profiling records, all day and with little overhead, which functions in your running app use CPU, memory and other resources. Pyroscope keeps those records over time, so after a slowdown you can look back at exactly which code was busy.
  - q: How do I sign in to Pyroscope the first time?
    a: Your browser asks for a username and password before Pyroscope opens, because Pyroscope has no login of its own. Use the username admin and the ADMIN_PASSWORD on the app's Variables page in Cloudgate ([where to find it](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file)); your apps and Grafana send the same pair.
  - q: How do I send profiles to Pyroscope?
    a: You add the Pyroscope library for your language to each app, or run Grafana Alloy next to it, and point it at your Pyroscope address with the admin username and password. OpenTelemetry profilers can send to Pyroscope too. Pyroscope profiles itself, so you see one service straight away.
  - q: Do I need Grafana to use Pyroscope?
    a: No, Pyroscope has its own web page with a timeline, flame graph and table for each service. Grafana is optional; it adds comparison and difference views, dashboards and links from traces to profiles.
  - q: How do I back up self-hosted Pyroscope?
    a: "Back up Pyroscope's one data volume (pyroscope-data), which holds your stored profiles, and keep a copy of the ADMIN_PASSWORD variable. Profiles are kept for 31 days by default. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies the volume to S3-compatible storage on a schedule, and Restore puts it back."
screenshots:
  - src: screenshots/flame-graph.webp
    alt: "The Pyroscope page for a fictional bakery web shop service showing CPU use over the last hour, with a timeline of one to two CPU cores, a table of the busiest functions led by JPEG encoding, database queries and JSON output, and a flame graph where the menu page and thumbnail resizing are the widest blocks"
    caption: "CPU over the last hour: the table and flame graph show which code is busiest."
  - src: screenshots/memory.webp
    alt: "The Pyroscope page in light mode showing memory allocated by the bakery web shop, with a bytes-per-second timeline and a flame graph where the menu page accounts for about 1 GiB of the 1.74 GiB total, much of it from thumbnail resizing"
    caption: "Memory profiles show which code allocates the most."
  - src: screenshots/search.webp
    alt: "The Pyroscope flame graph view with database typed in the search box, highlighting the database query blocks under the bakery web shop's checkout and menu handlers"
    caption: "Search highlights every place a function runs in the flame graph."
---

Self-hosted Grafana Pyroscope is an open-source continuous profiling tool that shows which parts of your code use the most CPU and memory, all the time, and an alternative to Datadog's Continuous Profiler. Your apps keep sending it small samples of what they are doing, and Pyroscope turns them into flame graphs: wide blocks are the functions doing the most work.

It answers questions monitoring charts can't, such as why the server got slow at 3 pm, or which change made memory use double. A bakery's online shop, for example, could see that resizing product photos takes a third of its server's CPU whenever the menu page loads, and fix that one function instead of paying for a bigger server.

Pyroscope has libraries for Go, Java, Python, Ruby, Node.js, .NET and Rust, works with Grafana Alloy and OpenTelemetry, and has its own web page for browsing profiles. Grafana can read it too, for comparisons and dashboards.

Cloudgate installs Pyroscope on a server Cloudgate provides or one you connect, puts a password prompt in front of it and gives it a secure web address. Your profiles stay on your server.
