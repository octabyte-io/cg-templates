---
tagline: A free, open-source CRM with a drag-and-drop sales pipeline.
category: customers-sales
alternativeTo: [pipedrive, salesforce, hubspot, zoho-crm]
ease: some-setup
easeNote: You sign in with the email you typed at setup and the password Cloudgate generated, then add your email server so Krayin can send mail.
license: MIT
goodFor: Small sales teams that want a simple pipeline CRM with quotes and no per-user fee
features:
  - title: Follow every deal on a pipeline board
    text: Drag leads from New to Follow Up, Prospect, Negotiation and Won or Lost, each with its value, source, owner and close date.
  - title: Keep people and companies together
    text: Store contacts and the organisations they work for, and see every lead linked to them.
  - title: Log calls, meetings and notes
    text: Each lead has a timeline of activities, notes, files and emails, so anyone on the team can pick it up.
  - title: Send quotes from your product list
    text: Add your products and attach quotes to a lead, in the currency you choose at setup.
  - title: Capture leads from your website
    text: Build a web form, put it on your site, and each enquiry arrives in the CRM as a new lead.
  - title: Automate the routine steps
    text: Workflows and webhooks take care of routine steps, and email templates and campaigns reach your contacts.
  - title: Import from a spreadsheet
    text: Bring in leads, people and products from CSV files, and export lists when you need them.
  - title: Choose who sees what
    text: Set roles and groups for your team, and add your own fields to leads and contacts.
switching:
  gain:
    - No fee per user; you pay only for your server
    - Your customer and sales data stay on your own server
    - Open source under the MIT licence
    - Products, quotes and web forms are included, not a higher plan
  different:
    - Far fewer ready-made integrations; WhatsApp, VoIP and others are paid extensions
    - Reporting is a single dashboard, not a full reports builder
    - No official phone app
    - There is no importer from Pipedrive or Salesforce, only CSV files
faq:
  - q: Is Krayin CRM free?
    a: Yes, Krayin CRM is free and open source under the MIT licence, with no fee per user. You pay only for your server. Webkul, its maker, also sells paid extensions such as WhatsApp, VoIP and multi-tenant SaaS, and a hosted version.
  - q: Is Krayin a good alternative to Pipedrive?
    a: Yes, if you want a Pipedrive-style deal board without a monthly fee per seat. Krayin has the drag-and-drop pipeline, activities, email, products and quotes, but far fewer integrations, simpler reports and no phone app.
  - q: How do I sign in to Krayin the first time?
    a: Open your Krayin address followed by /admin and sign in with the admin email you typed during setup and the password Cloudgate generated, which you find on the app's variables page. There is no sign-up page and no setup wizard; you go straight to the dashboard.
  - q: Can I import my contacts and leads into Krayin?
    a: Yes, Krayin imports leads, people and products from CSV files. Export them from your current CRM as a spreadsheet first; there is no direct importer from Pipedrive, Salesforce or HubSpot.
  - q: Does Krayin send and receive email?
    a: Yes, once you add your email server. Krayin can send email from each lead and read incoming mail into the CRM, but nothing is sent or received until you set up your email details yourself.
  - q: Is there a Krayin phone app?
    a: No, there is no official free phone app. The CRM works in a phone's browser, and Webkul sells phone apps as paid extensions.
  - q: What server size do I need for Krayin?
    a: A small server is enough to start, so Cloudgate asks for one; Krayin is one web app plus a MySQL database. Krayin's own guide lists 3 GB of memory or more, so move to a bigger server as your team and data grow.
  - q: How do I back up self-hosted Krayin?
    a: "Back up the MySQL volume (krayin-db-data), which holds your leads, contacts, quotes and settings, and the storage volume (krayin-storage), which holds uploaded files and email attachments, and keep a copy of the APP_KEY and DB_PASSWORD variables. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/leads-pipeline.webp
    alt: "The Krayin leads board for a coffee roaster, with columns New, Follow Up, Prospect, Negotiation, Won and Lost, each showing its total value, and cards with the contact, their company, a lead title such as Bistro house blend switch, the owner, value, source and type"
    caption: "The pipeline board: every deal and its value, stage by stage."
  - src: screenshots/dashboard.webp
    alt: "The Krayin dashboard with won and lost revenue, average lead value, counts of leads, persons and organisations, open leads by stage, a leads-per-day chart and revenue by source"
    caption: "The dashboard: revenue won, open leads by stage and where leads come from."
  - src: screenshots/lead-detail.webp
    alt: "A Krayin lead called Bistro house blend switch, with a stage bar from New to Negotiation, Mail, File, Note and Activity buttons, its value, source, type, owner and close date, the contact at Pine Hill Bistro, and a timeline with a planned tasting visit and a note"
    caption: "A lead: its stage, contact, activities and notes in one place."
  - src: screenshots/contacts.webp
    alt: "The Krayin persons list with names, email addresses, phone numbers and organisations, and Export and Create Person buttons"
    caption: "Your contacts and the organisations they work for."
---

Self-hosted Krayin CRM is a free, open-source CRM from Webkul, and an alternative to Pipedrive, Salesforce, HubSpot and Zoho CRM. Your sales team keeps its leads on a drag-and-drop pipeline board, with the people and companies behind them, products and quotes, calls, meetings, notes and email, all on your own server.

It suits small and medium sales teams that want a straightforward CRM with no fee per user. A coffee roaster selling wholesale, for example, could add a web form to its website so every café enquiry becomes a lead, log the tasting visit on that lead, send a quote for its house blend and drag the deal to Won when the café signs.

Krayin imports leads, people and products from CSV files, has workflows and webhooks for routine steps, and sends email templates and campaigns to your contacts. Integrations such as WhatsApp and VoIP, and the phone apps, are paid extensions; the CRM itself works in a phone's browser.

Cloudgate installs Krayin and its database on a server Cloudgate provides or one you connect, creates your admin account and gives it a secure web address. Sign in at /admin with your email and the generated password, then add your email server so Krayin can send and receive mail.
