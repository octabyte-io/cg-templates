---
apps:
  centrifugo:
    fit: "Covers PubNub's publish and subscribe core: your backend publishes to channels, and subscribed browsers and phone apps get each message at once, with presence, message history and recovery after a reconnect. It has none of PubNub's hosted extras such as serverless functions, push notifications are only in its paid PRO edition, and you run the server and any scaling yourself."
    import: no
moving: |
  There is nothing to import; the move is a code change. Cloudgate generates the token secret and the server API key; copy them from the Cloudgate console into your backend. On the backend, publish through Centrifugo's HTTP or gRPC API and issue each user a signed connection token. On the front end, swap the PubNub SDK for Centrifugo's library for JavaScript, Swift, Java, Dart or another platform, and subscribe to the same channel names. Anything you run in PubNub Functions moves into your own backend, and mobile push needs a separate push service. Test with the admin page's console before moving traffic.
faq:
  - q: "Can Centrifugo send mobile push notifications like PubNub?"
    a: "Not in the free edition. Push notifications through Firebase, APNs and web push are part of the paid Centrifugo PRO, so with the free edition use a separate push service."
  - q: "Does Centrifugo store messages like PubNub's history?"
    a: "For a short time. Channels can keep a recent message history so clients catch up after a reconnect, but Centrifugo is a message transport, not a database, so keep lasting data in your own app."
  - q: "Which backend languages work with Centrifugo?"
    a: "Any. Your backend publishes through a plain HTTP or gRPC API, and there are server API libraries for many languages."
cost: "Yes. Centrifugo is free and open source under the Apache 2.0 licence, with no fee per connection or message. A separate, closed-source Centrifugo PRO adds features such as push notifications, connection tracing and analytics for a licence fee; this template runs the free edition. To run it you need Cloudgate and a server: use hosted Cloudgate, which can also provide the server, or install Cloudgate on a server of your own for free. Cloudgate's plans and prices are at cloudgate.octabyte.io/pricing."
developer: "Yes. Cloudgate installs Centrifugo and gives it a secure web address, but Centrifugo is infrastructure for your own app: a developer has to make your backend publish messages through its server API and issue connection tokens, and switch your front end to Centrifugo's client libraries."
---

PubNub is a managed real-time messaging network: apps publish and subscribe to channels through its SDKs, with presence, message history and hosted extras such as serverless functions and mobile push.

Developers look for an alternative when they want real-time messages to stay on their own servers rather than pass through a paid hosted network. A self-hosted Centrifugo covers publish and subscribe, presence and history with no fee per connection or message. In return you run and scale it yourself, and the hosted extras move into your own backend or other services.
