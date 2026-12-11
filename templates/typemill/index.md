---
tagline: A self-hosted Markdown CMS for manuals, docs and PDF or ePUB ebooks.
category: docs-wikis
alternativeTo: [gitbook, helpjuice]
ease: easy
easeNote: The first person to open Typemill creates the admin account, so open it as soon as Cloudgate has deployed it, then pick a theme and start writing.
license: MIT
goodFor: Publishing a user manual, product documentation or handbook as a website and as PDF or ePUB
features:
  - title: Write with blocks or in Markdown
    text: Use the visual block editor or the plain Markdown editor, with tables, images, video, audio and file uploads.
  - title: Arrange pages by dragging
    text: Order your pages in a tree by drag and drop, keep drafts unpublished until they are ready, and set each page's search title and description.
  - title: Publish a website with a theme
    text: Turn your pages into a documentation or handbook site with a free theme such as Cyanine or Learn.
  - title: Make PDF and ePUB ebooks
    text: Export your pages as a PDF or ePUB ebook with the free Ebooks plugin.
  - title: Choose who writes and who reads
    text: Give people roles from member to editor and manager, and keep the whole site or single pages for signed-in readers only.
  - title: Find and tidy your files
    text: Search the media library, filter it by file type and spot files no page uses any more.
  - title: Add diagrams and math
    text: Draw Mermaid diagrams and write math formulas in your pages with free plugins.
switching:
  gain:
    - The core is free and open source under the MIT licence, with no per-seat price
    - Free PDF and ePUB export of your documentation
    - Pages are Markdown files with no database to run
    - Your documentation stays on your own server
  different:
    - Page history, Git sync, LDAP sign-in, page templates and variables need the paid Business licence
    - Better search, the SEO plugin and the AI docs chatbot need the paid Maker licence
    - No comments or live co-editing; it is a publishing tool more than a team wiki
    - No importer from GitBook or Helpjuice
faq:
  - q: Is Typemill free?
    a: "Partly. Typemill's core is free and open source under the MIT licence, and free plugins add PDF and ePUB ebooks, diagrams, math, a contact form and more. Some plugins and themes are paid yearly licences for one live domain: Maker (22 € + VAT a year) adds better search, an SEO plugin and the AI docs chatbot, and Business (122 € + VAT a year) adds page history, Git sync, LDAP, templates and variables."
  - q: Is Typemill a good alternative to GitBook?
    a: Yes, if you want to publish a manual or documentation site on your own server, with nested pages, themes and free PDF and ePUB ebooks. Page history and Git sync are paid add-ons in Typemill and there is no live co-editing, so a team that edits together all day may prefer Wiki.js or BookStack.
  - q: How do I sign in to Typemill the first time?
    a: Typemill has no default login. Until an admin exists, every address on the site opens the setup page, where the first visitor creates the administrator with a username, email and password. Open it as soon as it is deployed; afterwards you sign in at /tm/login.
  - q: Can Typemill make PDF and ePUB ebooks?
    a: Yes, the free Ebooks plugin turns your pages into PDF and ePUB ebooks. Making PDFs on Typemill's own remote service is part of the paid Maker licence.
  - q: Does Typemill keep a history of page changes?
    a: Not in the free edition. Page history comes with the Revisions plugin, part of the paid Business licence; without it, you can still keep a page as a draft until it is ready to publish.
  - q: Can I keep a Typemill site private?
    a: Yes, you can restrict the whole site or single pages to signed-in readers, and give each person a role, from member and contributor to author, editor and manager, besides the administrator.
  - q: How do I back up self-hosted Typemill?
    a: "Back up Typemill's volumes: typemill-content holds your pages, typemill-media your images and files, and typemill-settings, typemill-data, typemill-plugins and typemill-themes the rest of the site's setup; there is no database. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/editor.webp
    alt: "The Typemill editor with a page tree on the left (home, About, Starter Guide, Installation, Documentation, Plugins, Themes, eBooks), the Typemill Starter Guide page open in the visual block editor with buttons for paragraph, heading, lists, table, quote, image, video, audio and file blocks, tabs along the top, and Publish, Discard, Unpublish and Delete buttons"
    caption: "Writing a page in the visual block editor, with the page tree on the left. Some tabs come from paid plugins."
    credit: { text: "Typemill · MIT", url: https://github.com/typemill/typemill/blob/v2.29.0/typemill-editor.webp }
  - src: screenshots/cyanine-theme.webp
    alt: "A Typemill site in the free Cyanine theme, with a large Typemill title, the line The open-source flat-file cms for text-driven websites, a Start Reading button and a teal Documentation box linking to use cases, features, roadmap, installation, settings and update"
    caption: "A published site in the free Cyanine theme, from an older theme preview."
    credit: { text: "Typemill · MIT", url: https://github.com/typemill/typemill/blob/v2.29.0/themes/cyanine/cyanine.png }
---

Typemill is a self-hosted, open-source Markdown CMS that publishes user manuals, product documentation, knowledge bases and handbooks as a website and as PDF or ePUB ebooks, an alternative to GitBook and to hosted help centres such as Helpjuice. You write with a visual block editor or in Markdown, order pages in a tree by dragging, and pick a theme for the finished site. Pages are kept as files, with no database.

A small software company, for example, could write its product manual in Typemill, publish it as a help site for customers, keep a staff handbook in a section only signed-in colleagues can read, and offer the manual as a PDF download made with the free Ebooks plugin.

Typemill's core is free under the MIT licence, but some features are paid yearly add-ons: page history, Git sync and LDAP sign-in need the Business licence, and better search, the SEO plugin and the AI docs chatbot need the Maker licence. It has no comments or live co-editing. There is no phone app; the editor and the site work in a browser, and a site can have several languages.

Cloudgate installs Typemill on a server Cloudgate provides or one you connect and gives it a secure web address. Open it right away: the first visitor creates the admin account.
