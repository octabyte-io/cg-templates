---
app: the-lounge
vs: irccloud
vsUrl: https://www.irccloud.com
title: "The Lounge vs IRCCloud: price, apps and hosting"
description: "The Lounge vs IRCCloud: The Lounge is a free, self-hosted IRC client that stays connected; IRCCloud is a hosted service. Compare price, apps and history."
lede: "The Lounge or IRCCloud comes down to who runs it: The Lounge is a free, open-source IRC client that stays connected on your own server, while IRCCloud is a hosted service whose free plan disconnects you after 2 hours idle and keeps you always on from $6 a month. The Lounge suits people and communities who want always-on IRC with no subscription. IRCCloud suits people who want native phone apps and nothing to run."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid edition; you pay only for the server"
    vs: "Free plan; Solo $6 a month or $60 a year; Team $6 per user a month (USD)"
  - label: Hosting
    app: "On your own server; several people can share one install"
    vs: "IRCCloud's cloud only; no on-premises version is offered"
  - label: Source code
    app: "Open source, MIT"
    vs: "Proprietary service; its iOS and Android apps are open source"
  - label: Staying connected
    app: "Always on, on every account, while your browser is closed"
    vs: "Free: 2 hours while inactive (always on for the first 7 days); paid: always on"
  - label: IRC networks
    app: "Any number, with TLS and SASL sign-in"
    vs: "Free: 2 networks besides irc.irccloud.com; paid: unlimited, plus passworded servers"
  - label: Phone apps
    app: "No native app; a web app you add to your home screen, with push notifications"
    vs: "Native iOS and Android apps with push notifications"
  - label: File sharing
    app: "Off by default; turn on uploads to your own server"
    vs: "Free: 100 MB; paid: unlimited"
  - label: History
    app: "Kept on your server in SQLite and text logs, with search"
    vs: "Kept forever until you delete it, with a full history export on every plan"
chooseApp:
  - "You want to stay connected around the clock without paying a subscription."
  - "You want your messages and logs on your own server, under an MIT licence you can read."
  - "Your community or team wants one install with an account for each person."
  - "You connect to many IRC networks or passworded servers and don't want a per-network limit."
chooseVs:
  - "You want native iPhone and Android apps rather than a web app on your home screen."
  - "You don't want to run a server, apply updates or keep backups."
  - "You want to connect another IRC client to it as a bouncer, which IRCCloud paid plans allow."
  - "You also use Slack workspaces and want them in the same window, which IRCCloud paid plans can do."
  - "Your team wants a private IRC server hosted for it, with threading, reactions and message editing."
moving: "There is nothing to import from IRCCloud into The Lounge; you reconnect to your networks. Before you leave, use IRCCloud's history export if you want a copy of your past messages, because they stay in IRCCloud. Sign in to The Lounge as admin with the password Cloudgate created, then add each network from the Connect form, which starts with Libera.Chat filled in, with your nickname, SASL login and the channels to join. On your phone, open The Lounge in the browser and add it to your home screen so push notifications work; on an iPhone that step is required. Other people get their own accounts, which an admin adds from the command line."
faq:
  - q: Is The Lounge better than IRCCloud?
    a: "The Lounge is better than IRCCloud for people who want always-on IRC with no subscription and their history on their own server. IRCCloud is better for people who want native phone apps, a managed service with nothing to run, and extras such as Slack workspaces and bouncer access for other IRC clients."
  - q: Is The Lounge free?
    a: "Yes. The Lounge is free and open source under the MIT licence, with no paid edition, and it stays connected on every account, which on IRCCloud needs a paid plan. To run The Lounge you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does IRCCloud cost compared with The Lounge?
    a: "As of December 2026, IRCCloud has a free plan, Solo at $6 a month or $60 a year, and Team at $6 per user a month, in US dollars. The Lounge has no licence fee for any number of users; you pay only for the server it runs on."
  - q: Does IRCCloud disconnect you on the free plan?
    a: "Yes. IRCCloud's free plan stays connected for 2 hours while you are inactive, after the first 7 days, and paid plans stay connected permanently. The Lounge stays connected on every account, because it runs on your own server."
  - q: Can I move my IRCCloud history to The Lounge?
    a: "No. The Lounge has no importer for IRCCloud, so your past messages stay in IRCCloud; you can download them first with IRCCloud's history export. In The Lounge you reconnect to the same networks and channels and start a new history."
  - q: Does The Lounge have phone apps like IRCCloud?
    a: "Not native ones. The Lounge runs in any phone browser and installs as a web app on your home screen with push notifications, while IRCCloud has native iOS and Android apps. On an iPhone, The Lounge's push notifications work only once it is added to the home screen."
sources:
  - title: IRCCloud pricing
    url: https://www.irccloud.com/pricing
  - title: IRCCloud FAQ
    url: https://www.irccloud.com/faq
  - title: IRCCloud
    url: https://www.irccloud.com
  - title: IRCCloud mobile apps open sourced
    url: https://blog.irccloud.com/mobile-apps-open-sourced/
  - title: The Lounge
    url: https://thelounge.chat
  - title: The Lounge usage docs
    url: https://thelounge.chat/docs/usage
  - title: The Lounge on GitHub
    url: https://github.com/thelounge/thelounge
---

### The Lounge and IRCCloud pricing

As of December 2026, IRCCloud has three plans, priced in US dollars:

- **Free**: 2 IRC networks besides irc.irccloud.com, 100 MB of file sharing, and staying connected for 2 hours while you are inactive (permanently for the first 7 days).
- **Solo**: $6 a month, or $60 a year. Unlimited networks, staying connected permanently, unlimited file sharing, priority support, Slack workspaces, passworded servers and connecting other IRC clients.
- **Team**: $6 per user a month, with one bill for the team and new members joined to your channels without setup.

Every plan keeps your full history and includes the iOS and Android apps.

The Lounge has no licence fee and no paid edition, for one person or a whole community. Your cost is the server, and The Lounge is light: one Node.js process with no separate database server.

### Staying connected and keeping history

Staying connected while you are away is the main reason people pay for IRCCloud. On the free plan, IRCCloud disconnects you from your networks when you have not visited for a couple of hours.

The Lounge does the same job as IRCCloud's paid plans on your own server. It stays on your IRC networks around the clock, saves your scrollback in SQLite and text logs, marks where new messages start, and lets you search your conversations. IRCCloud keeps your history forever until you delete it and lets you export it on any plan.

### Phone apps and notifications

IRCCloud has native apps for iOS and Android with push notifications, and the apps are open source.

The Lounge has no app in the App Store or Google Play. It works in any phone browser and installs on your home screen as a web app, with push notifications. On an iPhone, push works only after you add it to the home screen.

### Hosting and accounts

IRCCloud runs only in its own cloud; it says it no longer offers an on-premises version. Its Team plan can also host a private IRC server for your team.

The Lounge runs on a server you choose, so your messages and logs stay with you. Several people can share one install, each with their own sign-in, networks and history. An admin adds each account from the command line, as there is no sign-up page. The trade-off is that you look after the server, its updates and its backups.

### What IRCCloud has that The Lounge lacks

- **Native phone apps** for iOS and Android.
- **Slack workspaces** next to your IRC networks, on paid plans. The Lounge connects to IRC only.
- **Bouncer access**: paid plans let you connect another IRC client to IRCCloud. The Lounge is used through its own web interface.
- **A managed service** with support from IRCCloud, and nothing for you to run.
