---
apps:
  signoz:
    fit: "The closest like-for-like match here: application performance charts with p50, p90 and p99 response times, error rates and requests per second, distributed tracing, log search, metrics, dashboards and alerts to Slack, PagerDuty, email or a webhook, in one app built on OpenTelemetry. Datadog has more products, such as session replay, synthetic tests, security monitoring and profiling, and far more ready-made integrations, and your apps need OpenTelemetry instrumentation rather than an agent that finds everything for you. SigNoz needs at least 4 GB of memory, and single sign-on, detailed roles, audit logs and anomaly detection are in its paid plans."
    import: no
  openobserve:
    fit: "Covers most of what teams use Datadog for in one app: log search, metrics you query with SQL or PromQL, traces sent over OpenTelemetry, dashboards, alerts to Slack, Microsoft Teams or a webhook, and real-user monitoring with session replays for your website. You install and run the senders yourself, such as the OpenTelemetry Collector or Fluent Bit, there is no catalogue of ready-made integrations like Datadog's, and single sign-on, custom roles and incidents are in the paid Enterprise edition."
    import: no
  zabbix:
    fit: "Covers the infrastructure side of Datadog: agents for Linux, Windows and macOS, agentless checks over SNMP, ping, HTTP, JMX and databases, ready-made templates, automatic discovery, dashboards, trend prediction and alerts by email, Slack, Microsoft Teams, Telegram or PagerDuty. It has no application performance tracing, log analytics or real-user monitoring like Datadog's, and it takes more setup to learn."
    import: no
  grafana:
    fit: "Builds live dashboards and alerts from Prometheus, Loki, Elasticsearch, InfluxDB, PostgreSQL, MySQL, CloudWatch, Azure Monitor and more, mixed on one screen, with alerts sent by email, Slack, Teams, PagerDuty and others. Unlike Datadog it collects and stores no data itself, so you also run a store such as Prometheus for metrics or Loki for logs, and building panels means writing queries. It cannot read Datadog's data: that connector is in the paid Grafana Enterprise."
    import: no
  beszel:
    fit: "Covers Datadog's infrastructure view for a handful of servers: CPU, memory, disk, network, temperature and per-container use on one dashboard, with history charts and alerts by email, Slack, Teams, Discord and more. A small agent runs on each server you watch. It has no application tracing, log search or checks from outside your servers, so it replaces the host monitoring part of Datadog, not the rest."
    import: no
  netdata:
    fit: "Shows live, per-second charts for the server it runs on, with built-in alerts and machine-learning anomaly detection running on the server itself, and keeps history there, by default 14 days at per-second detail and longer at lower detail. The agent is open source (GPL-3.0); the dashboard is closed source but free to use. In this template it watches the server as a whole, not each app or container, and there is no APM, log search or hosted view of many servers like Datadog's without Netdata Cloud."
    import: no
  nightingale:
    fit: "Covers Datadog's monitors: alert rules over metrics and logs stored in Prometheus, VictoriaMetrics, Elasticsearch, Loki, ClickHouse and other sources, with muting, subscriptions, a record of every notification, and alerts sent to Slack, PagerDuty, email, Telegram, Discord or a webhook. Rules and dashboards belong to business groups, so each team owns its own alerts. It has no application tracing, hosted log search or on-call schedules, and each server you watch needs a collector agent such as Categraf."
    import: no
  influxdb:
    fit: "Replaces the metrics store behind Datadog's dashboards: Telegraf, InfluxData's collection agent with hundreds of input plugins, sends server, container and app metrics to InfluxDB, which keeps them with retention rules and shows them in its own dashboards, with alerts to Slack, PagerDuty or a webhook, or in Grafana. It covers metrics only, with no application tracing, log search or checks from outside your servers, and building dashboards means writing queries."
    import: no
  traceway:
    fit: "Puts much of Datadog in one light app: logs, distributed traces, endpoint performance, metrics and dashboards with PromQL, real-user monitoring with session replay, errors grouped into issues, uptime checks, status pages, alerts and on-call. It runs as one container from 2 GB of memory and keeps telemetry 30 days by default. Your apps send data with OpenTelemetry or Traceway's SDKs, as there is no agent that finds everything for you, Datadog has far more products and ready-made integrations, and Traceway is a young project, at version 2 since September 2026."
    import: no
  hyperdx:
    fit: "HyperDX, now called ClickStack and made by ClickHouse, puts logs, traces, metrics and browser session replays in one app on ClickHouse, with full-text search, live tail, trace waterfalls linked to their logs, a service map, dashboards and alerts. Apps send data over OpenTelemetry, there is no agent catalogue or ready-made integrations like Datadog's, and its makers recommend at least 4 GB of memory and 2 cores."
    import: no
  quickwit:
    fit: "Replaces the log search in Datadog Log Management, and trace search too: it takes logs and traces from the OpenTelemetry Collector, Vector, Fluent Bit or Elasticsearch-style uploads, and you search them in its web query editor, in Grafana, or in Jaeger for traces. It has no metrics, dashboards or alerts of its own, so Grafana fills that gap, and it has no users or roles beyond the one sign-in this template adds."
    import: no
  pyroscope:
    fit: "Covers Datadog's Continuous Profiler: services send profiles all the time through SDKs for Go, Java, Python, Ruby, Node.js, .NET and Rust, or through Grafana Alloy without code changes, and it shows which functions use the most CPU and memory as flame graphs and tables. It does profiling only, with no metrics, logs, traces or alerts, so it runs next to another app on this page, and comparison and diff flame graphs need Grafana."
    import: no
  prometheus:
    fit: "Replaces Datadog's infrastructure and custom metrics for people comfortable with a settings file: it collects numbers from servers, containers and apps through small programs called exporters, keeps them on your disk, 15 days by default, and lets you graph them and write alert rules in its query language, PromQL. It is the store that Grafana and Nightingale read from. It has no logs, traces or saved dashboards, and alerts only show in its web page until you add Alertmanager or Grafana to send them."
    import: no
moving: |
  There is no import from Datadog into SigNoz. Open the SigNoz address and sign up straight away, since the first account becomes the admin. Then add OpenTelemetry to each app with the library for its language and point it at the second web address Cloudgate gives SigNoz for incoming data, over HTTPS with OTLP over HTTP; traces, logs and metrics appear as they arrive. Rebuild the dashboards and alerts you rely on, run SigNoz beside Datadog until they agree, then remove the Datadog agents. SigNoz keeps everything you send, so size the server's disk for your data.

  There is no import into OpenObserve either, so you send new data to it and run both side by side for a while. Sign in with the admin email you chose and the password Cloudgate generated, then open Data sources, which shows ready-made settings for the OpenTelemetry Collector, Fluent Bit, Vector and other senders. Install one on each server you watch, or point your apps' OpenTelemetry tracing at OpenObserve, then rebuild the dashboards and monitors your team relies on as OpenObserve dashboards and alerts. Once both show the same picture, remove the Datadog agents.

  There is no import into Zabbix either, so you set it up afresh and run both side by side for a while. Sign in as Admin, change the password, and add your alert channels first, such as email, Slack or Microsoft Teams. Install the Zabbix agent on each server you watch and link it to the matching template, such as Linux or Windows by Zabbix agent, so its checks and alerts come ready-made. Rebuild the few dashboards your team relies on, compare alerts with Datadog for a week or two, then retire the Datadog agents.

  Grafana collects no data itself, so start with where your data will live: a store such as Prometheus for metrics or Loki for logs, or a database you already have, which can sit next to Zabbix, since Grafana can also show Zabbix data through a community plugin. Add it as a data source, import a ready-made dashboard from grafana.com for the software you run, and recreate your most important Datadog monitors as Grafana alert rules.

  Prometheus has no import from Datadog. Sign in with the username admin and the password Cloudgate shows; it already collects basic metrics from the server it runs on. For each other server or app, install an exporter, such as Node Exporter for Linux, and add its address to `prometheus.yml` in Cloudgate, where changes load by themselves. Keep exporters off the open internet, behind a firewall or VPN. Then connect Grafana with the same address, username and password for dashboards, and rebuild your Datadog monitors as alert rules in Grafana, which can send them.

  Nothing carries over from Datadog, but Beszel takes little setup. Create your admin account, then for each server choose Add system and run the short install command Beszel gives you, the same way you installed the Datadog agent; the agent runs on Linux, FreeBSD, macOS, Windows and in Docker. Recreate the alerts you rely on, such as a server going down or a disk filling up, and set up email or a chat webhook for them. Once Beszel shows every server, remove the Datadog agents. If you also used Datadog for logs, tracing or website checks, you need a separate tool for those.

  InfluxDB starts empty too. Sign in with your admin username and the generated password, then install Telegraf on each server you watch and point it at InfluxDB with an API token from Load Data, API Tokens; its plugins collect CPU, memory, disk, Docker and many services, much as the Datadog agent's integrations did. Set how long each bucket keeps data, rebuild the dashboards you need in InfluxDB or in Grafana, recreate your key monitors as InfluxDB checks and notification rules, then remove the Datadog agents.

  Nothing needs to move to Netdata either: it finds what to measure on its own, so there are no dashboards or agents to bring over. Open Netdata's address, sign in with the username admin and the password Cloudgate shows, and skip the offer to sign in to Netdata Cloud if you don't want an account. The built-in alerts start at once; to have them sent by email, Slack, Telegram or PagerDuty, set up notifications in Netdata's configuration.

  Nightingale has no import from Datadog either. Sign in as root with the password Cloudgate shows, add the metrics store Cloudgate installs with it as a Prometheus data source under Integrations > Data sources, and install Categraf, or any agent that sends Prometheus remote-write data, on each server you watch. Set up your notification channels, then rebuild your most important Datadog monitors as alert rules, starting from the built-in integrations' ready-made rules; Prometheus alert rules can be imported from their YAML files. Run both side by side until the alerts match.

  There is no import from Datadog into Traceway either. Open Traceway's address and register; the first account creates the organization. Create a project, then point each app's OpenTelemetry exporter at Traceway's address with the path /api/otel and the project token, or add Traceway's browser and mobile SDKs for session replay. Rebuild your dashboards, importing any Grafana dashboards you have, and recreate alerts and uptime checks; email alerts need mail server settings, so start with Slack, a webhook or Telegram. Run both side by side, then remove the Datadog agents.

  Quickwit has no import from Datadog either. Sign in with the username admin and the password Cloudgate shows, then point the OpenTelemetry Collector, Vector or Fluent Bit at your Quickwit address with the same username and password, in place of the Datadog agent's log collection; logs and traces sent over OpenTelemetry land in indexes Quickwit creates for them. Rebuild your saved log searches in its query editor, and add Quickwit as a data source in Grafana for dashboards and alerts.

  For profiling, replace the Datadog profiler in each service with the Pyroscope SDK for its language, or run Grafana Alloy, and point it at your Pyroscope address with the username admin and the password Cloudgate shows. New profiles appear within a minute; nothing older carries over.

  HyperDX has no import from Datadog either. Open HyperDX's address and register: the first person creates the account and the team, and teammates are invited from there. Then add OpenTelemetry, or HyperDX's SDKs for the browser, Node.js or Python, to each app and point it at the second web address Cloudgate gives HyperDX for incoming data, over OTLP on HTTP with the ingestion API key from the team settings; requests without the key are refused. To link session replays to traces, add its browser SDK to your website. Rebuild your key searches as saved searches and dashboards, set up alerts, run both side by side, then remove the Datadog agents.
faq:
  - q: "Can SigNoz replace Datadog's APM and log management?"
    a: "Yes, for the core of them. SigNoz shows application performance, distributed traces and logs side by side, and jumps from a log line to its trace. It has no session replay, synthetic tests, security monitoring or profiling, so keep another tool if you use those."
  - q: "Does SigNoz charge per host or per gigabyte like Datadog?"
    a: "No. Self-hosted SigNoz has no licence fee and no limit on hosts or data; you pay for the server, and the disk you need grows with the data you keep. Its makers sell SigNoz Cloud and paid plans with extras such as single sign-on and anomaly detection."
  - q: "Can OpenObserve replace Datadog's APM and log management?"
    a: "Yes, for most teams. OpenObserve searches logs, shows traces sent over OpenTelemetry, stores metrics and alerts on all three, and records page speed, browser errors and session replays from your website. It has no hosted agents or integrations catalogue like Datadog's, and features such as single sign-on, custom roles and incidents need its paid Enterprise edition."
  - q: "Is OpenObserve free?"
    a: "Yes. The open-source edition is free under the AGPL-3.0 licence, with no limit on hosts, data or users, and every user has full access. Its makers also sell an Enterprise edition and a hosted cloud with single sign-on, custom roles and other extras."
  - q: "Can Zabbix replace Datadog's APM and log management?"
    a: "No. Zabbix monitors the health and metrics of servers, network devices, databases and websites. For application tracing or searching logs you need a separate tool alongside it, such as SigNoz."
  - q: "Does Zabbix charge per host like Datadog?"
    a: "No. Zabbix has no licence fee and no limit on hosts or metrics. Its makers sell optional support subscriptions and a hosted Zabbix Cloud, but every feature is in the free software."
  - q: "Do I have to install an agent on every server?"
    a: "For full server metrics, yes, the Zabbix agent goes on each server. Network devices, websites and some services can be checked without an agent, over SNMP, ping or HTTP."
  - q: "Does Grafana store metrics and logs like Datadog?"
    a: "No. Grafana shows and alerts on data stored elsewhere. Pair it with [Prometheus](/templates/prometheus/) for metrics, Loki for logs, or your own database."
  - q: "Can Grafana show my existing Datadog data?"
    a: "Not in the free version. The Datadog data source is an Enterprise plugin, so free Grafana works with open stores such as Prometheus and your own databases instead."
  - q: "Can Grafana send alerts to Slack or PagerDuty?"
    a: "Yes. Alert rules can notify email, Slack, Microsoft Teams, Telegram, Discord, PagerDuty, Opsgenie, webhooks and more."
  - q: "Should I choose SigNoz, OpenObserve, Zabbix, Grafana, Prometheus, Nightingale, Beszel, Netdata or InfluxDB?"
    a: "Choose SigNoz to monitor your own applications as well as servers, with traces, logs and metrics in one app, if your developers can add OpenTelemetry and you can give it 4 GB of memory. Choose OpenObserve for logs, metrics, traces and real-user monitoring in one lighter app, searched with SQL. Choose Zabbix to monitor servers, network devices and websites with ready-made agents, templates and alerts in one app. Choose Grafana for dashboards and alerts over data you already collect in Prometheus, Loki or your own databases; it stores no data itself. Choose Prometheus to collect and store those metrics, usually with Grafana in front, if you are happy to edit a settings file and learn PromQL. Choose Nightingale when alerting is the main job: rules over many data sources, owned by each team, with muting and a record of every notification. Choose Beszel for a light dashboard of a handful of servers and their Docker containers, with history and alerts, that takes little setup. Choose Netdata for a live, per-second view of the one server it runs on, with alerts from the first minute and almost no setup. Choose InfluxDB to keep months of metrics from many servers, devices or apps in one place, collected by Telegraf, with its own dashboards and alerts or Grafana on top."
  - q: "Can HyperDX replace Datadog's logs, APM and session replay?"
    a: "For the core of them, yes. HyperDX, now called ClickStack, searches logs and traces together, shows each request as a waterfall with its logs, and links browser session replays to the backend traces behind them. It has no synthetic tests, security monitoring or catalogue of ready-made integrations, and your apps send data over OpenTelemetry."
  - q: "Should I choose HyperDX or SigNoz?"
    a: "Both store OpenTelemetry data in ClickHouse. Choose HyperDX for search-first debugging, where you search logs and traces together and watch browser session replays linked to them. Choose SigNoz for application performance charts, such as response-time percentiles and error rates per service."
  - q: "Can Prometheus replace Datadog?"
    a: "For server and app metrics, yes, usually together with Grafana. Prometheus collects and stores the metrics and checks alert rules, and Grafana adds dashboards and sends the alerts. It has no logs, traces or application performance monitoring, so choose SigNoz or OpenObserve if you need those."
  - q: "Can InfluxDB replace Datadog?"
    a: "For metrics, yes; for the rest, no. InfluxDB with Telegraf collects, stores, charts and alerts on server and app metrics, but it has no application tracing, log search or synthetic checks, so keep a separate tool for those."
  - q: "Can Beszel replace Datadog APM and logs?"
    a: "No. Beszel watches servers and Docker containers: CPU, memory, disk, network, temperature and their history, with alerts. It has no application tracing or log search, so keep a separate tool if you need those."
  - q: "Does Beszel check my website from outside?"
    a: "No, not like an uptime service. Its agents can test response time from your own servers, but for website checks from outside use an uptime monitor such as Uptime Kuma or Gatus."
  - q: "How many servers can Beszel watch?"
    a: "As many as you add. Beszel has no per-host fee or server limit; each server you watch runs its small agent."
  - q: "Is Netdata open source?"
    a: "Partly. The Netdata agent, which collects the metrics, is open source under GPL-3.0. The dashboard you use in the browser is closed source, and free to use with Netdata under the Netdata Cloud UI License."
  - q: "Can Netdata watch several servers?"
    a: "Not as set up here: this template watches the server it runs on as a whole. Watching more servers means installing Netdata on each one; Netdata Cloud shows them together, free for up to 5 connected servers."
  - q: "Can Nightingale replace Datadog APM and logs?"
    a: "No. Nightingale alerts on metrics and on logs you already store in Elasticsearch, Loki or ClickHouse, but it has no application tracing or hosted log search, and no on-call schedules; it sends alerts on to a tool such as PagerDuty for those."
  - q: "Can Traceway replace Datadog's error tracking and session replay?"
    a: "Yes, for most teams. Traceway groups exceptions into issues, records session replays for websites and Flutter, iOS and Android apps, and collects Core Web Vitals, next to logs, traces and metrics. It has no Datadog import and no agent that finds services on its own, so your apps send data over OpenTelemetry."
  - q: "When should I choose Traceway over SigNoz?"
    a: "Choose Traceway for Sentry-style error tracking, session replay, uptime checks and status pages alongside traces, logs and metrics in one app that runs from 2 GB of memory. Choose SigNoz for deeper application performance monitoring on a larger server; its makers ask for at least 4 GB."
  - q: "Can Quickwit replace Datadog Log Management?"
    a: "For searching logs and traces, yes. Quickwit indexes logs and traces sent by the OpenTelemetry Collector, Vector, Fluent Bit or Elasticsearch-style uploads, and you search them in its query editor, in Grafana or in Jaeger. It has no metrics, dashboards or alerts of its own, so add Grafana for those."
  - q: "Is there a self-hosted alternative to Datadog's Continuous Profiler?"
    a: "Yes, Grafana Pyroscope. It collects CPU, memory and other profiles from your services and shows them as flame graphs and tables, with no per-host fee. It covers profiling only, so run it next to SigNoz or another app on this page for metrics, logs and traces."
---

Datadog is a hosted monitoring and observability service: agents on your servers send metrics, logs and traces to Datadog, which shows them on dashboards and alerts your team. Infrastructure monitoring is priced per host, and logs, application tracing and other products are priced separately.

Teams look for a Datadog alternative when the bill grows with every host and product they add, or when they would rather keep monitoring data on their own servers. For application monitoring, a self-hosted SigNoz is the closest match: application performance, distributed tracing, logs, metrics and alerts in one app built on OpenTelemetry, with no per-host or per-gigabyte fee, though it has fewer products and integrations than Datadog. OpenObserve covers a similar scope, logs, metrics, traces, dashboards, alerts and real-user monitoring, in one lighter app searched with SQL. For watching servers, network devices, databases and websites, a self-hosted Zabbix does the job with no per-host fee, though it does not cover Datadog's tracing and log analytics. Grafana builds dashboards and alerts on top of a store you run, such as Prometheus for metrics or Loki for logs, with no per-host or per-gigabyte price. Prometheus is that metrics store, with no per-host or per-metric fee: it collects numbers from your servers and apps and checks alert rules on them, and most people put Grafana in front of it. Nightingale replaces Datadog's monitors: alert rules over the metrics and logs you store, routed to the team that owns them, with no per-host fee. For a handful of servers and their Docker containers, Beszel is lighter: one dashboard with history charts and alerts, also with no per-host fee. Netdata gives a live, per-second view of the server it runs on, with alerts from the first minute; its agent is open source and its dashboard is closed source but free to use. InfluxDB is an open-source store for the metrics themselves: Telegraf sends them in, and InfluxDB keeps, charts and alerts on them, alone or behind Grafana. Quickwit is for log and trace search alone: it indexes what your apps send and searches it on your own server, with Grafana on top for dashboards and alerts.

HyperDX, now called ClickStack, is built for debugging: it searches logs, traces and metrics together on ClickHouse and links browser session replays to the traces behind them, with no per-host fee, though it needs a server with at least 4 GB of memory.

Traceway puts error tracking, session replay, traces, logs, metrics, uptime checks and status pages in one MIT-licensed app that runs from 2 GB of memory; it is younger than the others and built on OpenTelemetry, like SigNoz.

If what you pay Datadog for is CI Pipeline Visibility rather than infrastructure monitoring, see the [Datadog CI Pipeline Visibility alternatives](../datadog-ci-visibility/): Pipedash shows every pipeline from GitHub Actions, GitLab CI, Jenkins and other services in one self-hosted dashboard.

If you pay for Datadog's Continuous Profiler, see the [Datadog Continuous Profiler alternatives](../datadog-continuous-profiler/): Grafana Pyroscope shows where your code spends CPU and memory, with no per-host fee.
