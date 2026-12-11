---
apps:
  novu:
    fit: "The closest open-source match for Knock: one API, workflows with steps, branches, conditions and digests built in a dashboard or in code, a real-time inbox component for React, and preferences your users set themselves, delivered through the email, SMS, push and chat providers you connect. The free self-hosted Community edition allows one dashboard user and has no workflow translations, single sign-on, role-based access or email open and delivery tracking, and its inbox keeps a small Novu branding line."
    import: no
  notifo:
    fit: "A lighter, MIT-licensed notification service: your app sends events to one API, and Notifo delivers them by email, SMS, mobile push through Firebase, web push, an in-app notification bell and messengers such as Telegram, with templates, retries, topic subscriptions and per-user channel preferences. A notification already seen in one channel need not be sent again by email or SMS. It has no visual workflow builder, its last release, 1.3.0, came out in November 2022 and was still labelled beta, and its community is much smaller than Novu's."
    import: no
moving: |
  There is no importer from Knock, so you rebuild your workflows in Novu. Create the first account at the dashboard's sign-up page, then connect the providers you used in Knock, such as Amazon SES, SendGrid, Twilio or Firebase Cloud Messaging, under Integrations. Rebuild each Knock workflow with its channel steps, conditions and digests, either in the dashboard or in code with Novu's framework SDK. Add your users as Novu subscribers through the API, swap Knock's feed component for Novu's Inbox component, and change your app's trigger calls to Novu's API. Run both side by side for a while before you switch Knock off; message history stays in Knock.

  Notifo has no importer either. Open your Notifo address and create the admin account on the setup page, then create an app, add your providers under Integrations, such as SMTP or Amazon SES for email, Twilio for SMS and Firebase for mobile push, and give your backend the app's API key. Add your users and the topics they subscribe to through the API, recreate the messages from your Knock workflows as Notifo templates, and add Notifo's web plugin if you want an in-app notification bell.
faq:
  - q: "Can Novu replace Knock's in-app feed?"
    a: "Yes. Novu has a real-time Inbox component for React and a JavaScript SDK, with a preferences component so users choose what they receive. Components for React Native, Vue and Angular are not out yet."
  - q: "Does Novu send the emails and texts itself?"
    a: "No. Like Knock, Novu routes each message to a provider you connect, such as SMTP, Amazon SES, SendGrid or Postmark for email, Twilio for SMS and Firebase Cloud Messaging or APNs for push. You pay those providers for what they send."
  - q: "How many people can use the self-hosted Novu dashboard?"
    a: "One. The free Community edition allows one team member per install, with email and password sign-in only. More team members, single sign-on and role-based access are in Novu Cloud and its Enterprise edition."
  - q: "Should I choose Novu or Notifo?"
    a: "Novu for most teams: it has a workflow builder, a ready-made inbox component for React and a much larger community. Choose Notifo for a lighter service, one app and a MongoDB database, under the MIT licence with no paid edition, if you can accept that its last release came out in 2022."
  - q: "Is Notifo still maintained?"
    a: "Partly. Its last release, 1.3.0, came out in November 2022, when its README still called it beta. Work on its main branch resumed in 2026, but no newer release had been published when we checked in December 2026."
cost: "Yes, Novu's Community edition is free and open source under the MIT licence, with no per-message fee. You pay the email, SMS and push providers you connect for what they send. A few features, such as more than one team member, translations and single sign-on, are only in Novu Cloud or its paid Enterprise edition. Notifo is free under the MIT licence too, with no paid edition. To run either you need Cloudgate and a server: use hosted Cloudgate, which can also provide the server, or install Cloudgate on a server of your own for free. Cloudgate's plans and prices are at cloudgate.octabyte.io/pricing."
developer: "Yes. Cloudgate installs Novu and gives it a secure web address, but Novu is infrastructure for your own product: a developer has to change your app to trigger Novu's workflows through its API and add its Inbox component to your front end, as with Knock. Notifo is the same: your backend sends events to its API with the app's API key."
---

Knock is a hosted notification service for software teams: your app makes one API call and Knock runs a workflow that sends the message to an in-app feed, email, SMS, push or chat, with digests, batching and preferences each user can set.

Teams look for an alternative because Knock is cloud only and priced by message volume, so the bill rises with every notification you send and every user's notification data sits on Knock's servers. A self-hosted Novu does the same job on your own server, with workflows, an in-app inbox and user preferences, and no per-message fee; in return you run it yourself, and its free Community edition is built for one dashboard user. Notifo is a lighter, MIT-licensed option with no paid edition, though its last release dates from 2022.
