---
tagline: Self-hosted newsletters for several teams, with no per-contact fee.
category: customers-sales
alternativeTo: [mailchimp, mailerlite, brevo]
ease: some-setup
easeNote: You sign in as admin with the password Cloudgate generated, then connect your own SMTP server or Amazon SES account before your first campaign.
license: GPL-3.0-only
goodFor: Organisations with several teams or brands sharing one newsletter tool
features:
  - title: Keep your subscriber lists
    text: Build lists with your own custom fields, import subscribers from a CSV file and export them again at any time.
  - title: Send to the right people
    text: Create segments with nested rules, such as subscribers in one city who joined this year.
  - title: Design your emails
    text: Use the Mosaico drag-and-drop editor, a rich-text editor, or write your own HTML or MJML in the code editor.
  - title: Run regular, RSS and triggered campaigns
    text: Send one-off newsletters, mail new blog posts from an RSS feed, or send emails when a subscriber does something.
  - title: See opens, clicks and bounces
    text: Each campaign tracks who opened it and clicked its links, and handles bounces and complaints from your sending service.
  - title: Collect sign-ups
    text: Put a customisable subscription form on your website, with double opt-in and an unsubscribe link in every email.
  - title: Share one tool between teams
    text: Give each user only the permissions they need, and keep each team's or brand's lists apart in namespaces.
  - title: Connect other tools
    text: Other apps can add and remove subscribers or send emails from a template through the API.
switching:
  gain:
    - No price per contact, however big your lists grow
    - Subscriber lists and campaign statistics stay on your server
    - You choose the email sending service and what it costs
    - Several teams or brands with separate permissions in one place
  different:
    - You connect and look after your own SMTP server or Amazon SES account
    - The stable release dates from 2021 and its screens look dated
    - No landing pages, ads or ready-made customer journeys
    - Only subscribers move across, as a CSV file; campaigns and templates do not
faq:
  - q: Is Mailtrain free?
    a: Yes, Mailtrain is free and open source under the GPL-3.0 licence, with no paid edition and no fee per subscriber. You pay only for your server and the email sending service you choose.
  - q: Is Mailtrain a good alternative to Mailchimp?
    a: Yes, for sending newsletters to your own lists without a per-contact price. It has the same core of lists, segments, email templates, campaigns and open and click tracking. Mailchimp has a more polished builder, landing pages and journeys, and it handles delivery for you, while with Mailtrain you connect your own sending service and look after deliverability yourself.
  - q: Is Mailtrain still maintained?
    a: "Yes, it is being revived, but the stable line is old. The last stable release, version 2 from June 2021, is the one this template installs. Version 3 has been in release candidate testing since November 2026 (3.0.0-rc.2); it updates the app but drops RSS and triggered campaigns, custom reports and the version 2 API. The template will move to version 3 once it is a stable release."
  - q: How do I sign in to Mailtrain the first time?
    a: "Sign in as admin at /login on Mailtrain's admin address, with the password Cloudgate generated, shown on the app's variables page; Mailtrain's usual default of admin and test is not used. Mailtrain sets the admin password to that variable every time it starts, so change the password there, not inside the app, or the old one comes back after a restart."
  - q: How does Mailtrain send email?
    a: Mailtrain sends through an SMTP server or Amazon SES account you connect under Administration, Send Configurations. Mailtrain's built-in sender is turned off in this template, so edit the ready-made send configuration called System with your sending service's details, pick System when you create a list, and set up SPF and DKIM for your domain before the first campaign.
  - q: Can I import my subscribers from Mailchimp into Mailtrain?
    a: Yes, export your audience from Mailchimp as a CSV file and import it into a Mailtrain list from the list's Imports tab. Campaigns and email templates do not come across.
  - q: How do I back up self-hosted Mailtrain?
    a: "Back up its volumes together: the MariaDB database (mailtrain-db-data), which holds lists, subscribers, campaigns, templates and settings, the uploaded files (mailtrain-files) and the Redis data (mailtrain-redis-data). In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage. Restore puts them all back together. Keep a copy of the stack's variables too, for the database and admin passwords."
screenshots:
  - src: screenshots/list-subscribers.webp
    alt: "The Mailtrain Subscribers page of the list Northwind Bakery Newsletter, with tabs for Subscribers, Edit, Fields, Segments, Imports, Triggers and Share, buttons for the subscription form, CSV export and adding a subscriber, and a table of subscribed people with their email, first and last name"
    caption: "A list's subscribers, with its fields, segments, imports and triggers one tab away."
  - src: screenshots/lists.webp
    alt: "The Mailtrain Lists page showing three lists, Baking Classes, Northwind Bakery Newsletter and Wholesale Customers, with their subscriber counts, descriptions and namespace, and buttons to create a list or a custom form"
    caption: "All your mailing lists in one place, each in its own namespace."
---

Mailtrain is a self-hosted, open-source newsletter and email marketing app, a free alternative to Mailchimp and MailerLite. You keep subscriber lists with your own fields, design emails in a drag-and-drop or code editor, and send campaigns through your own email sending service, with opens, clicks, bounces and unsubscribes tracked for each one.

It suits organisations where several teams or brands share one tool. Each user gets only the permissions they need, and namespaces keep each team's lists and campaigns apart. A bakery, for example, could send a weekly newsletter to its customers, a separate offer to wholesale buyers, and an automatic welcome email when someone signs up for a baking class.

Mailtrain sends through an SMTP server or Amazon SES account you connect, so you choose the provider and pay its price instead of a fee per contact. A sign-up form on your website adds subscribers on their own, and other tools can use its API. Be aware that the stable version dates from 2021 and looks dated; version 3 is in testing.

Cloudgate installs Mailtrain with its database on a medium server, Cloudgate's or one you connect, and gives it three secure web addresses: one for you, one for the email editors and one for your subscribers' sign-up and unsubscribe pages.
