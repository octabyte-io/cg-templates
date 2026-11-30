---
apps:
  ntfy:
    fit: "Does the same main job: a script, server or monitoring tool sends a notification with one web request, with a title, a priority from 1 to 5, tags, attachments and buttons, and it arrives in the Android and iPhone apps or the web app. Your own server sets the limits, with no monthly message cap. Its iPhone app is more basic than Pushover's, instant iPhone alerts use the public ntfy.sh server as a wake-up relay that sees only a message id, and messages are kept for hours rather than as a history."
    import: no
moving: |
  There is nothing to import, because ntfy keeps no message history to move: you change where your scripts and tools send their alerts. Many tools that send to Pushover can send to ntfy too, such as Uptime Kuma, Home Assistant, Grafana and Apprise, so pick ntfy in their notification settings and enter your ntfy address, a topic name and a login or access token. For your own scripts, replace the call to Pushover's API with one web request to your ntfy address and topic, for example with curl, adding a title or priority if you want one. Then install the ntfy app on your phone, add your server's address, sign in and follow the same topics. Keep Pushover running alongside for a few days until every alert arrives through ntfy.
faq:
  - q: "Do the tools that send to Pushover also work with ntfy?"
    a: "Many do. Uptime Kuma, Home Assistant, Grafana, Healthchecks and Apprise can all send to ntfy, and ntfy lists about 300 libraries and integrations. Anything that can call a web address can send to ntfy, since a notification is one web request."
  - q: "Does ntfy work as well as Pushover on an iPhone?"
    a: "Not quite. ntfy's iPhone app is more basic than its Android app and than Pushover's apps. For instant alerts, your server sends the public ntfy.sh server only the message's id and a hashed form of the topic address to wake the phone, which then fetches the message from your server. On Android, the app keeps its own connection to your server."
  - q: "Does ntfy have a monthly message limit like Pushover?"
    a: "No, not on your own server. Pushover includes 10,000 messages a month and sells extra capacity in blocks; a self-hosted ntfy server has only the limits you set. The paid ntfy Pro plans apply only to the hosted ntfy.sh service."
---

Pushover is a push notification service: scripts, servers and apps send messages through its API, and they arrive in Pushover's apps on phones and desktops. It costs a one-time $4.99 for each platform after a 30-day trial, includes 10,000 messages a month and sells extra capacity in blocks, and Pushover for Teams costs $5 per user each month.

People look for an alternative when they want to stop paying for each platform and each team member, to stop watching a monthly message allowance, or to keep their alerts on a server they control. Self-hosted ntfy sends a notification with one web request, and many tools that support Pushover support ntfy too. Pushover's apps are more polished, especially on iPhone, where ntfy's app is basic and instant alerts rely on the public ntfy.sh server as a relay.
