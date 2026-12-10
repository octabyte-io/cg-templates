---
apps:
  notifuse:
    fit: "Covers Customer.io's email side: journeys on a visual canvas triggered by list sign-ups or custom events your app sends, with delays, branches, filters, A/B tests and webhook steps, plus campaigns, segments and an API for transactional email. It sends no SMS or push messages, and you connect your own sending service, such as Amazon SES, Postmark or SMTP."
    import: partly
  plunk:
    fit: "Covers Customer.io's email side in an open-source app: workflows started by events your app sends, with delays, conditions and a choice of whether a contact enters once or every time, plus campaigns to segments, contacts with custom data and activity history, and an API for transactional email. It sends email only, through your own Amazon SES account, and is pre-1.0 software that changes often."
    import: partly
moving: |
  There is no Customer.io importer. Export your people from Customer.io as a CSV file and import it into Notifuse, matching each column to a contact field and choosing the lists to add them to; past events can be sent in batches through Notifuse's API. Connect a sending service and set up its sender records on your domain. Then change your app to send its events and transactional emails to Notifuse's API, rebuild each journey in the automation builder, and switch the Customer.io campaigns off once the new journeys run.

  Plunk works the same way but sends through your own Amazon SES account, so set up an AWS user with SES access first. Import your people from a CSV file, verify your sending domain, rebuild each campaign as a Plunk workflow triggered by the same event names, and point your app's events at Plunk's API.
faq:
  - q: "Can Notifuse send emails when something happens in my app?"
    a: "Yes. Your app sends custom events to Notifuse's API, and an automation starts a journey when one arrives. Transactional emails such as receipts go through the same API. Plunk works the same way, with workflows started by events your app tracks."
  - q: "Does Notifuse or Plunk send SMS or push notifications?"
    a: "No. Both send email only, so keep SMS and push notifications on another service."
  - q: "Is Notifuse open source?"
    a: "No. Notifuse 40 and later use the Business Source License, which lets you run it in production for free. More than three workspaces, single sign-on, granular permissions, multilingual templates and an audit log need a paid key, and each version becomes open source under the AGPL four years after release."
cost: "Yes, both are free to self-host. Plunk is free and open source under the AGPL; Amazon bills you for what it sends through SES. Notifuse is free to self-host under the Business Source License, with no limit on contacts or emails sent. More than three workspaces, single sign-on, granular permissions, multilingual templates and an audit log need a paid licence key from its makers, and your email sending service charges for sending. To run them you need Cloudgate and a server: use hosted Cloudgate, which can also provide the server, or install Cloudgate on a server of your own for free. Cloudgate's plans and prices are at cloudgate.octabyte.io/pricing."
---

Customer.io is a hosted messaging platform for software companies: your app sends it events about what each person does, and it sends emails, SMS, push and in-app messages in automated journeys, along with newsletters and transactional email.

Teams look for an alternative when they want every profile and event on their own server rather than on a hosted service. A self-hosted Notifuse runs the same kind of event-triggered email journeys on your own server, with no limit on contacts, though it covers email only. Plunk, which is open source, does the same through your own Amazon SES account.
