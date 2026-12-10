---
apps:
  novu:
    fit: "The closest open-source match for Knock: one API, workflows with steps, branches, conditions and digests built in a dashboard or in code, a real-time inbox component for React, and preferences your users set themselves, delivered through the email, SMS, push and chat providers you connect. The free self-hosted Community edition allows one dashboard user and has no workflow translations, single sign-on, role-based access or email open and delivery tracking, and its inbox keeps a small Novu branding line."
    import: no
moving: |
  There is no importer from Knock, so you rebuild your workflows in Novu. Create the first account at the dashboard's sign-up page, then connect the providers you used in Knock, such as Amazon SES, SendGrid, Twilio or Firebase Cloud Messaging, under Integrations. Rebuild each Knock workflow with its channel steps, conditions and digests, either in the dashboard or in code with Novu's framework SDK. Add your users as Novu subscribers through the API, swap Knock's feed component for Novu's Inbox component, and change your app's trigger calls to Novu's API. Run both side by side for a while before you switch Knock off; message history stays in Knock.
faq:
  - q: "Can Novu replace Knock's in-app feed?"
    a: "Yes. Novu has a real-time Inbox component for React and a JavaScript SDK, with a preferences component so users choose what they receive. Components for React Native, Vue and Angular are not out yet."
  - q: "Does Novu send the emails and texts itself?"
    a: "No. Like Knock, Novu routes each message to a provider you connect, such as SMTP, Amazon SES, SendGrid or Postmark for email, Twilio for SMS and Firebase Cloud Messaging or APNs for push. You pay those providers for what they send."
  - q: "How many people can use the self-hosted Novu dashboard?"
    a: "One. The free Community edition allows one team member per install, with email and password sign-in only. More team members, single sign-on and role-based access are in Novu Cloud and its Enterprise edition."
cost: "Yes, Novu's Community edition is free and open source under the MIT licence, with no per-message fee. You pay the email, SMS and push providers you connect for what they send. A few features, such as more than one team member, translations and single sign-on, are only in Novu Cloud or its paid Enterprise edition. To run it you need Cloudgate and a server: use hosted Cloudgate, which can also provide the server, or install Cloudgate on a server of your own for free. Cloudgate's plans and prices are at cloudgate.octabyte.io/pricing."
developer: "Yes. Cloudgate installs Novu and gives it a secure web address, but Novu is infrastructure for your own product: a developer has to change your app to trigger Novu's workflows through its API and add its Inbox component to your front end, as with Knock."
---

Knock is a hosted notification service for software teams: your app makes one API call and Knock runs a workflow that sends the message to an in-app feed, email, SMS, push or chat, with digests, batching and preferences each user can set.

Teams look for an alternative because Knock is cloud only and priced by message volume, so the bill rises with every notification you send and every user's notification data sits on Knock's servers. A self-hosted Novu does the same job on your own server, with workflows, an in-app inbox and user preferences, and no per-message fee; in return you run it yourself, and its free Community edition is built for one dashboard user.
