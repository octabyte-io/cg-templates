---
apps:
  centrifugo:
    fit: "Does the same job as Pusher Channels: your backend publishes to channels through an HTTP or gRPC API, and subscribed browsers and phone apps receive each message at once over WebSocket, Server-Sent Events, HTTP streaming or gRPC, with presence, message history and recovery of missed messages. It does not speak Pusher's protocol, so your app moves to Centrifugo's client libraries, and push notifications are only in its paid PRO edition."
    import: no
moving: |
  There is no data to import, because Pusher keeps no lasting app data; the move is a code change. Cloudgate generates the token secret and the server API key; copy them from the Cloudgate console into your backend. On the backend, replace calls to Pusher's trigger API with Centrifugo's publish API, and issue each user a connection token signed with your secret instead of Pusher's channel authorisation. On the front end, swap the Pusher client for Centrifugo's JavaScript, Swift, Java or Dart library and subscribe to the same channels. Use the admin page's console to publish test messages and watch connections, then move traffic over a feature at a time.
faq:
  - q: "Can I keep my Pusher client code with Centrifugo?"
    a: "No. Centrifugo has its own protocol and client libraries, so the front end switches from the Pusher library to Centrifugo's, and the backend calls Centrifugo's API to publish."
  - q: "Does Centrifugo have presence channels like Pusher?"
    a: "Yes. Each channel can show who is online, with join and leave events, and can keep a short message history so clients catch up on what they missed after a reconnect."
  - q: "How many connections can one Centrifugo server handle?"
    a: "It depends on your server and your traffic; Centrifugo publishes no fixed limit. It is one lightweight program, and to spread connections over several servers you add Redis, PostgreSQL or NATS."
cost: "Yes. Centrifugo is free and open source under the Apache 2.0 licence, with no fee per connection or message. A separate, closed-source Centrifugo PRO adds features such as push notifications, connection tracing and analytics for a licence fee; this template runs the free edition. To run it you need Cloudgate and a server: use hosted Cloudgate, which can also provide the server, or install Cloudgate on a server of your own for free. Cloudgate's plans and prices are at cloudgate.octabyte.io/pricing."
developer: "Yes. Cloudgate installs Centrifugo and gives it a secure web address, but Centrifugo is infrastructure for your own app: a developer has to make your backend publish messages through its server API and issue connection tokens, and switch your front end to Centrifugo's client libraries."
---

Pusher Channels is a hosted service that adds real-time features to apps: your server publishes events to channels, and browsers and phones subscribed over WebSockets receive them at once, for chat, live updates and notifications.

Developers look for an alternative because Pusher is priced by concurrent connections and messages, so a busy app moves up its plans quickly, and every message passes through a third party. A self-hosted Centrifugo does the same job on your own server, with no fee per connection or message. In return you run and scale it yourself, and your app changes to Centrifugo's libraries.
