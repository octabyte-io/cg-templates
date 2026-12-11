---
apps:
  novu:
    fit: "Covers Courier's core job: one API sends to an in-app inbox, email, SMS, push and chat, with workflows built in a dashboard or in code, digests that batch many events into one message, a block-based email editor and preferences your users set. The free self-hosted Community edition allows one dashboard user, has no translations, single sign-on or email open and delivery tracking, and its inbox keeps a small Novu branding line."
    import: no
  notifo:
    fit: "One API and a management dashboard for email, SMS, mobile push, web push, an in-app notification bell and messengers, with email templates written in MJML and previewed live, per-language notification templates, retries and per-user channel preferences, all free under the MIT licence with no paid edition. It has no drag-and-drop designer or visual workflow builder like Courier's, its last release came out in November 2022 and was labelled beta, and its community is small."
    import: no
moving: |
  There is no importer from Courier, so you rebuild your notifications in Novu. Create the first account at the dashboard's sign-up page and connect the providers you used through Courier, such as Amazon SES, SendGrid, Postmark, Twilio or Firebase Cloud Messaging, under Integrations. Recreate each notification as a Novu workflow, rebuild your email designs in its block editor or as HTML, and add your users as subscribers through the API. Replace Courier's inbox with Novu's Inbox component, change your app's send calls to Novu's API, and keep Courier running until the new workflows have been tested in Novu's Development environment and moved to Production.

  Notifo has no importer either. Open your Notifo address and create the admin account on the setup page, then create an app, add your providers under Integrations, such as SMTP or Amazon SES for email, Twilio for SMS and Firebase for mobile push, and give your backend the app's API key. Add your users and the topics they subscribe to through the API, rebuild your Courier designs as MJML email templates and notification templates, and add Notifo's web plugin if you want an in-app notification bell.
faq:
  - q: "Does Novu have a notification designer like Courier?"
    a: "Yes, for email. Novu has a block-based email editor and an HTML editor with reusable layouts, and you build the workflow around it in the dashboard or in code."
  - q: "Can Novu send to Slack, Microsoft Teams and Discord?"
    a: "Yes. Novu sends chat messages to Slack, Discord, Microsoft Teams, Telegram and others, next to email, SMS, push and its in-app inbox."
  - q: "What does the self-hosted Novu leave out?"
    a: "Team features and some tracking. The free Community edition allows one dashboard user, signs in with email and password only, has two environments, and has no workflow translations or email open and delivery tracking. Those are in Novu Cloud or its Enterprise edition."
  - q: "Does Notifo have a designer like Courier?"
    a: "No. Notifo has an email template editor where you write MJML with Liquid placeholders and see a live preview, and per-language notification templates, but no drag-and-drop designer or visual workflow builder."
  - q: "Should I choose Novu or Notifo?"
    a: "Novu for most teams leaving Courier: its workflow builder and email editor are the closest to Courier's, and its community is much larger. Choose Notifo for a lighter service, one app and a MongoDB database, under the MIT licence with no paid edition, if you are happy to write templates in MJML and can accept that its last release came out in 2022."
cost: "Yes, Novu's Community edition is free and open source under the MIT licence, with no per-message fee. You pay the email, SMS and push providers you connect for what they send. A few features, such as more than one team member, translations and single sign-on, are only in Novu Cloud or its paid Enterprise edition. Notifo is free under the MIT licence too, with no paid edition. To run either you need Cloudgate and a server: use hosted Cloudgate, which can also provide the server, or install Cloudgate on a server of your own for free. Cloudgate's plans and prices are at cloudgate.octabyte.io/pricing."
developer: "Yes. Cloudgate installs Novu and gives it a secure web address, but a developer has to change your app to trigger Novu's workflows through its API instead of Courier's and add Novu's Inbox component to your front end. Notifo is the same: your backend sends events to its API with the app's API key."
---

Courier is a hosted notification service for developers: one API sends a product's messages to email, SMS, push, chat and an in-app inbox, with a visual designer for the messages and preferences users can set.

Teams look for an alternative because Courier runs only in its own cloud, so every notification and the data about who receives it pass through Courier's platform. A self-hosted Novu covers the same core job on your own server: one API, workflows, an in-app inbox, an email editor and user preferences, with no per-message fee. In return you run it yourself, connect your own delivery providers, and its free Community edition is built for one dashboard user. Notifo is a lighter, MIT-licensed option with no paid edition, though its last release dates from 2022.
