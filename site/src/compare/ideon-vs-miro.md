---
app: ideon
vs: miro
vsUrl: https://miro.com
title: "Ideon vs Miro: price, canvas and hosting"
description: "Ideon vs Miro: Ideon is a free, self-hosted project canvas with no fee per member; Miro is a cloud whiteboard priced per member. Compare price and features."
lede: "Ideon or Miro comes down to what the canvas is for: Ideon is a free, open-source project canvas on your own server, with notes, checklists, kanban boards and live code repository cards and no fee per member, while Miro is a cloud whiteboard for workshops, charged per member above its free plan. Ideon suits small teams, especially software teams, that plan projects on a shared map. Miro suits teams that run workshops and want templates, apps and integrations."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with unlimited projects, canvases and users; you pay only for the server"
    vs: "Free plan with 3 editable boards; Starter $8 and Business $20 per member a month billed yearly"
  - label: Hosting
    app: "On your own server; Ideon also offers a Cloud plan, priced on request"
    vs: "Miro's cloud only; Enterprise adds data residency in the EU, US, Australia or Japan"
  - label: Source code
    app: "Open source, AGPL-3.0"
    vs: "Proprietary"
  - label: On the canvas
    app: "Notes, checklists, kanban boards, tables, calendars, Mermaid diagrams, Excalidraw sketches, files and links"
    vs: "Sticky notes, shapes, images, frames, diagrams, comments and AI features"
  - label: Templates and workshop tools
    app: "No template library, voting or timers"
    vs: "Over 7,000 templates on every plan; voting and a timer on paid plans"
  - label: Code and developer tools
    app: "Live repository and issue cards for GitHub, GitLab, Gitea and Forgejo; sync a project to a Git repository"
    vs: "Two-way sync with Jira, Asana and other tools on Business"
  - label: Apps and integrations
    app: "Browser only, also on phones; webhooks, an API and OpenID Connect sign-in"
    vs: "Windows, Mac, iPhone and Android apps; over 250 integrations"
  - label: Import from Miro
    app: "None; Ideon imports Obsidian vaults and its own project files"
    vs: "Not needed"
chooseApp:
  - "You want no fee per member: Ideon has no limit on users, projects or canvases when you host it yourself."
  - "You use a board to plan projects, and want notes, checklists and kanban boards on it, not only sticky notes."
  - "Your team writes code and wants live repository and issue cards next to the plan."
  - "You want your boards and files on your own server, with snapshots you can restore."
  - "You need an open-source licence (AGPL-3.0) you can read and audit."
chooseVs:
  - "You run workshops and want ready-made templates, voting and a timer."
  - "You want desktop and phone apps rather than a browser tab."
  - "You rely on Miro's integrations with tools such as Jira and Asana: it lists over 250."
  - "You want a mature managed service rather than a young project you host and back up yourself; Ideon reached version 1.0 in October 2026."
  - "You have years of Miro boards your team still opens, which Ideon cannot import."
moving: "Ideon cannot import Miro boards, so nothing moves across directly. Export the Miro boards you want to keep as images or PDFs for reference. In Ideon, the first person to open it creates the admin account on its setup page. Make a project for each board you are moving, rebuild the content as notes, checklists, kanban boards and diagrams, connect the blocks with lines, and drop the exported Miro image onto the canvas if you want it beside the new work. Then invite your team as collaborators; email invitations need an email server. Miro's sticky-note layouts, templates, comments, votes and integrations do not carry over."
faq:
  - q: Is Ideon better than Miro?
    a: "Ideon is better than Miro for small teams that plan projects on a shared canvas and want notes, checklists, kanban boards and code repository cards on their own server, with no fee per member. Miro is better for workshops, with templates, voting, a timer, over 250 integrations and desktop and phone apps."
  - q: Is Ideon free?
    a: "Yes. Ideon is free and open source under the AGPL-3.0 licence, with unlimited projects, canvases and users when you host it yourself, while Miro's free plan keeps only three boards editable. To run Ideon you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does Miro cost compared with Ideon?
    a: "As of December 2026, Miro is free for three editable boards, then Starter costs $8 and Business $20 per member a month billed yearly, with Enterprise priced on request from 30 members. Self-hosted Ideon has no licence fee at any team size; you pay only for the server."
  - q: Can I import my Miro boards into Ideon?
    a: "No. Ideon cannot import boards from Miro. Export the Miro boards you want to keep as images or PDFs, drop them onto an Ideon canvas for reference, and rebuild the work as Ideon notes, checklists and boards."
  - q: Does Ideon have templates and sticky notes like Miro?
    a: "Not in the same way. Ideon has notes, checklists, kanban boards, diagrams and an Excalidraw drawing block, but no template library, voting or timers. Miro has sticky notes and over 7,000 templates, so Ideon is not a replacement for Miro workshops."
  - q: Does Ideon have a phone app like Miro?
    a: "No. Ideon runs in the web browser, and its layout works on phone screens, but it has no phone or desktop apps. Miro has apps for Windows, Mac, iPhone and Android."
sources:
  - title: Miro pricing
    url: https://miro.com/pricing/
  - title: Miro apps
    url: https://miro.com/apps/
  - title: Miro voting
    url: https://help.miro.com/hc/en-us/articles/360017572274-Voting
  - title: Ideon pricing
    url: https://www.theideon.com/pricing/
  - title: Ideon as a Miro alternative
    url: https://www.theideon.com/alternatives/miro
  - title: Ideon source code and documentation
    url: https://github.com/3xpyth0n/ideon
---

### Ideon and Miro pricing

As of December 2026, Miro has four plans, in US dollars:

- **Free**: unlimited boards, but only the three most recent stay editable, with over 7,000 templates and over 250 integrations.
- **Starter**: $8 per member a month billed yearly, with unlimited boards and 25 AI credits per member a month.
- **Business**: $20 per member a month billed yearly, adding guests, SAML single sign-on and two-way sync with tools such as Jira and Asana.
- **Enterprise**: custom pricing from 30 members.

Miro says yearly billing saves 20% against monthly billing.

Ideon's self-hosted edition costs nothing, with unlimited projects, canvases and users. Your cost is the server. Ideon also sells a Cloud plan, hosted by Ideon, and an Enterprise plan with support and custom branding; both are priced on request.

### Ideon's project canvas or Miro's workshop whiteboard

Miro is a whiteboard for teams. Its boards hold sticky notes, shapes, images, frames, diagrams and comments, and over 7,000 templates give you a starting point. Paid plans add voting and a timer for running a session.

Ideon is a canvas for one project at a time. You place blocks on an endless board and draw lines between the ones that belong together: Markdown notes, checklists, kanban boards, simple tables, calendars, links, files, Mermaid diagrams and Excalidraw sketches. It has no template library, voting or timers. It suits keeping a project's plan, tasks and reference in one view more than running a workshop.

### Working together and sharing

Both tools let several people edit a board at once. In Ideon, everyone invited sees changes and each other's cursors as they happen. The admin invites the team, and a project can be shared with people outside it through a read-only link. Ideon saves snapshots as you work, so you can look at an earlier state of a project and restore it. Sign-in can go through an OpenID Connect single sign-on provider.

Miro gives each person an account. Private boards start on Starter, and guests and SAML single sign-on on Business.

### Code, apps and integrations

Ideon was built first for software teams. Repository and issue blocks show live details from GitHub, GitLab, Gitea and Forgejo, and a project can be synced to a Git repository. It also has webhooks and an API. It imports an Obsidian vault, and exports any project as one file you can import again.

Miro lists over 250 integrations and has apps for Windows, Mac, iPhone, Android and interactive displays. Ideon runs only in the web browser, though its layout works on phones.

### Hosting: your own server or Miro's cloud

Miro runs only in Miro's cloud; Enterprise adds a choice of data region. Ideon runs on your own server, so your boards and files stay with you, and you look after its updates and backups. Ideon is young: version 1.0 came out in October 2026, where Miro is a long-established managed service.
