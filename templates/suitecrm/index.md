---
tagline: A full self-hosted CRM for sales, quotes, support and campaigns.
category: customers-sales
alternativeTo: [salesforce, dynamics-365-sales, sugarcrm, zoho-crm, hubspot]
ease: easy
easeNote: SuiteCRM installs itself; sign in as your admin user with the password shown in Cloudgate, then add your team and set up email.
license: AGPL-3.0-only
goodFor: Organisations that want a full Salesforce-style suite, with quotes, cases, campaigns, reports and workflows all included free
features:
  - title: Keep every customer in one place
    text: Accounts, contacts, leads and sales deals are linked, with each record's calls, meetings, emails, notes and documents on one page.
  - title: Send quotes and invoices
    text: Build quotes, invoices and contracts from your product list and print them as branded PDFs.
  - title: Handle support cases
    text: Turn customer emails into cases, track them to the end and answer common questions in a knowledge base.
  - title: Run email campaigns
    text: Send campaigns to target lists, see opens, clicks and bounces, and ask customers for feedback with surveys.
  - title: Automate routine work
    text: Workflows assign new records, escalate late cases, send alerts and update fields for you.
  - title: Report on anything
    text: Build reports with filters, groups and charts, pin them to your dashboard and have them emailed on a schedule.
  - title: Share a calendar
    text: Plan calls, meetings and tasks in shared calendar views that sync both ways with Google Calendar or a CalDAV calendar.
  - title: Shape it to your business
    text: Add fields, change layouts and build new record types without code, and decide who sees which records.
switching:
  gain:
    - No per-user fee, however many people you add
    - Quotes, invoices, cases, campaigns, reports and workflows all in the free app, with no paid tiers
    - Your customer list and sales history stay on your own server
    - Your own fields, layouts and record types without a higher plan
  different:
    - Some screens look dated, and it takes longer to learn than a simpler CRM
    - No official phone app; you use it in the phone's browser
    - Far fewer ready-made add-ons than Salesforce's AppExchange, and many SuiteCRM Store add-ons are paid
    - Security updates come often, so update it promptly
faq:
  - q: Is SuiteCRM free?
    a: Yes, SuiteCRM is free and open source under the AGPL-3.0 licence, with no per-user fee and no paid tiers; every built-in module is included. SuiteCRM Ltd sells hosting, setup help and support separately, and some add-ons in the SuiteCRM Store cost extra.
  - q: Is SuiteCRM a good alternative to Salesforce?
    a: Yes, if you want a broad CRM suite without per-user licences. SuiteCRM covers sales, quotes, invoices and contracts, support cases with a knowledge base, email campaigns, reports and workflows in one free app. It has an older-looking interface in places, no official phone app and far fewer add-ons than Salesforce.
  - q: How do I sign in to SuiteCRM the first time?
    a: SuiteCRM installs itself on the first start, so there is no setup wizard. Open its web address and sign in with the admin username you chose when you deployed it (admin unless you changed it) and the password Cloudgate created, shown on the app's variables page in Cloudgate. It starts empty, with no sample data; set up outgoing mail in Admin, Email Settings.
  - q: Can I import my data from Salesforce into SuiteCRM?
    a: Yes, by CSV file. Export your accounts, contacts, leads or opportunities from Salesforce as CSV files and bring them in with SuiteCRM's import wizard. Salesforce workflows and reports don't carry over and need to be set up again.
  - q: Is there a SuiteCRM phone app?
    a: No. SuiteCRM has no official phone app, but SuiteCRM 8 adapts to small screens, so you use it in your phone's browser.
  - q: What is the difference between SuiteCRM and SugarCRM?
    a: SuiteCRM began as a fork of SugarCRM's open-source Community Edition, which SugarCRM no longer makes, and it keeps the same accounts, contacts, leads, opportunities and cases. SuiteCRM is free and open source; SugarCRM is a paid product.
  - q: How do I back up self-hosted SuiteCRM?
    a: "Back up SuiteCRM's two volumes: suitecrm-db-data holds the MariaDB database with every record, and suitecrm-data holds the app, its settings and uploaded documents. Keep a copy of the DB_PASSWORD, DB_ROOT_PASSWORD and ADMIN_PASSWORD variables too. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/dashboard.webp
    alt: "The SuiteCRM 8 home dashboard, with a My Open Opportunities list showing account, amount, expected close date and sales stage, a My Leads list with names, emails and status, and a stacked bar chart of all opportunities by lead source and outcome; tabs for Dashboard, Pipeline, Reports and Actions across the top"
    caption: "The home dashboard: your open deals, new leads and a pipeline chart."
    credit:
      text: "SuiteCRM documentation · GFDL-1.3"
      url: https://github.com/salesagility/SuiteDocs/blob/70620e6a4ca3586e0602c0f17b845c5489185c32/static/images/en/8.x/user/core-concepts/homepage-with-dashlets.png
  - src: screenshots/contact-record.webp
    alt: "A SuiteCRM 8 contact record with the menu for Contacts, Accounts, Opportunities, Leads, Quotes, Calendar and Documents, tabs showing phone, job title, account, email addresses and address, a timeline of the last call and email on the right, and links to the contact's activities, history, documents, opportunities, leads, campaigns and cases"
    caption: "A contact record with details, recent activity and everything linked to the person."
    credit:
      text: "SuiteCRM documentation · GFDL-1.3"
      url: https://github.com/salesagility/SuiteDocs/blob/70620e6a4ca3586e0602c0f17b845c5489185c32/static/images/en/8.x/admin/release/Full-View-880.png
  - src: screenshots/contacts-list.webp
    alt: "The SuiteCRM Contacts list with 244 records in columns for name, job title, account, email, city, office phone and assigned user, with checkboxes, a Bulk Action menu and quick buttons on each row to log a call, meeting, task or email"
    caption: "The contacts list, with bulk actions and one-click calls, meetings, tasks and emails."
    credit:
      text: "SuiteCRM documentation · GFDL-1.3"
      url: https://github.com/salesagility/SuiteDocs/blob/70620e6a4ca3586e0602c0f17b845c5489185c32/static/images/en/8.x/user/core-concepts/list-view.png
  - src: screenshots/calendar.webp
    alt: "The SuiteCRM calendar in week view for one user, with a call, a task to update expected close dates, a project plan meeting and a pricing discussion, and buttons for day, week, month, shared month and shared week views"
    caption: "The calendar, with personal and shared views of calls, meetings and tasks."
    credit:
      text: "SuiteCRM documentation · GFDL-1.3"
      url: https://github.com/salesagility/SuiteDocs/blob/70620e6a4ca3586e0602c0f17b845c5489185c32/static/images/en/8.x/user/daily-activities/calendar/calendar-week-view.png
---

SuiteCRM is a free, open-source CRM (customer relationship management) app that you can self-host as an alternative to Salesforce, with sales, quotes and invoices, support cases, email campaigns, reports and workflows in one place. Every module is included, there are no paid tiers and there is no per-user fee.

Each customer's company, contacts, deals, calls, emails and cases are linked, so anyone on the team sees the whole story before calling. A small manufacturer, for example, could track a lead from a trade show, turn it into a deal, send a branded quote and invoice from its product list, and later log the customer's support emails as cases with a workflow that flags any left unanswered.

SuiteCRM works in any web browser, including on a phone, though there is no official phone app. It syncs calendars with Google Calendar or a CalDAV server, connects to your mailboxes, and imports contacts and deals from other CRMs by CSV file.

Cloudgate installs SuiteCRM 8 on a server Cloudgate provides or one you connect, together with its database, and gives it a secure web address. There is no official SuiteCRM install package for this, so the template uses a community-maintained one that contains the unmodified SuiteCRM release. Sign in as your admin user with the password shown in Cloudgate; the app starts empty.
