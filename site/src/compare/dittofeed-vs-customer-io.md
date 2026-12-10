---
app: dittofeed
vs: customer-io
vsUrl: https://customer.io
title: "Dittofeed vs Customer.io: price and features"
description: "Dittofeed vs Customer.io: Dittofeed is free, open source and self-hosted; Customer.io is hosted and priced per profile and email. Compare costs and channels."
lede: "Dittofeed or Customer.io comes down to cost, control and channels: self-hosted Dittofeed is free and open source with no per-profile fee, while Customer.io is a hosted service that charges per active profile and per email. Dittofeed suits developer-led teams that send email, SMS and webhooks from their own product data. Customer.io suits teams that want push, in-app and WhatsApp messages, many team logins and a managed service."
checked: 2026-12
glance:
  - label: Price
    app: "Free to self-host with no limit on users or messages; you pay for the server and your email and SMS services"
    vs: "Flex: free to start, then $0.02 per active profile above 250 and $0.55 per 1,000 emails; Premium from $1,000 a month"
  - label: Hosting
    app: "On your own server; Dittofeed also sells a cloud service from $75 a month"
    vs: "Customer.io's cloud only, in a US or EU (Belgium) data centre"
  - label: Source code
    app: "Open source, MIT; the enterprise edition is closed source and paid"
    vs: "Proprietary"
  - label: Channels
    app: "Email through your provider, SMS through Twilio, and Slack or push through webhooks"
    vs: "Email, SMS, push, in-app, WhatsApp, LINE, Slack and webhooks"
  - label: Journeys and broadcasts
    app: "Drag-and-drop journeys with delays, segment splits and wait-for steps, plus broadcasts"
    vs: "Visual journeys, broadcasts, transactional messages and A/B tests"
  - label: Team logins
    app: "One shared password and one workspace; user accounts and single sign-on are in the paid enterprise edition"
    vs: "Unlimited seats, with single sign-on and two-factor sign-in on every plan"
  - label: Getting data in
    app: "API, SDKs for Node, web and React Native, Segment, or Polytomic"
    vs: "API, SDKs for iOS, Android, React Native, Flutter and Expo, and integrations"
  - label: Import from Customer.io
    app: "No importer; your app sends users and events again through the API or Segment"
    vs: "Not needed"
chooseApp:
  - "You want no per-profile or per-email fee from the messaging tool itself: self-hosted Dittofeed is free at any size."
  - "You want every user profile, event and message log on your own server."
  - "You want an open-source tool under the MIT licence that your developers can read and extend."
  - "Email, SMS and webhooks cover your messages, and you are happy to connect your own sending services such as Amazon SES or Twilio."
  - "You already send events to Segment and can add Dittofeed as a destination."
chooseVs:
  - "You need native push, in-app, WhatsApp or LINE messages; Dittofeed reaches push and Slack only through webhooks and has no in-app messages."
  - "Several people need their own logins with single sign-on; Customer.io includes unlimited seats, while free Dittofeed has one shared password."
  - "You want a managed service with chat support, onboarding help and HIPAA-eligible sending, instead of running servers yourself."
  - "You want data warehouse destinations and mobile SDKs for iOS, Android and Flutter."
  - "Your team is small and your audience is under 250 active profiles, which Customer.io's Flex plan includes at no charge."
moving: "Dittofeed has no Customer.io importer, so you send your people and events to Dittofeed rather than copying campaigns across. Point your app's events and user traits at Dittofeed's API or SDKs, or add Dittofeed as a destination in Segment if you already use it. Connect an email provider such as Amazon SES, SendGrid, Postmark or SMTP in Dittofeed's settings, and Twilio for SMS. Then rebuild your segments, email templates and journeys, and run them alongside Customer.io until the results match. Past message history, push and in-app campaigns, and Customer.io's integrations do not carry over."
faq:
  - q: Is Dittofeed better than Customer.io?
    a: "Dittofeed is better than Customer.io for teams that want a free, open-source tool on their own server with no per-profile fee, and that send email, SMS and webhooks. Customer.io is better for teams that need push, in-app and WhatsApp messages, many team logins and a managed service with support."
  - q: Is Dittofeed free?
    a: "Yes. Self-hosted Dittofeed is free and open source under the MIT licence, with no limit on users or messages, while Customer.io charges per active profile and per email. You still pay your email and SMS providers for what they send. Separate user logins, single sign-on and white-labelling are in its paid enterprise edition. To run Dittofeed you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does Customer.io cost compared with Dittofeed?
    a: "As of December 2026, Customer.io's Flex plan is free to start, then charges $0.02 per active profile above 250 and $0.55 per 1,000 emails, with SMS at carrier rates; Premium starts at $1,000 a month billed yearly. Self-hosted Dittofeed has no licence fee; you pay for the server and your sending services."
  - q: Can I import my Customer.io data into Dittofeed?
    a: "No. Dittofeed has no Customer.io importer. Your app sends users and events to Dittofeed through its API, SDKs or Segment, and you rebuild your segments, templates and journeys in Dittofeed."
  - q: Does Dittofeed send push and in-app messages like Customer.io?
    a: "Not natively. Dittofeed sends email and SMS, and reaches Slack or a push service through webhooks; it has no in-app messages. Customer.io includes push, in-app, WhatsApp, LINE and Slack messages on every plan."
  - q: Can several people sign in to Dittofeed?
    a: "In the free edition, everyone shares one password and one workspace. Separate user accounts with single sign-on and several workspaces are in Dittofeed's paid, closed-source enterprise edition. Customer.io includes unlimited seats and single sign-on."
sources:
  - title: Customer.io pricing
    url: https://customer.io/pricing
  - title: Customer.io Journeys
    url: https://customer.io/journeys
  - title: Customer.io data centers
    url: https://docs.customer.io/accounts-and-workspaces/data-centers/
  - title: Dittofeed pricing
    url: https://www.dittofeed.com/pricing
  - title: Dittofeed introduction
    url: https://docs.dittofeed.com/introduction
  - title: Dittofeed enterprise edition
    url: https://docs.dittofeed.com/deployment/self-hosted/dittofeed-ee
  - title: Dittofeed authentication modes
    url: https://docs.dittofeed.com/deployment/self-hosted/auth-modes
  - title: Dittofeed Segment source
    url: https://docs.dittofeed.com/integrations/sources/segment
  - title: Dittofeed on GitHub
    url: https://github.com/dittofeed/dittofeed
---

### Dittofeed and Customer.io pricing

As of December 2026, Customer.io has three plans, priced in US dollars:

- **Flex**: free to start, then pay as you go. It includes 250 active and 250 stored profiles, then charges $0.02 per active profile (people who trigger events or engage that month) and $0.55 per 1,000 emails, with SMS at carrier rates. Push, in-app and Slack messages are unlimited. There is no contract.
- **Premium**: from $1,000 a month, billed yearly, with custom profile and email pricing, data warehouse destinations, chat and onboarding support. HIPAA-eligible sending is an add-on.
- **Enterprise**: priced by Customer.io's sales team, with priority support and a shared Slack channel.

Self-hosted Dittofeed has no licence fee and no limit on users, profiles or messages. Your costs are the server and the services that deliver the messages, such as Amazon SES for email and Twilio for SMS. Dittofeed also sells a hosted Cloud Pro plan at $75 a month with 10,000 unique users a month, and enterprise licences priced on request.

### Hosting: your own server or Customer.io's cloud

Customer.io is a cloud service. You choose a US or EU data centre (the EU one is in Belgium) when you create your account, and all your workspaces stay there.

Dittofeed runs on a server you choose, so profiles, events and message history stay with you. It needs a medium-size server, because it runs alongside PostgreSQL, ClickHouse and Temporal. You look after updates and backups, where Customer.io does that for you.

### Channels and journeys

Both tools take users and events from your app, group people into segments and message them in automated journeys or one-off broadcasts, for marketing and transactional messages alike.

Dittofeed's journey builder has delays, segment splits, wait-for steps and message steps. Emails are written in MJML, HTML and Liquid with a live preview, or in a low-code editor. Dittofeed decides who gets what and when, and a service you connect delivers it: Amazon SES, SendGrid, Postmark, Resend, Mailchimp Transactional or SMTP for email, Twilio for SMS, and webhooks for Slack or push.

Customer.io sends email, SMS, push, in-app, WhatsApp, LINE, Slack and webhook messages from one visual workflow builder, with A/B tests, transactional messages and journeys started by segments, events, forms, dates or webhooks.

### What Customer.io has that free Dittofeed lacks

- **Native push, in-app and WhatsApp messages.** Dittofeed has no in-app messages and reaches push only through webhooks.
- **Team logins.** Customer.io includes unlimited seats with single sign-on. Free Dittofeed has one shared password and one workspace; user accounts and single sign-on are in its paid enterprise edition.
- **Mobile SDKs.** Customer.io has SDKs for iOS, Android, React Native, Flutter and Expo. Dittofeed has SDKs for Node, web and React Native.
- **A managed service and support.** Customer.io runs the platform and offers chat, onboarding and migration support on its paid plans.
