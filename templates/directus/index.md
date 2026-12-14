---
tagline: A self-hosted headless CMS and no-code admin for your own database.
category: websites
alternativeTo: [contentful, sanity, storyblok, hygraph, prismic]
ease: some-setup
easeNote: You sign in with your admin email and the password Cloudgate created, answer Directus's licence-key and project-owner prompts, then set up your content types before your team starts editing.
license: MSCL-1.0
goodFor: Small teams with a developer who want one place to manage the content and data behind their website or app
features:
  - title: Shape your own content
    text: Create collections such as products, articles or locations in the browser, with the fields, required values and draft or published status you need.
  - title: Use a database you already have
    text: Directus keeps everything in a normal SQL database such as PostgreSQL, MySQL, MariaDB or SQLite, and can work on top of an existing one.
  - title: Feed any website or app
    text: Every collection gets a REST and a GraphQL API, so a developer can show the same content on a website, an app or a shop screen.
  - title: Edit without code
    text: Colleagues work in a table, card, calendar or map view and edit items with rich text, tags, dates and links to other items, with revisions and comments kept.
  - title: Keep images and files together
    text: Upload images and documents into one file library and get resized versions of each image straight from the API.
  - title: Build dashboards
    text: Insights dashboards show counts, bar charts and lists from your own data, such as products per category or the latest articles.
  - title: Automate routine work
    text: Flows run steps when an item changes, on a schedule or from a webhook; the free Core plan includes five Flows.
  - title: Control who sees what
    text: Give each role access to the collections and fields it needs, down to a single field.
switching:
  gain:
    - Your content sits in your own SQL database, which you can query and back up
    - No fee per API call or record; on the free plan you pay only for your server
    - Content, files, dashboards and automations are managed in one place
    - It can work on top of a database you already run
  different:
    - The free Core plan allows 3 users, 25 collections and 5 Flows; more needs a licence key, free for small organisations through Directus's grant
    - Usage reporting (telemetry) can't be turned off on the free Core plan
    - No importer from Contentful, Sanity or Storyblok, so content moves across as CSV or JSON per collection, or through the API
    - Fewer ready-made integrations than Contentful's marketplace, and you look after updates and backups yourself
faq:
  - q: Is Directus free?
    a: Yes, Directus is free to self-host on its Core plan, with no licence key needed. In our install of version 12.7.0, the Core plan showed limits of 3 users, 25 collections and 5 Flows. Organisations with under $5M annual revenue and fewer than 50 employees can apply for Directus's free Open Innovation Grant key, which removes those limits and adds single sign-on.
  - q: Is Directus open source?
    a: No, Directus is source-available, not open source. Since version 12 (June 2026) it uses the Monospace Sustainable Core License (MSCL-1.0), and before that the Business Source License. The code is public and you may run and change it for your own business, but not offer it to others in competition with Directus's paid plans or remove its licence-key checks. Each version becomes GPL-3.0 four years after its release.
  - q: Is Directus a good alternative to Contentful?
    a: Yes, if you want Contentful's way of working (content types, entries, files and an API) with the content in a SQL database on your own server. Contentful has more ready-made integrations and needs no server of your own, while Directus's free plan has user and collection limits unless you qualify for the grant.
  - q: What is a headless CMS, and do I need a developer for Directus?
    a: A headless CMS stores and manages your content but does not build the website itself; your site or app fetches the content through an API. Your team edits in Directus without code, but a developer needs to build or connect the website or app that shows it.
  - q: How do I sign in to Directus the first time?
    a: Sign in at your Directus address with the admin email you typed during setup and the password Cloudgate created, shown on the app's variables page. Directus then asks whether you have a licence key; choose the Core plan if you don't. It also asks for a project owner's email, which you can give now or postpone with Remind Later.
  - q: How do I self-host Directus?
    a: "Pick Directus in Cloudgate's template list, enter the email you want to sign in with and press Set up. Cloudgate installs Directus and its PostgreSQL database on your server, gives it a secure web address and creates your admin account; you then sign in at /admin. Before you rely on it, set up backups of its three volumes and keep a copy of its SECRET and DB_PASSWORD variables."
  - q: How do I back up self-hosted Directus?
    a: "Back up all three of its volumes from the same moment: the PostgreSQL database (directus-db-data), with your collections, items, users and settings, the file library (directus-uploads) and your extensions (directus-extensions). Keep a copy of the SECRET and DB_PASSWORD variables too: SECRET encrypts the AI provider keys and licence key Directus saves in the database, and the restored database still expects the old password. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together. Turn on its Stop the stack while it runs switch yourself, because it does not start on for the PostGIS database image Directus uses."
  - q: How do I update self-hosted Directus safely?
    a: "Read Directus's breaking changes for every version between yours and the new one, back up all three volumes, then change the directus image tag in the stack's compose file and deploy. Directus updates its database by itself when the new version starts, so the backup is your way back if something goes wrong."
  - q: Can I import my content into Directus?
    a: Partly. Directus imports CSV or JSON files into one collection at a time and exports CSV, JSON, XML or YAML. There is no one-click importer from Contentful or Sanity, so you set up your collections first and then bring the entries in.
  - q: What server size do I need for Directus?
    a: A small server with about 1 GB of memory is enough to start; in our test, Directus and its database used about 350 MB with sample data. Cloudgate sets up both, and you can move to a bigger server as your content and team grow.
afterDeploy:
  lede: "To self-host Directus with Cloudgate, deploy the template with your admin email, then sign in at /admin with that email and the password Cloudgate generated. After that, back up the database, file library and extensions together, keep the SECRET and DB_PASSWORD variables, and read Directus's breaking changes before each upgrade."
  signIn: |
    Open `/admin` at Directus's address and sign in with the admin email you entered at setup and the password Cloudgate generated, shown as `ADMIN_PASSWORD` on the stack's **Variables** tab. Directus asks whether you have a licence key (choose the Core plan if you don't) and for a project owner's email, which you can postpone. Directus creates this first administrator only on its first start, so changing `ADMIN_EMAIL` or `ADMIN_PASSWORD` later changes nothing; change your password on your own user page in Directus instead.

    Then lock it down:

    - **Give each person their own account** in the **User Directory**, with a role that grants only what they need, instead of sharing the admin login. Directus can also [invite people by email](https://directus.com/docs/guides/auth/creating-users), but invites and password-reset emails need an [email service](https://directus.com/docs/configuration/email), which this template does not set up.
    - **Turn on two-factor sign-in** from your user page with an authenticator app. To require it for others, enable **Require 2FA** on a policy under **Settings** → **Access Policies**; anyone it applies to is asked to set up 2FA at their next sign-in.
    - **Leave public registration off.** It is off by default, and once it is on, anyone can create an account through the Data Studio or the API.
    - **Keep the Public role closed.** Every permission on it is open to anyone on the internet. Directus's [security checklist](https://directus.com/docs/guides/security/best-practices) says to grant public read access only on the collections your website needs, and never on all files.
  domain: |
    Directus builds sign-in redirects, password-reset links and public file links from the `PUBLIC_URL` variable, and Cloudgate fills it in once, at setup. If you add or change the domain later (see [using your own domain](/guides/use-your-own-domain/)), set `PUBLIC_URL` on the stack's [**Variables** tab](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file) to the full new address with `https://`, such as `https://cms.example.com`, and deploy again.

    If you applied a licence key, click **Deactivate License** under **Settings** → **License** before you change the address, then apply the key again afterwards. Directus binds a licence to the `PUBLIC_URL` it was activated on, and an instance whose address no longer matches falls back to the Core plan's limits.
  backup: |
    Directus keeps its data in three volumes, and a restore needs all three from the same moment, plus two variables:

    - **`directus-db-data`**, the PostgreSQL database: your collections and items, users, roles and policies, Flows, dashboards and settings, and the record of every file.
    - **`directus-uploads`**, the files in the file library (`/directus/uploads`). The database lists each file, so a database restored without the uploads from the same moment points at files that are not there.
    - **`directus-extensions`**, any extensions you installed.
    - **`SECRET`** and **`DB_PASSWORD`** on the stack's **Variables** tab. Directus signs sign-in tokens with `SECRET` and also encrypts the AI provider keys and licence key it saves in the database with it; with a different `SECRET`, those can no longer be read and everyone has to sign in again. PostgreSQL sets `DB_PASSWORD` only when it first creates the database, so a restored database still expects the old one. Keep a copy of both with your backups.

    To copy all three volumes from the same moment, open the stack's **Volume backups** tab, choose **Add a backup** and keep **The whole stack**. It copies every volume to your S3-compatible storage on the schedule you set. Turn on **Stop the stack while it runs** yourself: it starts on by itself only for images named `postgres`, `mysql`, `mariadb` or `mongo`, and this template's database runs the `postgis/postgis` image, so without it the database is copied while it may be writing. **Restore** on that backup puts all three volumes back together. [How backups work for apps you run with Cloudgate](/guides/backup-and-restore/) has the steps, and Cloudgate's user guide explains each field in [back up a whole Compose stack](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack) and [restore a moment of a whole-stack backup](https://cloudgate.octabyte.io/docs/guide/backups#restore-a-moment-of-a-whole-stack-backup).

    **Import / Export** in a collection's sidebar downloads its items as CSV, JSON, XML or YAML. That is useful for moving items, but it covers one collection at a time and leaves out files, users and settings, so it does not replace the volume backup.
  upgrade: |
    The template pins exact versions in its compose file (`directus/directus:12.7.0` and `postgis/postgis:17-3.5-alpine` at the time of writing). Directus releases a new version about once a month. To upgrade:

    1. Read Directus's [breaking changes](https://directus.com/docs/releases/breaking-changes) for every version between yours and the new one. They cover environment variables, the REST and GraphQL APIs, the SDK and extensions; Directus 12.5.0, for example, rejects malformed IP access entries on policies, and users with such a policy cannot sign in until it is fixed.
    2. Back up all three volumes (press **Run now** on the stack's whole-stack backup). Directus runs its database migrations by itself when the new version starts, so the backup is your way back.
    3. Change the `directus` image tag in the stack's **Compose file** and **Deploy**. Keep a pinned version rather than `latest`, and test your extensions after the upgrade.

    Leave the database image on PostgreSQL 17 when you upgrade Directus. A new major version of PostgreSQL cannot open the old version's data folder without a dump and restore (see PostgreSQL's [upgrading guide](https://www.postgresql.org/docs/current/upgrading.html)).
  import: |
    Directus imports CSV and JSON files into one collection at a time. Create the collection and its fields first, then open the collection, choose **Import / Export** in the sidebar, pick the file and click **Start Import**. The column names in the file must match the collection's field keys, or that column is skipped. Relational fields can be imported too, if your role can access the related collection.

    - **From another Directus.** The [schema API](https://directus.com/docs/tutorials/migration/promoting-changes-between-environments-in-directus) takes a snapshot of one project's data model and applies it to another; bring the items across with Import / Export afterwards.
    - **From WordPress or Notion.** Directus has step-by-step [migration tutorials](https://directus.com/docs/tutorials/migration) for both.

    Moving from Contentful? [Directus vs Contentful](/compare/directus-vs-contentful/) sets out what changes.
  sources:
    - title: "Directus: Upgrading Directus"
      url: https://directus.com/docs/self-hosting/upgrading
    - title: "Directus: Breaking changes"
      url: https://directus.com/docs/releases/breaking-changes
    - title: "Directus: Version 12 breaking changes"
      url: https://directus.com/docs/releases/breaking-changes/version-12
    - title: "Directus: General configuration (PUBLIC_URL and first admin user)"
      url: https://directus.com/docs/configuration/general
    - title: "Directus: Security and limits (SECRET)"
      url: https://directus.com/docs/configuration/security-limits
    - title: "Directus: Licensing (moving an instance to a new URL)"
      url: https://directus.com/docs/licensing/overview
    - title: "Directus: Creating users"
      url: https://directus.com/docs/guides/auth/creating-users
    - title: "Directus: Two-factor authentication"
      url: https://directus.com/docs/guides/auth/2fa
    - title: "Directus: Security best practices"
      url: https://directus.com/docs/guides/security/best-practices
    - title: "Directus: Import and export"
      url: https://directus.com/docs/guides/content/import-export
    - title: "Directus: Promoting changes between environments"
      url: https://directus.com/docs/tutorials/migration/promoting-changes-between-environments-in-directus
    - title: "Directus source: encrypted fields (payload service)"
      url: https://github.com/directus/directus/blob/main/api/src/services/payload.ts
    - title: "PostgreSQL: Upgrading a PostgreSQL cluster"
      url: https://www.postgresql.org/docs/current/upgrading.html
screenshots:
  - src: screenshots/content-items.webp
    alt: "The Directus Content module showing a bakery's Products collection as a table with status dots, name, category labels such as Bread, Pastry and Cake, price, an in-stock tick or cross and a description, for items such as Sourdough Country Loaf, Butter Croissant and Focaccia; the sidebar lists the Articles, Locations and Products collections"
    caption: "A collection of products in table view, ready for colleagues to edit."
  - src: screenshots/item-editor.webp
    alt: "Editing a Directus article titled Inside our sourdough: why we wait 36 hours, with a Published status, title, slug, publish date, author, tags bread and behind the scenes, and a rich-text body editor with a formatting toolbar; the side panel shows Revisions, Comments and Shares"
    caption: "The item editor, with revisions and comments beside each item."
  - src: screenshots/data-model.webp
    alt: "The Directus Data Model settings for a products collection, listing the fields id, status, name, category, price, in stock and description with a Create Field button, and the collection's note Everything on the shop menu"
    caption: "Setting up a collection and its fields in the browser, without code."
  - src: screenshots/insights-dashboard.webp
    alt: "A Directus Insights dashboard called Shop overview with metric panels for products on the menu, published articles and draft articles, a bar chart of products by category and a list of the latest articles"
    caption: "An Insights dashboard built from the shop's own data."
---

Directus is a self-hosted headless CMS and no-code admin that runs on your own SQL database, a source-available alternative to Contentful and Sanity. You set up collections such as products, articles or locations in the browser; Directus gives each one an editing screen for your team and a REST and GraphQL API for your website or app.

A bakery, for example, could keep its menu, prices, shop locations and blog posts in Directus. Staff mark a cake as out of stock or publish a new article without touching code, while the website its developer built reads the same content through the API. An Insights dashboard shows how many products are on the menu and which articles are still drafts.

Directus also has a file library, Flows that automate routine steps, roles that limit who sees which fields, and CSV and JSON import. It works in any web browser; there is no phone app.

Directus is source-available rather than open source, under its own Sustainable Core License. The free Core plan suits a small team, and small organisations can apply for a free grant key that removes its limits. Cloudgate installs Directus and its database on a server Cloudgate provides or one you connect, gives it a secure web address and creates your admin account.
