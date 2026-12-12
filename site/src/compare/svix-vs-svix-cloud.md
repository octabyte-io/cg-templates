---
app: svix
vs: svix-cloud
vsUrl: https://www.svix.com
title: "Svix vs Svix Cloud: price, features, hosting"
description: "Svix vs Svix Cloud: the open-source Svix server is free with no per-message fee; Svix Cloud adds a dashboard, App Portal and SLA. Compare price and features."
lede: "Self-hosted Svix or Svix Cloud comes down to cost against everything around the API: the open-source Svix server is free under the MIT licence and sends webhooks from your own server with no fee per message, while Svix Cloud, from $20 a month, adds a dashboard, the App Portal for your customers, an uptime SLA and more. Self-hosted Svix suits developers who only need the sending API. Svix Cloud suits teams who want ready-made customer screens and no server to run."
checked: 2026-12
glance:
  - label: Price
    app: "Free and open source, with no fee per message; you pay only for the server"
    vs: "Free up to 50,000 messages a month; Basic from $20 and Professional from $490 a month; Enterprise by quote"
  - label: Hosting
    app: "On your own server, with PostgreSQL and Redis"
    vs: "Run by Svix in its US or EU region; on-premises deployment on Enterprise"
  - label: Source code
    app: "Open source, MIT"
    vs: "Built on the same open-source server, plus hosted-only features"
  - label: Sending API and SDKs
    app: "Applications, endpoints, event types, signed messages, retries and resends, with the official SDKs in nine languages"
    vs: "The same core API and SDKs"
  - label: Dashboard and App Portal
    app: "None: no web interface, you work through the API, SDKs and command-line tool"
    vs: "A management dashboard and an embeddable App Portal on every plan, unbranded from Professional"
  - label: Extra features
    app: "Not included: transformations, Stream, Ingest, polling endpoints and storage destinations"
    vs: "Transformations, Stream and Ingest on every plan; S3, Azure and GCS destinations from Professional"
  - label: Uptime and support
    app: "You run, update and back up the server, with no SLA"
    vs: "99.9% SLA on Basic, 99.99% on Professional, 99.999% on Enterprise; email support from Professional"
  - label: Sign-in for your team
    app: "No accounts; every call uses an API token signed with your own secret"
    vs: "Google Workspace sign-in on every plan; SAML and OIDC on Enterprise"
chooseApp:
  - "Your webhook volume is high and a fee for every message above 50,000 a month adds up."
  - "You want webhook payloads and delivery logs on your own server."
  - "You only need the sending API: signed messages, retries, resends and delivery logs."
  - "You want an open-source licence (MIT) you can read, audit and run anywhere."
  - "You already have your own admin and customer screens, or will build them with Svix's React library."
chooseVs:
  - "You want the App Portal, so your customers add endpoints and read delivery logs without you building any screens."
  - "You want a dashboard for your own team instead of working only through the API."
  - "You need transformations, Svix Stream, Svix Ingest for receiving webhooks, or object storage destinations."
  - "You want static source IP addresses, an uptime SLA and support from Svix's own team."
  - "You would rather not run PostgreSQL, Redis and a server, or keep them updated and backed up."
moving: "There is no tool to copy data from Svix Cloud to your own Svix server, so you recreate your setup through the API. Get an API token from your new server, then point your Svix SDK at its address by setting the server URL option; your sending code stays the same. Recreate your event types, one application per customer and their endpoints with a script that reads them from Svix Cloud's API and writes them to yours. The API lets you set an endpoint's signing secret when you create it, so copy each secret across and your customers' signature checks keep working. Past messages and delivery logs stay in Svix Cloud. Svix blocks deliveries to private IP addresses by default, so allow any internal addresses you need. Because there is no App Portal, build the screens where customers manage endpoints before you switch over, and move one customer at a time if you want a gradual change."
faq:
  - q: Is self-hosted Svix better than Svix Cloud?
    a: "Self-hosted Svix is better than Svix Cloud if you only need the webhook sending API and want no fee per message, with your data on your own server. Svix Cloud is better if you want a dashboard, the App Portal for your customers, transformations, an uptime SLA and no server to run."
  - q: Is self-hosted Svix the same as Svix Cloud?
    a: "No. Self-hosted Svix is the open-source server Svix Cloud is built on, with the same core API for sending webhooks, but Svix says some features of its hosted service are not in it. The self-hosted Svix server has no dashboard, no App Portal, no transformations and no Stream or Ingest."
  - q: Is Svix free?
    a: "Yes. The open-source Svix server is free under the MIT licence, with no fee per message, while Svix Cloud is free only up to 50,000 messages a month. To run self-hosted Svix you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does Svix Cloud cost?
    a: "As of December 2026, Svix Cloud is free for 50,000 messages a month, Basic starts at $20 a month and Professional at $490 a month, each with 50,000 messages included and $0.0001 per extra message. Enterprise is priced by quote. Self-hosted Svix has no fee; you pay only for the server."
  - q: Does self-hosted Svix include the App Portal?
    a: "No. Svix's documentation says the Consumer Application Portal is only in Svix Cloud, not in the open-source Svix server. To let customers manage their own endpoints on self-hosted Svix, you build the screens with Svix's React library or the SDK."
  - q: Can I move from Svix Cloud to self-hosted Svix?
    a: "Yes, you can move from Svix Cloud to self-hosted Svix with some work. Your code keeps working once you point the Svix SDK at your own Svix server, but there is no import tool, so you recreate applications, endpoints and event types through the API, and past delivery logs stay in Svix Cloud."
sources:
  - title: Svix pricing
    url: https://www.svix.com/pricing/
  - title: Svix
    url: https://www.svix.com/
  - title: Svix App Portal in the open-source version
    url: https://docs.svix.com/app-portal/oss
  - title: Svix webhooks server on GitHub
    url: https://github.com/svix/svix-webhooks
  - title: Svix server licence (MIT)
    url: https://raw.githubusercontent.com/svix/svix-webhooks/server-v1.105.0/LICENSE
  - title: Svix server default configuration
    url: https://github.com/svix/svix-webhooks/blob/main/server/svix-server/config.default.toml
---

### Svix and Svix Cloud pricing

As of December 2026, Svix Cloud has four plans, with prices in US dollars:

- **Free**: $0, with 50,000 messages a month, delivery history kept up to 7 days and community support. There is no option to pay for more messages.
- **Basic**: from $20 a month, billed monthly, with 50,000 messages included, $0.0001 per extra message, 30 days of history and a 99.9% uptime SLA.
- **Professional**: from $490 a month, billed monthly or yearly, with 90 days of history, a 99.99% SLA, static source IPs, an unbranded App Portal, object storage destinations and email support.
- **Enterprise**: custom pricing on a yearly contract, with SAML and OIDC sign-in, on-premises deployment, custom regions and a 99.999% SLA.

Svix counts only attempted messages; retries and filtered messages are free. The self-hosted Svix server has no licence fee and no message count. Your cost is the server, which runs the light Svix program next to PostgreSQL and Redis.

### The same webhook sending API on both

Both run the same core API for sending webhooks. Your app makes one call per event and Svix delivers it to each endpoint that subscribed. On both you get:

- one application per customer, each with its own endpoints, event filters and channels
- event types with JSON schemas
- signed payloads (HMAC or ed25519) and endpoint secret rotation
- automatic retries on a schedule, and manual resends
- a log of every message and delivery attempt
- endpoints that keep failing turned off automatically

The official SDKs for Go, Python, JavaScript and TypeScript, Java, Kotlin, Ruby, C#, Rust and PHP work with either, because they take a server URL option.

### What only Svix Cloud has

Svix's own repository says some features of the hosted service are not in the open-source server. Missing from self-hosted Svix:

- **Dashboard and App Portal.** The self-hosted server has no web interface at all. Svix's docs say the App Portal, where your customers add endpoints and read logs, is only in the hosted version.
- **Transformations**, which change a payload for a given endpoint.
- **Svix Stream and Svix Ingest.** Ingest is for receiving webhooks; the self-hosted server only sends them.
- **Object storage destinations** such as S3, Azure and GCS, and **static source IPs**.
- **An SLA and support.** Svix Cloud's plans carry uptime SLAs; self-hosted, you are your own support.

### Running self-hosted Svix

Self-hosted Svix needs PostgreSQL for events and works best with Redis for its queue. There is no admin account: every API call uses a token signed with your own secret. By default it blocks deliveries to private IP addresses, which protects you from requests aimed at your own network. You install updates and back up the database yourself, where Svix does that for Svix Cloud.
