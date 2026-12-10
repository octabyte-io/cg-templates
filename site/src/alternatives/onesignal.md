---
apps:
  novu:
    fit: "A fit for the notifications your product sends to its users: one API and workflows deliver to an in-app inbox, email, SMS, push and chat, with digests and preferences users set. It is a developer tool rather than a marketing one: it has no audience segments or campaign tools, and it sends push through a provider you connect, such as Firebase Cloud Messaging, APNs, Expo or OneSignal itself. The free Community edition allows one dashboard user."
    import: no
moving: |
  There is no importer from OneSignal. Create the first account in Novu, then connect your push provider under Integrations: Firebase Cloud Messaging and APNs send directly, or you can keep OneSignal as Novu's push provider and use Novu for the workflows, inbox and other channels. Add your users as Novu subscribers through the API, with the device tokens your apps already collect, and rebuild each notification as a workflow. Change your app's send calls to Novu's API and keep OneSignal campaigns running until the product notifications have moved.
faq:
  - q: "Can Novu send push notifications like OneSignal?"
    a: "Yes, through a push provider you connect: Firebase Cloud Messaging, APNs, Expo, OneSignal and others. Novu runs the workflow and picks the channel; the provider delivers the push."
  - q: "Does Novu have OneSignal's marketing campaigns and segments?"
    a: "No. Novu is for product and transactional notifications triggered by your app, such as an order update or a new comment. For marketing messages to audience segments, keep a marketing tool alongside it."
  - q: "Can I keep OneSignal and use Novu too?"
    a: "Yes. OneSignal is one of Novu's push providers, so Novu can run your workflows, in-app inbox, email and SMS while push still goes out through your OneSignal account."
cost: "Yes, Novu's Community edition is free and open source under the MIT licence, with no per-message fee. You pay the email, SMS and push providers you connect for what they send. A few features, such as more than one team member, translations and single sign-on, are only in Novu Cloud or its paid Enterprise edition. To run it you need Cloudgate and a server: use hosted Cloudgate, which can also provide the server, or install Cloudgate on a server of your own for free. Cloudgate's plans and prices are at cloudgate.octabyte.io/pricing."
developer: "Yes. Cloudgate installs Novu and gives it a secure web address, but a developer has to change your app to trigger Novu's workflows through its API, register your users and their device tokens as subscribers, and add Novu's Inbox component if you want in-app notifications."
---

OneSignal is a hosted messaging service best known for push notifications to phone apps and websites, which also sends in-app messages, email and SMS, with audience segments for marketing.

Developers look for an alternative when they want one place for every notification their product sends, across an in-app inbox, email, SMS, push and chat, with the workflows and subscriber data on their own server. A self-hosted Novu does that with no per-message fee, and can even keep OneSignal as its push provider. It is not a marketing tool, though: it has no audience segments or campaigns, and its free Community edition is built for one dashboard user.
