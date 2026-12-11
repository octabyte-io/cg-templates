---
app: warracker
vs: homebox
vsUrl: https://homebox.software
title: "Warracker vs HomeBox: warranties or inventory"
description: "Warracker vs HomeBox: both are free and self-hosted. Warracker is built around warranty end dates and alerts; HomeBox records everything you own."
lede: "Warracker or HomeBox comes down to what you want to keep track of: Warracker is built around warranties, with the days left, alerts before each one ends and a record of claims, while HomeBox is a home inventory of everything you own and where it is kept. Both are free, open source and self-hosted. Warracker suits anyone who keeps missing warranty end dates. HomeBox suits households and small offices that want to record belongings, locations and values."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid edition and no product or user limit; you pay only for the server"
    vs: "Free, with no paid edition and no item or user limit; you pay only for the server"
  - label: Hosting
    app: "On your own server, with a PostgreSQL database"
    vs: "On your own server, with a built-in SQLite database or PostgreSQL"
  - label: Source code
    app: "Open source, AGPL-3.0"
    vs: "Open source, AGPL-3.0"
  - label: Built for
    app: "Warranties: end dates, days left, receipts, manuals and claims"
    vs: "Belongings: what you own, where it is, its value, receipts and warranties"
  - label: Warranty alerts
    app: "Alerts by email, or through Apprise to 100+ services at the days you choose (7 and 30 by default)"
    vs: "Release 0.27.1 sends reminders for scheduled maintenance, by email, Slack, Discord, Telegram and others"
  - label: Locations and labels
    app: "None; tags, vendors and warranty types instead"
    vs: "Rooms, shelves and boxes nested as deep as you need, with printable QR code labels"
  - label: Import and export
    app: "CSV import and export, plus a backup ZIP with your documents, photos and claims"
    vs: "CSV import and export of items, locations and labels; attachments are not included"
  - label: Phone use
    app: "No app-store app; the website installs to a phone's home screen"
    vs: "No app-store app; works in a phone's browser, with a built-in QR scanner"
chooseApp:
  - "You mainly want to know when each warranty ends and get a message before it does."
  - "You want to choose when alerts arrive, such as 30 days and 7 days before the end date, each sent once."
  - "You want to record warranty claims with their status, dates, outcome and documents."
  - "You want a status dashboard of active, expiring and expired warranties, with end dates charted by month."
  - "You keep your documents in Paperless-ngx and want warranties linked to them."
chooseVs:
  - "You want a record of everything you own, not only the things that still have a warranty."
  - "You need to know where things are, in rooms, shelves and boxes, with QR code labels to print and scan."
  - "You want maintenance logs and reminders for the things you own."
  - "You want the lightest server: HomeBox uses less than 50 MB of memory when idle and needs no separate database."
moving: "Neither app imports from the other directly, but both speak CSV. Export your items from HomeBox as a CSV file, then rename the columns to the ones Warracker reads: HB.name becomes ProductName, HB.purchase_time becomes PurchaseDate (as YYYY-MM-DD), HB.warranty_expires becomes ExpirationDate, HB.lifetime_warranty becomes IsLifetime, and HB.serial_number, HB.purchase_price and HB.purchase_from become SerialNumber, PurchasePrice and Vendor. Warracker needs a purchase date on every row, so leave out or fill in items that have none, and keep only the items whose warranty you want to follow. Receipts, manuals and photos are not in HomeBox's CSV, so attach them in Warracker afterwards. Locations, labels and maintenance logs do not carry over; many people keep HomeBox for those and run Warracker beside it."
faq:
  - q: Is Warracker better than HomeBox?
    a: "Warracker is better than HomeBox for following warranties, with days left, alerts at the times you choose and claim records. HomeBox is better than Warracker for a full home inventory, with locations, QR code labels, values and maintenance logs. Both are free and self-hosted, so you can run the two side by side."
  - q: Is Warracker free?
    a: "Yes. Warracker is free and open source under the AGPL-3.0 licence, with no paid edition and no limit on products or users, and HomeBox is free under the same licence. To run Warracker you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: Can HomeBox track warranties?
    a: "Yes. HomeBox stores a warranty end date, a lifetime-warranty flag, warranty details, receipts and manuals with each item. In release 0.27.1 its reminders are for scheduled maintenance; a 30-day warranty reminder is documented for its next version. Warracker is built around warranties, with alerts at the days you choose and claim tracking."
  - q: Can I import my HomeBox items into Warracker?
    a: "Yes, through a CSV file. Export your items from HomeBox, rename the columns to Warracker's (ProductName, PurchaseDate and ExpirationDate, among others) and import the file into Warracker. Every row needs a purchase date, and receipts and photos have to be attached again in Warracker."
  - q: Can I use Warracker and HomeBox together?
    a: "Yes. Warracker and HomeBox do different jobs: HomeBox records what you own and where it is kept, and Warracker follows the warranties on the things that have one. Both run on your own server, and Cloudgate can install each of them."
sources:
  - title: HomeBox on GitHub
    url: https://github.com/sysadminsmedia/homebox
  - title: HomeBox notifiers
    url: https://homebox.software/en/user-guide/notifiers/
  - title: HomeBox CSV import
    url: https://homebox.software/en/advanced/import-csv/
  - title: HomeBox database settings
    url: https://homebox.software/en/quick-start/configure/database/
  - title: Warracker on GitHub
    url: https://github.com/sassanix/Warracker
  - title: Warracker user guide
    url: https://github.com/sassanix/Warracker/wiki/User-Guide
  - title: Warracker notifications
    url: https://github.com/sassanix/Warracker/wiki/Notifications
  - title: Warracker FAQ
    url: https://github.com/sassanix/Warracker/wiki/FAQ
---

### Warracker and HomeBox pricing

As of December 2026, neither app has a price. Warracker and HomeBox are both free and open source under the AGPL-3.0 licence, with no paid edition, no cloud plan and no limit on products, items or users. Warracker takes donations only.

Your cost is the server. HomeBox is very light: its project says the container uses less than 50 MB of memory when idle, and it keeps its data in a built-in SQLite database, with PostgreSQL as an option for larger installs. Warracker runs one app container next to a PostgreSQL database, which it needs. Its project gives no memory figure, but it fits on a small server.

### Warranties: the main job or one field

Warracker is built around the warranty. You add a product with its purchase date and a warranty length, an exact end date or a lifetime warranty, and each card shows how many days are left. You attach the invoice, the manual and photos, record any claim with its status, dates and outcome, and see active, expiring, expired, archived and void warranties on a status dashboard.

HomeBox is built around the item. Each item can hold a warranty end date, a lifetime-warranty flag and warranty details, next to its photos, location, purchase price, serial number, receipts and manuals. The warranty is one part of a fuller record.

### Reminders before a warranty ends

Warracker sends an alert before each warranty ends, by email or through Apprise to more than 100 services such as Discord, Slack, Telegram and ntfy. For Apprise you choose the thresholds (7 and 30 days by default); for email, the window is your "expiring soon" setting. Each alert is sent once per warranty, not every day.

HomeBox release 0.27.1 sends reminders for scheduled maintenance, through Shoutrrr to email, Discord, Slack, Telegram, ntfy and others. Its documentation describes an opt-in reminder 30 days before a warranty ends for the next version.

### Inventory, locations and labels

HomeBox does what Warracker does not try to do: it places items in rooms, shelves and boxes, nested as deep as you need, adds labels and custom fields, prints QR code labels and opens an item when you scan one. It also logs maintenance and shows the total value of what you own.

Warracker has no locations, stock counts or QR labels. It organises products with tags, vendors and warranty types, and lets you switch between cards, a list and a table.

### Sharing, sign-in and your data

Both apps give each person their own account. In Warracker the first account becomes the admin, and by default every signed-in user sees all warranties, which an admin can turn off. HomeBox shares a collection through an invite link. Both support single sign-on with OpenID Connect.

Both keep everything on your server. Warracker exports CSV and a backup ZIP with your documents, photos and claims, and connects to Paperless-ngx. HomeBox exports CSV without attachments.
