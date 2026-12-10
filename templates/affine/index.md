---
tagline: Docs, databases and a whiteboard on every page, on your own server.
category: docs-wikis
alternativeTo: [notion, miro]
ease: easy
easeNote: The first person to open the address creates the admin account; email and AI are switched on later in the admin panel.
license: MIT AND AFFiNE-EE
goodFor: Small teams of up to 10 who want Notion-style docs and a Miro-style whiteboard in one app
features:
  - title: Write in blocks
    text: Build pages from text, headings, lists, tables and maths, with slash commands and Markdown shortcuts.
  - title: Turn any page into a whiteboard
    text: Switch the same page to an endless canvas and add sticky notes, shapes, arrows, drawings, images and linked docs.
  - title: Present from the canvas
    text: Group ideas into frames and show them one by one as slides.
  - title: Keep databases inside pages
    text: Track tasks, books or clients in a table or a Kanban board, with filters and sorting.
  - title: Organise with journals and tags
    text: Write a page for each day, tag your docs, gather them into collections and follow backlinks.
  - title: Edit together, even offline
    text: Several people can edit a page at once, and the desktop app keeps working without a connection and syncs later.
  - title: Bring your notes with you
    text: Import Markdown, HTML and Word files, with early importers for Notion, Obsidian, Bear and OneNote.
switching:
  gain:
    - Docs, databases and a whiteboard in one app instead of two subscriptions
    - Your pages and boards stay on your own server
    - Desktop apps that keep working offline and sync when you reconnect
    - Bring your own AI key instead of paying for an AI add-on
  different:
    - The free self-hosted edition allows up to 10 members per workspace
    - Databases are simpler than Notion's, and there is no integrations marketplace
    - Far fewer templates than Miro, and Miro boards cannot be imported
    - The Notion importer is experimental and does not bring databases across
faq:
  - q: Is self-hosted AFFiNE free?
    a: "Yes, the self-hosted Community Edition is free, with up to 10 members per workspace, 100 GB of storage per workspace, files up to 100 MB and 30 days of page history. More members, larger quotas and multiple admin roles need AFFiNE's paid Self Hosted Team licence, listed at $10 per seat per month billed yearly. You pay only for your server otherwise."
  - q: Is AFFiNE open source?
    a: "Partly. The AFFiNE apps and its editor are open source under the MIT licence. The server is free to self-host as the Community Edition, but its source code carries AFFiNE's own Enterprise Edition licence text, so the whole stack is not plain open source."
  - q: Is AFFiNE a good alternative to Notion?
    a: "Yes, AFFiNE suits small teams who want docs and databases together, and it adds a whiteboard that Notion does not have. Its databases are simpler than Notion's, it has no integrations marketplace, and the free self-hosted edition stops at 10 members per workspace."
  - q: Can I import my Notion pages into AFFiNE?
    a: "Partly. AFFiNE imports a Notion HTML export with its subpages, but the importer is marked experimental and Notion databases have been reported not to come across. Markdown, HTML and Word files import too, and there are experimental importers for Obsidian, Bear and OneNote."
  - q: How do I sign in to self-hosted AFFiNE the first time?
    a: "There is no default password for self-hosted AFFiNE: the first person to open its web address is taken to a setup page and creates the admin account. Do this straight after setup, because until then anyone who opens the address can claim it."
  - q: Does self-hosted AFFiNE include AI?
    a: "Yes, self-hosted AFFiNE has AI features, but you bring your own key. Its AI writing, chat, mind maps and slides use an OpenAI, Anthropic, Gemini or FAL API key that you add, and they stay off until you set them up."
  - q: How do I back up self-hosted AFFiNE?
    a: "Back up AFFiNE's PostgreSQL volume (affine-db-data), which holds your pages and workspaces, its uploads volume (affine-storage) and its config volume (affine-config), which also holds the server's private key, and keep a copy of the DB_PASSWORD variable. The Redis volume (affine-redis-data) holds only working data. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/edgeless-whiteboard.webp
    alt: "An AFFiNE page called This is your Second Brain in whiteboard mode on a dotted canvas: a document card with headings and a table database with progress bars and status tags, a hand-drawn circle, a Kanban board of books linked by an arrow, a Brainstorming tips frame with four illustrated cards, coloured sticky notes, and a toolbar with select, connector, frame, presentation, pen, eraser, shape, text and image tools"
    caption: "One page as a whiteboard: a doc, two databases, a frame and sticky notes on the same canvas."
    credit:
      text: "AFFiNE (toeverything), MIT licence"
      url: https://github.com/toeverything/AFFiNE/blob/v0.27.4/blocksuite/docs-site/images/affine-demo.jpg
---

Self-hosted AFFiNE is a workspace where every page is both a document and a whiteboard, so it can replace Notion for docs and databases and Miro for whiteboards in one app on your own server. You write in blocks, as in Notion, then switch the same page to an endless canvas to draw, add sticky notes and shapes, and present frames as slides.

Pages can hold databases shown as a table or a Kanban board, and you can keep a journal page for each day, tag your docs and follow backlinks between them. Several people can edit at once. A small design studio, for example, could plan a client project in one page: the brief as a doc, the tasks on a Kanban board, and the mood board and sketches on the canvas beside them.

AFFiNE works in the browser, and its desktop apps for Windows, macOS and Linux can connect to your server and keep working offline. You can import Markdown, HTML and Word files, with early importers for Notion and Obsidian. AI features use your own OpenAI, Anthropic or Gemini key.

Cloudgate installs AFFiNE on a server Cloudgate provides or one you connect, with the database it needs, and gives it a secure web address. The free self-hosted edition allows up to 10 members per workspace.
