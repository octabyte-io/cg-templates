---
tagline: Publish a blog and paid newsletter on a site that you own.
category: websites
alternativeTo: [substack, medium, ghost-pro, mailchimp, squarespace]
ease: some-setup
easeNote: Setup asks for the login of an email sending service, which Ghost uses for sign-in links and invites; sending newsletters also needs a Mailgun account.
license: MIT
goodFor: Writers, creators and small publishers who want a blog, newsletter and paid memberships in one place
features:
  - title: Write in a clean editor
    text: Add images, videos, buttons, bookmarks and embeds as you type, and schedule posts for later.
  - title: Send every post as a newsletter
    text: Publish once and the post goes to your website and to your subscribers' inboxes.
  - title: Charge for your work
    text: Offer free and paid memberships, monthly or yearly, with payments going to your own Stripe account.
  - title: Choose who sees what
    text: Make each post public, members-only or for paying members, so free readers get a taste of paid content.
  - title: Pick a theme
    text: Start from a ready-made design and change its colours, fonts and navigation without code.
  - title: See what readers like
    text: Track sign-ups, email opens and clicks, and which posts bring in new paying members.
  - title: Import your audience
    text: Bring posts and subscribers over from Substack, WordPress, Medium and other platforms.
switching:
  gain:
    - Ghost takes no cut of your subscription income; you pay only Stripe's card fees
    - Your subscriber list and posts stay on your own server
    - Your own web address and design, not a platform's
    - No limit on members, posts or newsletters
  different:
    - You connect an email sending service yourself, and newsletters need Mailgun
    - Readers do not find you through a platform's own feed or app
    - You choose and look after your theme yourself
faq:
  - q: Is Ghost free?
    a: Yes. Ghost is free, open-source software under the MIT licence, and self-hosting it costs only hosting and an email sending service. Ghost takes no share of your membership income; Stripe charges its usual card fees.
  - q: Is Ghost a good alternative to Substack?
    a: Yes, if you want your own web address, your own design and every penny of your subscription income. Substack keeps 10% of paid subscriptions, while Ghost keeps none. What you give up is Substack's app and recommendation network, which help new readers find you.
  - q: Can I move my newsletter from Substack to Ghost?
    a: Yes. Ghost has a built-in Substack import for your posts, and you can import your free and paid subscribers from a CSV export. Paid subscribers keep paying through Stripe once you connect the same Stripe account.
  - q: How do I self-host Ghost?
    a: "Pick Ghost in Cloudgate's template list, enter your email sending details and press Set up. Cloudgate installs Ghost and its MySQL database on your server and gives it a secure web address; you then open that address followed by /ghost to create the owner account. Before you rely on it, set up backups of Ghost's two volumes and keep a copy of its database passwords."
  - q: How do I back up self-hosted Ghost?
    a: "Back up both of its volumes from the same moment: the MySQL database (ghost-db-data), with your posts, members and settings, and the content folder (ghost-content), with your uploaded images, media and themes. Keep a copy of the DB_PASSWORD and DB_ROOT_PASSWORD variables too, because a restored database still expects them. Ghost Admin's export is useful for moving content but leaves out comments, member activity and media files. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
  - q: How do I update self-hosted Ghost safely?
    a: "Read Ghost's release notes, and its breaking changes before a new major version, back up both volumes, then change the ghost image tag in the stack's compose file and deploy. Ghost updates its database by itself when the new version starts, and going back to the old image does not undo that, so the backup is your way back."
  - q: What do I need to send newsletters?
    a: A Mailgun account, connected in Ghost's settings. Self-hosted Ghost uses Mailgun for bulk newsletters, and the email service you enter at setup for sign-in links, invites and password resets.
  - q: Is my data private with Ghost?
    a: Yes. Self-hosted Ghost stores your posts, member list and analytics on your own server, not on a publishing platform. Only the services you connect, such as Stripe for payments and Mailgun for newsletters, receive the data they need to do their job.
  - q: What server size do I need for Ghost?
    a: A small server (1 GB of memory) is enough to start Ghost. Choose a larger one if your site gets a lot of traffic or you send newsletters to tens of thousands of readers.
afterDeploy:
  lede: "To self-host Ghost with Cloudgate, deploy the template with your email sending details, then open /ghost at Ghost's new address to create the owner account and name your site. After that, back up Ghost's database and content volume together, keep its database passwords, and read the release notes before each upgrade."
  signIn: |
    Open `/ghost` at Ghost's address as soon as the deploy finishes. Ghost asks you to name your site and create the **owner** account: an administrator who cannot be deleted. Do it before you share the address.

    Then lock it down:

    - **Invite your team** from **Settings** → **Staff** instead of sharing the owner login, and give each person the smallest role that fits: a **Contributor** can write but not publish, an **Author** publishes their own posts, an **Editor** also manages authors and contributors, and an **Administrator** can change every setting.
    - **Keep email working.** Ghost sends staff invites and password resets with the email server you entered at setup, and it asks for a code sent by email when a staff member signs in from a new device. If the email details change, update `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD` or `MAIL_FROM` on the stack's **Variables** tab and deploy again.
    - **Ask for a code on every sign-in** if you want more than the new-device check: Ghost's [configuration guide](https://docs.ghost.org/config/) says to turn on email two-factor sign-in for all staff under **Settings** → **Staff**.
  domain: |
    Ghost builds the links in its pages, newsletters and emails from the `GHOST_URL` variable, and Cloudgate fills it in once, at setup. If you add or change the domain later (see [using your own domain](/guides/use-your-own-domain/)), set `GHOST_URL` on the stack's **Variables** tab to the full new address with `https://`, such as `https://blog.example.com`, and deploy again. Ghost's admin then lives at the new address followed by `/ghost`.
  backup: |
    Ghost keeps its data in two volumes, and a restore needs both from the same moment, plus the database passwords:

    - **`ghost-db-data`**, the MySQL database: posts, pages, members, newsletters, staff users and settings.
    - **`ghost-content`**, Ghost's content folder at `/var/lib/ghost/content`: the images, files and media you upload, and your themes.
    - **`DB_PASSWORD`** and **`DB_ROOT_PASSWORD`** on the stack's **Variables** tab. MySQL sets these passwords only when it first creates the database, so a restored database still expects the old ones; Ghost's Docker guide warns that changing the database settings after the database exists causes connection errors. Keep a copy with your backups, along with your email server details.

    To copy both volumes from the same moment, open the stack's **Volume backups** tab, choose **Add a backup** and keep **The whole stack**. It copies every volume to your S3-compatible storage on the schedule you set, and stops the stack for the copy because Ghost runs a MySQL database. **Restore** on that backup puts both volumes back together. [How backups work for apps you run with Cloudgate](/guides/backup-and-restore/) has the steps, and Cloudgate's user guide explains each field in [back up a whole Compose stack](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack) and [restore a moment of a whole-stack backup](https://cloudgate.octabyte.io/docs/guide/backups#restore-a-moment-of-a-whole-stack-backup).

    For a portable copy, Ghost Admin's **Settings** → **Advanced** → **Import/Export** → **Export** → **All data** downloads a zip with your content and settings (`export.json`), your members (`members.csv`), your themes, and your routes and redirects. Ghost's [backup guide](https://docs.ghost.org/faq/manual-backup/) notes that this export leaves out comments, member activity history and your media files, so it does not replace the volume backup.
  upgrade: |
    The template pins exact versions in its compose file (`ghost:6.76.0-alpine` and `mysql:8.4.13` at the time of writing). Ghost releases updates every week. To upgrade:

    1. Read Ghost's [release notes](https://github.com/TryGhost/Ghost/releases) for the versions between yours and the new one. Before a new major version, read the [breaking changes](https://docs.ghost.org/changes/), which mostly affect themes, custom integrations and the API, and update to the newest release of your current major version first. Ghost suggests moving to a new major version shortly after its first minor release (for Ghost 6, that was 6.1.0).
    2. Back up both volumes (press **Run now** on the stack's whole-stack backup). Ghost updates its database by itself when the new version starts, and going back to the old image does not undo that; your backup is the way back.
    3. Change the `ghost` image tag in the stack's **Compose file** and **Deploy**. Keep a pinned version rather than `latest`, and keep the database on MySQL 8, the only database Ghost supports in production.
  import: |
    Ghost Admin moves content in from **Settings** → **Advanced** → **Import/Export**:

    - **From another platform.** Ghost has [migration guides](https://docs.ghost.org/migration/) for Substack, WordPress, Medium, beehiiv and others. The Substack migrator runs inside Ghost Admin and brings over your posts and your free and paid subscribers.
    - **From another Ghost.** Use **Universal import** on the **Import** tab with the `export.json` from the old site, then import `members.csv` from **Members**, the settings icon, **Import members**. Images, files and media are not in the export, so copy them from the old site separately.
    - **Paid members.** Connect Ghost to Stripe in live mode, using **the same Stripe account** as before, before you import members, so their paid subscriptions carry over.

    Moving from Substack? [Ghost vs Substack](/compare/ghost-vs-substack/) sets out what changes.
  sources:
    - title: "Ghost: How can I back up my site data?"
      url: https://docs.ghost.org/faq/manual-backup/
    - title: "Ghost: How to update Ghost"
      url: https://docs.ghost.org/update/
    - title: "Ghost: Update Ghost to the latest major version"
      url: https://docs.ghost.org/update-major-version/
    - title: "Ghost: Breaking changes"
      url: https://docs.ghost.org/changes/
    - title: "Ghost: Configuration (URL and staff device verification)"
      url: https://docs.ghost.org/config/
    - title: "Ghost: Security"
      url: https://docs.ghost.org/security/
    - title: "Ghost: Staff users"
      url: https://docs.ghost.org/staff/
    - title: "Ghost: How to install Ghost with Docker"
      url: https://docs.ghost.org/install/docker/
    - title: "Ghost: Supported databases"
      url: https://docs.ghost.org/faq/supported-databases/
    - title: "Ghost: Migrating to Ghost"
      url: https://docs.ghost.org/migration/
    - title: "Ghost: Migrating from Substack"
      url: https://docs.ghost.org/migration/substack/
screenshots:
  - src: screenshots/posts.webp
    alt: "The Ghost admin posts list for a coffee blog, showing scheduled, draft and published posts with their feature images"
    caption: "The posts list in Ghost admin, with drafts, scheduled and published posts."
  - src: screenshots/editor.webp
    alt: "The Ghost editor with a feature image, the post title and the opening paragraph of a coffee blog post"
    caption: "The editor: a feature image, the title and the text, with nothing else in the way."
  - src: screenshots/site.webp
    alt: "The published post on a Ghost site using the default theme, with Sign in and Subscribe buttons in the header"
    caption: "The post on the published site, with Sign in and Subscribe for members."
---

Ghost is an open-source publishing platform that lets you run a website, a blog and an email newsletter from one place, and charge readers for memberships. You write a post once, and Ghost puts it on your site and sends it to your subscribers by email.

Readers can sign up for free or pay a monthly or yearly fee for members-only posts. Payments go through your own Stripe account, so the income is yours without a platform taking a share. A local food writer, for example, could publish free recipes on the website and send paying members a weekly meal plan, keeping the whole subscriber list on their own server.

Ghost works with Stripe for payments, Mailgun for newsletters and Unsplash for free images, and connects to other tools through Zapier and webhooks. You can bring posts and subscribers over from Substack, WordPress, Medium and other platforms. The admin pages work in any browser, on a computer or a phone.

Cloudgate installs Ghost and its database on a server Cloudgate provides or one you connect and gives it a secure web address. During setup you enter the details of an email sending service, which Ghost uses for sign-in links and staff invites. You then open your site's address followed by /ghost, create the owner account, pick a theme and invite other writers.
