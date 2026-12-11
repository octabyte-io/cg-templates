---
tagline: Self-hosted webhooks service that sends your events to customers.
category: developer-tools
alternativeTo: [svix-cloud]
ease: some-setup
easeNote: There is no admin account or dashboard; you copy the API token from the stack's logs and call Svix from your app's code with an official SDK.
license: MIT
goodFor: Developers of a SaaS or API who want to send signed, retried webhooks to their customers without a per-message fee
features:
  - title: Send a webhook with one call
    text: Your app sends each event once, and Svix delivers it to every endpoint your customer has subscribed to it.
  - title: Retry failed deliveries for you
    text: Svix retries a failed delivery on a schedule that stretches from seconds to hours, and you can resend any message by hand.
  - title: Sign every payload
    text: Each webhook is signed, so your customers can check it came from you with the Svix or Standard Webhooks libraries, and you can rotate an endpoint's secret.
  - title: Keep a log of every delivery
    text: Every message and every attempt is recorded with the response code and the start of the response body, ready to show a customer when something goes wrong.
  - title: Give each customer their own endpoints
    text: Each customer gets an application with its own endpoints, event filters and channels, and an endpoint that keeps failing is turned off until you recover it.
  - title: Describe your events
    text: Event types can carry a JSON schema, so customers know what each webhook contains and subscribe only to the ones they need.
  - title: Use the language you already write
    text: Official libraries cover Go, Python, JavaScript and TypeScript, Java, Kotlin, Ruby, C#, Rust and PHP, alongside a command-line tool and a Terraform provider.
switching:
  gain:
    - No per-message fee; you pay only for your server
    - Webhook payloads and delivery logs stay on your own server
    - Open source under the MIT licence
    - The same API as Svix Cloud, so your code changes only the server address
  different:
    - No dashboard and no App Portal for your customers; those are only in Svix Cloud
    - Transformations, polling endpoints, Stream, Ingest and multi-region sending are Cloud-only
    - Nothing moves across from Svix Cloud; you recreate applications and endpoints through the API
    - You run and update the server yourself, with no service-level agreement
faq:
  - q: Is Svix open source and free to self-host?
    a: Yes, the Svix webhooks server is open source under the MIT licence, with no fee per message when you host it yourself. Svix also sells Svix Cloud, a hosted service with extras such as a dashboard and the App Portal; this template installs the free open-source server.
  - q: Is self-hosted Svix a good alternative to Svix Cloud?
    a: Yes, if you only need the sending API. Self-hosted Svix has the same API for applications, endpoints, event types, messages, retries and delivery logs, but no dashboard, no App Portal, no transformations or polling endpoints and no service-level agreement.
  - q: Does self-hosted Svix include the App Portal or a dashboard?
    a: No, the open-source Svix server has no web interface at all. Svix's own docs say the App Portal is only in the hosted version; you work through the API, the SDKs or the command-line tool, and can build your own customer page with Svix's React library.
  - q: How do I get an API token for self-hosted Svix?
    a: "There is no admin account; every API call uses a bearer token. Each time the stack starts, its one-shot svix-token service prints a new token in its log, which you read in the stack's logs; you can also run svix-server jwt generate in the svix container's shell ([read logs and open a shell](https://cloudgate.octabyte.io/docs/guide/compose-stacks#read-a-containers-logs-and-open-a-shell))."
  - q: Can I move from Svix Cloud to self-hosted Svix?
    a: Partly. Your code keeps working once you point the Svix SDK at your own server's address, because the API is the same, but there is no import tool, so you recreate your applications, endpoints and event types through the API and past delivery logs stay in Svix Cloud.
  - q: How do I back up self-hosted Svix?
    a: "Back up Svix's PostgreSQL volume (svix-db-data), which holds applications, endpoints, messages and delivery logs, and its Redis volume (svix-redis-data), which holds the queue of deliveries still to send, and keep a copy of the SVIX_MAIN_SECRET and SVIX_JWT_SECRET variables, because endpoint secrets can't be read without the first. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together ([how backups work](/guides/backup-and-restore/), [back up a whole Compose stack](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack))."
  - q: What server size does Svix need?
    a: Svix runs on Cloudgate's small server size, because the server is one light program plus a PostgreSQL database and Redis. Move to a bigger server if you send a large number of webhooks.
screenshots: []
---

Svix is an open-source (MIT) webhooks service that sends your app's events to your customers' systems, and self-hosted Svix is a free alternative to the paid Svix Cloud. Your app makes one API call for each event and Svix delivers it to every web address your customer has subscribed, signs it, retries it when their system is down and keeps a log of every attempt.

It is for developers who build a SaaS or an API and want to offer webhooks without writing the delivery system. An invoicing app, for example, could let each business customer register an address that hears about every paid invoice: the app sends one event to Svix, and Svix handles the signing, retries and logs for each customer.

The open-source server is the API only. It has no dashboard and no App Portal for your customers, which are part of Svix Cloud, so you use it from your code with an official SDK in Go, Python, JavaScript, Java, PHP and more, or the command-line tool.

Cloudgate installs Svix on a server Cloudgate provides or one you connect, with its database and queue, gives it a secure web address and generates its secret keys. Copy the API token from the stack's logs and point your Svix SDK at your new address.
