---
apps:
  dittofeed:
    fit: "The most direct open-source match for Customer.io: send it your users and events through its API, SDKs or Segment, group people into segments, and message them in drag-and-drop journeys or one-off broadcasts. It sends email through your own provider, such as Amazon SES, SendGrid, Postmark or SMTP, SMS through Twilio, and Slack or push messages through webhooks. The free edition has one shared password and one workspace, as separate user logins and single sign-on are in its paid enterprise edition, and it needs more memory than the others."
    import: no
  notifuse:
    fit: "Covers Customer.io's email side: journeys on a visual canvas triggered by list sign-ups or custom events your app sends, with delays, branches, filters, A/B tests and webhook steps, plus campaigns, segments and an API for transactional email. It sends no SMS or push messages, and you connect your own sending service, such as Amazon SES, Postmark or SMTP."
    import: partly
  plunk:
    fit: "Covers Customer.io's email side in an open-source app: workflows started by events your app sends, with delays, conditions and a choice of whether a contact enters once or every time, plus campaigns to segments, contacts with custom data and activity history, and an API for transactional email. It sends email only, through your own Amazon SES account, and is pre-1.0 software that changes often."
    import: partly
moving: |
  None of these apps has a Customer.io importer, so you send your people and events to the new app rather than copying campaigns across. Dittofeed takes them the way Customer.io does: point your app's events and user traits at Dittofeed's API or SDKs, or add it as a destination in Segment if you already use it. Connect an email provider such as Amazon SES, SendGrid or Postmark in its settings, and Twilio for SMS, then rebuild your segments and journeys and run them alongside Customer.io until the numbers match.

  For Notifuse, export your people from Customer.io as a CSV file and import it into Notifuse, matching each column to a contact field and choosing the lists to add them to; past events can be sent in batches through Notifuse's API. Connect a sending service and set up its sender records on your domain. Then change your app to send its events and transactional emails to Notifuse's API, rebuild each journey in the automation builder, and switch the Customer.io campaigns off once the new journeys run.

  Plunk works the same way but sends through your own Amazon SES account, so set up an AWS user with SES access first. Import your people from a CSV file, verify your sending domain, rebuild each campaign as a Plunk workflow triggered by the same event names, and point your app's events at Plunk's API.
faq:
  - q: "Is Dittofeed open source?"
    a: "Yes. Dittofeed is open source under the MIT licence and free to self-host. Its paid enterprise edition, which is closed source, adds separate user logins with single sign-on, several workspaces, embedded components and white-labelling."
  - q: "Can Dittofeed send SMS as well as email?"
    a: "Yes. Dittofeed sends email through the provider you connect and SMS through Twilio, and it can reach Slack or a push service through webhooks. Notifuse and Plunk send email only."
  - q: "Can Notifuse send emails when something happens in my app?"
    a: "Yes. Your app sends custom events to Notifuse's API, and an automation starts a journey when one arrives. Transactional emails such as receipts go through the same API. Plunk works the same way, with workflows started by events your app tracks."
  - q: "Is Notifuse open source?"
    a: "No. Notifuse 40 and later use the Business Source License, which lets you run it in production for free. More than three workspaces, single sign-on, granular permissions, multilingual templates and an audit log need a paid key, and each version becomes open source under the AGPL four years after release."
cost: "Yes, all three are free to self-host. Dittofeed is free and open source under the MIT licence; separate user logins and single sign-on are in its paid enterprise edition, and your email and SMS providers charge for what they send. Plunk is free and open source under the AGPL; Amazon bills you for what it sends through SES. Notifuse is free to self-host under the Business Source License, with no limit on contacts or emails sent. More than three workspaces, single sign-on, granular permissions, multilingual templates and an audit log need a paid licence key from its makers, and your email sending service charges for sending. To run them you need Cloudgate and a server: use hosted Cloudgate, which can also provide the server, or install Cloudgate on a server of your own for free. Cloudgate's plans and prices are at cloudgate.octabyte.io/pricing."
---

Customer.io is a hosted messaging platform for software companies: your app sends it events about what each person does, and it sends emails, SMS, push and in-app messages in automated journeys, along with newsletters and transactional email.

Teams look for an alternative when they want every profile and event on their own server rather than on a hosted service. Dittofeed, which is open source, works the same way as Customer.io: your app sends it events, and it runs journeys and broadcasts over email, SMS and webhooks, though its free edition has one shared login. A self-hosted Notifuse runs the same kind of event-triggered email journeys on your own server, with no limit on contacts, though it covers email only. Plunk, which is open source, does the same through your own Amazon SES account.
