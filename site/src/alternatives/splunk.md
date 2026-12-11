---
apps:
  openobserve:
    fit: "Covers Splunk's everyday log work: full-text or SQL search across all your logs with a timeline of matches, charts and dashboards built from a search, and scheduled or real-time alerts sent to Slack, Microsoft Teams, Jira or a webhook. It also stores metrics and traces, and it accepts Splunk's HTTP Event Collector format, so senders can keep sending the same way. Searches are written in SQL, not SPL, there are no Splunk apps or add-ons, and single sign-on, custom roles and an audit trail are in its paid Enterprise edition."
    import: no
  quickwit:
    fit: "Searches logs and traces on your own server, with a web query editor and Grafana or Jaeger on top, and takes logs from the OpenTelemetry Collector, Vector, Fluent Bit or Elasticsearch-style uploads. Searches use Quickwit's query language or Elasticsearch's query DSL, not SPL, and it has no alerts, dashboards or Splunk apps of its own, so Grafana fills that gap."
    import: no
moving: |
  Nothing is imported from Splunk: OpenObserve starts empty, so you send new logs to it and run both side by side while your history in Splunk ages out. Sign in with the admin email you chose and the password Cloudgate generated, then open Data sources for the settings each sender needs. Senders that post to Splunk's HTTP Event Collector can be pointed at OpenObserve's address; otherwise install Fluent Bit, Vector or the OpenTelemetry Collector on each server. Rewrite your most-used saved searches in SQL, rebuild their dashboards and alerts, and switch off the Splunk forwarders once nothing is missing.

  Quickwit starts empty too. Sign in with the username admin and the password Cloudgate shows, then replace the Splunk forwarders with Vector, Fluent Bit or the OpenTelemetry Collector, pointed at your Quickwit address with the same username and password. Rewrite your saved SPL searches in Quickwit's query language, and build dashboards and alerts in Grafana with the Quickwit data source.
faq:
  - q: "Can OpenObserve read Splunk's SPL searches?"
    a: "No. OpenObserve searches are written in SQL, or PromQL for metrics, so each saved search and alert is rewritten by hand. Simple searches usually become a short SQL WHERE clause."
  - q: "Can my Splunk forwarders send to OpenObserve?"
    a: "Senders that use Splunk's HTTP Event Collector can, because OpenObserve accepts that format. Universal forwarders that speak Splunk's own protocol can't; replace them with Fluent Bit, Vector, Filebeat or the OpenTelemetry Collector."
  - q: "Is OpenObserve a SIEM like Splunk Enterprise Security?"
    a: "No. OpenObserve searches, charts and alerts on logs, metrics and traces, but it has no security content, threat detections or case management like Splunk's security products, and incidents are in its paid Enterprise edition."
  - q: "Can Quickwit read Splunk's SPL searches?"
    a: "No. Quickwit searches are written in its own query language or Elasticsearch's query DSL, so each saved search is rewritten by hand, and alerts move to Grafana."
  - q: "Should I choose OpenObserve or Quickwit to replace Splunk?"
    a: "Choose OpenObserve for log search with dashboards, alerts, metrics and traces in one app, searched in SQL. Choose Quickwit if you mainly need fast log and trace search, want Elasticsearch clients and log senders to keep working, and are happy to add Grafana for dashboards and alerts."
---

Splunk is a platform for collecting, searching and analysing machine data, above all logs, with its own search language, SPL, dashboards, alerts and a large catalogue of apps and add-ons. It runs as Splunk Enterprise on your servers or as Splunk Cloud Platform, and it is now part of Cisco.

Teams look for a Splunk alternative because it is priced by how much data you bring in or the computing your searches use, so the bill grows with every new server and log source. Self-hosted OpenObserve keeps logs, metrics and traces on your own server with no fee per gigabyte, and teams search in SQL instead of learning SPL.

Quickwit is a lighter choice for search alone: it indexes logs and traces on your own server and understands Elasticsearch's requests, with Grafana on top for dashboards and alerts.
