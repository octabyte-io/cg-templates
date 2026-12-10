---
tagline: Self-hosted sales CRM for leads, deals, email and calls.
category: customers-sales
alternativeTo: [pipedrive, salesforce, hubspot, zoho-crm]
ease: some-setup
easeNote: Sign in as Administrator with the password Cloudgate generated, open the CRM, then connect your sales mailbox and invite your team.
license: AGPL-3.0-only
goodFor: Small sales teams and ERPNext users that want leads, deals and calls in one CRM with unlimited users
features:
  - title: Move deals across a board
    text: Drag deals from Qualification to Proposal, Negotiation, Ready to Close and Won or Lost, with each deal's value and owner on its card.
  - title: See every lead on one page
    text: Emails, calls, comments, tasks, notes and files sit in tabs on the lead or deal, and a lead becomes a deal in one click.
  - title: Save the views your team uses
    text: Filter, sort and pick columns in list or Kanban views, then save them for yourself or share them with everyone.
  - title: Send email from the CRM
    text: Connect your mailbox to send and receive email on each lead and deal, and reuse email templates for common replies.
  - title: Call and log calls
    text: Connect Twilio or Exotel to call from the CRM, record calls and keep a log of each call with notes.
  - title: Share leads fairly
    text: Assignment rules hand new leads to each salesperson in turn or to whoever has the fewest, and response targets track how fast each lead gets a first reply.
  - title: Catch leads from your ads
    text: Leads from Facebook and Instagram lead ads come into the CRM by themselves, next to leads you add or import.
  - title: Quote from ERPNext
    text: If you run ERPNext, create quotations and sales orders straight from a deal.
switching:
  gain:
    - No fee per user, with unlimited users on your own server
    - Leads, deals, emails and call recordings stay on your own server
    - Calling, assignment rules, response targets and dashboards included, with no paid edition
    - Quotations and sales orders from ERPNext if you already use it
  different:
    - No importer from Pipedrive, Salesforce or HubSpot; old data comes in from CSV or Excel files
    - No marketing tools such as email campaigns or newsletters
    - Far fewer ready-made integrations, and calling needs your own Twilio or Exotel account
    - No phone app in the stores; you add the CRM to your phone's home screen from the browser
faq:
  - q: Is Frappe CRM free?
    a: Yes, Frappe CRM is free and open source under the AGPL-3.0 licence, with unlimited users and no fee per user. The self-hosted app is the whole product; Frappe only sells optional hosting on Frappe Cloud.
  - q: Is Frappe CRM a good alternative to Pipedrive or Salesforce?
    a: Yes, for small sales teams that work from a deal pipeline. Frappe CRM has a drag-and-drop board, lead and deal pages, email, calling, assignment rules and dashboards with no fee per user. Salesforce and Pipedrive add marketing tools, phone apps, AI and large app marketplaces that Frappe CRM does not have.
  - q: How do I sign in to Frappe CRM the first time?
    a: Sign in to Frappe CRM as Administrator with the password Cloudgate generated, shown on the app's variables page in Cloudgate, then open your address followed by /crm. From there you connect your email under Settings and invite your team as Sales User, Manager or Admin.
  - q: Can I import my leads and deals from another CRM?
    a: Yes, Frappe CRM imports leads, deals, contacts and organisations from CSV or Excel files, so export them from your old CRM as a spreadsheet first. There is no direct importer from Pipedrive, Salesforce or HubSpot.
  - q: Does Frappe CRM work with ERPNext?
    a: Yes, Frappe CRM is made by the same company as ERPNext and connects to an ERPNext system, so you can create quotations and sales orders from a deal. Both run on the Frappe Framework, as does Frappe Helpdesk.
  - q: Is there a Frappe CRM phone app?
    a: No, there is no Frappe CRM app in the App Store or Google Play. Frappe CRM works in a phone's browser and can be installed on the home screen like an app, to update deals and tasks on the go.
  - q: How do I back up self-hosted Frappe CRM?
    a: "Back up the MariaDB volume (crm-db-data), which holds your leads, deals, contacts and settings, and the sites volume (crm-sites), which holds uploaded files and the site's configuration with its encryption key, from the same moment, and keep a copy of the DB_ROOT_PASSWORD and ADMIN_PASSWORD variables. The logs and Redis volumes hold only working data. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/deals-kanban.webp
    alt: "The Frappe CRM deals Kanban board, with columns Qualification, Proposal/Quotation, Negotiation and Ready to Close, cards showing each organisation, deal value, email, phone, owner and age, and a sidebar with Leads, Deals, Contacts, Organizations, Notes, Tasks, Call Logs, Email Templates and saved views"
    caption: "The deal pipeline: drag each deal from stage to stage."
    credit: { text: "Frappe CRM · AGPL-3.0", url: https://github.com/frappe/crm/blob/v16.8.0/.github/screenshots/FrappeCRMHeroImage.png }
  - src: screenshots/lead-page.webp
    alt: "A Frappe CRM lead page for Ms Bessie Cooper with tabs for Activity, Emails, Comments, Calls, Tasks, Notes, Attachments and WhatsApp, an activity timeline with a sent email, a side panel with her organisation, source and lead owner, the status Contacted and a Convert to Deal button"
    caption: "One lead: every email, call and note, and its details beside them."
    credit: { text: "Frappe CRM · AGPL-3.0", url: https://github.com/frappe/crm/blob/v16.8.0/.github/screenshots/LeadPage.png }
  - src: screenshots/leads-list.webp
    alt: "The Frappe CRM leads list with Filter, Sort and Columns buttons and a table of leads showing name, organisation, status New, Contacted, Qualified or Nurture, email, mobile number, assigned salesperson and last change"
    caption: "The leads list, with each lead's status and who it is assigned to."
    credit: { text: "Frappe CRM · AGPL-3.0", url: https://github.com/frappe/crm/blob/v16.8.0/.github/screenshots/LeadList.png }
  - src: screenshots/call-log.webp
    alt: "The Frappe CRM call logs list with a Call Details window open, showing an outgoing call to a lead, its date, a 54-second duration, the status Completed, a player for the call recording and the salesperson's call notes"
    caption: "Call logs, with the recording and notes for each call."
    credit: { text: "Frappe CRM · AGPL-3.0", url: https://github.com/frappe/crm/blob/v16.8.0/.github/screenshots/CallLog.png }
---

Frappe CRM is a free, open-source, self-hosted sales CRM for tracking leads and deals, a replacement for Pipedrive or Salesforce with unlimited users and no fee per user. Your team works deals on a drag-and-drop board, keeps every email, call, note and task on the lead or deal, and shares new leads fairly with assignment rules.

It comes from Frappe, the makers of ERPNext and Frappe Helpdesk, and suits small and growing sales teams. A solar installer, for example, can pull enquiries from its Facebook lead ads into the CRM, hand each one to the next salesperson in turn, call the customer through Twilio with the call recorded on the lead, and drag the deal to Won once the quote is signed.

Frappe CRM connects to ERPNext for quotations and sales orders, to Twilio or Exotel for calls, and imports leads and contacts from CSV or Excel. It has no marketing tools, and on a phone you add it to your home screen from the browser.

Cloudgate installs Frappe CRM on a server Cloudgate provides or one you connect, with the database it needs and a secure web address. Sign in as Administrator, connect your sales mailbox and invite your team. Your customer data stays on your server.
