---
apps:
  plunk:
    fit: "The closest open-source match for Loops: transactional emails from your app through an API, campaigns to contacts and segments, and workflows started by events such as a sign-up, with contact properties, open and click tracking and sending domains with DKIM and SPF. It sends only through your own Amazon SES account, imports contacts from a CSV file but nothing else from Loops, and is pre-1.0 software that changes often."
    import: partly
moving: |
  Export your contacts from Loops as a CSV file and import them in Plunk's Contacts page; only bring across people who are still subscribed. Before installing, create an AWS user with Amazon SES access and ask Amazon for production access so you can send to anyone. Sign up as the first user, create a project, verify your sending domain and add its DNS records. Rebuild your transactional templates and loops as Plunk templates and workflows, using the same event names your app already sends, then change your app's API calls from Loops to Plunk. Send test emails and watch bounces in Plunk's analytics before you switch Loops off; sending history stays in Loops.
faq:
  - q: "Can Plunk send emails when something happens in my app?"
    a: "Yes. Your app tracks an event such as user.signup through Plunk's API, and a workflow starts for that contact, with delays and conditions, and you choose whether it runs once per contact or every time the event fires."
  - q: "Do I need Amazon SES to use Plunk?"
    a: "Yes. Self-hosted Plunk sends only through your own Amazon SES account, so you need an AWS account with SES out of its sandbox. Amazon bills you for what you send."
  - q: "Can my app send through Plunk over SMTP?"
    a: "Not with this setup. Plunk has an SMTP relay, but it needs its own mail ports and certificate, so Cloudgate does not set it up and your app sends through Plunk's REST API."
cost: "Yes. Plunk is free and open source under the AGPL, with no contact limits or paid features when you host it yourself. Amazon bills your AWS account for each email sent through SES. To run it you need Cloudgate and a server: use hosted Cloudgate, which can also provide the server, or install Cloudgate on a server of your own for free. Cloudgate's plans and prices are at cloudgate.octabyte.io/pricing."
developer: "Yes, for app emails. Cloudgate installs Plunk, but someone has to create an AWS user with Amazon SES access before installing, verify your sending domain and ask Amazon to lift the new-account sending limits, and a developer points your app's events and emails at Plunk's API. Campaigns are sent from the dashboard with no code."
---

Loops is a hosted email platform for software companies: transactional emails sent from your app, marketing campaigns, and automated "loops" triggered by events your app sends.

Teams look for an alternative when they want their contacts and the events about them on their own server rather than a hosted platform. A self-hosted Plunk puts the same three jobs in one app, transactional email, campaigns and event-triggered workflows, and sends through your own Amazon SES account, so Amazon bills you for what you send. In return you need an AWS account, you run the app yourself, and it is young software that changes often.
