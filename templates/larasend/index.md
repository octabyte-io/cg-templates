---
tagline: Self-hosted transactional email for Laravel, sent via Amazon SES.
category: customers-sales
alternativeTo: [resend, postmark]
ease: some-setup
easeNote: After you create the owner account, you connect your Amazon SES account, add your sending domain's DNS records and give your app an API key.
license: MIT
goodFor: Laravel teams that want an email log, bounce tracking and API keys on top of their own Amazon SES
features:
  - title: Send from your Laravel app
    text: Switch Laravel's mailer to Larasend and your existing emails go through it, with no change to your mail code.
  - title: Send from any app over the API
    text: Any app can send an email with one web request, with attachments, tags and saved templates.
  - title: See every email you sent
    text: Search and filter every message, open a preview with its headers and timeline, and send it again in one click.
  - title: Catch bounces and complaints
    text: Delivery, bounce, complaint, open and click reports from Amazon SES appear on each email and in the totals.
  - title: Stop mailing bad addresses
    text: Addresses that bounce or complain go on a suppression list, so your sending reputation stays healthy.
  - title: Set up your domain step by step
    text: Larasend lists the DKIM, SPF and DMARC records to add and checks that each one passes.
  - title: Control access with API keys
    text: Give each app its own key with scopes and an expiry date, and rotate it when you need to.
  - title: Tell your other systems
    text: Webhooks send delivery and bounce events to your own endpoints, with a log of every attempt.
switching:
  gain:
    - No monthly plan; Amazon SES bills you only for the emails you send
    - Your email log and recipient data stay on your server
    - A Laravel mail driver made for Larasend, plus an API for other apps
    - One dashboard for several apps, each with its own keys
  different:
    - It sends only through Amazon SES, so you need an AWS account and a verified domain
    - It is a young project with one 0.1 release, so expect changes and rough edges
    - Your email history from Resend or Postmark does not move across
    - No newsletters, contact lists or inbound email
faq:
  - q: Is Larasend free?
    a: Yes, Larasend is free and open source under the MIT licence. You pay for your server and for Amazon SES, which charges for each email you send.
  - q: Do I need an AWS account to use Larasend?
    a: Yes, Larasend sends every email through your own Amazon SES account, so you need an AWS account and a domain you can add DNS records to. New SES accounts can only send to verified addresses until you ask Amazon for production access.
  - q: Is Larasend a good alternative to Resend or Postmark?
    a: Yes, Larasend suits a Laravel team that wants a Resend-style email API and dashboard on its own Amazon SES. Larasend covers app email only, and at version 0.1 it is much younger and has fewer extras than Resend or Postmark.
  - q: Can I send newsletters with Larasend?
    a: No, Larasend is for transactional email such as receipts, password resets and alerts sent by your app. It has no contact lists or campaigns, so use a newsletter tool for marketing email.
  - q: Does Larasend work with apps that are not built on Laravel?
    a: Yes, any app or language can send through Larasend's email API with an API key. The Laravel mail driver is a shortcut for Laravel apps, installed from GitHub for now.
  - q: How do I sign in to Larasend the first time?
    a: The first person to open Larasend's web address creates the owner account, and sign-up then closes. Onboarding walks you through connecting Amazon SES, and you invite colleagues as workspace members.
  - q: What server size do I need for Larasend?
    a: A small server is enough for Larasend, because Amazon SES does the actual sending and Larasend only queues and logs each email. Cloudgate sets up Larasend with its database and queue together.
screenshots:
  - src: screenshots/activity.webp
    alt: "The Larasend Activity page: totals for sent emails, delivery, open, click and bounce rates and complaints, a filtered list of receipts, password resets and invoices with colour-coded statuses such as delivered, opened, bounced and complained, and an inspector showing a receipt email's sender, recipient, template and HTML preview"
    caption: "The activity log: every email your apps sent, its status and a preview."
  - src: screenshots/domains.webp
    alt: "The Larasend Domains page listing three sending domains, two verified and one pending, with the selected domain's 30-day delivery, bounce and complaint rates, DKIM, SPF and DMARC checks marked pass, and the DNS records to copy"
    caption: "Sending domains with the DNS records to add and a check that each one passes."
  - src: screenshots/webhooks.webp
    alt: "The Larasend Webhooks page with four endpoints, their event types, status and success rate, the Amazon SES inbound webhook address to copy, and a list of recent webhook deliveries"
    caption: "Webhooks that pass delivery and bounce events on to your other systems."
  - src: screenshots/api-keys.webp
    alt: "The Larasend API keys page with key totals, a form to create a key with a name, expiry date and scopes, and a table of production, staging and development keys with their scopes and when each was last used"
    caption: "API keys for each app, with scopes, expiry dates and last use."
---

Larasend is a free, open-source, self-hosted transactional email platform for Laravel teams, and an alternative to Resend and Postmark that sends through your own Amazon SES account. Your app hands each email to Larasend, which sends it through Amazon SES and keeps a log of what happened to it: delivered, opened, bounced or marked as spam.

A small online shop built on Laravel, for example, can send its order receipts and password resets through Larasend, then see straight away that a customer's receipt bounced because of a typo in their address. That address goes on the suppression list, so the shop doesn't keep mailing it.

Laravel apps switch over with Larasend's mail driver; any other app uses its email API. Larasend covers app email only, with no newsletters or contact lists, and it is a young project: version 0.1 is its first release. You need an AWS account and a domain you can add DNS records to.

Cloudgate installs Larasend on a server Cloudgate provides or one you connect, with the database it needs, and gives it a secure web address. The first person to open it creates the owner account, then onboarding connects Amazon SES. Your email log stays on your server.
