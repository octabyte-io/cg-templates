---
tagline: Collect and graph metrics from your servers and apps.
category: monitoring
alternativeTo: [datadog]
ease: some-setup
easeNote: You sign in with the generated password and see this server's metrics straight away, then add your other servers and apps by editing one settings file in Cloudgate.
license: Apache-2.0
goodFor: Developers, platform teams and homelabs who want server and app metrics on their own server and are comfortable editing a settings file
features:
  - title: Collect metrics on a schedule
    text: Prometheus fetches numbers such as processor load, request counts and error rates from each server or app every 15 seconds, or as often as you choose.
  - title: See this server from the start
    text: The template already collects the processor, memory, load and disk activity of the server it runs on.
  - title: Ask detailed questions
    text: The PromQL query language works out rates, totals and percentiles, and filters them by server, page or status.
  - title: Graph a query in the browser
    text: Type a query and see the answer as a table or a graph, with a tree view that shows each step of a longer query.
  - title: Set alert rules
    text: Write a rule for when a number goes wrong and see which alerts are active on the Alerts page.
  - title: Monitor software you already run
    text: Hundreds of ready-made exporters publish metrics for Linux servers, network devices, Java apps, containers and more.
  - title: Measure your own apps
    text: Official libraries for Go, Java, Node.js, Python, Ruby and Rust let your developers publish the numbers that matter to you.
  - title: Feed Grafana dashboards
    text: Grafana connects to Prometheus with its web address, username and password.
switching:
  gain:
    - No price per server, per metric or per query, only your own server
    - Your metrics stay on your own server, and you decide how long to keep them
    - Open source under Apache-2.0, with no paid edition holding features back
    - PromQL queries written for Amazon Managed Service for Prometheus work here too
  different:
    - Metrics only; Datadog's logs, traces and app performance monitoring need other tools
    - No saved dashboards of its own, so most people add Grafana
    - Alerts show on a page in Prometheus; email or chat messages need a separate tool, which this template does not include
    - It runs on one server that you look after, and there is no Datadog import
faq:
  - q: Is Prometheus free?
    a: Yes, Prometheus is free and open source under the Apache-2.0 licence, with no paid edition and no licence key. You pay only for the server it runs on.
  - q: Is Prometheus a good alternative to Datadog?
    a: Yes, for server and app metrics, if you are comfortable editing a settings file and writing queries. Prometheus does not collect logs or traces, has no saved dashboards, and cannot import your Datadog data, so many people pair it with Grafana and a separate log tool.
  - q: What is the difference between Prometheus and Grafana?
    a: Prometheus collects and stores metrics, while Grafana turns stored metrics into dashboards. You can use Prometheus without Grafana for queries and simple graphs; for dashboards, add [Grafana](/templates/grafana/) and connect it with your Prometheus web address, username and password.
  - q: How do I sign in to Prometheus the first time?
    a: Open the web address and enter the username admin and the password Cloudgate generated for the app. Prometheus itself has no sign-in turned on by default, so this template adds one shared login in front of it; there are no separate user accounts or roles.
  - q: How do I add a server or app to Prometheus?
    a: Add its address to the prometheus.yml file, which you can [edit in Cloudgate](https://cloudgate.octabyte.io/docs/guide/compose-stacks#edit-the-config-files-a-template-shipped). The server or app must publish metrics, often through a small helper called an exporter, at an address Prometheus can reach. Changes load by themselves in about 30 seconds.
  - q: Can Prometheus send alerts by email or Slack?
    a: No, not on its own. Prometheus checks your alert rules and shows active alerts in the browser, but sending messages needs a separate program called Alertmanager, which this template does not include. Grafana can also send alerts from Prometheus metrics by email or Slack.
  - q: "Can I move my dashboards and metrics from Datadog to Prometheus?"
    a: "No. Prometheus has no import from Datadog, so metric history, dashboards and monitors stay behind. You collect new metrics with exporters and rebuild the dashboards and alerts you need, usually in Grafana."
  - q: "Do I need technical skills to use Prometheus?"
    a: "Yes, some. The template shows this server's metrics without any setup, but adding other servers and apps means installing exporters and editing a settings file, and asking questions means learning the PromQL query language."
  - q: How do I back up self-hosted Prometheus?
    a: Back up its one data volume (prometheus-data), which holds your collected metrics, and keep a copy of your prometheus.yml and alert rule files and the ADMIN_PASSWORD variable. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back.
screenshots:
  - src: screenshots/query-graph.webp
    alt: "The Prometheus Query page with a three-line query for each path's share of API requests, a tree below it listing the result count and time of every step, and a 15-minute graph with about two dozen coloured lines"
    caption: "A query, its steps and the resulting graph, shown with demo data."
    credit:
      text: "Prometheus · Apache-2.0"
      url: https://github.com/prometheus/docs/blob/main/public/assets/blog/2024-09-11/blog_post_screenshot_tree_view.png
---

Self-hosted Prometheus is a free, open-source monitoring system that collects metrics from your servers and apps, stores them over time and lets you query and graph them, replacing the metrics part of a service such as Datadog. Metrics are numbers that change, such as memory use, visits per minute or failed requests.

An online shop, for example, could record how long its checkout takes to answer, compare this week with last week, and see whether a slow afternoon matched a busy server. Prometheus keeps 15 days of metrics unless you change that setting.

It starts with the processor, memory, load and disk activity of the server it runs on. Free disk space, network traffic and figures for each container are not included. You add other servers and apps in a settings file, and learning the query language takes some practice.

Prometheus handles metrics only, not logs or traces, and has no phone app. Its own graphs suit quick checks; for dashboards, and alerts by email or Slack, connect [Grafana](/templates/grafana/).

Cloudgate installs Prometheus on a server Cloudgate provides or one you connect, and gives it a secure web address protected by a username and a generated password.
