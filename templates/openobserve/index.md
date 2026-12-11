---
tagline: Search your logs, metrics and traces in one self-hosted app.
category: monitoring
alternativeTo: [datadog, splunk, new-relic]
ease: some-setup
easeNote: You sign in with the admin email you chose and the generated password, then point the log and metric senders on your servers, such as Fluent Bit or the OpenTelemetry Collector, at OpenObserve.
license: AGPL-3.0-only
goodFor: Small dev and ops teams that want logs, metrics and traces searchable in one place on their own server
features:
  - title: Search every log in seconds
    text: Full-text or SQL search across all your logs, with a timeline of matches and filters for any field.
  - title: Follow a request through your apps
    text: Traces sent over OpenTelemetry show each step of a slow or failing request across your services.
  - title: Watch your metrics
    text: Explore server and app metrics and query them with SQL or PromQL, the language Prometheus uses.
  - title: Turn any search into a chart
    text: Build a chart from a log search in one click, then add it to a dashboard with 19 built-in chart types.
  - title: Get alerted when errors pile up
    text: Scheduled or real-time alerts on logs, metrics or traces, with a live preview, sent to Slack, Microsoft Teams, Jira or a webhook.
  - title: See what your website visitors hit
    text: Real-user monitoring records page speed, browser errors and session replays from your website.
  - title: Keep your existing senders
    text: Accepts data from the OpenTelemetry Collector, Fluent Bit, Fluentd, Vector, Filebeat, Telegraf, Prometheus and Splunk's HTTP Event Collector format.
switching:
  gain:
    - No bill per host, user or gigabyte from OpenObserve, only your own server
    - Logs, metrics, traces and alerts in one app instead of several products
    - Your logs, which often hold customer details, stay on your own server
    - Plain SQL for searches instead of Splunk's SPL or Datadog's query syntax
  different:
    - Nothing is imported from Datadog, Splunk or Elasticsearch; you point your senders at OpenObserve and start fresh
    - Single sign-on, custom roles, incidents, log patterns and the AI assistant are in the paid Enterprise edition only; in the free edition every user has full access
    - You install and run the senders on each server yourself; there is no hosted agent fleet like Datadog's
    - Stored logs can't be edited or deleted one by one, only dropped when their retention period ends
faq:
  - q: Is OpenObserve free?
    a: Yes, the open-source edition of OpenObserve is free under the AGPL-3.0 licence, with no limit on data or users, and it is the edition Cloudgate installs. Its makers also sell an Enterprise edition and a hosted cloud that add single sign-on, custom roles and other features.
  - q: Is OpenObserve a good alternative to Datadog?
    a: Yes, for teams that want Datadog's logs, traces, metrics, dashboards and alerts on their own server without a bill per host. You install the senders yourself, there is no import of Datadog dashboards or history, and features such as single sign-on and incidents need the paid Enterprise edition.
  - q: Can OpenObserve replace Splunk or Elasticsearch for logs?
    a: Yes, for searching and alerting on logs it can, and it runs as one app instead of an Elasticsearch, Kibana and Logstash cluster. It accepts Splunk's HTTP Event Collector format and Elasticsearch-style bulk uploads, but searches are written in SQL, not SPL, and existing indexes and saved searches don't move across.
  - q: How do I sign in to OpenObserve the first time?
    a: You sign in to OpenObserve with the admin email you typed during setup and the password in ADMIN_PASSWORD on the app's Variables page in Cloudgate ([where to find it](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file)). That account is the root admin; there is no public sign-up page.
  - q: How do I send logs to OpenObserve?
    a: You point a log sender you already use, such as Fluent Bit, Vector, Filebeat or the OpenTelemetry Collector, at your OpenObserve address. The Data sources page in OpenObserve shows the ready-made settings for each one, with your email and an ingestion token as the login.
  - q: What server size do I need for OpenObserve?
    a: A small server is enough to start, because OpenObserve uses about 210 MB of memory when idle and needs no separate database. It grows with how much data you send and search, so move to a bigger server if you collect a lot of logs.
  - q: How do I back up self-hosted OpenObserve?
    a: "Back up OpenObserve's one data volume (openobserve-data), which holds your logs, metrics, traces, dashboards, alerts and users, and keep a copy of the ADMIN_EMAIL and ADMIN_PASSWORD variables. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies the volume to S3-compatible storage on a schedule, and Restore puts it back."
screenshots:
  - src: screenshots/log-search.webp
    alt: "The OpenObserve Logs page searching a fictional bakery web shop's logs for status 400 and above over the past hour, with a timeline of warning and error events, the list of fields on the left and a table of matching events showing time, level, status, page path, duration and message, such as a 404 on the cinnamon buns page and a 500 on the stock API"
    caption: "Log search: find every error from the last hour and see which pages they came from."
  - src: screenshots/chart-builder.webp
    alt: "The OpenObserve Visualize view showing a horizontal bar chart of requests per page for a fictional bakery web shop, from the home page and sourdough loaf page down to the contact and about pages, with chart types on the left, the log fields, axis pickers and an Add To Dashboard button"
    caption: "Visualize turns a log search into a chart you can add to a dashboard."
  - src: screenshots/alert-editor.webp
    alt: "The OpenObserve new-alert editor for a scheduled alert named web_shop_errors on the shop log stream, set to fire at 3 or more events and checked every 10 minutes, with a preview chart marked Would trigger and a plain-language summary of the rule"
    caption: "Setting up an alert, with a preview of when it would have fired."
---

Self-hosted OpenObserve is a free, open-source observability platform that collects and searches your logs, metrics and traces in one app, an alternative to paying Datadog, Splunk or New Relic, or running an Elasticsearch cluster. It adds dashboards, alerts and real-user monitoring for your website, and stores your data compactly on your own server.

You point the log senders you already use, such as Fluent Bit, Vector or the OpenTelemetry Collector, at OpenObserve, then search with plain text or SQL, build charts and set alerts. A bakery with an online shop, for example, could see every failed checkout from the last hour in one search, chart which pages throw errors, and get a Slack message when errors pass a limit.

Single sign-on, custom roles, incidents and the AI assistant are part of the paid Enterprise edition and are not included; in the free edition every user has full access. For server health checks, see [Zabbix](/templates/zabbix/); for dashboards across many data sources, see [Grafana](/templates/grafana/).

Cloudgate installs OpenObserve on a server Cloudgate provides or one you connect, and gives it a secure web address. Sign in with the admin email you chose and the generated password, then add your first data source.
