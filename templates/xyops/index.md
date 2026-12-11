---
tagline: A self-hosted job scheduler that also watches your servers.
category: automation
alternativeTo: [control-m, pagerduty-runbook-automation]
ease: some-setup
easeNote: Sign in as admin with the generated password, then add your scripts as events and give each one a schedule; they run on the xyOps server until you add more servers.
license: BSD-3-Clause
goodFor: Small IT and dev teams running scheduled scripts on a few servers
features:
  - title: Schedule any script or task
    text: Run scripts and plugins daily, weekly, every few minutes, on a cron expression or from a web hook, with queues, priorities and limits on time, CPU and memory.
  - title: Build workflows by drawing them
    text: Connect jobs on a canvas with branches, parallel steps, joins, human approval and sub-workflows, and pass data from one step to the next.
  - title: Run jobs across your servers
    text: Send a job to one server, a group or all of them; a small agent on each extra Linux, macOS or Windows server runs the work and reports back.
  - title: Watch your servers
    text: Live graphs of CPU, memory, disk, network and processes for every server, next to the jobs running on it.
  - title: Get alerts with the evidence attached
    text: Built-in alerts for a full disk, high load or low memory can save a snapshot of the server at that moment, open a ticket, send an email or call a web hook.
  - title: Keep track of incidents
    text: Built-in tickets link failed jobs and alerts to comments, files, due dates and the person working on them.
  - title: Control who can do what
    text: Users, roles and per-category access, encrypted secrets for your jobs, and single sign-on with your existing login provider.
switching:
  gain:
    - Every feature, single sign-on included, is free; paid plans buy support only
    - Job schedules, server monitoring, alerts and tickets in one app instead of several
    - Your scripts, logs, secrets and server data stay on your own servers, with no telemetry
    - No fee per server, job or user
  different:
    - It has no ready-made connectors for mainframes, SAP or file-transfer systems like Control-M
    - Monitoring covers your servers and jobs, not application tracing or log search like Datadog
    - Support comes from the community unless you buy a support plan from PixlCore
    - There is no import from Control-M or Rundeck, so you add your jobs again
faq:
  - q: Is xyOps free?
    a: Yes, xyOps is free and open source under the BSD 3-clause licence, and every feature, single sign-on included, is in the free version. PixlCore's paid plans buy support, not features. You pay only for your server.
  - q: Is xyOps a good alternative to Control-M or Rundeck?
    a: Yes, for teams that schedule scripts on a handful of servers and want workflows, alerts and server monitoring in one place. Features that Rundeck keeps for its paid edition, such as single sign-on and visual workflows, are free in xyOps. It has no mainframe, SAP or file-transfer connectors and no vendor support contract unless you buy one.
  - q: Can I move from Cronicle to xyOps?
    a: Yes, xyOps is the successor to Cronicle, by the same author, and imports a Cronicle data export from its System page, keeping your schedules and compatible plugins. The import replaces anything already in xyOps and pauses the scheduler, so add your servers first and check the result before turning schedules back on.
  - q: How do I sign in to xyOps the first time?
    a: Sign in to xyOps with the username admin and the generated password Cloudgate shows after setup. The usual admin/admin default never works on a Cloudgate install, and a password you change in xyOps later stays.
  - q: Can xyOps run jobs on my other servers?
    a: Yes, xyOps runs jobs on other Linux, macOS and Windows servers through its small xySat agent; add a server under Servers and xyOps gives you a one-line command to install it. The other server must be able to reach your xyOps web address. Until then, jobs run on the xyOps server itself.
  - q: Can xyOps start Docker containers as jobs?
    a: No, xyOps cannot start Docker containers as Cloudgate installs it, because it has no access to the server's Docker, so its Docker plugin and Marketplace plugins that run containers do not work. Shell scripts, web requests and other plugins run normally.
  - q: How do I back up self-hosted xyOps?
    a: "Back up all three xyOps volumes: xyops-data holds your events, job history, tickets and files, xyops-conf holds the settings, and xyops-logs holds the logs. Keep a copy of the SECRET_KEY variable too: it unlocks your stored secrets and lets your servers connect. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/workflow-editor.webp
    alt: "The xyOps workflow editor showing a Morning close-out workflow: an on-demand trigger starts Nightly database backup and Sync online orders side by side, both lead on success to a Join, which runs Daily sales report, and an error on the report leads to a Send Email action"
    caption: "Draw a workflow: two jobs run side by side, then a report, with an email if it fails."
  - src: screenshots/dashboard.webp
    alt: "The xyOps dashboard with tiles for 1 server, 0 current alerts, 16 jobs today, 2 failed jobs, an 88% success rate and an average job time of 4 seconds, above a list of upcoming jobs with their scheduled times and countdowns"
    caption: "The dashboard: today's jobs, failures, alerts and what runs next."
  - src: screenshots/events.webp
    alt: "The xyOps Events list grouped into Backups, Reports and Maintenance, with jobs such as a nightly database backup at 2:15am, a daily sales report, a weekly temp-file clean-up, orders synced every 15 minutes and a price list export marked Error, each with Run, Edit and History links"
    caption: "Every scheduled job, its timing and whether its last run worked."
  - src: screenshots/alert-setup.webp
    alt: "The xyOps Alert Setup page listing the built-in alerts Disk Full, High Active Jobs, High CPU Load, High I/O Wait and Low Memory, all turned on, with a New Alert button"
    caption: "Built-in server alerts are on from the first sign-in."
---

xyOps is an open-source, self-hosted job scheduler that runs your scripts on a schedule, chains them into visual workflows and monitors the servers they run on, a free alternative to Control-M and PagerDuty Runbook Automation, Rundeck's paid edition. It is the successor to Cronicle, by the same author, and it alerts you when a job fails or a server runs short of disk or memory.

Each task is an event with a schedule: every night, every 15 minutes or a cron expression. Workflows connect events on a canvas, and alerts can save a snapshot of the server, open a ticket, send an email or call a web hook to Slack or Discord. A small online shop, for example, can back up its database at 2am, sync web orders every 15 minutes and email the owner a sales report at 7am, and see on one dashboard which run failed and why.

xyOps works in any browser, including a phone's. Other Linux, macOS and Windows servers join through a small agent, and Cronicle users can import their data. [xyOps vs Control-M](/compare/xyops-vs-control-m/) compares price and features; to connect web apps to each other rather than run scripts on servers, [n8n](/templates/n8n/) is the closer fit, and to run Ansible playbooks from a web page, [Semaphore UI](/templates/semaphore-ui/).

### How Cloudgate installs xyOps

Cloudgate installs xyOps on a server Cloudgate provides or one you connect, with a secure web address. Jobs run on that server from the start; sign in as admin with the password Cloudgate shows.
