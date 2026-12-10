---
tagline: Self-hosted customer journeys, broadcasts and app messages.
category: customers-sales
alternativeTo: [customer-io]
ease: some-setup
easeNote: You sign in with the password Cloudgate generates, then connect an email sending service such as Amazon SES, SendGrid or SMTP, and send your users and their events from your app.
license: MIT
goodFor: Software companies that send onboarding, lifecycle and transactional messages from their own product data
features:
  - title: Draw automated journeys
    text: Build flows on a canvas with delays, segment splits, "wait for" steps and messages, such as a welcome email followed by an upgrade nudge two weeks later.
  - title: Group users into segments
    text: Combine user traits and events with AND and OR rules, such as everyone still on the first onboarding step.
  - title: Send broadcasts
    text: Send one-off messages such as product updates and newsletters to a segment.
  - title: Write emails in code or without it
    text: Use MJML, HTML and Liquid variables with a live preview, or the low-code editor with a formatting toolbar.
  - title: Reach people by email, SMS and webhooks
    text: Send email through Amazon SES, SendGrid, Postmark, Resend, Mailchimp Transactional or any SMTP server, SMS through Twilio, and Slack messages or push through webhooks.
  - title: Feed it from your app or Segment
    text: Send users and events through the API and SDKs for Node, web and React Native, or from Segment, and send data on to Segment or HubSpot.
  - title: Let people choose what they receive
    text: Subscription groups and a hosted page let each person manage their subscriptions or unsubscribe.
  - title: See what was sent
    text: A deliveries log and an analysis dashboard show the messages each journey and broadcast sent.
switching:
  gain:
    - No price per contact or per message from Dittofeed itself
    - Your users, events and message history stay on your own server
    - Open source under the MIT licence, with an API and SDKs for your developers
    - Marketing and transactional messages from one tool
  different:
    - You connect and pay for your own email and SMS sending services
    - One shared password and one workspace; separate user logins, single sign-on and white-labeling are in Dittofeed's paid enterprise edition
    - No in-app messages, and no ready-made importer from Customer.io, Braze or Iterable
    - Needs a medium-size server, and the project is still before version 1.0
faq:
  - q: Is Dittofeed free?
    a: Yes, self-hosted Dittofeed is free and open source under the MIT licence, with no limit on users or messages. You pay for your server and your sending services. Separate user logins with single sign-on, several workspaces, embedded components and white-labeling are in Dittofeed's paid, closed-source enterprise edition, not in this template.
  - q: Is Dittofeed a good alternative to Customer.io?
    a: Yes, if your team can send its users and events from your own app. Dittofeed covers Customer.io's core jobs, with segments, automated journeys, broadcasts, email and SMS, but it has no in-app messages and you connect your own sending services.
  - q: Does Dittofeed send emails itself?
    a: No. Dittofeed decides who gets which message and when, and a service you connect delivers it, such as Amazon SES, SendGrid, Postmark, Resend or any SMTP server for email, and Twilio for SMS. Nothing is sent until you connect one in Dittofeed's settings.
  - q: How do I sign in to Dittofeed the first time?
    a: "Open your app's address and enter the password Cloudgate generated, shown as PASSWORD on the stack's [Variables tab](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file). There is no username or admin account: everyone who signs in shares that password and one workspace, called Default."
  - q: Can I import my data from Customer.io?
    a: No, Dittofeed has no importer for Customer.io, Braze or Iterable. Your app sends users and events through Dittofeed's API and SDKs or from Segment, and you rebuild your segments, journeys and templates in Dittofeed.
  - q: What server size do I need for Dittofeed?
    a: A medium server with 2 GB of memory, because Dittofeed runs with three helpers, PostgreSQL, ClickHouse and Temporal. Together they use about 950 MB when idle, and Cloudgate sets them all up for you.
  - q: How do I back up self-hosted Dittofeed?
    a: "Back up Dittofeed's PostgreSQL volume (dittofeed-db-data), which holds your workspace, segments, journeys and templates, and its ClickHouse volume (dittofeed-clickhouse-data), which holds users, events and message history, and keep a copy of the PASSWORD, SECRET_KEY, DATABASE_PASSWORD and CLICKHOUSE_PASSWORD variables. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/journey-builder.webp
    alt: "The Dittofeed journey builder: a sidebar with Analysis, Journeys, Message Templates, Broadcasts, Users, Segments, User Properties, Subscription Groups and Events, a palette of Delay, Segment Split, Message and Wait For steps, and a flow from the entry segment New Users to a Welcome Email, a wait for Paid Users that times out after two weeks into a '10 Reasons To Upgrade' email, then Exit"
    caption: "An onboarding journey: a welcome email, then an upgrade email if the user hasn't paid after two weeks."
    credit: { text: "Dittofeed · MIT", url: https://github.com/dittofeed/dittofeed/blob/v0.23.0/packages/docs/images/journeys_github.png }
  - src: screenshots/email-template-editor.webp
    alt: "The Dittofeed code editor for a 'Welcome Email' template, with sample user properties in JSON on the left, To, From and Subject fields using Liquid variables, MJML code, and a rendered dark email preview headed '10x Your Speed' with a 'Create Endpoint' button"
    caption: "Writing an email in MJML and Liquid, with a live preview."
    credit: { text: "Dittofeed · MIT", url: https://github.com/dittofeed/dittofeed/blob/v0.23.0/packages/docs/images/templates_github.png }
  - src: screenshots/low-code-email-editor.webp
    alt: "The Dittofeed low-code email editor with a toolbar for font, bold, italic and links, a greeting that uses the variable user.name with the default 'there', Publish, Revert and Send Test Message buttons, and a live preview ending in an unsubscribe link"
    caption: "The low-code email editor, for writing emails without code."
    credit: { text: "Dittofeed · MIT", url: https://github.com/dittofeed/dittofeed/blob/v0.23.0/packages/docs/images/low-code-template-formatting.png }
  - src: screenshots/segment-builder.webp
    alt: "The Dittofeed segment editor for 'Onboarding Users', matching any of two user trait conditions: status equals onboarding_step1, or status equals onboarding_step2"
    caption: "A segment of users who are still on the first two onboarding steps."
    credit: { text: "Dittofeed · MIT", url: https://github.com/dittofeed/dittofeed/blob/v0.23.0/packages/docs/images/onboarding-segment.png }
---

Self-hosted Dittofeed is an open-source customer engagement platform and an alternative to Customer.io: it sends automated emails, text messages and webhooks to your users, based on who they are and what they do in your product. You build segments from user traits and events, draw journeys on a canvas, and send one-off broadcasts, with marketing and transactional messages in one tool.

It suits software companies and small growth teams. An online booking app, for example, could welcome each new sign-up by email, wait two weeks, and send an upgrade email only to people who haven't started paying, while sending appointment reminders by SMS from the same place.

Your app sends users and events through Dittofeed's API and SDKs for Node, web and React Native, or from Segment. Dittofeed delivers through a service you connect, such as Amazon SES, SendGrid, Postmark, Resend or SMTP for email and Twilio for SMS. The free edition has one shared password and one workspace; separate user logins and white-labeling are in its paid enterprise edition.

Cloudgate installs Dittofeed on a server Cloudgate provides or one you connect, with the databases it needs, and gives it a secure web address. Sign in with the generated password, then connect your sending service.
