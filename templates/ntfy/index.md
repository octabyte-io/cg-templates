---
tagline: Self-hosted push alerts to your phone from any script or server.
category: monitoring
alternativeTo: [pushover]
ease: easy
easeNote: Sign in with the admin account Cloudgate creates, then add your server's address to the ntfy phone app.
license: Apache-2.0 OR GPL-2.0-only
goodFor: Getting alerts from scripts, servers, backups and monitors on your phone
features:
  - title: Send an alert with one web request
    text: Any script, scheduled job or app that can call a web address can send a notification, and topics appear the first time you use them.
  - title: Get it on every device
    text: Notifications arrive in the Android and iPhone apps and in the web app, which can show desktop notifications.
  - title: Mark what is urgent
    text: Give each message a title, a priority from 1 to 5, tags and emojis; on Android, urgent ones break through Do Not Disturb.
  - title: Add buttons and files
    text: Attach a photo or file, or add buttons that open a link or call a web address when tapped.
  - title: Schedule and update alerts
    text: Send a notification later, or update, clear or delete one you already sent.
  - title: Hear from the tools you already use
    text: Uptime Kuma, Home Assistant, Grafana, Healthchecks and many other tools can send to ntfy, and message templates turn webhooks into readable alerts.
  - title: Keep every topic private
    text: Nobody can read or send without an account, and you choose which user may use which topic.
switching:
  gain:
    - No plan limits or monthly message cap; your server sets the limits
    - Your messages and topics stay on your own server
    - Free and open source, with every feature in the self-hosted version
    - Many monitoring and home automation tools can already send to it
  different:
    - The iPhone app is more basic than the Android one, and instant iPhone alerts go through ntfy.sh as a wake-up relay
    - On Android the app keeps a connection open, with a small permanent notification
    - Messages are kept for hours, not forever; it sends alerts rather than archiving them
    - Nothing to import; you change the address your scripts and tools send to
faq:
  - q: Is ntfy free?
    a: "Yes, ntfy is free and open source, dual licensed under Apache 2.0 and GPLv2. A self-hosted ntfy server has every feature, with no paid plan to unlock anything; ntfy Pro is only a set of paid plans for the hosted ntfy.sh service. You pay only for your server."
  - q: Is ntfy a good alternative to Pushover?
    a: "Yes, if you want alerts from your scripts, servers and monitoring tools on your phone without buying an app or watching a monthly message cap. ntfy sends with one web request and many tools that support Pushover support ntfy too. Pushover's iPhone app is more polished, while ntfy's iPhone app is basic."
  - q: How do I sign in to self-hosted ntfy the first time?
    a: "Cloudgate's ntfy starts with one admin account: the username is admin and the password is one Cloudgate generates and shows in its console. Sign in at your ntfy web address, and use the same login in the phone app after adding your server's address. Sign-up is off, and visitors without an account can neither read nor send messages."
  - q: Does the ntfy iPhone app work with a self-hosted server?
    a: "Yes. iPhones cannot keep a connection open in the background, so for instant alerts your server sends the public ntfy.sh server only the message's id and a scrambled (hashed) form of the topic address, which wakes the phone; the message itself never leaves your server, and the phone then fetches it from your server. The Android app keeps its own connection to your server and does not use ntfy.sh."
  - q: How do I add more users or access tokens to ntfy?
    a: "With ntfy's own commands in the app's shell: ntfy user add creates a user, ntfy access sets which topics they may read or send to, and ntfy token creates a token for a script. The ntfy web app cannot add users. In Cloudgate, open a shell in the ntfy container from the stack's page."
  - q: How do I back up self-hosted ntfy?
    a: "Back up its one volume (ntfy-data), which holds the user accounts, the recent message cache and attachments, and keep a copy of the NTFY_ADMIN_PASSWORD variable. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies the volume to S3-compatible storage on a schedule, and Restore puts it back."
  - q: Can I switch from Pushover to ntfy?
    a: "Yes, and there is nothing to import, because ntfy does not keep a message history to move. Point your scripts and tools at your ntfy address instead of Pushover's; many, such as Uptime Kuma, Home Assistant, Grafana and Apprise, support both. Then install the ntfy phone app and follow the same topics."
screenshots:
  - src: screenshots/web-app.webp
    alt: "The ntfy web app: a sidebar of subscribed topics with an unread count, and a high-priority notification titled Alert: Spring is coming, with a warning emoji, a sunflower photo attached, a flower tag and buttons to copy the link or open the attachment"
    caption: "The web app shows every topic you follow, with priorities, tags and attachments."
    credit: { text: "ntfy · Apache-2.0 / GPL-2.0", url: "https://github.com/binwiederhier/ntfy/blob/v2.38.3/.github/images/screenshot-web-detail.png" }
  - src: screenshots/send-with-curl.webp
    alt: "A Linux desktop with a terminal sending the message Hi there with one curl command to an ntfy topic, the server's reply, and the desktop notification it produced at the top of the screen"
    caption: "One command sends a message, and the notification appears straight away."
    credit: { text: "ntfy · Apache-2.0 / GPL-2.0", url: "https://github.com/binwiederhier/ntfy/blob/v2.38.3/.github/images/screenshot-curl.png" }
  - src: screenshots/android-topic.webp
    alt: "The ntfy Android app showing one topic with three urgent notifications marked by red priority arrows: An urgent message, ZFS array is degraded with a faulty disk, and Unauthorized access detected"
    caption: "On Android, urgent alerts stand out and can break through Do Not Disturb."
    credit: { text: "ntfy · Apache-2.0 / GPL-2.0", url: "https://github.com/binwiederhier/ntfy/blob/v2.38.3/docs/static/img/priority-detail-overview.png" }
---

ntfy (said "notify") is a free, open-source push notification server: self-hosted ntfy lets any script, server or app send an alert to your phone or computer with one web request, much like Pushover. Every phone, browser or desktop that follows a topic gets what is sent to it.

Each alert can carry a title, a priority, tags and emojis, a photo or file, and buttons that open a link. A small web shop, for example, could get a phone alert when its nightly backup finishes, and an urgent one that breaks through Do Not Disturb when its website goes down.

ntfy has Android and iPhone apps and a web app for any browser, and tools such as Uptime Kuma and Home Assistant can send to it directly. For instant iPhone alerts, your server asks the public ntfy.sh server to wake the phone, sending only a message id and a scrambled topic address; the message stays on your server. Email forwarding and phone calls are not set up.

Cloudgate installs ntfy on a server it provides or one you connect, with a secure web address. It is private from the start: sign-up is off, and nobody can read or send without an account. The smallest server is enough. Sign in with the admin account and the password Cloudgate shows you.
