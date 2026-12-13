---
tagline: A private knowledge base for years of notes, on your own server.
category: docs-wikis
alternativeTo: [evernote, obsidian]
ease: easy
easeNote: Open the web address right after setup and set Trilium's one password; there is no username.
license: AGPL-3.0-or-later
goodFor: One person building a private knowledge base of notes, for years
features:
  - title: Organise notes in a tree
    text: Nest notes as deep as you like, and place one note in several branches at once.
  - title: Write rich notes
    text: Use headings, tables, images, maths and drawings inside a note.
  - title: Keep code and scripts
    text: Code notes highlight the syntax of scripts, commands and snippets you want to keep.
  - title: Plan on boards and maps
    text: Show a set of notes as a Kanban board, a table or a calendar, or draw mind maps and canvases.
  - title: Find anything fast
    text: Full-text search and quick jumps take you to any note in a large collection.
  - title: Go back to an earlier version
    text: Trilium keeps revisions of each note, so you can see or restore what it said before.
  - title: Lock private notes
    text: Protect sensitive notes with a password so they are stored encrypted.
  - title: Sync with the desktop app
    text: The Trilium app for Windows, macOS and Linux syncs with your server and works offline.
switching:
  gain:
    - Sync between your server and the desktop app is built in, with no sync subscription
    - Your notes stay on your own server and open in any browser
    - Evernote notebooks come across with Trilium's ENEX import
    - Revisions and per-note encryption are included, with nothing behind a paywall
  different:
    - It is for one person; there are no team accounts or shared editing
    - There is no official phone app, only a mobile version in the browser
    - Notes live in Trilium's database, not as Markdown files in a folder like Obsidian
    - Update the server and every desktop app together, or they stop syncing
faq:
  - q: Is Trilium Notes free?
    a: Yes. Trilium Notes is free and open source under the AGPL-3.0 licence, with no paid edition and nothing behind a paywall. The optional AI chat uses an AI provider you choose and pay for yourself.
  - q: Is Trilium a good alternative to Evernote?
    a: Yes, for your own notes. Trilium imports Evernote's ENEX export files, keeps notes in a tree of any depth, and has a web clipper for saving pages from your browser. It does not read text from scanned documents and has no official phone app.
  - q: Can I import my notes from Evernote into Trilium?
    a: Yes, Trilium imports Evernote's ENEX export files with Import into note. Images come across in the notes and other files become attachments, but links between Evernote notes do not survive and some formatting can be lost, so check your notes after importing.
  - q: Is Trilium a good alternative to Obsidian?
    a: Yes, if you want your notes on your own server, open in any browser and synced to the desktop app at no extra cost. Obsidian keeps Markdown files on your device and has official phone apps and a much larger plugin library, while Trilium keeps notes in a database.
  - q: How do I sign in to Trilium the first time?
    a: Open Trilium's web address right after setup, choose to start a new knowledge base or sync from an existing Trilium, then set a password. There is no username, and whoever opens the address first sets that password, so do it straight away.
  - q: Can more than one person use Trilium?
    a: No, Trilium is built for one person, with a single password and no user accounts. For notes a group shares, a wiki or [Memos](/templates/memos/), which has separate accounts, suits better.
  - q: Is there a Trilium phone app?
    a: No, there is no official phone app. Trilium has a touch-friendly mobile version in the browser that you can add to your home screen, and community-made apps exist for Android and iPhone.
  - q: Is Trilium the same as TriliumNext?
    a: Yes. TriliumNext is the community project that now maintains Trilium Notes, after its original developer handed over the project, and this template installs its current release. Notes from the original Trilium can be moved to it.
screenshots:
  - src: screenshots/editor.webp
    alt: "The Trilium Notes main window: a note tree on the left with a Recipes folder holding notes such as Sourdough country loaf and Cardamom buns, plus Suppliers, Opening checklist, Weekly plan and Reading notes; the open note Sourdough country loaf with an ingredients table, numbered method and a quoted tip; a formatting toolbar above and a table of contents on the right"
    caption: "The note tree and the editor, with tables, lists and a table of contents."
  - src: screenshots/board.webp
    alt: "A Trilium collection called Weekly plan shown as a Kanban board with To Do, In progress and Done columns of cards such as Order flour for the market weekend and Renew food hygiene certificate, with an Add column button and a filter box"
    caption: "A set of notes shown as a Kanban board."
  - src: screenshots/code-note.webp
    alt: "A Trilium code note called Nightly backup script showing a shell script with line numbers, and the note menu open with options such as Protect the note, Bookmark, Note type, Export note, Print or export to PDF, Note revisions and Delete note"
    caption: "A code note with syntax highlighting, and the menu for protecting, exporting and revisions."
---

Trilium Notes is a free, open-source, self-hosted note-taking app for building a personal knowledge base, and an alternative to Evernote, Obsidian and, for one person's notes, Notion. You keep your notes in a tree as deep as you like, link them together, and search everything from any web browser.

A note can be rich text with tables and images, a code snippet, a drawing or a mind map, and a set of notes can show as a board, a table or a calendar. Trilium keeps earlier versions of each note and can lock sensitive ones with a password. A freelance translator, for example, could keep a glossary for each client, notes on every past job and reference articles in one tree, and find any term fast.

The Trilium desktop app for Windows, macOS and Linux syncs with your server, so your notes are on your computer offline and in the browser everywhere else. On a phone, Trilium has a mobile version in the browser. You can import Evernote notebooks and Markdown files, and publish chosen notes as public web pages.

Cloudgate installs Trilium on a server Cloudgate provides or one you connect and gives it a secure web address. Open that address right after setup to set your password. Trilium is for one person, with no team accounts.
