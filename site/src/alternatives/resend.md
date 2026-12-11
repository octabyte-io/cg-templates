---
apps:
  usesend:
    fit: "The closest open-source match for Resend: a REST API and code libraries for JavaScript, Python and Go, a dashboard with delivery statistics, a searchable email log, webhooks, a suppression list and several sending domains, plus campaigns to contact lists from a visual editor. It sends only through your own Amazon SES account, is still labelled beta, and this setup has no SMTP relay."
    import: no
  reloop:
    fit: "A Resend-style service with more built in: a REST API and code libraries for Node.js, Python, PHP, Ruby, Go and other languages, templates in a drag-and-drop editor or code, logs, metrics and signed webhooks, plus campaigns to contact groups and automations triggered by events in your app. It sends from its own mail server, so your server must be allowed to send on port 25, and this setup sends only through the API. It is source-available rather than open source, and heavier to run than useSend."
    import: partly
  plunk:
    fit: "Covers Resend's app emails through a REST API with templates and variables, and adds campaigns to contacts and segments, workflows started by events in your app, and inbound email, with open, click, bounce and complaint tracking. Like useSend it sends only through your own Amazon SES account; this setup has no SMTP relay, and it is pre-1.0 software that changes often."
    import: no
  larasend:
    fit: "Made for Laravel apps: switch Laravel's mailer to Larasend and your existing emails go through it, or send from any app with its HTTP API, with an email log, bounce and complaint tracking, a suppression list, API keys with scopes, templates and webhooks. It sends only through your own Amazon SES account and does transactional email only, with no campaigns or contact lists. It is a very new project, at version 0.1.0."
    import: no
moving: |
  There is nothing to import from Resend, because the move is about where your app sends from. Set up Amazon SES first: create an AWS user with SES and SNS access and ask Amazon for production access so you can send to anyone. In useSend, add your sending domain and put its DKIM and SPF records in your DNS, then create an API key. Change your app to call useSend's API or code library instead of Resend's, send test emails, and watch bounces and complaints on the dashboard for a few days before you switch Resend off. Email history stays in Resend.

  Reloop runs its own mail server, so first check that your server's provider allows outgoing mail on port 25, which many block until you ask, and set a reverse DNS record for the server. Create the admin account with the one-time setup key Cloudgate shows, add your sending domain and publish the DNS records the dashboard lists, then create an API key. Change your app's sending code from Resend's API to Reloop's, copy your HTML templates across, and import your contacts from a CSV file if you send broadcasts. Send test emails and watch bounces in the logs before you switch Resend off.

  Plunk also sends through Amazon SES, so set up an AWS user with SES access and production access first. Sign up as the first user, create a project, verify your sending domain and add its DNS records, then change your app's sending code from Resend's API to Plunk's and rebuild your templates in Plunk. Import contacts from a CSV file if you send broadcasts.

  Larasend also sends through Amazon SES. Create the owner account, connect your AWS keys, add your sending domain and its DKIM records, and point SES events at the webhook address Larasend shows. Then create an API key and switch your Laravel app's mailer to Larasend, or change other apps to call its API, and send a test email before you switch Resend off.
faq:
  - q: "Is useSend's API the same as Resend's?"
    a: "No, it is similar but not the same, so your app needs a small code change. useSend has its own REST API and code libraries for JavaScript, Python and Go, with sending, scheduling and webhooks for email events."
  - q: "What does sending email with useSend cost?"
    a: "useSend itself is free. Amazon bills your AWS account for each email sent through SES, and you pay for the server that runs useSend; there is no monthly sending plan."
  - q: "Can I send newsletters from useSend too?"
    a: "Yes. Besides app emails, useSend sends campaigns to contact lists, written in a visual editor, with double opt-in and one-click unsubscribe."
  - q: "Should I choose useSend, Reloop, Plunk or Larasend?"
    a: "Choose useSend if you already use Amazon SES or want the lighter, open-source app. Choose Reloop if you would rather send from your own mail server without an AWS account and want automations next to app emails and campaigns, and your server can send on port 25 and has at least 4 GB of memory. Choose Plunk if you use Amazon SES and also want campaigns, event-triggered workflows and inbound email in the same open-source app. Choose Larasend if your app is built with Laravel and you only send transactional email through Amazon SES, and you are comfortable with a very new project."
cost: "useSend, Plunk and Larasend are free and open source; Amazon bills you for what you send through SES. Reloop is free to self-host for your own business, with no plan limits or metered sending, but it is source-available rather than open source: its licence forbids reselling it, offering it as a hosted service or using it in a competing product. To run them you need Cloudgate and a server: use hosted Cloudgate, which can also provide the server, or install Cloudgate on a server of your own for free. Cloudgate's plans and prices are at cloudgate.octabyte.io/pricing."
developer: "Yes, for app emails. Cloudgate installs useSend, but someone has to create a GitHub app for sign-in and an AWS user with Amazon SES access before installing, then verify your sending domain and ask Amazon to lift the new-account sending limits. A developer then points your app at useSend's API or code libraries. Plunk needs the same AWS user and domain checks, but no GitHub app, and so does Larasend, plus pointing Amazon SES events at the webhook address it shows; Laravel apps then switch to its mail driver. Reloop needs no AWS or GitHub account, but someone has to make sure the server may send mail on port 25, add the DNS records for your sending domain, and point your app at Reloop's API or code libraries. In useSend, Reloop and Plunk, campaigns to contact lists are sent from the dashboard with no code."
---

Resend is a hosted email API for developers: apps send sign-up confirmations, receipts and other transactional emails through its API and code libraries, and a dashboard shows what happened to each one. It also sends broadcasts to audiences.

Developers look for an alternative because Resend is a subscription priced by plan, and because every email and its recipients pass through and are logged on Resend's platform. A self-hosted useSend gives you a similar API and dashboard on your own server, sending through your own Amazon SES account, so you pay Amazon for what you send rather than a monthly plan. Reloop, which is source-available, does the same from its own mail server instead of Amazon SES, and adds automations. Plunk sends through Amazon SES like useSend and adds campaigns, event-triggered workflows and inbound email. Larasend also sends through Amazon SES and is built for Laravel apps, with a mail driver, for transactional email only.
