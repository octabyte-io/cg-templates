---
tagline: Self-hosted Huly brings issues, chat and docs into one workspace.
category: project-management
alternativeTo: [linear, slack, notion, clickup, jira]
ease: easy
easeNote: Sign up on your Huly address, create a workspace, then turn off open sign-up once your team has joined.
license: EPL-2.0
goodFor: Small product and software teams that want issues, chat, docs and planning in one self-hosted app
features:
  - title: Track issues and projects
    text: Plan work as issues and sub-issues with statuses, priorities, labels, components and milestones, in a list or on a board.
  - title: Chat with your team
    text: Talk in channels and direct messages with threads, and every issue and document gets its own discussion.
  - title: Write documents together
    text: Edit pages together in real time in shared teamspaces, with version history.
  - title: Plan your day
    text: The planner and team planner block out time for your tasks and show the team's agenda.
  - title: Keep up with one inbox
    text: Notifications from issues, chat and documents arrive in one inbox.
  - title: Manage people and files
    text: Contacts, HR with departments and leave, recruiting and a shared file drive sit in the same app.
switching:
  gain:
    - One app instead of separate subscriptions for issues, chat and docs
    - No fee per user, and no limit on members or workspaces
    - Your team's issues, messages and documents stay on your own server
    - Open-source code under the Eclipse Public License 2.0
  different:
    - Huly needs a big server, with at least 8 GB of memory
    - Email, video calls, the AI bot and GitHub, Gmail, Telegram and calendar sync are not set up in this template
    - No importer from Linear or Jira; Notion and ClickUp import uses a separate command-line tool
    - A younger product with fewer integrations than Linear, Slack or Notion
faq:
  - q: Is Huly free?
    a: Yes, Huly is free and open source under the Eclipse Public License 2.0, with no fee per user and no separate paid edition for self-hosting. You pay only for your server. Huly's hosted cloud has paid plans based on storage and video traffic.
  - q: Is Huly a good alternative to Linear?
    a: Yes, for small teams that also want chat and documents in the same place. Huly's tracker has issues, sub-issues, boards, milestones and components like Linear, and adds channels, docs and a planner. Linear is more polished and has more integrations, and Huly has no importer from Linear.
  - q: How do I sign in to Huly the first time?
    a: Open your Huly address, choose Sign up, enter your name, email and a password, then create a workspace; you become its owner. Anyone who can reach the address can also sign up, so once your team has joined, set DISABLE_SIGNUP to true on the stack's [Variables tab](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file).
  - q: Can I import from Notion or ClickUp into Huly?
    a: Partly. Huly's import tool, a separate command-line program in its code repository, can import from Notion and ClickUp, and from other tools through its own import format. There is no import from Linear or Jira, and nothing to import from inside the Huly app itself.
  - q: Does self-hosted Huly have video calls and email?
    a: Not in this template. Huly's video rooms, email sending, AI bot and GitHub, Gmail, Telegram and calendar sync each need extra services that this template does not include, so it covers issues, chat, documents, the planner and the other built-in modules.
  - q: What server size do I need for Huly?
    a: Huly asks for at least 2 CPUs and 8 GB of memory, and recommends 4 CPUs and 16 GB, so Cloudgate gives it an extra-large server with 8 GB. It runs a database, a search engine, file storage and a message queue next to the app.
  - q: How do I back up self-hosted Huly?
    a: "Back up the CockroachDB volumes (cr-data and cr-certs), which hold your workspaces, issues, messages and documents, the file storage volume (files), the search index volume (elastic) and the message queue volume (redpanda), and keep a copy of the HULY_SECRET, CR_PASSWORD and MINIO_PASSWORD variables. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/tracker-issues.webp
    alt: "The Huly tracker for a bakery's workspace, listing issues grouped by status: In Progress, such as Plan Christmas pre-order form and Fix the till receipt printer, Todo, Backlog, Done and Canceled, with the project sidebar for Issues, Components, Milestones and Templates and a New issue button"
    caption: "The issue tracker, with issues grouped by status."
  - src: screenshots/tracker-board.webp
    alt: "The same Huly project as a board with Backlog, Todo, In Progress and Done columns of issue cards, each showing its ID, title, component and milestone"
    caption: "The same issues on a board."
  - src: screenshots/team-chat.webp
    alt: "Huly chat in the general channel, with three messages about the rye starter, a deli delivery change and the Christmas order form, channels and issue discussions listed on the left and a message box at the bottom"
    caption: "Team chat in channels, next to each issue's own discussion."
  - src: screenshots/documents.webp
    alt: "A Huly document called Team Planning in Huly in the Quick-Start Docs teamspace, with headings, bullet points and a picture of the team planner's agenda view"
    caption: "A shared document from Huly's built-in Quick-Start Docs."
---

Self-hosted Huly is an open-source, all-in-one workspace for teams that combines issue tracking, team chat, shared documents and a planner in one app, an alternative to using Linear, Slack and Notion side by side. You run it on your own server, with no fee per user.

The tracker handles projects, issues and sub-issues, boards, milestones and time estimates, and every issue and document has its own discussion, so conversations stay next to the work. A small software studio, for example, could plan its sprint in the tracker, talk it through in a channel, keep its specs and meeting notes in a shared teamspace, and block out the week in the team planner, all without switching apps.

Huly works in any web browser, and Huly also offers desktop apps for Windows, macOS and Linux. Video calls, email and integrations such as GitHub sync need extra services that this template does not include. Huly needs a server with at least 8 GB of memory.

Cloudgate installs Huly and the database, search, storage and messaging services it needs on a server Cloudgate provides or one you connect, and gives it a secure web address. The first person to sign up creates a workspace; turn off open sign-up once your team has joined.
