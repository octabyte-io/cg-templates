---
tagline: A self-hosted Markdown wiki with no database to run or back up.
category: docs-wikis
alternativeTo: [confluence, notion]
ease: easy
easeNote: Sign in as admin with the password admin, change it straight away, then add your team and choose who can see each part of the wiki.
license: GPL-3.0-only
goodFor: Small teams that want a light Markdown wiki with access control and no database
features:
  - title: Write pages in Markdown
    text: Type in a Markdown editor with a preview, and add tables, diagrams, math, emoji and highlighted code.
  - title: Keep pages in folders
    text: Nest pages inside each other, with breadcrumbs and a page tree in the sidebar so people always know where they are.
  - title: Go back to an earlier version
    text: Each page keeps its recent versions, 10 by default, and you can restore any of them.
  - title: Find any page fast
    text: Search the full text of the wiki with exact phrases and words to include or leave out, with the matches highlighted.
  - title: Decide who sees what
    text: Give each person the admin, editor or viewer role, put people in groups, and make parts of the wiki public, private or open to one group only.
  - title: Talk about a page
    text: Readers can leave comments under a page, which admins moderate or switch off.
  - title: Plan work on a board
    text: Add a Kanban board to any page and drag tasks, with sub-tasks, between columns.
  - title: Attach files and links
    text: Upload images, PDFs, Office files and videos to a page, and keep collections of links with automatic previews.
switching:
  gain:
    - Free and open source under the GPL-3.0 licence, with no paid edition and no per-user price
    - Every page is a plain Markdown file you can read and copy without the wiki
    - No database, so there is very little to run, look after and back up
    - Your documentation stays on your own server
  different:
    - No live co-editing, page templates, macros or add-on marketplace, and no word-processor-style editor
    - People sign in with accounts you create in the wiki; there is no company single sign-on
    - Notion pages come across only with a community script you run yourself, and there is no Confluence importer
    - A small project from one studio, not a large company with a support team
faq:
  - q: Is Wiki-Go free?
    a: Yes, Wiki-Go is free and open source under the GPL-3.0 licence, and every feature is in the free app; there is no paid or enterprise edition. You pay only for your server.
  - q: Is Wiki-Go a good alternative to Confluence?
    a: Yes, for a small team that needs a wiki for internal docs and how-tos, with page history, comments, roles and per-section access. It has no live co-editing, page templates, macros or add-ons, so teams that rely on those may prefer Outline, Docmost or BookStack.
  - q: How do I sign in to Wiki-Go the first time?
    a: Wiki-Go starts with one admin account, username admin and password admin. Sign in and change that password straight away, before you share the address with anyone, then add your team's accounts.
  - q: Can I import my Notion pages into Wiki-Go?
    a: Partly. A community-provided script imports a Notion Markdown export with its page hierarchy and attachments, but you run it yourself with Python; it is not built into Wiki-Go. There is no importer for Confluence.
  - q: Can I keep my Wiki-Go private?
    a: Yes, Wiki-Go has a private mode in which everyone must sign in to read anything. You can also keep only some sections private or open them to one group, and leave the rest public.
  - q: How do I back up self-hosted Wiki-Go?
    a: "Back up Wiki-Go's one data volume (wiki-go-data), which holds every page as a Markdown file, your uploads, the user accounts and the wiki's settings; there is no database. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies the volume to S3-compatible storage on a schedule, and Restore puts it back."
  - q: How is Wiki-Go different from LeafWiki?
    a: Both are small Markdown wikis with no database server. Wiki-Go adds comments, Kanban boards inside pages and user groups with access rules for each section, while LeafWiki sets access with three roles for the whole wiki and has no comments.
screenshots:
  - src: screenshots/document-view.webp
    alt: "A Wiki-Go page titled Features in a demo wiki, split diagonally to show the light theme and the dark theme at once, with a sidebar holding search and a page tree (Get Started, Install, Configuration, Usage, and Finance, Internal and Public sections), breadcrumbs, New, Edit, Settings, Print and Logout buttons, and a bulleted list of features"
    caption: "A wiki page with the page tree and search on the left, in the light and dark themes."
    credit: { text: "Wiki-Go · GPL-3.0", url: https://github.com/leomoon-studios/wiki-go/blob/v1.9.7/screenshots/preview.png }
---

Wiki-Go is a free, open-source, self-hosted wiki that stores every page as a plain Markdown file, with no database, a light alternative to Confluence and to Notion's wiki side for a small team's internal docs. You write in Markdown, nest pages in folders, search the full text, and go back to earlier versions of a page when something goes wrong.

It covers more than most small wikis: comments under pages, Kanban boards inside a page, file attachments, and user groups with access rules for each section. A small accounting firm, for example, could keep its onboarding guide and tax-season checklists open to all staff, put its client procedures in a section only the partners' group can read, and track the month's work on a board in the same wiki.

Wiki-Go leaves things out: there is no live co-editing, no word-processor-style editor and no company single sign-on. There is no phone app, but it works in a phone's browser, in a light or dark theme, and in 24 languages.

Cloudgate installs Wiki-Go on a server Cloudgate provides or one you connect and gives it a secure web address. Sign in as admin with the password admin and change it straight away.
