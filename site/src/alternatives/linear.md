---
apps:
  plane:
    fit: "Works much like Linear, with cycles, a keyboard-friendly modern interface, work items on boards and lists, and project pages, and you can run it on your own server. Linear is more polished and has native apps. The free Community Edition has no GitHub or Slack integration, importer or mobile app."
    import: no
  kaneo:
    fit: "A simpler tracker with an importer for Linear: teams, issues, states, labels and comments come across. Tasks show as a board, list, calendar or Gantt chart, with subtasks, dependencies, time tracking and GitHub, GitLab or Gitea links, and every feature is free with no user limit. It has no cycles or sprints, one assignee per task, and its iPhone app costs a one-time fee per person to use with your own server."
    import: yes
  itsaplan:
    fit: "Works much like Linear: issues with custom fields, states and sub-issues on boards, tables, timelines and calendars, cycles that carry unfinished work forward, project dashboards and docs, and pull requests from GitHub, GitLab and other Git hosts that move their issues. It imports your Linear projects, and AI agents can join a project and take issues. It is younger than Linear and web only, with no native apps, and per-workspace sign-in, audit logs and agent workflows are in its paid Pro edition."
    import: yes
  noveum-orbit:
    fit: "Works much like Linear: issues with priorities, estimates and sub-issues on lists and boards, sprints with burndown and carryover, projects with milestones, docs, a standup board and a Cmd K command palette, with changes showing live for everyone and no paid edition at all. Its makers call self-hosting a preview, not yet a supported production release, and it has no importer yet and no phone layout."
    import: no
  huly:
    fit: "An all-in-one take on Linear: projects with issues, sub-issues, priorities, labels, milestones and board or list views, two-way GitHub sync of issues and pull requests, plus team chat, shared documents and a time-blocking planner in the same app. Linear is lighter and more polished, with more integrations; Huly needs a server with at least 8 GB of memory, has no Linear importer, and in this template GitHub sync and video calls need extra Huly services that are not included."
    import: no
moving: |
  The Community Edition has no Linear importer; Plane offers one only in its Commercial Edition. Export your Linear issues as CSV and bring the open ones into Plane through its REST API, or recreate the current cycle and backlog by hand if they are small. Set up projects, states and labels in Plane before you move work, and keep Linear's history as an export. Linear's GitHub and Slack integrations have no free match, so link pull requests by hand or with webhooks. Kaneo has a built-in Linear importer that brings over teams, issues, states, labels and comments; cycles and attachments do not come across, and Kaneo's GitHub, GitLab and Gitea links are free.

  It's a Plan imports from Linear in its free edition: enter a Linear API key on its import page and bring in one team's project at a time, repeating for each team. Then connect your Git host, so a pull request that says Fixes KEY-42 moves that issue along.

  Orbit has no Linear importer yet, so add your open issues and current sprint by hand and keep Linear's export for history. Invite your team, set up a GitHub App if you want pull requests linked to issues, and try it on a small project first, since its self-hosted version is still a preview.

  Huly has no Linear importer either. Sign up on the Huly address, create a workspace, which you then own, and once your team has joined set DISABLE_SIGNUP to true in Cloudgate so nobody else can sign up. Add your projects and open issues, keep Linear's export for history, and note that Huly's GitHub sync needs its separate GitHub service, which this template does not include.
faq:
  - q: "Can I self-host Linear?"
    a: "No. Linear is only available as a cloud service. Plane's Community Edition works in a similar way and runs on your own server."
  - q: "Does Plane connect to GitHub like Linear?"
    a: "Not in the free Community Edition. The GitHub, GitLab and Slack integrations are in Plane's paid Commercial Edition; the free edition has a REST API and webhooks. Kaneo links tasks to GitHub, GitLab and Gitea in its free app."
  - q: "Should I choose Plane, Kaneo, It's a Plan or Huly?"
    a: "Choose Plane if your team plans in cycles and wants the tracker that works most like Linear. Choose Kaneo for a simpler tracker with board, list, calendar and Gantt views, free GitHub links and a built-in Linear importer, if you can do without sprints. Choose It's a Plan if you want cycles plus a free Linear importer and Git links, or AI agents that take issues next to your team. Choose Huly if you also want team chat, documents and a planner in the same app as your issues, and can give it a server with 8 GB of memory."
  - q: "Should I choose Plane or Orbit?"
    a: "Plane for a team that needs a tracker it can rely on today, with timelines and more views. Orbit if you want no paid edition at all, a standup board and docs built in, and are happy to run software its makers still call a preview."
---

Linear is a fast, minimal issue tracker popular with software startups. Teams plan work in cycles, track issues and projects with keyboard shortcuts, and connect it to GitHub and Slack, with desktop and phone apps.

Teams look for an alternative because Linear is cloud-only and charged per user, so the bill grows with the team and all project data sits on Linear's servers. A self-hosted tracker such as Plane, Kaneo or It's a Plan works in a similar way and runs on your own server, with no per-user fee in their free editions. Orbit, newer and still a self-hosting preview, is keyboard first like Linear and has no paid tiers at all. Huly puts a Linear-style tracker, team chat and documents in one app, on a bigger server.
