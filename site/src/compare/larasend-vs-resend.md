---
app: larasend
vs: resend
vsUrl: https://resend.com
title: "Larasend vs Resend: price, Laravel, hosting"
description: "Larasend vs Resend: Larasend is a free, open-source email app for Laravel that sends through your Amazon SES; Resend is a hosted email API priced by plan."
lede: "Larasend or Resend comes down to who runs the sending: Larasend is a free, open-source app on your own server that sends your Laravel app's email through your own Amazon SES account, while Resend is a hosted email API with monthly plans. Larasend suits Laravel teams on AWS that want an email log and bounce tracking without a monthly fee. Resend suits teams that want a managed, established service with no AWS setup, SMTP, inbound email and support."
checked: 2026-12
glance:
  - label: Price
    app: "Free to self-host; Amazon SES charges about $0.10 per 1,000 emails, plus your server"
    vs: "Free for 3,000 emails a month (100 a day); Pro from $20 a month for 50,000; Scale from $90"
  - label: Hosting
    app: "On your own server, sending through your AWS account; no cloud plan"
    vs: "Resend's hosted service"
  - label: Source code
    app: "Open source, MIT"
    vs: "Proprietary"
  - label: Laravel
    app: "Larasend mail driver, installed from GitHub for now; set MAIL_MAILER=larasend"
    vs: "Official resend/resend-laravel package on Composer, with webhooks as Laravel events"
  - label: Sending
    app: "REST API with templates, attachments and tags; no SMTP"
    vs: "REST API, SMTP and quickstarts for Node.js, Python, Ruby, PHP, Go, Rust, Java, .NET and more"
  - label: Marketing and inbound
    app: "Neither: app email only, no contact lists, campaigns or inbound email"
    vs: "Broadcasts to contacts, from $40 a month for 5,000; inbound email passed to your app by webhook"
  - label: Setup
    app: "An AWS account, SES production access and your domain's DKIM, SPF and DMARC records"
    vs: "Sign up, verify your domain and create an API key"
  - label: Maturity
    app: "Version 0.1, its first release in 2026"
    vs: "Established hosted service with ticket support"
chooseApp:
  - "You want to pay Amazon per email, about $0.10 per 1,000, rather than a monthly plan."
  - "Your apps are built on Laravel and you want one dashboard for their email, with a key per app."
  - "You want your email log and recipient data on your own server."
  - "You already use AWS, or don't mind setting up SES and asking Amazon for production access."
  - "You need an open-source licence (MIT) you can read, audit and change."
chooseVs:
  - "You don't want an AWS account, SES limits or a server to look after: Resend handles delivery for you."
  - "You want stable, supported software rather than a project at version 0.1."
  - "You need SMTP, inbound email or marketing broadcasts, which Larasend does not offer."
  - "You want an official Laravel package from Composer and libraries for many other languages."
  - "You send little: Resend's free plan covers 3,000 emails a month."
moving: "There is nothing to import, because the move is about where your app sends from. Set up Amazon SES first: create an AWS user that can send through SES and ask Amazon for production access, since new SES accounts can only send to verified addresses. In Larasend, connect SES, add your sending domain, publish the DKIM, SPF and DMARC records it lists, point SES events at the webhook address it shows and create an API key. In a Laravel app, install the Larasend mail driver from GitHub and change MAIL_MAILER from resend to larasend; your mailables stay as they are. Other apps change their calls from Resend's API to Larasend's, which is similar but not the same. Send test emails and watch bounces and complaints for a few days before you switch Resend off. Your sending history stays in Resend."
faq:
  - q: Is Larasend better than Resend?
    a: "Larasend is better than Resend for Laravel teams that want their own email log on their own server and to pay Amazon SES per email instead of a monthly plan. Resend is better for teams that want a managed, supported service with no AWS setup, plus SMTP, inbound email and broadcasts, since Larasend is at version 0.1."
  - q: Is Larasend free?
    a: "Yes. Larasend is free and open source under the MIT licence, with no paid edition; Amazon SES bills your AWS account about $0.10 per 1,000 emails, while Resend charges by plan above its free tier. To run Larasend you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does Resend cost compared with Larasend?
    a: "As of December 2026, Resend is free for 3,000 emails a month, Pro is $20 a month for 50,000 emails and Scale starts at $90 a month for 100,000, billed monthly in US dollars. Larasend has no fee of its own; you pay Amazon SES per email and pay for your server."
  - q: Can I switch a Laravel app from Resend to Larasend without changing my code?
    a: "Mostly. A Laravel app that sends with Laravel's Mail facade switches from Resend to Larasend by installing the Larasend mail driver and setting MAIL_MAILER to larasend, with no change to its mailables. Code that calls the Resend facade or Resend's API directly needs to be rewritten for Larasend's API."
  - q: Can I import my Resend email history into Larasend?
    a: "No. Larasend has no importer for Resend, so your past emails and their events stay in Resend. Larasend logs every email from the day your app starts sending through it."
  - q: Do I need an AWS account to use Larasend instead of Resend?
    a: "Yes. Larasend sends every email through Amazon SES, so you need an AWS account, SES production access and a domain you can add DNS records to, while Resend needs no AWS account at all."
sources:
  - title: Resend pricing
    url: https://resend.com/pricing
  - title: Resend documentation
    url: https://resend.com/docs/introduction
  - title: Send emails with Laravel (Resend)
    url: https://resend.com/docs/send-with-laravel
  - title: Resend SMTP
    url: https://resend.com/docs/send-with-smtp
  - title: Resend receiving email
    url: https://resend.com/docs/dashboard/receiving/introduction
  - title: Larasend README
    url: https://github.com/savvyagents/larasend/blob/v0.1.0/README.md
  - title: Larasend licence
    url: https://github.com/savvyagents/larasend/blob/v0.1.0/LICENSE
  - title: Amazon SES pricing
    url: https://aws.amazon.com/ses/pricing/
---

### Larasend and Resend pricing

As of December 2026, Resend prices its transactional email by volume, billed monthly in US dollars:

- **Free**: 3,000 emails a month, at most 100 a day, with 3 domains and 30 days of data.
- **Pro**: $20 a month for 50,000 emails or $35 for 100,000, with no daily limit.
- **Scale**: from $90 a month for 100,000 emails up to $1,150 for 2,500,000, with a dedicated IP as a $30-a-month add-on.
- **Enterprise**: custom pricing.

Paid plans charge from $0.46 to $0.90 per extra 1,000 emails. Marketing email is priced separately by contacts: free for 1,000, then Pro marketing from $40 a month for 5,000 contacts. Resend has no annual plans.

Larasend has no fee, no paid edition and no cloud plan. Amazon charges $0.10 per 1,000 emails sent through SES, and you pay for a small server.

### Hosting and setup

Resend is a hosted service: you sign up, verify your domain and create an API key. Delivery, IP reputation and the servers are Resend's job.

Larasend runs on your server with PostgreSQL, Redis and a queue worker, but it does not deliver email itself. Every message goes through Amazon SES on your AWS account. You give Larasend AWS keys that can send through SES, ask Amazon to lift the new-account sending limits, add your domain's DNS records and point SES events at Larasend, so it can record deliveries, bounces and complaints.

### Sending from a Laravel app

Both plug into Laravel's mailer. Resend has an official package, `resend/resend-laravel`, installed with Composer; it adds a `resend` mailer and turns Resend webhooks into Laravel events. Larasend has its own mail driver, which for now you install from GitHub because it is not yet on Packagist. Either way, your existing mailables keep working.

Apps in other languages call each tool's REST API. Resend also accepts mail over SMTP and has quickstarts for many languages. Larasend has an API only.

### Logs, bounces and keys

Both keep a searchable log of sent emails, report delivery, bounce, open and click events, and send events on to your own systems by webhook. Larasend adds a suppression list for addresses that bounce or complain, a page that checks your DKIM, SPF and DMARC records, API keys with scopes and expiry dates, and projects so several apps share one dashboard.

### What Resend has that Larasend lacks

- **A managed service.** Resend runs the servers and delivery and offers ticket support. With Larasend you look after the server, AWS and your sending reputation.
- **SMTP.** Resend accepts mail over SMTP. Larasend has no SMTP.
- **Inbound email.** Resend can receive email on your domain and pass it to your app. Larasend does not receive email.
- **Broadcasts.** Resend sends marketing email to contacts. Larasend has no contact lists or campaigns.
- **Maturity.** Resend is an established service. Larasend's first release, version 0.1, came out in 2026, so expect changes and rough edges.
