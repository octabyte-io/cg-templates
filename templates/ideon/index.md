---
tagline: An infinite canvas where your team plans each project together.
category: project-management
alternativeTo: [miro, heptabase]
ease: easy
easeNote: The first person to open Ideon creates the admin account on its setup page, then starts a project and invites the team.
license: AGPL-3.0-only
goodFor: Small teams, especially software teams, who want each project's notes, tasks and code on one shared canvas
features:
  - title: Lay a project out on one canvas
    text: Place notes, checklists, links and files anywhere on an endless board and draw lines between the ones that belong together.
  - title: Plan with boards and checklists
    text: Kanban boards, checklists, calendars and simple tables sit on the canvas next to the notes they relate to.
  - title: Draw and diagram
    text: Sketch with the built-in Excalidraw drawing block, or write Mermaid flowcharts that turn into diagrams as you type.
  - title: Work on it together, live
    text: Everyone invited sees changes and each other's cursors as they happen, and you can share a read-only link with people outside the team.
  - title: Go back in time
    text: Ideon saves snapshots of a project as you work, so you can look at an earlier state and restore it.
  - title: See your code next to the plan
    text: Repository and issue blocks show live details from GitHub, GitLab, Gitea and Forgejo, and a project can be synced to a Git repository.
  - title: Bring work in and take it out
    text: Import an Obsidian vault, drop files and folders onto the canvas, and export any project as one file you can import again.
switching:
  gain:
    - No price per member, with unlimited projects, canvases and users
    - Your boards and files stay on your own server
    - Notes, checklists, kanban boards and diagrams in one place, not only sticky notes
    - Live repository and issue cards for teams that write code
  different:
    - A project canvas of blocks, not a freeform workshop whiteboard with templates, voting and timers
    - No import from Miro or Heptabase; existing boards stay where they are
    - Works in the browser only, with no phone or desktop apps
    - A young project, first released as 1.0 in October 2026
faq:
  - q: Is Ideon free?
    a: Yes, Ideon is free and open source under the AGPL-3.0 licence, with unlimited projects, canvases and users when you host it yourself. You pay only for your server; Ideon's own paid Cloud and Enterprise plans are separate and not needed.
  - q: Is Ideon a good alternative to Miro?
    a: Yes, if you use Miro to organise projects rather than run workshops. Ideon puts notes, checklists, kanban boards, diagrams and files on a shared canvas with live editing and no price per member, but it has no Miro-style template library, voting or timers, and it cannot import Miro boards.
  - q: Is Ideon a good alternative to Heptabase?
    a: Partly. Ideon gives a whole team the same kind of visual canvas of notes and links on its own server, with no paid team plan. Heptabase is a more polished personal note tool with desktop and phone apps, while Ideon runs in the browser only and cannot import from Heptabase.
  - q: How do I sign in to Ideon the first time?
    a: The first person to open Ideon's web address creates the admin account on its setup page, with an email, username, name and password; there is no default password. New sign-ups are then off, and the admin invites the rest of the team; email invitations need an email (SMTP) server connected first.
  - q: Can I import my Miro boards or Obsidian notes into Ideon?
    a: Ideon cannot import Miro or Heptabase boards, so you rebuild the ones you still use as blocks on a canvas. It does import an Obsidian vault uploaded as a ZIP file into a new project, you can drop files and folders onto a canvas, and any Ideon project exports as an .ideon file you can import again.
  - q: Does Ideon have a phone app?
    a: No, Ideon has no phone or desktop app. It runs in the web browser, and its layout is built to work on phone screens too.
  - q: How do I back up self-hosted Ideon?
    a: "Back up Ideon's two volumes: ideon-db-data is the PostgreSQL database with your users, projects and blocks, and ideon-app-data holds uploaded files, avatars and live editing data. Keep a copy of the SECRET_KEY and DB_PASSWORD variables too, because without SECRET_KEY encrypted data can't be read. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back."
screenshots:
  - src: screenshots/canvas.webp
    alt: "An Ideon project canvas for a bakery's spring menu: a centre card linked to an opening-week checklist, a kanban board of menu items in Ideas, Testing and On the menu columns, a Markdown note of supplier details and a Mermaid flowchart of the morning bake"
    caption: "A project canvas: checklist, kanban board, notes and a diagram, linked to the project card."
  - src: screenshots/canvas-close-up.webp
    alt: "A closer view of the Ideon canvas showing the opening-week checklist with two items ticked, the Spring menu project card, supplier notes and a flowchart from mixing doughs at 4:00 to the shop opening at 7:30"
    caption: "Zoomed in: each block is edited right on the canvas."
  - src: screenshots/dashboard.webp
    alt: "The Ideon home dashboard greeting the user, with Import project and New project buttons, a project search box, counts of projects, starred, shared and trash, and a list of recent projects"
    caption: "The home dashboard with recent projects."
---

Ideon is an open-source, self-hosted visual workspace and an alternative to Miro and Heptabase: each project is an infinite canvas where your team places notes, checklists, kanban boards, diagrams, links and files, connects them, and edits together in real time. What sits close together on the map belongs together, so the whole project is visible at once instead of spread across folders and tabs.

A bakery planning a spring menu could keep the opening-week checklist, a board of recipes moving from idea to testing to the menu, supplier notes and a flowchart of the morning bake on one canvas, and look back at an earlier snapshot to see what changed.

Ideon was built first for software teams: repository and issue blocks show live details from GitHub, GitLab, Gitea and Forgejo, and a canvas can be synced to a Git repository. It imports Obsidian vaults, offers single sign-on through an OpenID Connect provider, and runs in any browser, including on phones; there are no phone apps.

Cloudgate installs Ideon on a server Cloudgate provides or one you connect, with the database it needs and a secure web address. The first person to open it creates the admin account. Your projects stay on your server.
