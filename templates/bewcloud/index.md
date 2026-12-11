---
tagline: A simple self-hosted cloud for files, notes, calendars and budgets.
category: files-photos
alternativeTo: [google-drive, dropbox, google-calendar]
ease: easy
easeNote: Open the app's address, sign up, and your account becomes the admin; files and calendars work right away.
license: AGPL-3.0-only
goodFor: People, families and small teams who want a lighter Nextcloud
features:
  - title: Keep your files in one place
    text: Upload, move, rename and search files and folders in the browser, and share a public link when you choose to.
  - title: Sync with any WebDAV app
    text: Reach your files from a computer or phone with rclone or any app that speaks WebDAV.
  - title: Run calendars and contacts
    text: Manage calendars and address books on the web and sync them with the calendar and contacts apps on your phone or computer.
  - title: Track budgets and expenses
    text: Set monthly budgets, log expenses against them, and repeat the ones that come every month.
  - title: Write notes and view photos
    text: Keep Markdown notes and browse a gallery of the photos and videos in your files.
  - title: Read your news feeds
    text: Follow websites and blogs through RSS in a built-in reader, and bring your feeds over with an OPML file.
  - title: Sign in safely
    text: Turn on two-factor sign-in with an authenticator app or a passkey; single sign-on through your company's login can be added too.
switching:
  gain:
    - Files, calendars, contacts, notes and budgets in one small app on your own server
    - No storage plan to upgrade and no price per person
    - Much lighter than Nextcloud, so it runs well on a small server
  different:
    - There is no official desktop sync app or phone app; you use rclone or a WebDAV app instead
    - No office editing in the browser and no live co-editing
    - Sharing a folder between two accounts needs a step on the server, not a button in the app
    - It is mostly built by one developer, so new features arrive at his pace
faq:
  - q: Is bewCloud free?
    a: Yes. bewCloud is free, open-source software under the AGPL-3.0 licence, and every feature is in the version you host yourself. You pay only for your server.
  - q: Is bewCloud a good alternative to Google Drive or Dropbox?
    a: Yes, for a person, a family or a small team that wants a simple private cloud. bewCloud stores and shares files on your own server and adds calendars, contacts, notes and budgets, but it has no official sync app, no office editing and no live co-editing. Teams that need those are better served by Nextcloud.
  - q: How is bewCloud different from Nextcloud?
    a: bewCloud is a smaller, simpler alternative to Nextcloud. It covers files, notes, photos, news feeds, budgets, calendars and contacts in one light app, while Nextcloud adds an app store, office editing, video calls and official desktop and phone apps at the cost of a bigger server.
  - q: How do I sign in to bewCloud the first time?
    a: Open your bewCloud address followed by /signup and create an account; the first account always becomes the admin. There is no default password. After that, new sign-ups stay closed until the admin opens them.
  - q: Does bewCloud have a phone or desktop app?
    a: No. bewCloud's own desktop and phone apps are no longer maintained. Use rclone or any WebDAV app to sync files, and add your calendars and contacts to the apps on your phone or computer through CalDAV and CardDAV.
  - q: Can I bring my calendars, contacts and feeds to bewCloud?
    a: Yes. bewCloud imports calendars as ICS files, contacts as vCard files and news feeds as an OPML file. Files are copied in by uploading them or through WebDAV; there is no direct import from Google Drive or Dropbox.
  - q: How do I back up self-hosted bewCloud?
    a: "Back up bewCloud's three volumes: bewcloud-files, which holds your files, notes and photos; bewcloud-db-data, the database with accounts, budgets, expenses and news feeds; and bewcloud-radicale-data, which holds your calendars and contacts. Keep a copy of the PASSWORD_SALT, JWT_SECRET, MFA_KEY and MFA_SALT variables too, because passwords and two-factor sign-in stop working without them. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/files.webp
    alt: "The bewCloud Files page in dark mode for a bakery, with app icons along the top, a search box, and a list of folders such as Invoices, Marketing, Recipes and Staff rota and files such as a price list, a floor plan and a winter menu, each with its date and size"
    caption: "Files: folders and documents in the browser, with search, upload and public links."
  - src: screenshots/budgets-expenses.webp
    alt: "bewCloud Budgets & Expenses for December 2026, showing budget cards with progress bars for ingredients, utilities, packaging, marketing and rent, and a list of the month's expenses with their budget, date and cost"
    caption: "Budgets & Expenses: monthly budgets and what has been spent against each."
  - src: screenshots/calendar.webp
    alt: "bewCloud Calendar in month view for December 2026, with a bakery's events such as a flour delivery, staff meeting, oven service, Christmas market stall and payroll"
    caption: "Calendar: a month view of your events, which also syncs with your phone."
---

bewCloud is a simple, self-hosted personal cloud for your files, notes, photos, calendars, contacts, news feeds and budgets, and a lighter alternative to Google Drive, Dropbox and Nextcloud. It runs as one small web app on your own server, so your files and schedule stay with you.

Everything lives in one place. You upload and organize files in the browser, keep Markdown notes, browse your photos, follow websites through a news reader, and track monthly budgets and expenses. Calendars and contacts sync with the apps on your phone and computer. A small bakery, for example, could keep its recipes, invoices and staff rota in bewCloud, plan deliveries and market days in the shared calendar, and track spending on ingredients and packaging each month.

bewCloud is deliberately smaller than [Nextcloud](/templates/nextcloud/): there is no app store, no office editing and no official sync app. To sync files you use rclone or any WebDAV app, and calendars and contacts use the CalDAV and CardDAV standards your devices already support.

Cloudgate installs bewCloud on a server Cloudgate provides or one you connect, together with its database and its calendar and contacts server, and gives it a secure web address. The first person to sign up becomes the admin.
