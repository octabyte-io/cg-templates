---
app: plunk
vs: resend
vsUrl: https://resend.com
title: "Plunk vs Resend: price, features, hosting"
description: "Plunk vs Resend: Plunk is a free, open-source email platform you host on Amazon SES; Resend is a hosted email API priced by plan. Compare price and features."
lede: "Plunk or Resend comes down to who runs the sending: Plunk is a free, open-source email platform on your own server that sends through your own Amazon SES account, while Resend is a hosted email API with monthly plans. Plunk suits SaaS teams that use AWS and want app emails, campaigns and event-triggered workflows in one app, paying Amazon per email. Resend suits teams that want a managed service with no AWS setup, SMTP and support."
checked: 2026-12
glance:
  - label: Price
    app: "Free to self-host; Amazon SES charges about $0.10 per 1,000 emails, plus your server"
    vs: "Free for 3,000 emails a month (100 a day); Pro from $20 a month for 50,000; Scale from $90"
  - label: Hosting
    app: "On your own server, sending through your AWS account; Plunk also sells a cloud at €0.001 per email"
    vs: "Resend's hosted service"
  - label: Source code
    app: "Open source, AGPL-3.0"
    vs: "Proprietary"
  - label: Sending
    app: "REST API with templates and variables; SMTP relay not in this setup"
    vs: "REST API, SMTP and quickstarts for Node.js, Python, Ruby, PHP, Go, Rust, Java, .NET and more"
  - label: Campaigns and workflows
    app: "Campaigns to contacts or segments and event-triggered workflows, no charge per contact"
    vs: "Broadcasts priced by contacts, from $40 a month for 5,000; 10,000 automation runs a month included"
  - label: Receiving email
    app: "Inbound email on your domain, after a one-time SES receiving setup in AWS"
    vs: "Inbound email on your domain, passed to your app by webhook"
  - label: Setup
    app: "An AWS account, SES access keys and SES production access"
    vs: "Sign up, verify your domain and create an API key"
  - label: Maturity
    app: "Pre-1.0 releases that change often"
    vs: "Established hosted service with ticket support"
chooseApp:
  - "You want to pay Amazon per email, about $0.10 per 1,000, rather than a monthly plan."
  - "You want app emails, campaigns and event-triggered workflows in one app, with no charge per contact."
  - "You want your contacts, events and email history on your own server."
  - "You already use AWS, or don't mind setting up SES and asking Amazon for production access."
  - "You need an open-source licence (AGPL-3.0) you can read and audit."
chooseVs:
  - "You don't want an AWS account, SES limits or a server to look after: Resend handles delivery for you."
  - "Your app or tools send over SMTP, or you want ready-made libraries for languages such as Ruby, Java and .NET."
  - "You want stable, supported software rather than pre-1.0 releases that change often."
  - "You want inbound email without setting up SES receiving rules and checking your AWS region supports them."
  - "You send little: Resend's free plan covers 3,000 emails a month."
moving: "There is little to import, because the move is about where your app sends from. Set up Amazon SES first: create an AWS user with SES access and ask Amazon for production access, since new SES accounts can only send to verified addresses. In Plunk, sign up as the first user, create a project, verify your sending domain and add its DNS records, then create an API key. Change your app's sending code from Resend's API to Plunk's, since the two are not the same, and rebuild your templates in Plunk. Import contacts from a CSV file if you send campaigns. Send test emails and watch bounces and complaints on the dashboard before you switch Resend off. Your sending history stays in Resend."
faq:
  - q: Is Plunk better than Resend?
    a: "Plunk is better than Resend for teams that want to own their email platform, pay Amazon SES per email instead of a monthly plan, and keep app emails, campaigns and event-triggered workflows in one open-source app. Resend is better for teams that want a managed service with no AWS setup, SMTP, more code libraries and support."
  - q: Is Plunk free?
    a: "Yes. Self-hosted Plunk is free and open source under the AGPL-3.0 licence, with no paid features; Amazon SES bills your AWS account for what you send, about $0.10 per 1,000 emails, while Resend charges by plan above its free tier. To run Plunk you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does Resend cost compared with Plunk?
    a: "As of December 2026, Resend is free for 3,000 emails a month, Pro is $20 a month for 50,000 emails and Scale starts at $90 a month for 100,000, billed monthly. Self-hosted Plunk has no fee of its own; you pay Amazon SES per email and pay for your server."
  - q: Do I need an AWS account to use Plunk instead of Resend?
    a: "Yes. Plunk sends every email through Amazon SES, so you need an AWS account with SES access keys and SES production access, while Resend needs no AWS account at all."
  - q: Can I import my Resend data into Plunk?
    a: "Only your contacts, from a CSV file. Plunk has no importer for Resend, so your sending history stays in Resend, templates are rebuilt in Plunk, and your app's sending code changes from Resend's API to Plunk's."
  - q: Can Plunk receive email like Resend?
    a: "Yes. Plunk can receive email on a verified domain and start a workflow from it, but on a self-hosted server you first set up an SES receipt rule and an MX record in AWS, and not every AWS region supports SES receiving. Resend receives email with no AWS setup."
sources:
  - title: Resend pricing
    url: https://resend.com/pricing
  - title: Resend documentation
    url: https://resend.com/docs/introduction
  - title: Resend SMTP
    url: https://resend.com/docs/send-with-smtp
  - title: Resend receiving email
    url: https://resend.com/docs/dashboard/receiving/introduction
  - title: Plunk
    url: https://www.useplunk.com
  - title: Plunk self-hosting
    url: https://docs.useplunk.com/self-hosting/introduction
  - title: Plunk AWS SES setup
    url: https://docs.useplunk.com/self-hosting/email-setup
  - title: Plunk receiving emails
    url: https://docs.useplunk.com/receiving-emails
  - title: Plunk source code
    url: https://github.com/useplunk/plunk
  - title: Amazon SES pricing
    url: https://aws.amazon.com/ses/pricing/
---

### Plunk and Resend pricing

As of December 2026, Resend prices its transactional email by volume, billed monthly:

- **Free**: 3,000 emails a month, at most 100 a day, with 3 domains and 30 days of data.
- **Pro**: $20 a month for 50,000 emails or $35 for 100,000, with no daily limit.
- **Scale**: from $90 a month for 100,000 emails up to $1,150 for 2,500,000, with a dedicated IP as a $30-a-month add-on.
- **Enterprise**: custom pricing.

Paid plans charge from $0.46 to $0.90 per extra 1,000 emails. Marketing email is priced separately by contacts: free for 1,000, then Pro marketing from $40 a month for 5,000 contacts. Every plan includes 10,000 automation runs a month. Resend has no annual self-serve plans.

Self-hosted Plunk has no fee of its own and no paid features. Amazon charges $0.10 per 1,000 emails sent through SES, and you pay for your server. Plunk also sells a hosted cloud at €0.001 per email, free for 1,000 emails a month, with no limit on contacts.

### Who delivers the email

Resend is a hosted service: you sign up, verify your domain and create an API key. Delivery, IP reputation and the servers are Resend's job.

Plunk runs on your server with PostgreSQL and Redis, but it does not deliver email itself. Every message goes through Amazon SES on your AWS account. Before installing, you create an AWS user with SES access and the SES settings Plunk uses for tracking, and you ask Amazon to lift the new-account limits: until then, SES sends only to addresses you have verified. Plunk then verifies your sending domains in SES and shows the DNS records to add.

### Sending from your app

Both give developers a REST API, webhooks for email events and a dashboard that shows what happened to each email. Plunk's API works with any HTTP client, fills templates with each contact's details and can schedule an email up to 30 days ahead. Resend also accepts mail over SMTP and has quickstarts for Node.js, PHP, Python, Ruby, Go, Rust, Elixir, Java, .NET and more. Plunk has an SMTP relay too, but this setup does not install it, so your app sends through Plunk's API.

### Campaigns, workflows and contacts

This is where Plunk does more in one app. It keeps contacts with custom fields and a history of events from your app, groups them into segments with filters that update themselves, and sends campaigns to all contacts or one segment. Workflows start when an event happens, such as a sign-up, with delays and conditions. None of this is charged per contact.

Resend sends broadcasts to contacts on its marketing plans, priced by the number of contacts, and runs automations, with 10,000 runs a month on every plan.

### Receiving email

Both can receive email on your domain. Resend does it with no extra setup and passes each message to your app by webhook. Plunk stores each incoming email, adds the sender as a contact and can start a workflow from it, but on your own server you first create an SES receipt rule and an MX record in AWS, and not every AWS region supports SES receiving.

### Maturity

Resend is an established hosted service with ticket support on every plan. Plunk is open source and still on pre-1.0 version numbers with frequent releases, so test it with one app before moving all your sending.
