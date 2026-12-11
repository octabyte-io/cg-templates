---
app: typemill
vs: gitbook
vsUrl: https://www.gitbook.com
title: "Typemill vs GitBook: price, ebooks, hosting"
description: "Typemill vs GitBook: Typemill is a free, open-core docs CMS on your server with PDF and ePUB export; GitBook is hosted, charged per site and per user."
lede: "Typemill or GitBook comes down to hosting and cost: Typemill is an open-source Markdown CMS that publishes docs on your own server, with free PDF and ePUB ebooks and small yearly add-ons, while GitBook is a hosted service charged per site and per extra user. Typemill suits a writer or small team publishing a manual or handbook. GitBook suits docs teams that edit together live, work from Git and want AI answers without running a server."
checked: 2026-12
glance:
  - label: Price
    app: "Core free (MIT); optional add-ons 22 € or 122 € + VAT a year per domain; plus your server"
    vs: "Free for one user; Essential $65 and Ultimate $249 per site a month (yearly), plus $12 per extra user"
  - label: Hosting
    app: "On your own server, with no database"
    vs: "GitBook's cloud; only the open-source renderer for published sites can be self-hosted, without support"
  - label: Source code
    app: "Core open source, MIT; some plugins and themes are commercial"
    vs: "Proprietary platform; the renderer for published sites is GPL-3.0"
  - label: Editor
    app: "Visual block editor or raw Markdown; no live co-editing"
    vs: "Block editor with live co-editing on paid plans"
  - label: Git sync
    app: "Two-way GitHub or GitLab sync with the paid Business add-on"
    vs: "Two-way GitHub or GitLab sync on every plan, including Free"
  - label: Page history
    app: "Paid Business add-on (Revisions)"
    vs: "Included, with change requests that someone reviews"
  - label: PDF and ebooks
    app: "PDF and ePUB with the free Ebooks plugin"
    vs: "PDF export on paid plans"
  - label: Private docs
    app: "Restrict the whole site or single pages to signed-in readers, with roles"
    vs: "Private share links on Essential; visitor sign-in on Ultimate"
chooseApp:
  - "You want no fee per site or per editor: Typemill's core is free, and its paid add-ons are a flat yearly price per domain."
  - "You want PDF and ePUB ebooks of your manual or handbook, which Typemill's free Ebooks plugin makes."
  - "You want your docs on your own server as plain Markdown files, with no database."
  - "You want themes for a public docs site, plus pages limited to signed-in readers with roles from member to manager."
chooseVs:
  - "You keep docs in a GitHub or GitLab repository and want Git sync without paying extra: GitBook includes it even on the free plan."
  - "Several people edit at once: GitBook has live co-editing and change requests that a reviewer approves."
  - "You want an AI assistant that answers readers from your docs, search analytics and around 70 integrations."
  - "You want importers from Word, Notion, Confluence, Google Docs and other tools."
  - "You would rather not run or update a server at all."
moving: "Typemill has no GitBook importer. First sync your GitBook space to a GitHub or GitLab repository with GitBook's Git Sync, which gives you every page as a Markdown file. With Typemill's paid Business licence, its GitSync plugin can pull Markdown from that repository into the site; on the free core, create the page tree in Typemill and paste each page into its raw Markdown editor. GitBook's own blocks, such as hints and tabs, become plain Markdown, and images are uploaded again to the media library. Set page addresses to match the old ones where you can, or add redirects, then point your docs address at the new site. Change requests, comments, GitBook's page history and its AI features do not carry over."
faq:
  - q: Is Typemill better than GitBook?
    a: "Typemill is better than GitBook for a writer or small team that wants to publish a manual or docs site on its own server, with free PDF and ePUB ebooks and no per-user fee. GitBook is better for teams that edit together live, review changes, sync with Git for free and want AI answers on a managed service."
  - q: Is Typemill free?
    a: "Typemill's core is free and open source under the MIT licence, with free plugins for PDF and ePUB ebooks, diagrams and math. Page history, Git sync, LDAP, better search, the SEO plugin and the AI docs chatbot are paid yearly add-ons per domain, while GitBook's free plan covers one user. To run Typemill you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does GitBook cost compared with Typemill?
    a: "As of December 2026, GitBook's Essential plan costs $65 per site a month billed yearly ($79 monthly), Ultimate $249 ($299 monthly), and each extra user $12 a month ($15 monthly). Typemill's core is free; its Maker add-ons cost 22 € + VAT a year and Business 122 € + VAT a year, per domain, with no fee per user."
  - q: Can I import my GitBook docs into Typemill?
    a: "Typemill has no GitBook importer. Sync your GitBook space to GitHub or GitLab to get Markdown files, then either pull them in with Typemill's paid GitSync plugin or paste each page into Typemill's Markdown editor."
  - q: Does Typemill have Git sync like GitBook?
    a: "Yes, but not for free. Typemill's GitSync plugin pulls from and pushes to GitHub or GitLab, and it comes with the paid Business licence (122 € + VAT a year). GitBook includes two-way Git Sync on every plan, including its free plan."
  - q: Can Typemill export PDF like GitBook?
    a: "Yes. Typemill's free Ebooks plugin turns your pages into PDF and ePUB ebooks, while GitBook exports PDF only on its paid plans. Making PDFs on Typemill's remote service is part of its paid Maker licence."
sources:
  - title: GitBook pricing
    url: https://www.gitbook.com/pricing
  - title: GitBook Git Sync
    url: https://gitbook.com/docs/getting-started/git-sync
  - title: GitBook import
    url: https://gitbook.com/docs/getting-started/import
  - title: GitBook change requests
    url: https://gitbook.com/docs/collaboration/change-requests
  - title: GitBook integrations
    url: https://www.gitbook.com/integrations
  - title: GitBook open-source renderer
    url: https://github.com/GitbookIO/gitbook
  - title: Typemill licence and pricing
    url: https://typemill.net/license
  - title: Typemill features
    url: https://typemill.net/typemill/features
  - title: Typemill GitSync plugin
    url: https://plugins.typemill.net/gitsync
  - title: Typemill repository
    url: https://github.com/typemill/typemill
---

### Typemill and GitBook pricing

As of December 2026, GitBook charges per published site, plus a fee for each user after the first:

- **Free**: one user and Git Sync, but no custom domain, PDF export or AI assistant answers.
- **Essential**: $65 per site a month billed yearly, or $79 monthly. Adds a custom domain, live co-editing, PDF export and the AI assistant.
- **Ultimate**: $249 per site a month billed yearly, or $299 monthly. Adds visitor sign-in and AI chat.
- **Enterprise**: custom pricing, with SAML single sign-on.

Extra users cost $12 a month each billed yearly, or $15 monthly.

Typemill's core is free under the MIT licence, with no user limit. Some plugins and themes are paid yearly licences for one live domain, with no fee per user:

- **Maker**, 22 € + VAT a year: better search, the SEO plugin, the Ask the Docs AI chatbot, registration, a newsletter, remote PDF making and two more themes.
- **Business**, 122 € + VAT a year: everything in Maker, plus page history (Revisions), GitSync, LDAP sign-in, page templates and variables.

Paid add-ons stop working when the licence ends; the free core and free plugins keep working. Your other cost is the server.

### Hosting: your server or GitBook's cloud

GitBook is a hosted service. Its code for showing published sites is open source, but GitBook does not support self-hosted copies, and the editor and your content stay on its cloud.

Typemill runs on your server as a small PHP app. Pages are Markdown files in folders, with no database, so a backup is a copy of its files. You look after the server and its updates.

### Writing and editing

Typemill gives you a visual block editor or a raw Markdown editor, with tables, images, video, audio and file uploads. Pages sit in a tree you order by drag and drop, and stay drafts until you publish them. Free plugins add Mermaid diagrams and math.

GitBook's block editor adds live co-editing on paid plans and change requests: a copy of the docs that someone edits and a reviewer approves before it goes live. Its Git Sync keeps pages in two-way sync with a GitHub or GitLab repository on every plan. Typemill can do two-way Git sync too, but only with the paid Business licence.

### Publishing: sites and ebooks

Typemill publishes your pages as a website with a theme, such as the free Cyanine or Learn themes, and its free Ebooks plugin turns them into PDF and ePUB ebooks. You can keep the whole site or single pages for signed-in readers, with roles from member to editor and manager.

GitBook publishes docs sites with a custom domain on paid plans, private share links on Essential and visitor sign-in on Ultimate. PDF export is on paid plans.

### What GitBook has that Typemill lacks

- **Live co-editing and reviews.** Typemill has no live co-editing, comments or change requests.
- **Free Git sync and page history.** Both are in GitBook's free plan; in Typemill they are paid Business add-ons.
- **AI and analytics.** GitBook's assistant answers readers from your docs on paid plans. Typemill's Ask the Docs chatbot is a paid Maker add-on.
- **Integrations and import.** GitBook lists around 70 integrations and imports from Markdown, Word, Notion, Confluence and other tools. Typemill has a REST API and plugins, but no GitBook importer.
