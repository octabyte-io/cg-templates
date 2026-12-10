---
apps:
  usesend:
    fit: "Covers both sides of SendGrid on a smaller scale: app emails through a REST API and code libraries, and marketing campaigns to contact lists from a visual editor with scheduling, double opt-in and one-click unsubscribe, with delivery statistics and a suppression list for both. It sends only through your own Amazon SES account, has no inbound email, and is still labelled beta, with far fewer features than SendGrid."
    import: partly
  reloop:
    fit: "Covers both sides of SendGrid in one dashboard: app emails through a REST API and code libraries, and campaigns to contact groups with a drag-and-drop template editor, topic preferences, automations, logs, metrics and signed webhooks. It sends from its own mail server, so your server must be allowed to send on port 25. This setup does not receive email or accept SMTP, and the licence is source-available rather than open source."
    import: partly
  plunk:
    fit: "Covers both sides of SendGrid in one app: transactional emails through a REST API, and campaigns to contacts and segments, plus workflows started by events in your app, inbound email with routing rules, and open, click, bounce and complaint tracking. It sends only through your own Amazon SES account, this setup has no SMTP relay, and it is pre-1.0 software with far fewer features than SendGrid."
    import: partly
moving: |
  Export your marketing contacts from SendGrid as a CSV file and upload them to a contact book in useSend; only bring across people who are still subscribed, and add your SendGrid suppressions so useSend does not mail them. Set up Amazon SES with an AWS user and production access, add your sending domain in useSend and publish its DKIM and SPF records. Create an API key and change your app from SendGrid's API to useSend's, then rebuild your email templates in useSend's editor. Run both for a short while and compare bounce rates before you turn SendGrid off. Sending history and statistics stay in SendGrid.

  Reloop runs its own mail server, so first check that your server's provider allows outgoing mail on port 25, which many block until you ask, and set a reverse DNS record for the server. Create the admin account with the one-time setup key Cloudgate shows, add your sending domain and publish the DNS records the dashboard lists, then create an API key. Export your still-subscribed marketing contacts from SendGrid as a CSV file and import them into a contact group, copy your HTML templates across, and change your app from SendGrid's API to Reloop's. Run both for a while and compare bounce rates before you turn SendGrid off.

  Plunk also sends through Amazon SES, so set up an AWS user with SES access and production access first. Sign up as the first user, create a project, verify your sending domain and add its DNS records. Import your still-subscribed marketing contacts from a CSV file, rebuild your templates, and change your app from SendGrid's API to Plunk's.
faq:
  - q: "Can useSend receive email like SendGrid's Inbound Parse?"
    a: "No. useSend only sends email; receiving and parsing incoming email is not part of it. Plunk can receive email, with routing rules for what happens to it."
  - q: "Can I bring my SendGrid contacts to useSend?"
    a: "Yes, as a CSV file. Export the contacts from SendGrid and upload them to a contact book in useSend. Lists, templates and history do not move automatically."
  - q: "Can my app keep sending over SMTP?"
    a: "Not with this setup. useSend's SMTP relay runs as a separate service that Cloudgate does not install, so your app sends through useSend's REST API or code libraries. Reloop's SMTP sending is not opened in this setup either, so with Reloop your app also uses the API or code libraries, and the same goes for Plunk, whose SMTP relay needs its own mail ports and certificate."
  - q: "Should I choose useSend, Reloop or Plunk?"
    a: "Choose useSend if you already use Amazon SES or want the lighter, open-source app. Choose Reloop if you send both app emails and marketing campaigns, as many SendGrid users do, and would rather send from your own mail server without an AWS account; your server must be able to send on port 25 and have at least 4 GB of memory. Choose Plunk if you use Amazon SES and want campaigns, event-triggered workflows and inbound email next to app emails."
cost: "useSend and Plunk are free and open source; Amazon bills you for what you send through SES. Reloop is free to self-host for your own business, with no plan limits or metered sending, but it is source-available rather than open source: its licence forbids reselling it, offering it as a hosted service or using it in a competing product. To run them you need Cloudgate and a server: use hosted Cloudgate, which can also provide the server, or install Cloudgate on a server of your own for free. Cloudgate's plans and prices are at cloudgate.octabyte.io/pricing."
developer: "Yes, for app emails. Cloudgate installs useSend, but someone has to create a GitHub app for sign-in and an AWS user with Amazon SES access before installing, then verify your sending domain and ask Amazon to lift the new-account sending limits. A developer then points your app at useSend's API or code libraries. Plunk needs the same AWS user and domain checks, but no GitHub app. Reloop needs no AWS or GitHub account, but someone has to make sure the server may send mail on port 25, add the DNS records for your sending domain, and point your app at Reloop's API or code libraries. Campaigns to contact lists are sent from the dashboard with no code in any of them."
---

SendGrid is a hosted email service for both transactional email sent from apps through its API and SMTP, and marketing campaigns to contact lists, with delivery statistics and inbound email parsing.

Teams look for an alternative because SendGrid is a paid service, and because every email, contact and statistic sits on its platform. A self-hosted useSend handles app emails and campaigns on your own server, sending through your own Amazon SES account, though it is younger and has far fewer features. Reloop, which is source-available, covers both from its own mail server, with automations. Plunk covers both through Amazon SES, with event-triggered workflows and inbound email.
