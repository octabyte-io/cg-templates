---
tagline: A light notification API where each user picks their channels.
category: developer-tools
alternativeTo: [knock, courier, onesignal]
ease: some-setup
easeNote: You create the admin account on first visit, add an app and connect the email, SMS or push providers you use, then call Notifo's API from your app.
license: MIT
goodFor: Developers and small SaaS teams that want one self-hosted API for their product's notifications
features:
  - title: Send through every channel
    text: Reach users by email, SMS, mobile push, web push, messaging apps and webhooks from one API call.
  - title: Add a notification bell
    text: Embed Notifo's web plugin in your app to show in-app notifications and let users manage their subscriptions.
  - title: Let users choose
    text: Users subscribe to topics, such as one project or task, and pick which channels they get each kind of notification on.
  - title: Avoid duplicate messages
    text: When someone has already seen a notification in your app, Notifo can skip sending it again by email or SMS.
  - title: Design email templates
    text: Write email templates in MJML with placeholders and see a live preview as you type.
  - title: See what was delivered
    text: Track whether each notification was delivered, seen or confirmed, with retries and a log of problems.
switching:
  gain:
    - No fee per message or per user; you pay your own email, SMS and push providers directly
    - Your users' details and notification history stay on your server
    - Open source under the MIT licence
  different:
    - The last release, 1.3.0, came out in November 2022 and is still labelled Beta
    - No visual workflow builder; templates are written as text or MJML
    - You bring and set up your own email, SMS and push providers
    - A small project with a small community and short documentation
faq:
  - q: Is Notifo free?
    a: Yes, Notifo is free and open source under the MIT licence, with no paid self-hosted edition. You pay only for your server and for the email, SMS or push providers you connect.
  - q: Is Notifo still maintained?
    a: Partly. Notifo's last release, 1.3.0, came out in November 2022 and is still labelled Beta, and its makers say some channels such as mobile push and email were not yet used in production then. The code has had new commits since, but no newer release, so test it well before you rely on it.
  - q: Is Notifo a good alternative to Knock or Courier?
    a: Yes, for a developer who wants one simple, self-hosted API for product notifications without paying per message. Notifo has no visual workflow builder like Knock or Courier, and its last release is from 2022.
  - q: Which channels can Notifo send notifications through?
    a: Notifo 1.3.0 sends by email, SMS, mobile push, web push, messaging apps and webhooks, and shows in-app notifications through its web plugin. Each channel uses a provider you connect, such as your own email server.
  - q: How do I sign in to Notifo the first time?
    a: Open Notifo's web address and you are taken to a setup page where you create the admin account with an email and password. Do this right after setup, because the first account made there becomes the admin.
  - q: Do I need my own email or SMS provider for Notifo?
    a: Yes. Notifo decides who gets which notification and when, but the sending goes through providers you add, such as an SMTP email server for email or an SMS service, and Firebase for mobile push.
  - q: How do I back up self-hosted Notifo?
    a: "Back up Notifo's MongoDB volume (notifo-mongo-data), which holds your apps, users, templates and notification history, its media volume (notifo-assets) and its web push key volume (notifo-vapid), and keep a copy of the MONGO_PASSWORD variable. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/notification-templates.webp
    alt: "The Notifo Templates screen, with a list of notification templates by code such as ContentCreatedEventV2 with send, edit and delete buttons, and a New Template form with subject, body and image fields for each language"
    caption: "Notification templates, written once for each language."
    credit: { text: "Screenshot: Notifo project (MIT)", url: "https://github.com/notifo-io/notifo/blob/1.3.0/media/Screenshot_Templates.png" }
  - src: screenshots/email-template-editor.webp
    alt: "The Notifo email template editor with MJML code on the left and a live preview of a Your Notifications email on the right, with HTML and Text tabs and a subject line"
    caption: "Editing an email template with a live preview."
    credit: { text: "Screenshot: Notifo project (MIT)", url: "https://github.com/notifo-io/notifo/blob/1.3.0/media/Screenshot_Emails.png" }
  - src: screenshots/media-library.webp
    alt: "The Notifo media library with a drop zone for uploading files and a grid of icon images used in notifications"
    caption: "The media library for images used in notifications."
    credit: { text: "Screenshot: Notifo project (MIT)", url: "https://github.com/notifo-io/notifo/blob/1.3.0/media/Screenshot_Media.png" }
  - src: screenshots/delivery-log.webp
    alt: "The Notifo log screen listing messages such as Event has no subscriber and Template has no subject, with counts and first and last seen times"
    caption: "The log shows why a notification was not sent."
    credit: { text: "Screenshot: Notifo project (MIT)", url: "https://github.com/notifo-io/notifo/blob/1.3.0/media/Screenshot_Log.png" }
---

Notifo is a free, open-source, self-hosted notification service: your app sends one request to its API, and Notifo delivers the notification by email, SMS, mobile push, web push, messaging apps or webhooks, a self-hosted alternative to Knock, Courier and OneSignal. It was built by the makers of Squidex for their own product.

Users subscribe to topics, such as one project or task, and choose which channels they want. Notifo keeps track of what was delivered, seen or confirmed, retries failed sends, and can skip an email when someone already saw the notification in your app. A small software company, for example, could tell customers about a finished export with an in-app bell and an email, without paying a notification service for every message.

You manage apps, users, templates and media in Notifo's web dashboard, and add the in-app bell to your website with its web plugin. Sending uses providers you connect, such as your email server. Be aware that the last release, 1.3.0, is from November 2022 and is still labelled Beta. Another self-hosted option is [Novu](/templates/novu/), compared on the [Knock alternatives page](/alternatives/knock/).

Cloudgate installs Notifo and its database on a server Cloudgate provides or one you connect, and gives it a secure web address. The first person to open it creates the admin account.
