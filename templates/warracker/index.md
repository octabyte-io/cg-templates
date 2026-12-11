---
tagline: A warranty tracker that reminds you before a warranty runs out.
title: "Warracker: self-hosted warranty tracker"
category: inventory-assets
ease: easy
easeNote: You create the first account, which becomes the admin, then add your products and their receipts.
license: AGPL-3.0-only
goodFor: Households and small offices that never want to miss a warranty end date
features:
  - title: Keep every warranty in one place
    text: Add each product with its purchase date and warranty length, an exact end date, or a lifetime warranty, and see the days left on its card.
  - title: Store receipts and manuals with it
    text: Attach the invoice, the manual, product photos and other files, or link to them, so the paperwork is there when something breaks.
  - title: Get a reminder before it ends
    text: Warracker warns you by email or through more than 100 push services, such as Discord, Slack, Telegram and ntfy, once at each warning you choose.
  - title: Follow a claim to the end
    text: Record each warranty claim with its status, dates, outcome and documents.
  - title: See everything at a glance
    text: A status dashboard counts active, expiring and expired warranties, adds up what your products cost and charts the end dates by month.
  - title: Find any product fast
    text: Search by product name, serial number, vendor, notes or tag, and switch between cards, a list and a table.
  - title: Share it with family or a team
    text: Give everyone their own account and let them see all warranties, or keep each person's list private.
  - title: Move your list in and out
    text: Import products from a spreadsheet as a CSV file, and export them as CSV or as a backup file with all your documents.
faq:
  - q: Is Warracker free?
    a: Yes, Warracker is free and open source under the AGPL-3.0 licence, with no paid edition and no limit on products or users. You pay only for the server it runs on.
  - q: How do I sign in to Warracker the first time?
    a: The first account you create at your Warracker address becomes the owner and admin; there is no default password. Once everyone who needs an account has one, turn off Registration Enabled in the admin site settings so strangers can't sign up.
  - q: How does Warracker remind me before a warranty ends?
    a: Warracker sends an alert before each warranty's end date, by email or through Apprise to more than 100 services such as Discord, Slack, Telegram and ntfy. Each warning is sent once, not every day. Email alerts need an outgoing mail server set up first.
  - q: Is there a Warracker phone app?
    a: No, there is no app-store app, but the website works on phones and tablets and can be added to your home screen like an app. On a phone you can take a photo of the product with the camera while adding it.
  - q: Can my family or team share one Warracker?
    a: Yes, each person gets their own Warracker account, and by default every signed-in user can see all warranties, with their invoices, manuals and photos. An admin can turn this shared view off or limit it to admins.
  - q: Can I import my warranties from a spreadsheet?
    a: Yes, Warracker imports warranties from a CSV file. Each row needs the product name and purchase date (as YYYY-MM-DD) plus a warranty length or an end date, unless it is a lifetime warranty.
  - q: How do I back up self-hosted Warracker?
    a: "Back up its database volume (warracker-db-data), which holds your warranties, claims and accounts, and its uploads volume (warracker-uploads), which holds receipts, manuals and photos, and keep a copy of the SECRET_KEY and DB_PASSWORD variables. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies both volumes from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/warranties.webp
    alt: "The Warracker warranty list in card view: a washer, vacuum, dishwasher, TV, stand mixer and headphones, each card showing a product photo, warranty length, end date, price, serial number, vendor, links to the invoice and manual, tags, and a status such as 2 days remaining, 127 days remaining, Void, Archived or Expired"
    caption: "Every product on one page, with its documents and the days left on its warranty."
    credit: { text: "Warracker · AGPL-3.0", url: "https://github.com/sassanix/Warracker/blob/1.0.9/images/dashboard-grid-2026.png" }
  - src: screenshots/status-dashboard.webp
    alt: "The Warracker status dashboard with counts of active, expiring soon, expired, archived and void warranties, a total value of 3,946 dollars, a doughnut chart by status, a bar chart of end dates by month, and a table of recently expired or soon-to-expire products"
    caption: "The status dashboard: what is covered, what ends soon and what has already run out."
    credit: { text: "Warracker · AGPL-3.0", url: "https://github.com/sassanix/Warracker/blob/1.0.9/images/status-dashboard-2026.png" }
  - src: screenshots/table-view.webp
    alt: "The same six warranties in the Warracker table view, one row per product with its details, days remaining or status, document links and tags, each row tinted by status"
    caption: "The table view puts every warranty in a row, tinted by status."
    credit: { text: "Warracker · AGPL-3.0", url: "https://github.com/sassanix/Warracker/blob/1.0.9/images/table-view-2026.png" }
---

Warracker is a free, open-source, self-hosted warranty tracker that keeps every product's warranty, receipt and manual in one place and reminds you before a warranty runs out. It replaces the shoebox of receipts, the spreadsheet of end dates and the paid phone app that only holds a few products for free.

You add a product with its purchase date and warranty length, attach the invoice and manual, and Warracker shows how many days are left. Before the end date it sends you an alert by email or to a chat app such as Slack, Discord or Telegram, and if something breaks you can record the claim. A small office could add its laptops, printers and coffee machine with their receipts, and get a message a month before each warranty ends, in time to have a fault repaired for free.

Several people can share one Warracker. It works in any browser, on phones too, connects to Paperless-ngx if you keep your documents there, and comes in 20 languages. If you also want to record where things are kept, HomeBox is the home inventory to pair it with.

Cloudgate installs Warracker on a server Cloudgate provides or one you connect, together with the database it needs, and gives it a secure web address. Your receipts and warranty records stay on your server.
