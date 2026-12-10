---
app: novu
vs: knock
vsUrl: https://knock.app
title: "Novu vs Knock: price, features and hosting"
description: "Novu vs Knock: Novu is open source and runs on your own server with no per-message fee; Knock is a cloud service priced by the messages it sends."
lede: "Novu or Knock comes down to hosting and cost: Novu's Community edition is free, MIT-licensed and runs on your own server with no per-message fee, while Knock is a cloud service that charges by messages sent above its free 10,000 a month. Novu suits developers who want notifications on their own servers. Knock suits teams that want a managed service, a whole team in the dashboard, translations and mobile SDKs."
checked: 2026-12
glance:
  - label: Price
    app: "Community edition is free with no per-message fee; you pay for the server and your providers"
    vs: "Free up to 10,000 messages a month; Starter $250 a month for 50,000, then $0.005 each; Enterprise by quote"
  - label: Hosting
    app: "On your own server; Novu also sells a cloud service and an Enterprise edition"
    vs: "Knock's cloud only, in a US or an EU region"
  - label: Source code
    app: "Open core: MIT for the Community edition, enterprise code under a proprietary licence"
    vs: "Proprietary"
  - label: Workflows
    app: "Steps, branches, conditions and digests, built in the dashboard or in code"
    vs: "Steps with delay, batch, branch, throttle, fetch and wait for event, in the dashboard or in code"
  - label: In-app components
    app: "Real-time Inbox and preferences for React, plus a JavaScript SDK"
    vs: "Feeds and guides for React, JavaScript, Angular, React Native, iOS, Android and Flutter"
  - label: Team and sign-in
    app: "One dashboard user per install, email and password only"
    vs: "Unlimited team members and Google sign-in on every plan; SAML and custom roles on Enterprise"
  - label: Translations
    app: "Not in the Community edition"
    vs: "Enterprise plan only"
  - label: Import from Knock
    app: "No importer; you rebuild workflows in Novu"
    vs: "Not needed"
chooseApp:
  - "You want no per-message fee: Novu's Community edition costs nothing to run beyond your server and the providers you connect."
  - "You want notification data and subscriber details on your own server, not a vendor's cloud."
  - "You need the core of Knock, namely workflows, digests, an in-app inbox and user preferences, for a React or JavaScript app."
  - "You want open source code under the MIT licence that you can read and change."
chooseVs:
  - "Several people need the dashboard: Knock allows unlimited team members on every plan, while self-hosted Novu allows one."
  - "You build mobile apps: Knock has components and SDKs for React Native, iOS, Android and Flutter, and Novu's are for React and JavaScript."
  - "You want a managed service with a 99.9% uptime SLA instead of running a server, MongoDB and Redis yourself."
  - "You need email delivery and open tracking, Google sign-in or several environments, which self-hosted Novu leaves out."
  - "You need translations, SAML single sign-on, custom roles or a HIPAA BAA, which Knock offers on its Enterprise plan."
moving: "There is no importer from Knock, so you rebuild your setup in Novu. Create the first account at the dashboard's sign-up page, then connect the providers you used with Knock, such as Amazon SES, SendGrid, Twilio or Firebase Cloud Messaging, under Integrations. Rebuild each Knock workflow with its channel steps, conditions and digests, in the dashboard or in code with Novu's framework SDK. Add your users as Novu subscribers through the API, swap Knock's feed component for Novu's Inbox component, and point your app's trigger calls at Novu's API. Run both side by side before you switch Knock off; message history and Knock's preference settings stay in Knock."
faq:
  - q: Is Novu better than Knock?
    a: "Novu is better than Knock for developers who want free, self-hosted notification workflows and an in-app inbox with no per-message fee. Knock is better for teams that want a managed service, many dashboard users, translations and components for mobile apps."
  - q: Is Novu free?
    a: "Yes. Novu's self-hosted Community edition is free and open source under the MIT licence, with no per-message fee, while Knock is free only up to 10,000 messages a month. You still pay the email, SMS and push providers Novu sends through. To run Novu you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does Knock cost compared with Novu?
    a: "As of December 2026, Knock is free for up to 10,000 messages a month, Starter costs $250 a month for 50,000 messages and then $0.005 per message, and Enterprise is priced by Knock's sales team. Novu's self-hosted Community edition has no licence or message fee; you pay only for the server and your providers."
  - q: Can I self-host Knock?
    a: "No. Knock is a cloud service that hosts each account in a US or an EU region, and its docs describe no self-hosted edition. Novu's Community edition runs on your own server."
  - q: Can I import my Knock data into Novu?
    a: "No. Novu has no importer for Knock, so you rebuild your Knock workflows in Novu's dashboard or code, add your users as Novu subscribers through its API and replace Knock's feed component with Novu's Inbox. Message history stays in Knock."
  - q: What does self-hosted Novu leave out compared with Knock?
    a: "Self-hosted Novu allows one dashboard user, signs in with email and password only, has two environments and has no workflow translations or email delivery and open tracking. Knock includes unlimited team members, Google sign-in and unlimited environments on every plan, and keeps translations for Enterprise."
sources:
  - title: Knock pricing
    url: https://knock.app/pricing
  - title: Knock documentation
    url: https://docs.knock.app/
  - title: Knock data residency
    url: https://docs.knock.app/manage-your-account/data-residency
  - title: Novu self-hosted and Novu Cloud compared
    url: https://docs.novu.co/community/self-hosted-and-novu-cloud
  - title: Novu pricing
    url: https://novu.co/pricing
  - title: Novu README (v3.21.0)
    url: https://github.com/novuhq/novu/blob/v3.21.0/README.md
  - title: Novu licence (MIT)
    url: https://github.com/novuhq/novu/blob/v3.21.0/LICENSE-MIT
  - title: Deploy Novu with Docker
    url: https://docs.novu.co/community/self-hosting-novu/deploy-with-docker
---

### Novu and Knock pricing

As of December 2026, Knock has three plans, billed by messages sent. Knock counts one message as one message to one user on one channel, so an in-app note plus an email is two.

- **Free**: $0 a month for up to 10,000 messages a month, with unlimited team members and environments.
- **Starter**: $250 a month with 50,000 messages, then $0.005 per message, billed monthly. It adds removal of Knock's branding and email support.
- **Enterprise**: priced by Knock's sales team on annual agreements, with SAML single sign-on, custom roles, translations, audit logs and a HIPAA BAA.

Novu's self-hosted Community edition has no licence fee and no message fee. Your costs are the server and the email, SMS and push providers you connect. Novu also sells Novu Cloud, from a free plan with 10,000 workflow runs a month to Pro at $30 and Team at $250 a month, and an Enterprise edition that can run on your own infrastructure.

### Hosting: your own server or Knock's cloud

Knock is a cloud service. Each account lives in one region, US East (Ohio) or the EU (Frankfurt), and Knock runs the service with a 99.9% uptime SLA on its Free and Starter plans.

Novu's Community edition runs on a server you choose, so subscriber details and notification content stay with you. The trade-off is the work: Novu runs four services plus MongoDB and Redis, and you look after updates and backups yourself.

### Workflows, digests and channels

Both tools follow the same model: your app makes one API call and a workflow sends the message by in-app feed, email, SMS, push or chat. Neither sends the email or text itself; each routes it to a provider you connect, such as SMTP, Amazon SES, SendGrid, Postmark, Twilio, Firebase Cloud Messaging, Apple push, Slack or Microsoft Teams.

Novu workflows have steps, branches, conditions and a digest step that bundles many events into one message, built in the dashboard or in code. It also has a block-based email editor. Knock's workflows add steps such as delay, batch, branch, throttle, fetch, experiment and wait for event.

### In-app inbox and SDKs

Novu has a ready-made, real-time Inbox with a bell and a preferences panel for React, and a JavaScript SDK for other front ends. Its components for React Native, Vue and Angular are not out yet, and the self-hosted inbox keeps a small Novu branding line.

Knock has feed components for React, JavaScript and Angular, and components and SDKs for React Native, Expo, iOS, Android and Flutter, plus in-app guides. Its preference centres can be hosted by Knock or built by you.

### What Knock has that self-hosted Novu lacks

- **A whole team in the dashboard.** Self-hosted Novu allows one team member per install; Knock allows unlimited team members.
- **Sign-in options.** Knock has Google sign-in on every plan and SAML on Enterprise. Self-hosted Novu has email and password only, with no MFA, roles or single sign-on.
- **Environments.** Knock has unlimited environments; self-hosted Novu has Development and Production.
- **Email tracking.** Self-hosted Novu does not record email delivery and open events.
- **Translations.** Neither the Novu Community edition nor Knock's Free and Starter plans include them; Knock has them on Enterprise.
