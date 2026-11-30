---
app: ntfy
vs: pushover
vsUrl: https://pushover.net/
title: "ntfy vs Pushover: price, apps and hosting"
description: "ntfy vs Pushover: ntfy is free, open source and runs on your server with no message cap; Pushover is $4.99 per platform. Compare price, apps and limits."
lede: "ntfy or Pushover comes down to cost and control: ntfy is free, open source and runs on your own server with no monthly message cap, while Pushover is a hosted service at $4.99 per platform with 10,000 free messages a month. ntfy suits home labs and teams that want alerts on a server they run. Pushover suits people who want polished phone apps, reliable iPhone alerts and alarms that repeat until acknowledged."
checked: 2026-11
glance:
  - label: Price
    app: "Free; you pay only for the server. Hosted ntfy.sh Pro plans run from $5 to $20 a month"
    vs: "$4.99 one-time per platform after a 30-day trial; Teams $5 per user a month or $60 a year"
  - label: Hosting
    app: "On your own server; the public ntfy.sh service is also available"
    vs: "Pushover's own servers only"
  - label: Source code
    app: "Open source, Apache-2.0 or GPL-2.0, including the Android and iPhone apps"
    vs: "Proprietary"
  - label: Message limits
    app: "Only the limits you set on your server"
    vs: "10,000 messages a month free (25,000 on Teams); extra capacity sold in blocks"
  - label: Sending a notification
    app: "One HTTP PUT or POST to a topic, from curl or any language; no account needed to send"
    vs: "An HTTP POST to Pushover's API with an app token and a user or group key"
  - label: Message size and attachments
    app: "Up to 4,096 bytes of text; files by upload or link, 15 MB each by default"
    vs: "Up to 1,024 characters and a 250-character title; one image up to 5 MB"
  - label: Priorities
    app: "Five levels; urgent ones break through Do Not Disturb on Android"
    vs: "Five levels; emergency priority repeats until someone acknowledges it"
  - label: Apps
    app: "Android (Google Play, F-Droid), iPhone, web app with browser notifications, CLI"
    vs: "Android, iPhone and iPad, desktop browsers, Apple Watch and Android Wear"
chooseApp:
  - "You want no licence fee and no monthly message cap: on your own server, ntfy has only the limits you set."
  - "You want your alerts to pass through a server you control, with users and per-topic access rules."
  - "You want to send with nothing more than curl: a topic is created the first time you post to it."
  - "You want open source code, including the Android and iPhone apps."
  - "You want extras such as action buttons, scheduled delivery, file attachments, email forwarding and UnifiedPush for other Android apps."
chooseVs:
  - "You rely on an iPhone: Pushover's apps are more polished, and ntfy's own FAQ calls its iPhone app bare bones."
  - "You need emergency alerts that repeat every 30 seconds or more until someone acknowledges them, with a callback when they do."
  - "You want quiet hours, custom alert sounds and apps for Apple Watch and Android Wear."
  - "You want a managed service with nothing to run, or a team plan with central user management, delivery groups and priority support."
moving: "There is no data to import: ntfy keeps no long message history, so moving means changing where your alerts are sent. Many tools that send to Pushover can also send to ntfy, such as Uptime Kuma, Home Assistant, Grafana, Healthchecks and Apprise: choose ntfy in their notification settings and enter your ntfy address, a topic and a login or access token. In your own scripts, replace the call to Pushover's API with one request to your ntfy topic, for example with curl, and add a title or priority if you want one. Install the ntfy app on your phone, add your server's address, sign in and subscribe to the same topics. Pushover's emergency repeats, quiet hours and custom sounds do not carry over. Keep Pushover running for a few days until every alert arrives through ntfy."
faq:
  - q: Is ntfy better than Pushover?
    a: "ntfy is better than Pushover for people who want free, open-source alerts on their own server with no monthly message cap and nothing to buy per device. Pushover is better for people who want polished iPhone and watch apps, emergency alerts that repeat until acknowledged and a service they don't have to run."
  - q: Is ntfy free?
    a: "Yes. ntfy is free and open source under the Apache-2.0 or GPL-2.0 licence, and so are its Android and iPhone apps, while Pushover costs $4.99 per platform after a 30-day trial. To run ntfy you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does Pushover cost compared with ntfy?
    a: "As of November 2026, Pushover costs a one-time $4.99 for each platform (iPhone and iPad, Android, desktop) and includes 10,000 messages a month; Pushover for Teams is $5 per user a month or $60 a year. A self-hosted ntfy server has no fee; you pay only for the server it runs on."
  - q: Can I move my Pushover alerts to ntfy?
    a: "Yes. You move Pushover alerts to ntfy by changing where they are sent, not by importing anything. Tools such as Uptime Kuma, Home Assistant, Grafana and Apprise support both Pushover and ntfy, and scripts that call Pushover's API need only one web request to an ntfy topic instead."
  - q: Does ntfy work on an iPhone with a self-hosted server?
    a: "Yes, but ntfy's iPhone app is more basic than Pushover's. For instant alerts, a self-hosted ntfy server sends the public ntfy.sh server only the message id and a hash of the topic address to wake the phone, which then fetches the message from your server. Without that relay, iPhone delivery can take hours."
  - q: Does ntfy have a monthly message limit like Pushover?
    a: "No. A self-hosted ntfy server has no monthly message limit, only the limits you set, while Pushover includes 10,000 messages a month and sells extra capacity in blocks. ntfy's paid Pro plans apply only to the hosted ntfy.sh service."
sources:
  - title: Pushover pricing
    url: https://pushover.net/pricing
  - title: How much does Pushover cost?
    url: https://support.pushover.net/i8-cost
  - title: Pushover additional message capacity
    url: https://support.pushover.net/i13
  - title: Pushover for Teams
    url: https://pushover.net/teams
  - title: Pushover API
    url: https://pushover.net/api
  - title: ntfy (and ntfy.sh plans)
    url: https://ntfy.sh/
  - title: ntfy publishing docs
    url: https://docs.ntfy.sh/publish/
  - title: ntfy server configuration
    url: https://docs.ntfy.sh/config/
  - title: ntfy FAQ
    url: https://docs.ntfy.sh/faq/
  - title: ntfy integrations
    url: https://docs.ntfy.sh/integrations/
  - title: ntfy licence and README
    url: https://github.com/binwiederhier/ntfy
---

### ntfy and Pushover pricing

As of November 2026, Pushover charges:

- **Personal use**: a one-time $4.99 for each platform (iPhone and iPad, Android, or desktop) after a 30-day free trial. One purchase covers all your devices on that platform, and there is no subscription.
- **Messages**: up to 10,000 a month free. Extra capacity is a one-off purchase, from $25 for 10,000 messages to $500 for 500,000, and stays available until used.
- **Pushover for Teams**: $5 per user a month or $60 per user a year, with 25,000 messages a month and no per-platform fees.

A self-hosted ntfy server has no licence fee and no message cap, and its apps are open source. Your cost is the server, and ntfy is light: a single program with a SQLite database that also runs on a Raspberry Pi. If you would rather not host it, ntfy also sells plans on its public ntfy.sh server at $5, $10 and $20 a month, with daily message limits.

### Hosting and privacy

Pushover is a hosted service: every message goes through Pushover's servers. ntfy runs on a server you choose, so the messages, attachments and user accounts stay with you, and you set who may publish or read each topic. One exception is iPhone: for instant delivery, a self-hosted ntfy server asks the public ntfy.sh server to wake the phone, sending only the message id and a hash of the topic address, never the message itself. The trade-off is that you look after your server, its updates and its backups.

### Sending push notifications

Both take a plain web request. With ntfy, you post text to a topic address, for example with curl, and anyone subscribed to that topic gets it; the topic is created on the fly. With Pushover, your script posts to Pushover's API with an application token and a user or group key.

Both support titles, links and priorities. ntfy adds tags and emojis, Markdown, up to three action buttons, scheduled delivery, file attachments, email forwarding and webhook templates. Pushover adds HTML formatting, 23 built-in sounds plus custom ones, quiet hours and an emergency priority that repeats until acknowledged. Messages over 4,096 bytes become attachments in ntfy; Pushover caps text at 1,024 characters and attachments at one image of up to 5 MB.

### Phone and desktop apps

Pushover has apps for Android, iPhone and iPad, desktop browsers, Apple Watch and Android Wear. ntfy has an Android app (on Google Play and F-Droid), an iPhone app, a web app that can show browser notifications, and a command-line tool. On Android with a self-hosted server, the ntfy app keeps its own connection open and shows a permanent notification. ntfy's own FAQ calls its iPhone app bare bones and a little buggy, so iPhone users get a smoother experience from Pushover.

### What Pushover has that ntfy lacks

- **Emergency alerts with acknowledgement.** Pushover repeats an emergency message every 30 seconds or more, for up to three hours, until someone acknowledges it, and can call your server back when they do.
- **Watch apps.** Pushover works on Apple Watch and Android Wear.
- **Sounds and quiet hours.** Pushover lets you pick a built-in or custom sound for each message, and set quiet hours when normal alerts arrive without sound.
- **A managed team plan.** Pushover for Teams has a central dashboard for users, devices and groups, and priority email support.
