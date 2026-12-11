---
app: movim
vs: whatsapp
vsUrl: https://www.whatsapp.com
title: "Movim vs WhatsApp: privacy, accounts, hosting"
description: "Movim vs WhatsApp: Movim is a free web app for encrypted chat on the open XMPP network; WhatsApp is Meta's free app tied to a phone number."
lede: "Movim or WhatsApp comes down to who runs the network: Movim is a free, open-source web app for chat, group rooms and a social feed on the open XMPP network, with no phone number needed, while WhatsApp is Meta's free messaging app, with every account tied to a phone number. Movim suits families, clubs and privacy-minded groups willing to set up XMPP accounts. WhatsApp suits anyone who wants to reach the people already on it with no setup."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no fee per user; you pay only for the server"
    vs: "Free to use; businesses pay per message on the WhatsApp Business Platform"
  - label: Hosting
    app: "Movim on your own server; accounts on an XMPP server you run or a public one"
    vs: "Meta's servers only"
  - label: Source code
    app: "Open source, AGPL-3.0-or-later"
    vs: "Proprietary"
  - label: Accounts
    app: "An XMPP address and password, such as lena@example.org; no phone number"
    vs: "A phone number for each account"
  - label: Encryption
    app: "End-to-end encryption with OMEMO in chats"
    vs: "Personal messages, calls, photos and videos are end-to-end encrypted"
  - label: Calls
    app: "Voice and video calls and group conferences, with extra setup on the XMPP server"
    vs: "One-to-one and group voice and video calls, up to 32 people"
  - label: Social feed
    app: "News feed, blog-style posts, communities and 24-hour stories"
    vs: "Group chats, communities and channels"
  - label: Apps
    app: "Web app you can install from the browser; the same account works in XMPP apps such as Conversations and Monal"
    vs: "Android and iPhone apps, WhatsApp Web, and desktop apps for Windows and Mac"
chooseApp:
  - "You don't want members to share phone numbers to join a group."
  - "You want chat on an open network, where people can join from any XMPP server and app, not one company's service."
  - "You want end-to-end encrypted chats without a Meta account."
  - "You want group rooms and a small social feed with posts, communities and stories in one place."
chooseVs:
  - "The people you talk to are already on WhatsApp and won't sign up for an XMPP account."
  - "You want group voice and video calls that work with no server setup."
  - "You want polished phone apps from the app stores; Movim runs in the browser."
  - "You don't want to run a server or choose an XMPP provider."
moving: "WhatsApp chats and groups do not move to Movim, so start fresh and keep WhatsApp's own chat export if you want a record. First decide where accounts live: on an XMPP server you run, such as Prosody or ejabberd, or on a public XMPP server. Cloudgate installs Movim and its database, not the XMPP server. Each person then gets an XMPP address, opens your Movim web address and signs in with that address and its password. They can install Movim from the browser for push notifications, or use the same account in an XMPP phone app such as Conversations on Android or Monal on iPhone. Create a chatroom for each group and invite its members. A new install looks empty until contacts join and start posting."
faq:
  - q: Is Movim better than WhatsApp?
    a: "Movim is better than WhatsApp for a group that wants encrypted chat and a social feed on an open network, with XMPP addresses instead of phone numbers and no Meta account. WhatsApp is better for group calls with no setup, polished phone apps and reaching people who already use it."
  - q: Is Movim free?
    a: "Yes. Movim is free and open source under the AGPL-3.0-or-later licence, with no paid edition, and WhatsApp is also free to use. To run Movim you need Cloudgate and a server, which hosted Cloudgate can provide, plus an XMPP account from a server you run or a public one."
  - q: Do I need an XMPP server to use Movim instead of WhatsApp?
    a: "Yes. Unlike WhatsApp, Movim has no accounts of its own: it is a web app for XMPP accounts, so each person signs in with an account from an XMPP server, either one you run, such as Prosody or ejabberd, or a public one. Cloudgate's Movim template does not include an XMPP server."
  - q: Is Movim end-to-end encrypted like WhatsApp?
    a: "Yes. Movim supports end-to-end encryption with OMEMO in chats, the same standard used by XMPP apps such as Conversations and Monal. WhatsApp encrypts personal messages and calls end to end by default."
  - q: Can I move my WhatsApp chats to Movim?
    a: "No. WhatsApp chats and groups do not move to Movim. You start fresh: each person signs in to Movim with an XMPP account, and you recreate your groups as chatrooms."
  - q: Does Movim have a phone app like WhatsApp?
    a: "Movim has no app in the app stores, but it can be installed on a phone from the browser, with push notifications. The same XMPP account also works in phone apps such as Conversations on Android and Monal on iPhone, while WhatsApp has its own Android and iPhone apps."
sources:
  - title: WhatsApp calling features
    url: https://www.whatsapp.com/features
  - title: WhatsApp privacy
    url: https://www.whatsapp.com/privacy
  - title: WhatsApp Business Platform pricing
    url: https://whatsappbusiness.com/products/platform-pricing/
  - title: Movim
    url: https://movim.eu/
  - title: Movim on GitHub
    url: https://github.com/movim/movim
---

### Movim and WhatsApp pricing

WhatsApp is free to download and use, though your mobile provider may charge for data. Businesses that message customers through the WhatsApp Business Platform pay per delivered message, as of December 2026, at rates that depend on the country and the type of message; service messages are free.

Movim has no licence fee, no paid edition and no fee per user; the project is funded by donations. You pay only for the server Movim and its PostgreSQL database run on. Accounts live on an XMPP server, which can be a free public one or your own, such as Prosody or ejabberd, which then needs a server too.

### Accounts and the open network

This is the main difference. WhatsApp ties every account to a phone number, and everything runs on Meta's servers. You can only talk to other WhatsApp users.

Movim uses XMPP, an open chat network that many servers and apps share. Each person has an XMPP address, such as lena@example.org, so nobody has to share a phone number. They can talk to people on other XMPP servers, and use the same account in other XMPP apps. The catch is that everyone needs an XMPP account first, which is one more step than installing WhatsApp.

### Privacy and encryption

Both offer end-to-end encryption. WhatsApp encrypts personal messages and calls end to end by default. Movim supports OMEMO end-to-end encryption in chats, the standard XMPP apps such as Conversations and Monal also use. With Movim, your messages and posts go through servers you choose, with no ads and no algorithm deciding what people see.

### Chats, calls and the social feed

Both cover everyday messaging: one-to-one and group chats, file sharing, replies and reactions. Movim also lets you correct or take back a message, and group chatrooms into Spaces.

WhatsApp has one-to-one and group voice and video calls for up to 32 people. Movim has voice and video calls and group conferences too, but they need extra setup on the XMPP server.

Next to chat, Movim has a news feed with blog-style posts, communities, comments and likes, and stories that last 24 hours. A post can get a public web address anyone can read. WhatsApp has communities and channels alongside its group chats.

### Apps and setup

WhatsApp has Android and iPhone apps, WhatsApp Web and desktop apps for Windows and Mac, and needs no setup. Movim is a web app that works in any modern browser and can be installed on a phone or computer from the browser, with push notifications. It has no app in the app stores, but the same XMPP account works in phone apps such as Conversations on Android and Monal on iPhone. On Cloudgate, the [Movim template](../../templates/movim/) installs Movim and its database; the XMPP server is set up separately. Other options are on the [WhatsApp alternatives page](../../alternatives/whatsapp/).
