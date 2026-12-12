---
apps:
  xyops:
    fit: "Covers the core of Control-M for a handful of servers: jobs on schedules, cron expressions or webhooks, visual workflows with branches, parallel runs, joins and human approval, a web console, and alerts by email or web hook when a job fails. A small agent on each server runs the jobs, and xyOps also watches the servers' CPU, memory and disk. It has none of Control-M's ready-made connectors for mainframes, SAP or managed file transfer, and no vendor support contract unless you buy one from its makers."
    import: no
  kestra:
    fit: "Schedules and orchestrates jobs as YAML flows: cron schedules, webhooks, file and message events and flow-to-flow triggers, with retries, timeouts, parallel branches, subflows, backfills, a Gantt chart and logs for every run, and hundreds of plugins for databases, cloud storage and APIs. It suits data and platform teams more than server operators: it has no mainframe, SAP or managed file transfer connectors, the free edition has one shared admin login with no roles or audit log, and in this template script tasks run inside Kestra rather than on agents on your other servers."
    import: no
  dagu:
    fit: "Turns scripts, containers, SQL and SSH commands into scheduled workflows written in YAML, with dependencies, retries, time zones, catch-up of missed runs, approval steps, per-step logs and run history in a web UI, from one program with no database, and workers on other machines if you need them. Like xyOps and Kestra it has no mainframe, SAP or managed file transfer connectors, and the free edition has one admin login; more users, roles, single sign-on and audit logs need its paid licences."
    import: no
moving: |
  There is no import from Control-M, so rebuild your jobs in xyOps. Start with the jobs that run on ordinary Linux, Windows or macOS servers: sign in as admin with the password Cloudgate shows, then add more servers under Servers, Add Server, which installs the xySat agent on each. Add each job as an event with its script and schedule, then join jobs that depend on each other into a workflow, with what happens on success and on failure. Add an email server in the settings if you want email alerts, or use a web hook to Slack or Discord. Run both side by side until the results match, and keep Control-M for anything that needs its mainframe, SAP or file-transfer connectors.

  Kestra has no Control-M import either. Create the admin login on Kestra's first screen, then write each job as a flow in YAML or the no-code editor, with a schedule trigger for its timing and flow triggers or subflows for the jobs that depend on it. In this template, add taskRunner: { type: io.kestra.plugin.core.runner.Process } to each script task, because scripts run inside Kestra rather than in separate containers. Keep your flows in Git with Kestra's Git sync, run both side by side until the results match, and keep Control-M for mainframe, SAP or file-transfer work.

  Dagu has no Control-M import either. Sign in as admin with the password Cloudgate shows you, then write each job as a workflow in the web editor: a step for each script or command, the steps it depends on, retries and a cron schedule. Use SSH steps for jobs that run on other servers, set up email for failure alerts, and run both side by side until the results match.
faq:
  - q: "Can xyOps or Kestra replace Control-M for mainframe or SAP jobs?"
    a: "No. xyOps runs scripts and plugins on Linux, Windows and macOS servers through its own agent, and Kestra orchestrates flows with plugins for databases, cloud services and APIs, but neither has ready-made connectors for mainframes, SAP or managed file transfer, so keep Control-M or another tool for those."
  - q: "Can xyOps run jobs that depend on other jobs?"
    a: "Yes. Its visual workflow editor chains jobs with branches, parallel runs, joins and human approval steps, and can run another job, send an email, call a web hook or open a ticket when one succeeds or fails."
  - q: "How many servers can xyOps run jobs on?"
    a: "As many as you add; there is no per-server or per-job fee. Each server runs the small xySat agent, which must be able to reach the xyOps server, and the xyOps server itself runs jobs from the start."
  - q: "Does xyOps come with support like Control-M?"
    a: "Not by default. Community support is free, and its maker PixlCore sells optional support plans; every feature is in the free software."
  - q: "Should I choose xyOps or Kestra to replace Control-M?"
    a: "Choose xyOps to schedule scripts across a handful of servers, with an agent on each, server monitoring and alerts in the same app. Choose Kestra to orchestrate data pipelines, API calls and scripts as YAML flows started by schedules or events, with retries, backfills and hundreds of plugins, if one shared admin login is enough for your team."
  - q: "When should I choose Dagu instead?"
    a: "Choose Dagu if your jobs are scripts and commands you want scheduled, chained and logged from one small program with no database, written as YAML files next to the scripts. It suits a small team, since the free edition has one admin login."
---

Control-M, made by BMC, is enterprise workload automation: it schedules and runs batch jobs and the dependencies between them across servers, mainframes, cloud services and business applications such as SAP, with managed file transfer and service-level tracking. BMC sells it as self-hosted software and as a SaaS service, with most plans priced on request.

Smaller teams look for a Control-M alternative when they need dependable job scheduling across a few servers without an enterprise contract. Self-hosted xyOps schedules scripts across your servers, chains them into visual workflows, watches the servers and alerts you when a job fails, with every feature in the free, open-source version. It suits a handful of servers and ordinary scripts rather than mainframe or SAP workloads. Kestra suits data and platform teams instead: it orchestrates pipelines, scripts and API calls as YAML flows started by schedules or events, with retries, backfills and a record of every run, also with no licence fee.
