---
app: notifo
vs: knock
vsUrl: https://knock.app
title: "Notifo vs Knock: price, features and hosting"
description: "Notifo vs Knock: Notifo is free, MIT-licensed and self-hosted with no message fee; Knock is a cloud service priced by messages. Compare features and upkeep."
lede: "Notifo or Knock comes down to cost against upkeep: Notifo is free, MIT-licensed and runs on your own server with no per-message fee, while Knock is a cloud service that charges by messages sent above its free 10,000 a month. Notifo suits developers who want a light, self-hosted notification API and can accept a project whose last release, 1.3.0, dates from November 2022 and is labelled Beta. Knock suits teams that want an actively developed managed service."
checked: 2026-12
glance:
  - label: Price
    app: "Free with no per-message fee; you pay for the server and your email, SMS and push providers"
    vs: "Free up to 10,000 messages a month; Starter $250 a month for 50,000, then $0.005 each; Enterprise by quote"
  - label: Hosting
    app: "On your own server, as one app and a MongoDB database"
    vs: "Knock's cloud only, in a US or an EU region"
  - label: Source code
    app: "Open source, MIT, with no paid edition"
    vs: "Proprietary"
  - label: Releases
    app: "Last release 1.3.0 in November 2022, labelled Beta; newer work on its main branch is unreleased"
    vs: "A managed service Knock updates for you"
  - label: Workflows
    app: "Topic subscriptions, templates, delays and seen tracking; no visual workflow builder"
    vs: "Steps with delay, batch, branch, throttle, fetch and wait for event, in the dashboard or in code"
  - label: Channels
    app: "Email, SMS, mobile push through Firebase, web push, Telegram, WhatsApp, webhooks and an in-app bell"
    vs: "In-app feed, email, SMS, push and chat apps such as Slack and Microsoft Teams"
  - label: In-app components
    app: "A JavaScript web plugin with a notification bell and subscription settings"
    vs: "Feeds and guides for React, JavaScript, Angular, React Native, iOS, Android and Flutter"
  - label: Import from Knock
    app: "No importer; you rebuild templates and subscriptions in Notifo"
    vs: "Not needed"
chooseApp:
  - "You want no per-message fee: Notifo costs nothing beyond your server and the providers you connect."
  - "You want users' details and notification history on your own server, not a vendor's cloud."
  - "You want a small setup: one app and a MongoDB database, with Redis only if you run more than one copy."
  - "You want topic subscriptions and a notification that, once seen in your app, is not sent again by email or SMS."
  - "You want MIT-licensed code with no paid edition and no features held back."
chooseVs:
  - "You need software that is actively released: Notifo's last release is from November 2022 and still labelled Beta."
  - "You want a visual workflow builder with batching, branching and throttling, which Notifo does not have."
  - "You build mobile apps: Knock has components and SDKs for React Native, iOS, Android and Flutter, and Notifo's in-app plugin is for websites."
  - "You want a managed service with a 99.9% uptime SLA and email support instead of running a server and MongoDB yourself."
  - "You need SAML single sign-on, custom roles or a HIPAA BAA, which Knock offers on its Enterprise plan."
moving: "There is no importer from Knock, so you rebuild your setup in Notifo. Open your Notifo address and create the admin account on the setup page, then create an app and add the providers you used with Knock under Integrations, such as SMTP or Amazon SES for email, Twilio for SMS and Firebase for mobile push. Recreate your Knock templates as Notifo templates, with MJML for email. Add your users and the topics they subscribe to through Notifo's API, point your backend's calls at Notifo with the app's API key, and swap Knock's feed component for Notifo's web plugin. Knock workflows with batching, branching or throttling have no direct match in Notifo. Run both side by side before you switch Knock off; message history and users' preference settings stay in Knock."
faq:
  - q: Is Notifo better than Knock?
    a: "Notifo is better than Knock for developers who want a free, self-hosted notification API with no per-message fee and can live with a project whose last release, 1.3.0, came out in November 2022. Knock is better for teams that want an actively developed managed service, a workflow builder and mobile SDKs."
  - q: Is Notifo free?
    a: "Yes. Notifo is free and open source under the MIT licence, with no paid edition and no per-message fee, while Knock is free only up to 10,000 messages a month. You still pay the email, SMS and push providers Notifo sends through. To run Notifo you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: Is Notifo still maintained?
    a: "Partly. Notifo's last release, 1.3.0, came out in November 2022 and is labelled Beta, and its README said mobile push and email were not yet used in production. Work on its main branch resumed in 2026, but no newer release had been published in December 2026. Knock is a managed service its makers keep updating."
  - q: How much does Knock cost compared with Notifo?
    a: "As of December 2026, Knock is free for up to 10,000 messages a month, Starter costs $250 a month for 50,000 messages and then $0.005 per message, and Enterprise is priced by Knock's sales team. Notifo has no licence or message fee; you pay only for the server and your providers."
  - q: Can I import my Knock data into Notifo?
    a: "No. Notifo has no importer for Knock, so you recreate your Knock templates in Notifo, add your users and their topic subscriptions through Notifo's API and replace Knock's feed with Notifo's web plugin. Message history stays in Knock."
  - q: Can I self-host Knock?
    a: "No. Knock is a cloud service that hosts each account in a US or an EU region, and its docs describe no self-hosted edition. Notifo runs on your own server."
sources:
  - title: Knock pricing
    url: https://knock.app/pricing
  - title: Knock documentation
    url: https://docs.knock.app/
  - title: Knock data residency
    url: https://docs.knock.app/manage-your-account/data-residency
  - title: Notifo README (1.3.0)
    url: https://github.com/notifo-io/notifo/blob/1.3.0/README.md
  - title: Notifo licence (MIT)
    url: https://github.com/notifo-io/notifo/blob/1.3.0/LICENSE
  - title: Notifo releases
    url: https://github.com/notifo-io/notifo/releases
  - title: Notifo installation
    url: https://github.com/notifo-io/notifo/wiki/Installation
---

### Notifo and Knock pricing

As of December 2026, Knock has three plans, billed by messages sent. Knock counts one message as one message to one user on one channel, so an in-app note plus an email is two.

- **Free**: $0 a month for up to 10,000 messages a month, with unlimited team members.
- **Starter**: $250 a month with 50,000 messages, then $0.005 per message, billed monthly. It adds removal of Knock's branding and email support.
- **Enterprise**: priced by Knock's sales team, with SAML single sign-on, custom roles, translations and a HIPAA BAA.

Notifo has no licence fee, no message fee and no paid edition. Your costs are the server and the email, SMS and push providers you connect. Its makers also run a hosted version at app.notifo.io, with no published prices.

### Hosting: your own server or Knock's cloud

Knock is a cloud service. Each account lives in one region, in the US or the EU, with a 99.9% uptime SLA on its Free and Starter plans.

Notifo runs on a server you choose, so user details and notification history stay with you. It is light: one app and a MongoDB database, with Redis only when you run more than one copy. You look after updates and backups yourself.

### Release status

This is the biggest difference. Notifo's last release, 1.3.0, came out in November 2022, and its README then still called it Beta, adding that mobile push and email were not yet used in production. Commits on its main branch resumed in 2026, but no newer release or image had been published when we checked in December 2026. Its community and documentation are small.

Knock is a commercial service its makers run and update, with support by email on Starter and by Slack on Enterprise. If your product depends on notifications, test Notifo well before you rely on it.

### Workflows, channels and templates

Both tools follow the same model: your app makes one API call, and the service decides who gets the notification and sends it through providers you connect. Neither sends email or texts itself.

Notifo matches events to topic subscriptions, such as one project or task, and lets each user pick channels per subscription. It delivers by email, SMS, mobile push through Firebase, web push, Telegram, WhatsApp and webhooks, with retries and tracking of what was delivered, seen or confirmed. A notification seen in your app need not be sent again by email. Email templates are written in MJML with a live preview, and templates can have a version for each language.

Knock's workflows are built from steps such as delay, batch, branch, throttle, fetch and wait for event, in its dashboard or in code, and also reach chat apps such as Slack and Microsoft Teams. Notifo has no visual workflow builder.

### In-app notifications and SDKs

Notifo has a JavaScript web plugin that adds a notification bell and subscription settings to your website, plus .NET and JavaScript SDKs for the API. It has no mobile SDKs; phones get push through Firebase.

Knock has feed components for React, JavaScript and Angular, components and SDKs for React Native, Expo, iOS, Android and Flutter, and in-app guides. Another self-hosted option with a React inbox and a workflow builder is [Novu](../../templates/novu/), compared in [Novu vs Knock](../novu-vs-knock/).
