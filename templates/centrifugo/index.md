---
tagline: A self-hosted real-time messaging server for live app updates.
category: developer-tools
alternativeTo: [pusher, ably, pubnub]
ease: some-setup
easeNote: You sign in to the admin page with the generated password, then connect your app's backend and front end with Centrifugo's libraries and the generated keys.
license: Apache-2.0
goodFor: Developers adding live chat, notifications or live updates to their own app without a per-connection fee
features:
  - title: Push messages the moment they happen
    text: Your backend publishes to a channel and every subscribed browser or phone app gets the message at once, over WebSocket, Server-Sent Events, HTTP streaming or gRPC.
  - title: Organise traffic in channels
    text: Give each chat room, order, match or dashboard its own channel, and group channels into namespaces with their own rules.
  - title: Let only the right people in
    text: Users connect with a short token your backend signs, or Centrifugo asks your backend whether to let them in.
  - title: Catch up after a dropped connection
    text: Channels can keep a short message history, so a user whose phone loses signal gets the messages they missed when it reconnects.
  - title: See who is online
    text: Presence lists the users in each channel and can announce when someone joins or leaves.
  - title: Work from any language
    text: Client libraries cover JavaScript, React Native, Flutter, iOS, Android, Python and Go, and any backend can publish through a simple HTTP API.
  - title: Watch it from the admin page
    text: A built-in web page shows connected clients, users, subscriptions and channels, and lets you publish or check presence by hand.
switching:
  gain:
    - No per-connection or per-message fee; you pay only for your server
    - Messages and user data stay on your own server
    - Open source under the Apache-2.0 licence
    - Message history, recovery after reconnects and presence are included
  different:
    - You run, update and scale the server yourself, with no global edge network or service-level agreement
    - It doesn't speak Pusher's protocol, so you switch your app to Centrifugo's client libraries
    - Push notifications to phones are only in the paid Centrifugo PRO edition
    - This setup is one server that keeps history in memory, so history and presence start empty after a restart
faq:
  - q: Is Centrifugo free?
    a: Yes, Centrifugo is free and open source under the Apache-2.0 licence, with no fee per connection or message when you host it yourself. Its makers also sell a separate paid edition, Centrifugo PRO, with extras such as push notifications and single sign-on for the admin page; this template installs the free edition.
  - q: Is Centrifugo a good alternative to Pusher?
    a: Yes, for developers who want the same live channels on their own server instead of paying per connection. Centrifugo covers channels, private channels with tokens, presence and message history, but it doesn't use Pusher's protocol, so you replace the Pusher libraries in your app with Centrifugo's and change how your backend publishes.
  - q: How do I sign in to the Centrifugo admin page the first time?
    a: "Open your Centrifugo web address and enter the generated admin password; there is no username. Cloudgate shows the password, and the keys your app needs, on the stack's [Variables tab](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file)."
  - q: How does my app connect to Centrifugo?
    a: Your app's users connect with one of Centrifugo's client libraries and a connection token that your backend signs with the generated token key. Your backend sends messages through Centrifugo's HTTP API with the generated API key, and Centrifugo delivers them to everyone subscribed to the channel.
  - q: What is the difference between Centrifugo and Socket.IO?
    a: Centrifugo is a standalone server that any backend can publish to, while Socket.IO is a library you build into your own Node.js server. With Centrifugo your app keeps its usual backend and hands the live connections to a separate server.
  - q: Does Centrifugo keep messages after a restart?
    a: No, not in this setup. Centrifugo keeps channel history and presence in memory, so they start empty after a restart; your own database stays the place for anything you need to keep. Running several Centrifugo servers together, or keeping history across restarts, needs Redis, PostgreSQL or NATS, which this template doesn't include.
  - q: What server size does Centrifugo need?
    a: Centrifugo runs on Cloudgate's smallest server size, because it is one light program with no database of its own. Move to a bigger server if your number of live connections grows large.
screenshots:
  - src: screenshots/api-console-presence.webp
    alt: "The Centrifugo admin page's Actions screen: the Presence command run on a channel called support-chat, with the request on the left and a Response OK panel on the right listing the online users grace, ana, ben, kai, farid, lena, hugo and chloe with their client IDs"
    caption: "Checking who is online in a support chat channel from the admin page."
  - src: screenshots/status-dashboard.webp
    alt: "The Centrifugo admin Status page with cards for 1 node running, 36 total clients and 36 total subscriptions, and a table for the node realtime-node-1 running version 6.10.5 OSS with 36 clients, 12 users, 36 subscriptions and 5 channels"
    caption: "The status page: connected clients, users, subscriptions and channels at a glance."
---

Centrifugo is an open-source, self-hosted real-time messaging server that sends live updates to the people using your website or app, as an alternative to Pusher, Ably or PubNub. Your backend publishes a message to a channel, and every browser or phone app subscribed to that channel receives it straight away. It handles the live connections, so your own app doesn't have to.

Developers use it for chat, notifications, live comments, scores and dashboards, collaborative editing and streaming AI answers word by word. A delivery company, for example, could show customers their driver's position on the order page: the backend publishes each new location to that order's channel, and the customer's screen updates without a refresh.

Centrifugo works with any backend language through a simple HTTP API, and has client libraries for JavaScript, React Native, Flutter, iOS, Android, Python and Go. It is a tool for developers: nothing reaches your users until your app's code connects to it.

Cloudgate installs Centrifugo on a server Cloudgate provides or one you connect, gives it a secure web address, and generates its admin password and the keys your app uses to sign tokens and publish. Open the address to reach the admin page and sign in with the generated password.
