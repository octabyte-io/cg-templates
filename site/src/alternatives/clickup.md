---
apps:
  leantime:
    fit: "Brings to-dos on Kanban, table, list and calendar views together with milestones on a timeline, sprints, goals, docs and timesheets, built for people who are not project managers. ClickUp has far more views, automations and integrations; in Leantime, custom fields, recurring tasks and whiteboards are paid plugins and the AI features are cloud-only."
    import: partly
  worklenz:
    fit: "Built for agencies and service teams: tasks in list, board and Gantt views, time tracking and timesheets, a workload view of who has too much on, project budgets and profitability, and a client portal, with no user fee when self-hosted. It is narrower than ClickUp, with no docs, whiteboards or chat, and fewer integrations and automations; single sign-on and custom branding are in its paid self-hosted plan."
    import: partly
  huly:
    fit: "The closest to ClickUp's all-in-one idea: issues and projects on boards and lists with milestones and time tracking, team chat with channels and direct messages, shared documents, a time-blocking planner, contacts, HR and recruiting modules, and desktop apps, with no user limit or paid features when self-hosted. It has fewer views and automations than ClickUp and needs a server with at least 8 GB of memory; Huly's import tool reads ClickUp exports, but it is a command-line program we have not tested."
    import: partly
moving: |
  Export your ClickUp tasks as a CSV file and bring them in with Leantime's CSV import, which takes to-dos, milestones, projects, users and goals. Create your projects first, then check dates and assignees after the import. Docs and automations do not carry over, so copy the docs you still use and list the automations your team relies on. Worklenz also imports tasks from a CSV file: create each project, import its tasks, then set up your team's capacity and project budgets.

  Huly can import from ClickUp with its import tool, a command-line program in Huly's source code that a developer runs against your server; we have not tested it with current ClickUp exports, so try it on a copy first, or recreate your open projects by hand. Sign up on the Huly address, create a workspace, which you then own, and once your team has joined set DISABLE_SIGNUP to true in Cloudgate so nobody else can sign up.
faq:
  - q: "Does Leantime track time like ClickUp?"
    a: "Yes. Time tracking and weekly timesheets, with billable and non-billable hours, are in the free version. Worklenz also tracks time on tasks, with timesheets and time reports."
  - q: "Should I choose Leantime, Worklenz or Huly?"
    a: "Choose Leantime for a simple app with goals, milestones and docs for people who are not project managers. Choose Worklenz if you run client work and need to see your team's workload, project budgets and a portal to share progress with clients. Choose Huly if you want ClickUp's all-in-one mix, with team chat and documents next to your tasks, and can run it on a server with at least 8 GB of memory."
  - q: "Which Leantime features are paid?"
    a: "The self-hosted version is free and open source. Extras such as custom fields, recurring tasks, whiteboards and program plans are paid plugins with a one-off licence, and connecting the phone app to your own server needs a paid add-on."
---

ClickUp is an all-in-one work app: tasks, docs, goals, whiteboards, time tracking and chat in one place, with many views and automations.

Teams look for an alternative because ClickUp charges per user and its free plan is tight. When we checked its pricing page in November 2026, the free plan had 60 MB of storage and offered Gantt charts only as a trial. Many teams also find it does far more than they need. Leantime covers tasks, milestones, goals and time tracking in a simpler app on your own server, with no user fee, and Worklenz adds workload planning, budgets and a client portal for agencies. Huly comes closest to ClickUp's all-in-one idea, with tasks, chat, documents and a planner in one app, on a bigger server.
