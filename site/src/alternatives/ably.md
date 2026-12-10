---
apps:
  centrifugo:
    fit: "Covers Ably's core: channels, presence with join and leave events, message history and automatic recovery of missed messages when a client reconnects, over WebSocket, Server-Sent Events, HTTP streaming or gRPC, with client libraries for JavaScript, Swift, Java, Dart and more. It has no global edge network or managed service guarantees: it runs on the servers you choose, and you add Redis, PostgreSQL or NATS to run more than one node."
    import: no
moving: |
  There is nothing to import, because the move is a code change. Cloudgate generates the token secret and the server API key; copy them from the Cloudgate console into your backend. On the backend, publish through Centrifugo's HTTP or gRPC API instead of Ably's REST API, and issue each user a connection token signed with your secret instead of Ably tokens. On the front end, swap the Ably SDK for Centrifugo's client library and subscribe to the same channel names, turning on history and recovery for channels that need to catch up after a reconnect. Test with the admin page's console, then move traffic over a feature at a time.
faq:
  - q: "Does Centrifugo guarantee message delivery like Ably?"
    a: "Partly. With history turned on for a channel, a client that reconnects gets the messages it missed. There is no managed service guarantee, though: availability depends on the servers you run it on."
  - q: "Can Centrifugo run in several regions?"
    a: "Yes, if you run nodes in each region and connect them through Redis, PostgreSQL or NATS. Unlike Ably, there is no ready-made global network; you build and run it."
  - q: "Should I use Centrifugo or Socket.IO?"
    a: "Centrifugo if you want a standalone real-time server that any backend language can publish to through an API. Socket.IO is a library you build into a Node.js server yourself."
cost: "Yes. Centrifugo is free and open source under the Apache 2.0 licence, with no fee per connection or message. A separate, closed-source Centrifugo PRO adds features such as push notifications, connection tracing and analytics for a licence fee; this template runs the free edition. To run it you need Cloudgate and a server: use hosted Cloudgate, which can also provide the server, or install Cloudgate on a server of your own for free. Cloudgate's plans and prices are at cloudgate.octabyte.io/pricing."
developer: "Yes. Cloudgate installs Centrifugo and gives it a secure web address, but Centrifugo is infrastructure for your own app: a developer has to make your backend publish messages through its server API and issue connection tokens, and switch your front end to Centrifugo's client libraries."
---

Ably is a managed real-time platform: apps publish and subscribe to channels over its global edge network, with presence, message history, guaranteed ordering and service-level commitments, sold as paid plans.

Developers look for an alternative when they want real-time traffic to stay on their own servers rather than pass through a paid hosted network. A self-hosted Centrifugo gives you the core of it, with channels, presence, history and recovery after reconnects, and no fee per connection or message. In return you give up Ably's global network and managed guarantees, and run and scale the server yourself.
