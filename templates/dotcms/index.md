---
tagline: One self-hosted CMS for many websites and apps, with visual editing.
category: websites
alternativeTo: [adobe-experience-manager, sitecore, contentful, magnolia, prismic]
ease: some-setup
easeNote: Sign in to the dotCMS back end with the password Cloudgate made for you, then build your sites and templates, usually with a developer or agency.
license: BUSL-1.1
goodFor: Organisations under $5 million a year running several sites, languages or apps from one CMS
features:
  - title: Edit pages where they appear
    text: The visual editor lets you drag content blocks onto a page and preview it by device, language and visitor type, even on headless websites.
  - title: Run many sites in many languages
    text: Manage several websites and their translations from one dotCMS.
  - title: Feed websites and apps from one place
    text: Developers fetch the same content over REST and GraphQL APIs for websites, apps and other screens.
  - title: Shape your own content types
    text: Build content types such as products, events or blog posts with their own fields and links between them.
  - title: Review before anything goes live
    text: Multi-step approval workflows, roles and permissions, and a version history for every change.
  - title: Publish to other servers
    text: Push content, files and whole sites from one dotCMS to another, now or on a schedule.
  - title: Show different visitors different content
    text: Personas and a rules engine change what a page shows depending on who is visiting.
  - title: Search and AI built in
    text: All content is indexed for site search, and dotAI can draft text and images or write SEO metadata with an AI provider you choose.
switching:
  gain:
    - The visual editor, push publishing, workflows and personalisation all come with the self-hosted software
    - Your content and visitors' data stay on your own server
    - No per-seat or per-site fees if your organisation is under the $5 million limit
    - Visual page editing that also works on headless websites
  different:
    - Source-available, not open source; production use above $5 million in total finances needs a commercial licence
    - A/B testing and Content Analytics are only on dotCMS Cloud, and there is no marketing suite like Adobe's or Sitecore's
    - No importer from Adobe, Sitecore, Contentful or Magnolia; moving across is a project, with CSV import for content
    - A heavy app that needs a large server, and site templates are built by a developer
faq:
  - q: Is dotCMS free?
    a: Yes, for many organisations. dotCMS is source-available under the Business Source License 1.1, which allows free production use when your total finances (revenue, budget or funding) are under US$5 million for the last 12 months; agencies count their client's finances. Testing and development are free for everyone, larger organisations need a commercial licence, and each release becomes GPLv3 four years after it comes out.
  - q: Is dotCMS open source?
    a: No, dotCMS is source-available, not open source. Its code is public, but releases since February 2025 use the Business Source License, and there is no longer a separate free Community Edition; listings that still say GPL describe older versions.
  - q: Is dotCMS a good alternative to Adobe Experience Manager or Sitecore?
    a: Yes, if you want an enterprise-style CMS on your own server. dotCMS has visual page editing, many sites and languages, approval workflows, publishing between servers and personalisation rules, but no marketing suite, and its A/B testing and Content Analytics are only on dotCMS Cloud.
  - q: Is dotCMS a good alternative to Contentful?
    a: Yes, if you want headless content you can host yourself. dotCMS delivers content over REST and GraphQL like Contentful, and adds a visual editor for headless websites, but it is a heavier app to run.
  - q: How do I sign in to dotCMS the first time?
    a: Open your dotCMS address followed by /dotAdmin and sign in as admin@dotcms.com with the password Cloudgate generated, which Cloudgate shows you. This template does not use the admin/admin login from dotCMS's own example setup.
  - q: Can I import my content from Contentful or Adobe Experience Manager?
    a: No, dotCMS has no importer for Contentful, Adobe Experience Manager, Sitecore or Magnolia. It imports content from CSV files, so plan a migration as a project, often with a developer.
  - q: What server size do I need for dotCMS?
    a: dotCMS needs a large server with at least 4 GB of memory, as dotCMS recommends 2 CPUs and 4 GB. The app, its database and its search engine use about 3 GB together when idle.
  - q: How do I back up self-hosted dotCMS?
    a: "Back up dotCMS's PostgreSQL database volume (dotcms-db-data), its files volume (dotcms-shared, which holds uploaded files and assets) and its search index volume (dotcms-search-data) from the same moment, and keep a copy of the stack's Variables, including ADMIN_PASSWORD and DB_PASSWORD. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/visual-editor.webp
    alt: "The dotCMS visual editor open on a demo travel site's home page: a palette of content blocks on the left such as Banner, Blog, Call to Action, Event, Product and Video, the live page in the centre with an Explore the World banner and a Book your holiday form, and a toolbar with draft status, language, visitor persona and Save"
    caption: "The visual editor: drag content blocks onto the page and preview it by device, language and persona."
  - src: screenshots/pages.webp
    alt: "The dotCMS Pages screen: bookmarked page thumbnails for a blog post, a Costa Rica destination page and the home page, above a sortable list of pages with their address, type, published status, language, last editor and date, and a Create Page button"
    caption: "The Pages screen lists every page with its type, status, language and last editor."
  - src: screenshots/content-types.webp
    alt: "The dotCMS Content Types list with Product Line, Page, Blog Author, Persona, Destination, Vanity URL, File, Forms, Images, Photo Gallery, Product and Rich Text, each with its variable name, description and number of entries"
    caption: "Content types: the fields and structure behind each kind of content."
---

Self-hosted dotCMS is a source-available content management system for running several websites and apps from one place, and an alternative to Adobe Experience Manager, Sitecore, Contentful and Magnolia. Content teams build and edit pages in a visual editor, and developers fetch the same content through REST and GraphQL APIs.

One dotCMS can hold many sites in many languages, each with its own content types, approval workflows and permissions. Pages can change for different visitors with personas and rules, and finished work can be pushed to other dotCMS servers on a schedule. A hospital group, for example, could run its main website, each clinic's site and the content for its patient app from one dotCMS, with every change checked by the legal team before it goes live.

dotCMS is free to use in production for organisations with total finances under $5 million a year, and for testing by anyone; larger organisations need a commercial licence. A/B testing and Content Analytics are only on dotCMS Cloud. There are no phone apps; you work in the browser.

Cloudgate installs dotCMS on a server Cloudgate provides or one you connect, with its database and search engine, and gives it a secure web address. dotCMS needs a large server, and a developer or agency usually builds the site templates.
