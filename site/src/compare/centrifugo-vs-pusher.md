---
app: centrifugo
vs: pusher
vsUrl: https://pusher.com/channels/
title: "Centrifugo vs Pusher: price, features, hosting"
description: "Centrifugo vs Pusher: Centrifugo is a free, open-source real-time server you host; Pusher Channels is priced by connections. Compare price, history and push."
lede: "Centrifugo or Pusher comes down to who runs the real-time server: Centrifugo is free and open source and runs on your own server with no fee per connection or message, while Pusher Channels is a managed service priced by concurrent connections and daily messages. Centrifugo suits developers who want to stop paying per connection and can run a server. Pusher suits teams that want nothing to operate, regional clusters and paid support."
checked: 2026-12
glance:
  - label: Price
    app: "Free open-source edition with no connection or message limits; you pay only for the server"
    vs: "Free Sandbox (100 connections, 200k messages a day); paid plans from $49 a month"
  - label: Hosting
    app: "On your own server; no hosted version from its makers"
    vs: "Pusher's cloud only, in a cluster you pick (US, Europe, Asia Pacific or South America)"
  - label: Source code
    app: "Open source, Apache-2.0; a separate paid, closed-source PRO edition"
    vs: "Proprietary"
  - label: Transports
    app: "WebSocket, Server-Sent Events, HTTP streaming and gRPC"
    vs: "WebSocket, with HTTP fallbacks for devices without WebSocket support"
  - label: Private and presence channels
    app: "Yes: tokens your backend signs, channel permissions and presence with join and leave events"
    vs: "Yes: private, presence and encrypted channels"
  - label: Message history
    app: "Per-channel history, with missed messages recovered after a reconnect"
    vs: "None by default; Cache Channels keep only the last event, for up to 30 minutes"
  - label: Push notifications
    app: "Only in the paid Centrifugo PRO edition"
    vs: "A separate product, Pusher Beams, free up to 1,000 subscribers, then from $29 a month"
  - label: Client libraries
    app: "Centrifugo's own: JavaScript, React Native, Flutter, iOS, Android, Python and Go"
    vs: "Pusher's own: JavaScript, iOS, Android, Flutter and React Native, among others"
chooseApp:
  - "You want no fee per connection or message: Centrifugo's open-source edition has no plan limits, so a busy app costs only its server."
  - "You want messages and user data to stay on a server you control, not a third party's network."
  - "You want channel history and recovery of missed messages after a reconnect, which Pusher Channels doesn't keep by default."
  - "You need transports beyond WebSocket, such as Server-Sent Events, HTTP streaming or gRPC."
  - "You want an open-source licence (Apache-2.0) you can read and audit."
chooseVs:
  - "You don't want to run, update or scale a real-time server yourself; Pusher operates it for you."
  - "You want clusters in several regions without setting up servers there; Pusher offers nine clusters across four continents."
  - "Your app already uses Pusher's libraries, and rewriting the client and backend code isn't worth it at your traffic."
  - "You want paid support, from Premium support on Business plans to a Priority package, and SLAs, which Pusher offers to selected enterprise customers."
  - "You need push notifications to phones: Pusher Beams covers them, while Centrifugo keeps them for its paid PRO edition."
moving: "Pusher keeps no lasting app data, so there is nothing to export; the move is a code change, because Centrifugo does not speak Pusher's protocol. On the backend, replace calls to Pusher's trigger API with Centrifugo's publish API, and give each user a connection token signed with your Centrifugo secret instead of Pusher's channel authorisation. On the front end, swap the Pusher client for Centrifugo's JavaScript, Swift, Java or Dart library and subscribe to the same channel names. Presence and private channels map to Centrifugo presence and channel permissions. Pusher Beams push notifications have no match in Centrifugo's free edition. Test with the admin page's console, then move one feature at a time while both run side by side."
faq:
  - q: Is Centrifugo better than Pusher?
    a: "Centrifugo is better than Pusher for developers who want to self-host real-time messaging with no fee per connection or message, and who want channel history and recovery after reconnects. Pusher Channels is better for teams that want a managed service with regional clusters and paid support, and nothing to run themselves."
  - q: Is Centrifugo free?
    a: "Yes. Centrifugo is free and open source under the Apache-2.0 licence, with no fee per connection or message, while Pusher Channels is free only on its Sandbox plan of 100 connections and 200,000 messages a day. Centrifugo's makers also sell a paid PRO edition. To run Centrifugo you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does Pusher cost compared with Centrifugo?
    a: "As of December 2026, Pusher Channels is free up to 100 concurrent connections and 200,000 messages a day, then costs from $49 a month (500 connections) to $1,199 a month (30,000 connections), with custom Enterprise plans. Centrifugo's open-source edition has no licence fee; you pay only for the server it runs on."
  - q: Does Centrifugo work with Pusher's libraries?
    a: "No. Centrifugo has its own protocol and client libraries, so an app moving from Pusher replaces the Pusher client with Centrifugo's library and changes its backend to publish through Centrifugo's HTTP or gRPC API."
  - q: Can I import my Pusher data into Centrifugo?
    a: "There is no Pusher data to import into Centrifugo. Pusher Channels stores no message history by default, and Centrifugo keeps only short channel history, so moving from Pusher to Centrifugo means changing your app's code, not copying data."
  - q: Does Centrifugo send push notifications like Pusher Beams?
    a: "Not in the free edition of Centrifugo. Push notifications to phones and browsers are part of the paid Centrifugo PRO edition, while Pusher sells them as a separate product, Pusher Beams, free up to 1,000 subscribers."
sources:
  - title: Pusher Channels pricing
    url: https://pusher.com/channels/pricing/
  - title: Pusher Channels documentation
    url: https://pusher.com/docs/channels/
  - title: Pusher Channels clusters
    url: https://pusher.com/docs/channels/miscellaneous/clusters/
  - title: Does Pusher Channels store a history of events?
    url: https://bird.com/docs/pusher/events/does-channels-store-a-history-of-events-and-messages
  - title: Pusher Beams pricing
    url: https://pusher.com/beams/pricing/
  - title: Centrifugo README
    url: https://github.com/centrifugal/centrifugo/blob/v6.10.5/README.md
  - title: Centrifugo PRO overview
    url: https://centrifugal.dev/docs/pro/overview
  - title: Centrifugo compared with other tools
    url: https://centrifugal.dev/docs/getting-started/comparisons
---

### Centrifugo and Pusher pricing

As of December 2026, Pusher Channels is priced by concurrent connections and messages a day, at monthly prices in US dollars:

- **Sandbox**: free, with 100 connections and 200,000 messages a day.
- **Startup**: $49 a month, with 500 connections and 1 million messages a day.
- **Pro**: $99 a month, with 2,000 connections and 4 million messages a day.
- **Business**: $299 a month, with 5,000 connections, 10 million messages a day and Premium support.
- **Premium, Growth, Plus and Growth Plus**: $499 to $1,199 a month, for 10,000 to 30,000 connections and 20 to 90 million messages a day.
- **Enterprise**: a custom plan through Pusher's sales team.

Priority support is a separate package from $3,000 a month, and push notifications are a separate product, Pusher Beams.

Centrifugo's open-source edition has no licence fee and no connection or message limit. Your cost is the server, and Centrifugo is one light program that needs no database on a single server. Its makers also sell Centrifugo PRO, a closed-source edition with a flat price based on company size, quoted by their sales team.

### Hosting: your server or Pusher's cloud

Pusher Channels runs only on Pusher's cloud. You pick one of nine clusters when you create an app, in North America, Europe, Asia Pacific or South America, and every message passes through it.

Centrifugo runs on a server you choose, so messages and user data stay with you. The trade-off is that you look after the server, its updates and its scaling. One Centrifugo server keeps history and presence in memory; to run several servers together you add Redis, PostgreSQL or NATS.

### Channels, presence and history

Both tools follow the same model: your backend publishes to a channel and subscribed browsers and phone apps receive the message at once. Both have private channels that need permission, and presence channels that show who is online. Pusher also has encrypted channels and sends activity to your backend through webhooks.

The biggest difference is history. Pusher Channels keeps no message history by default; its Cache Channels hold only the most recent event, for up to 30 minutes, and Pusher's guidance is to store history in your own app. Centrifugo can keep a short history per channel and recover the messages a client missed when it reconnects.

### Protocol and client libraries

Centrifugo does not speak Pusher's protocol, so Pusher's libraries don't work with it. Both have client libraries for the web, iPhone, Android, Flutter and React Native. Centrifugo also connects over Server-Sent Events, HTTP streaming and gRPC, and any backend can publish to it through a simple HTTP API.

### What Pusher has that Centrifugo's free edition lacks

- **A managed service.** Pusher runs and scales the servers; with Centrifugo that is your job.
- **Push notifications.** Pusher Beams sends them; Centrifugo keeps its push API for the PRO edition.
- **Paid support and SLAs.** Pusher sells support packages and offers SLAs to selected enterprise customers. A Centrifugo PRO licence includes a year of prioritised support.
