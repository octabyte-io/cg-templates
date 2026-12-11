---
apps:
  novu:
    fit: "A fit for the notifications your product sends to its users: one API and workflows deliver to an in-app inbox, email, SMS, push and chat, with digests and preferences users set. It is a developer tool rather than a marketing one: it has no audience segments or campaign tools, and it sends push through a provider you connect, such as Firebase Cloud Messaging, APNs, Expo or OneSignal itself. The free Community edition allows one dashboard user."
    import: no
  notifo:
    fit: "For the notifications your product sends, not marketing: from one API, Notifo sends mobile push through Firebase, web push, email, SMS and an in-app notification bell, with topic subscriptions and per-user channel preferences, free under the MIT licence. It has no audience segments or campaigns and cannot use OneSignal as a provider, its last release came out in November 2022 and was labelled beta, and its community is small."
    import: no
moving: |
  There is no importer from OneSignal. Create the first account in Novu, then connect your push provider under Integrations: Firebase Cloud Messaging and APNs send directly, or you can keep OneSignal as Novu's push provider and use Novu for the workflows, inbox and other channels. Add your users as Novu subscribers through the API, with the device tokens your apps already collect, and rebuild each notification as a workflow. Change your app's send calls to Novu's API and keep OneSignal campaigns running until the product notifications have moved.

  Notifo has no importer either. Open your Notifo address and create the admin account on the setup page, then create an app, add your providers under Integrations, such as SMTP or Amazon SES for email, Twilio for SMS and Firebase for mobile push, which replaces OneSignal for push, since Notifo cannot use it as a provider, and give your backend the app's API key. Add your users and the topics they subscribe to through the API, recreate your messages as templates, and add Notifo's web plugin if you want an in-app notification bell.
faq:
  - q: "Can Novu send push notifications like OneSignal?"
    a: "Yes, through a push provider you connect: Firebase Cloud Messaging, APNs, Expo, OneSignal and others. Novu runs the workflow and picks the channel; the provider delivers the push."
  - q: "Does Novu have OneSignal's marketing campaigns and segments?"
    a: "No. Novu is for product and transactional notifications triggered by your app, such as an order update or a new comment. For marketing messages to audience segments, keep a marketing tool alongside it."
  - q: "Can I keep OneSignal and use Novu too?"
    a: "Yes. OneSignal is one of Novu's push providers, so Novu can run your workflows, in-app inbox, email and SMS while push still goes out through your OneSignal account."
  - q: "Can Notifo send push notifications like OneSignal?"
    a: "Yes. Notifo sends mobile push through Firebase Cloud Messaging, which you connect, and web push to browsers itself, with keys Cloudgate generates for each install. It has no marketing segments or campaigns."
  - q: "Should I choose Novu or Notifo?"
    a: "Novu for most teams, and the only one of the two that can keep OneSignal as its push provider while you move. Choose Notifo for a lighter service, one app and a MongoDB database, that sends push through Firebase and web push itself, under the MIT licence with no paid edition, if you can accept that its last release came out in 2022."
cost: "Yes, Novu's Community edition is free and open source under the MIT licence, with no per-message fee. You pay the email, SMS and push providers you connect for what they send. A few features, such as more than one team member, translations and single sign-on, are only in Novu Cloud or its paid Enterprise edition. Notifo is free under the MIT licence too, with no paid edition. To run either you need Cloudgate and a server: use hosted Cloudgate, which can also provide the server, or install Cloudgate on a server of your own for free. Cloudgate's plans and prices are at cloudgate.octabyte.io/pricing."
developer: "Yes. Cloudgate installs Novu and gives it a secure web address, but a developer has to change your app to trigger Novu's workflows through its API, register your users and their device tokens as subscribers, and add Novu's Inbox component if you want in-app notifications. Notifo is the same: your backend sends events to its API with the app's API key."
---

OneSignal is a hosted messaging service best known for push notifications to phone apps and websites, which also sends in-app messages, email and SMS, with audience segments for marketing.

Developers look for an alternative when they want one place for every notification their product sends, across an in-app inbox, email, SMS, push and chat, with the workflows and subscriber data on their own server. A self-hosted Novu does that with no per-message fee, and can even keep OneSignal as its push provider. It is not a marketing tool, though: it has no audience segments or campaigns, and its free Community edition is built for one dashboard user. Notifo is a lighter, MIT-licensed option with no paid edition that sends push through Firebase, though its last release dates from 2022.
