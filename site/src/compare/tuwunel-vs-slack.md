---
app: tuwunel
vs: slack
vsUrl: https://slack.com
title: "Tuwunel vs Slack: price, privacy and hosting"
description: "Tuwunel vs Slack: a free, light Matrix chat server of your own with Element, against Slack's per-user cloud. Compare price, encryption, calls and apps."
lede: "Tuwunel or Slack comes down to ownership against convenience: Tuwunel is a free, open-source Matrix server that runs on a small server of your own, with the Element app and encrypted private chats, while Slack is a per-user cloud service with huddles and thousands of integrations. Tuwunel suits teams, families and communities that want private chat they control. Slack suits teams that want calls, ready-made integrations and nothing to run."
checked: 2026-12
glance:
  - label: Price
    app: "Free and open source, with no paid edition; you pay only for the server"
    vs: "Free plan; Pro $7.25 and Business+ $15 per user a month billed yearly; Enterprise+ by quote"
  - label: Hosting
    app: "On your own server, with its database built in, so a small server is enough"
    vs: "Slack's cloud only"
  - label: Source code
    app: "Open source, Apache-2.0"
    vs: "Proprietary"
  - label: Encryption
    app: "Element encrypts direct messages and private rooms end to end"
    vs: "Messages are stored in Slack's cloud; Enterprise Key Management is an add-on"
  - label: Other organisations
    app: "Talk to people on any other Matrix server without a second account"
    vs: "Slack Connect: one-to-one on Free, shared channels with up to 250 organisations from Pro"
  - label: Sign-up and admin
    app: "People sign up with a registration token you share; admin is done by chat commands"
    vs: "People join by invitation; admins use Slack's settings pages"
  - label: Calls
    app: "Not in this setup; calls need extra services"
    vs: "Huddles with two people on Free; up to 50 people on paid plans"
  - label: Apps
    app: "Element on the web (included), Windows, Mac, Linux, iPhone and Android, or any Matrix app"
    vs: "Apps for Windows, Mac, Linux, iPhone and Android, plus the browser; over 2,600 integrations"
chooseApp:
  - "You want your messages on your own server, with no fee per person."
  - "You want direct messages and private rooms end-to-end encrypted in Element."
  - "You want to chat with people on other Matrix servers, such as a partner's or matrix.org, without them joining yours."
  - "You have a small server: Tuwunel needs no separate database and little memory."
  - "You want your whole history kept, with no 90-day limit, and a free, open licence (Apache-2.0)."
chooseVs:
  - "You want calls: Slack's huddles have video and screen sharing, and this Tuwunel setup has no calls."
  - "You rely on ready-made integrations: the Slack Marketplace lists over 2,600 apps."
  - "You want admin work in a web page; Tuwunel's admin types commands in a chat room."
  - "You want a tool that looks and works the way most office teams already know."
  - "You would rather not run a server, updates and backups yourself."
moving: "Tuwunel cannot import a Slack export, so most teams start fresh. Sign in to Element as the admin with the password Cloudgate shows, create a space for your team and a room for each Slack channel you still use, then send people the registration token so they can create their own accounts in Element. A Slack bridge, such as mautrix-slack, can link Slack and Matrix rooms while both are in use, but it is a separate service that this setup does not include, and it brings across only a limited number of older messages. Keep Slack read-only while you need its history, and rebuild alerts with Matrix bots."
faq:
  - q: Is Tuwunel better than Slack?
    a: "Tuwunel with the Element app is better than Slack for teams that want encrypted chat on their own small server, no fee per person and the option to talk to other Matrix servers. Slack is better for teams that want huddles, over 2,600 ready-made integrations and a managed service with nothing to run."
  - q: Is Tuwunel free?
    a: "Yes. Tuwunel is free and open source under the Apache-2.0 licence, with no paid edition, and the Element app is free too, while Slack's free plan shows only 90 days of history. To run Tuwunel you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does Slack cost compared with Tuwunel?
    a: "As of December 2026, Slack Pro costs $8.75 per user a month billed monthly or $7.25 billed yearly, Business+ $18 or $15, and Enterprise+ is priced by Slack's sales team. Tuwunel has no licence fee at any team size; you pay only for the server."
  - q: Can I import my Slack history into Tuwunel?
    a: "No. Tuwunel has no Slack importer, so most teams start fresh. A Slack bridge such as mautrix-slack can connect Slack and Matrix rooms and copy a limited number of older messages, but it is a separate service that the Cloudgate setup does not include."
  - q: What is the difference between Tuwunel and Element?
    a: "Tuwunel is the Matrix server that stores accounts, rooms and messages, and Element is the app people use to chat, on the web, desktop or phone. Slack is one company's service that covers both roles."
  - q: Should I choose Tuwunel or Synapse to replace Slack?
    a: "Both are Matrix servers that work with Element and replace Slack the same way. Tuwunel is lighter and runs on a small server with its database built in; Synapse is the reference Matrix server, and Cloudgate's Synapse setup adds an admin web panel but needs a bigger server."
sources:
  - title: Slack pricing
    url: https://slack.com/pricing
  - title: Slack Marketplace and app limits
    url: https://slack.com/integrations
  - title: Use huddles in Slack
    url: https://slack.com/help/articles/4402059015315-Use-huddles-in-Slack
  - title: Tuwunel on GitHub
    url: https://github.com/matrix-construct/tuwunel
  - title: Tuwunel documentation
    url: https://matrix-construct.github.io/tuwunel/
  - title: Element apps
    url: https://element.io/download
  - title: mautrix bridges backfill
    url: https://docs.mau.fi/bridges/general/backfill.html
---

### Tuwunel and Slack pricing

As of December 2026, Slack has four plans, priced per user a month in US dollars:

- **Free**: 90 days of message history, up to 10 apps, and huddles and Slack Connect for two people only.
- **Pro**: $8.75 billed monthly, or $7.25 billed yearly, with unlimited history, apps and group huddles.
- **Business+**: $18 billed monthly, or $15 billed yearly.
- **Enterprise+**: priced through Slack's sales team.

Tuwunel is free and open source under the Apache-2.0 licence, with no paid edition or paid features. The Element app is free as well. Your only cost is the server, and Tuwunel needs little of it.

### Encryption and privacy

With Tuwunel, your accounts, rooms, messages and files stay on your own server. Element encrypts direct messages and private rooms end to end, so only the people in them can read them. Slack keeps messages in its own cloud; its higher plans add data residency, and Enterprise Key Management is an add-on.

### Talking to other organisations

Matrix is an open standard, so a Tuwunel server can message people and join rooms on any other Matrix server, such as a partner's own server or matrix.org. Every account has an address like @alice:chat.example.com, and the server part can't be changed after the first start.

Slack does this with Slack Connect: one-to-one messages with other companies on Free, and shared channels with up to 250 organisations on Pro and above.

### Server, sign-up and admin

Tuwunel is written in Rust and keeps everything in its own built-in database, so it needs no separate database and runs on a small server. It is the official successor to conduwuit. If you want the reference Matrix server with an admin web panel instead, [Synapse](../../templates/matrix-synapse/) works with the same Element app but needs a bigger server.

Slack is ready the moment you sign up, and people join with an invitation. With Tuwunel, people create their own account in Element with a registration token you share, and nobody without it can sign up. Admin work, such as creating an account or resetting a password, is done by typing commands in the server's admin room rather than in a web page.

### Calls, integrations and apps

Slack's huddles include video and screen sharing, with up to 50 people on paid plans. Voice and video calls are not included in this Tuwunel setup, because they need extra services, so keep a separate meeting tool.

The Slack Marketplace lists over 2,600 apps, and Slack adds canvases, lists, Workflow Builder and AI features on paid plans. Matrix has bots and bridges to other networks, with far fewer ready-made options, and bridges are separate services that this setup does not include.

Element comes with Tuwunel as a web app, and has apps for iPhone, Android, Windows, Mac and Linux. Because Matrix is open, any other Matrix app can sign in too.
