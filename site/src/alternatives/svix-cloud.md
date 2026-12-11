---
apps:
  svix:
    fit: "The open-source Svix server (MIT), with the same core API as Svix Cloud: applications for each customer, endpoints, event types, signed payloads, retries on a schedule, delivery logs, manual resends and automatic disabling of failing endpoints, through the official SDKs and CLI. It has no dashboard and no App Portal for your customers, and Svix Cloud features such as transformations, Stream, Ingest, queue and storage destinations, multi-region, single sign-on and an SLA are not included."
    import: no
moving: |
  There is no tool to copy data from Svix Cloud, so you recreate your setup through the API. Copy the API token from the `svix-token` service's log in the Cloudgate console, where it is printed each time the server starts. Then point your Svix SDK at your own server's address instead of Svix Cloud by setting the server URL option, and recreate your event types, one application per customer and their endpoints with a script that reads them from Svix Cloud's API and writes them to yours. Your sending code stays the same.

  The API lets you set an endpoint's signing secret when you create it, so copy each endpoint's secret from Svix Cloud and your customers' signature checks keep working. Move one customer at a time if you want a gradual switch. Svix blocks deliveries to private IP addresses by default, so add any internal addresses you need to its allow list. Because there is no App Portal, build the screens where customers add endpoints and read delivery logs with Svix's React library or the SDK before you switch over.
faq:
  - q: "Is self-hosted Svix the same as Svix Cloud?"
    a: "No. It is the open-source server Svix Cloud is built on, with the same core API for sending webhooks, but Svix says some features and optimizations of its hosted service are not in it. The self-hosted server has no dashboard, no App Portal, no transformations and no Stream, Ingest or queue and storage destinations."
  - q: "Does self-hosted Svix include the App Portal?"
    a: "No. Svix's documentation says the Consumer Application Portal is only in the hosted version. To let customers manage their own endpoints you build the screens yourself with Svix's React library or the SDK."
  - q: "Will my Svix SDK code work with the self-hosted server?"
    a: "Yes, for the features the server has. The official SDKs for Go, Python, JavaScript and TypeScript, Java, Kotlin, Ruby, C#, Rust and PHP take a server URL option, so you point them at your own server and use a token you generate on it."
  - q: "Can self-hosted Svix receive webhooks?"
    a: "No. The server sends webhooks from your app to your customers. Receiving webhooks is Svix Ingest, which is part of Svix Cloud only."
cost: "Yes. The Svix server is free and open source under the MIT licence, with no fee per message and no paid self-hosted edition; Svix Cloud's extra features are not part of it. To run it you need Cloudgate and a server: use hosted Cloudgate, which can also provide the server, or install Cloudgate on a server of your own for free. Cloudgate's plans and prices are at cloudgate.octabyte.io/pricing."
developer: "Yes. Cloudgate installs the Svix server with its database and queue and gives it a secure web address, but Svix is infrastructure for your own app: a developer points your Svix SDK at the new server, recreates your applications and endpoints, and builds any screens your customers need, since there is no web interface."
---

Svix Cloud is the hosted webhook service from Svix. Your app makes one API call per event and Svix delivers it to each of your customers' endpoints, signed, retried and logged, with a management dashboard and an embeddable App Portal where customers add endpoints and read delivery logs. When we checked Svix's pricing page in December 2026, the free plan covered 50,000 messages a month, paid plans started at $20 a month, and the Professional plan at $490 a month.

Developers look for an alternative when their webhook volume makes the per-message plans expensive, or when they want event data to stay on their own servers. Svix publishes its server as open source, so self-hosting it keeps the same API and SDKs with no fee per message. The trade-off is everything around the API: you run PostgreSQL and Redis yourself, and you build your own dashboard and customer screens, because those are only in Svix Cloud.
