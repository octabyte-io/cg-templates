---
tagline: Monitoring and alerts for your servers and services, in one place.
category: monitoring
alternativeTo: [datadog]
ease: some-setup
easeNote: Sign in as root with the password Cloudgate shows, add the built-in metrics store as a data source, then install a small collector agent on each server you want to watch.
license: Apache-2.0
goodFor: IT and operations teams that want alert rules and notifications for servers, databases and logs in one place
features:
  - title: Alert on the data you already have
    text: Write alert rules over Prometheus, VictoriaMetrics, Elasticsearch, Loki, ClickHouse, PostgreSQL and other data sources, and use one rule across several of them.
  - title: Start from ready-made rules and dashboards
    text: Built-in integrations bring collector settings, alert rules and dashboards for common servers, databases and services.
  - title: Send alerts where your team works
    text: Notify Slack, PagerDuty, Discord, email, Telegram, Mattermost or Jira, or call your own webhook or script.
  - title: Cut the noise
    text: Mute alerts during maintenance, let people subscribe to the alerts they care about, and add or rewrite labels before an alert goes out.
  - title: Give each team its own alerts
    text: Group rules and dashboards into business groups with team permissions, and sign in through LDAP, OIDC, OAuth2 or CAS.
  - title: See why an alert fired or didn't
    text: Check each rule's evaluation results, the active and past alerts, and whether every notification was delivered.
  - title: Watch servers on dashboards
    text: Dashboards and an explorer for metrics and logs show CPU, memory, disk and more for every machine you watch.
  - title: Ask the AI agent
    text: An optional built-in assistant investigates alerts and drafts rules and dashboards, using an AI model you choose and connect.
switching:
  gain:
    - No fee per server, user or alert, only your own server
    - Your metrics and alert history stay on your own server
    - Alert rules over your existing Prometheus, Elasticsearch or Loki data, without moving it
    - Apache-2.0 open-source code you can inspect
  different:
    - No application tracing or hosted log search like Datadog's
    - No on-call schedules or escalation; Nightingale sends alerts on to a tool such as PagerDuty
    - You install a collector agent on each server yourself
    - Your Datadog monitors and dashboards don't move across
faq:
  - q: Is Nightingale free?
    a: Yes, Nightingale is free and open source under the Apache 2.0 licence, with no limit on servers, users or alert rules. You pay only for the server it runs on.
  - q: Is Nightingale a good alternative to Datadog?
    a: Yes, for alerting on servers, databases and services with no per-host fee. Nightingale covers alert rules, notifications and dashboards over data you store yourself, but it has no application tracing or hosted log analytics like Datadog's, and no on-call schedules.
  - q: How do I sign in to Nightingale the first time?
    a: Sign in with the username root and the password Cloudgate shows for the app. Nightingale's usual default password, root.2020, is replaced with that generated one on first start, so it doesn't work on your copy.
  - q: How do I get my servers' data into Nightingale?
    a: "First add a Prometheus data source in Nightingale under Integrations > Data sources, pointing at the metrics store Cloudgate installs with it. Then install Categraf, Nightingale's collector agent, or any agent that can send Prometheus remote-write data, on each server you want to watch, and point it at your Nightingale address."
  - q: Can I import my alert rules into Nightingale?
    a: Partly. Nightingale imports Prometheus alert rules from their YAML files, with expressions, durations, labels and annotations, but you rebuild notification routing yourself. There is no import from Datadog.
  - q: What server size do I need for Nightingale?
    a: A medium server with 2 GB of memory is enough to start, so Cloudgate asks for that size. Nightingale runs with a MySQL database, Redis and a VictoriaMetrics metrics store, and you can move to a bigger server as you watch more machines.
  - q: How do I back up self-hosted Nightingale?
    a: "Back up the MySQL volume (nightingale-db-data), which holds your users, alert rules, dashboards and alert history, and the metrics volume (nightingale-vm-data), which holds the collected metrics, and keep a copy of the DB_PASSWORD and ADMIN_PASSWORD variables. The Redis volume (nightingale-redis-data) holds only working data. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together. See also [backup and restore](/guides/backup-and-restore/)."
screenshots:
  - src: screenshots/dashboard.webp
    alt: "A Nightingale dashboard for a Linux host in the dark theme: host active count 1, uptime 5.79 weeks, hexagon grids of disk and inode use per disk, and line charts of CPU and disk IO use over the last hour, with the main menu on the left"
    caption: "A ready-made Linux host dashboard: uptime, disk use, CPU and disk activity."
    credit: { text: "Nightingale · Apache-2.0", url: "https://github.com/ccfos/nightingale/tree/v9.4.0/doc/img/readme" }
  - src: screenshots/alert-rules.webp
    alt: "The Nightingale alert rules list, with business groups such as DBA and SRE on the left and enabled Prometheus rules on the right, such as disk use over 92 percent, memory use over 75 and 95 percent, packet loss and too many running processes, with Add and Import buttons"
    caption: "Alert rules, grouped by the team that owns them."
    credit: { text: "Nightingale · Apache-2.0", url: "https://github.com/ccfos/nightingale/tree/v9.4.0/doc/img/readme" }
  - src: screenshots/active-events.webp
    alt: "Nightingale's active alerts, counted by business group, with filters for type, severity S1 critical, S2 warning and S3 info, and data source, and each alert listed with its labels, when it fired and how long it has lasted"
    caption: "Active alerts with their severity, labels and how long they have lasted."
    credit: { text: "Nightingale · Apache-2.0", url: "https://github.com/ccfos/nightingale/tree/v9.4.0/doc/img/readme" }
---

Nightingale is an open-source monitoring and alerting system and a self-hosted alternative to Datadog's monitors: it watches your servers, databases and services, and sends your team an alert when something breaks, fills up or slows down. There is no fee per server, and your metrics stay on your own server.

Its strength is alerting. You write rules over the metrics and logs you collect, in Prometheus, Elasticsearch, Loki, ClickHouse or the metrics store Cloudgate installs with it, then choose who hears about each alert and where: Slack, PagerDuty, email, Telegram, Discord, Jira or a webhook. Rules are grouped by team, so the database people get database alerts and nobody else. An IT provider looking after a few office networks, for example, could get a Telegram message when a file server's disk passes 90 percent, and mute alerts while it upgrades that server.

Nightingale also has dashboards and ready-made rules for common systems, and it works next to [Grafana](/templates/grafana/) if you already use it for charts. It has no on-call schedules; send alerts on to a tool such as PagerDuty for that.

Cloudgate installs Nightingale with its database and metrics store on your server, gives it a secure web address and sets a strong password for the root account. You then install a small collector agent on each server you want to watch.
