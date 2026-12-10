---
apps:
  novu:
    fit: "Covers Courier's core job: one API sends to an in-app inbox, email, SMS, push and chat, with workflows built in a dashboard or in code, digests that batch many events into one message, a block-based email editor and preferences your users set. The free self-hosted Community edition allows one dashboard user, has no translations, single sign-on or email open and delivery tracking, and its inbox keeps a small Novu branding line."
    import: no
moving: |
  There is no importer from Courier, so you rebuild your notifications in Novu. Create the first account at the dashboard's sign-up page and connect the providers you used through Courier, such as Amazon SES, SendGrid, Postmark, Twilio or Firebase Cloud Messaging, under Integrations. Recreate each notification as a Novu workflow, rebuild your email designs in its block editor or as HTML, and add your users as subscribers through the API. Replace Courier's inbox with Novu's Inbox component, change your app's send calls to Novu's API, and keep Courier running until the new workflows have been tested in Novu's Development environment and moved to Production.
faq:
  - q: "Does Novu have a notification designer like Courier?"
    a: "Yes, for email. Novu has a block-based email editor and an HTML editor with reusable layouts, and you build the workflow around it in the dashboard or in code."
  - q: "Can Novu send to Slack, Microsoft Teams and Discord?"
    a: "Yes. Novu sends chat messages to Slack, Discord, Microsoft Teams, Telegram and others, next to email, SMS, push and its in-app inbox."
  - q: "What does the self-hosted Novu leave out?"
    a: "Team features and some tracking. The free Community edition allows one dashboard user, signs in with email and password only, has two environments, and has no workflow translations or email open and delivery tracking. Those are in Novu Cloud or its Enterprise edition."
cost: "Yes, Novu's Community edition is free and open source under the MIT licence, with no per-message fee. You pay the email, SMS and push providers you connect for what they send. A few features, such as more than one team member, translations and single sign-on, are only in Novu Cloud or its paid Enterprise edition. To run it you need Cloudgate and a server: use hosted Cloudgate, which can also provide the server, or install Cloudgate on a server of your own for free. Cloudgate's plans and prices are at cloudgate.octabyte.io/pricing."
developer: "Yes. Cloudgate installs Novu and gives it a secure web address, but a developer has to change your app to trigger Novu's workflows through its API instead of Courier's and add Novu's Inbox component to your front end."
---

Courier is a hosted notification service for developers: one API sends a product's messages to email, SMS, push, chat and an in-app inbox, with a visual designer for the messages and preferences users can set.

Teams look for an alternative because Courier runs only in its own cloud, so every notification and the data about who receives it pass through Courier's platform. A self-hosted Novu covers the same core job on your own server: one API, workflows, an in-app inbox, an email editor and user preferences, with no per-message fee. In return you run it yourself, connect your own delivery providers, and its free Community edition is built for one dashboard user.
