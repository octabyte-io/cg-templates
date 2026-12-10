---
tagline: Send your app's email, SMS, push and in-app alerts from one place.
category: developer-tools
alternativeTo: [knock, courier, onesignal]
ease: some-setup
easeNote: You create the first account, then connect an email, SMS, push or chat provider under Integrations; the in-app inbox works straight away.
license: MIT
goodFor: Development teams that want one API and an in-app inbox for their product's notifications
features:
  - title: Send every notification from one API
    text: Your app makes one call, and Novu delivers the message by in-app inbox, email, SMS, push or chat.
  - title: Build workflows in the dashboard or in code
    text: Chain steps, add branches and set conditions for each channel, without changing your app for every tweak.
  - title: Add an in-app inbox to your product
    text: Drop a ready-made, real-time notification inbox with a bell into a React app, or build your own on Novu's JavaScript SDK.
  - title: Let users choose what they get
    text: A ready-made preferences panel lets each user pick which notifications and channels they want.
  - title: Bundle many events into one message
    text: Digests collect a burst of events, such as ten new comments, into a single email or alert.
  - title: Design emails without HTML
    text: A block editor and an HTML editor, with shared layouts, for the emails your app sends.
  - title: Use the providers you already pay for
    text: Connect SMTP, Amazon SES, SendGrid, Resend, Twilio, Firebase, Slack, Microsoft Teams and many more.
  - title: See what was sent
    text: The activity feed shows every workflow run, who it went to and what happened at each step.
switching:
  gain:
    - No per-message fee to Novu; you pay only your server and your providers
    - Notification data and subscriber details stay on your server
    - The core is open source under the MIT licence
    - Swap email, SMS or push providers without changing your app's code
  different:
    - The free self-hosted edition allows one dashboard user per install
    - No MFA, roles, single sign-on or workflow translations in the free edition
    - No email delivery or open tracking in the activity feed when self-hosted
    - Nothing moves across from Knock or Courier; you rebuild your workflows in Novu
faq:
  - q: Is Novu free?
    a: Yes, the self-hosted community edition of Novu is free and open source under the MIT licence. Novu is open core, so some features, such as more than one team member, MFA, roles, single sign-on and translations, are only in its paid cloud or enterprise editions. You still pay your own email, SMS and push providers.
  - q: Is Novu a good alternative to Knock or Courier?
    a: Yes, for the core job. Like Knock and Courier, Novu gives you one API, workflows, an in-app inbox and user preferences for product notifications, but it runs on your own server with no per-message fee. The free self-hosted edition is limited to one dashboard user and leaves out MFA, roles, single sign-on, translations and email delivery tracking.
  - q: What is missing from self-hosted Novu?
    a: "The free self-hosted edition allows one team member, signs in with email and password only (no MFA, roles, single sign-on or Google and GitHub sign-in), has two environments (Development and Production), and leaves out workflow translations, email delivery and open tracking, inbox snooze and removing Novu's branding. Novu offers those in its cloud and a paid enterprise edition."
  - q: How do I sign in to Novu the first time?
    a: "There is no default login. Open the dashboard's address followed by /auth/sign-up, create the first account with your name, email and password, then name your organization. Anyone who can reach the dashboard can sign up until you set DISABLE_USER_REGISTRATION to true on the stack's Variables tab, so do that once your account exists."
  - q: Does Novu send emails and text messages itself?
    a: No, Novu sends through the providers you connect under Integrations, such as SMTP, Amazon SES, SendGrid, Resend or Twilio for SMS, and Firebase or Apple's push service for phones. The in-app inbox works without any provider.
  - q: What server size do I need for Novu?
    a: Novu runs four parts plus a MongoDB database and Redis, and they use about 1.2 GB of memory when idle, so Cloudgate asks for a large server with 4 GB. For heavy sending on one server, Novu's own guide suggests 4 CPU cores and 8 GB of memory.
  - q: How do I back up self-hosted Novu?
    a: "Back up the MongoDB volume (novu-mongo-data), which holds your workflows, subscribers, integrations and activity, and the Redis volume (novu-redis-data), which holds working data, and keep a copy of the JWT_SECRET, NOVU_SECRET_KEY, STORE_ENCRYPTION_KEY and MONGO_PASSWORD variables. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/workflows.webp
    alt: "The Novu dashboard's Workflows list for a made-up bakery: six workflows such as Order confirmed, Invoice paid and Password reset, each with its status, channel icons, tags and last-triggered time"
    caption: "Workflows: every notification your app sends, with its channels and status."
  - src: screenshots/activity-feed.webp
    alt: "The Novu Activity Feed listing recent workflow runs and their subscribers, with one run open showing it completed, the in-app message sent and the chat step skipped because the subscriber has no chat channel"
    caption: "The activity feed shows each run and what happened at every step."
  - src: screenshots/subscribers.webp
    alt: "The Novu Subscribers list with six made-up customers, their subscriber IDs, email addresses and created and updated times, and an Add subscriber button"
    caption: "Subscribers: the people your app sends notifications to."
---

Self-hosted Novu is open-source notification infrastructure: one API and dashboard that send your product's notifications by email, SMS, push, chat and an in-app inbox, in place of hosted services such as Knock, Courier or OneSignal. Your developers trigger a workflow from the app, and Novu sends each step to the right channel, the way you set it up.

It comes with a ready-made, real-time inbox and bell for React apps, a panel where users choose which notifications they want, digests that turn many events into one message, and an email editor that needs no HTML. A small team running an online booking app, for example, could send a confirmation email, an in-app note and a text reminder the day before, all from one workflow, and see in the activity feed what reached each customer.

Novu does not deliver messages itself: it uses the providers you connect, such as SMTP, Amazon SES, SendGrid, Twilio, Firebase or Slack. The free community edition is MIT-licensed; some features, including more than one team member and single sign-on, are paid.

Cloudgate installs Novu on your server with its database and gives the dashboard, the API and the live inbox connection their own secure web addresses. There is no default login: the first person to open the sign-up page creates the first account.
