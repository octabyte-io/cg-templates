---
app: gocron
vs: xyops
title: "GoCron vs xyOps: self-hosted cron schedulers"
description: "GoCron vs xyOps: both are free and self-hosted. GoCron runs cron jobs from one YAML file on one server; xyOps adds workflows, many servers and monitoring."
lede: "GoCron or xyOps comes down to size: both are free, open-source job schedulers you host yourself, but GoCron runs one job at a time from a single YAML file on one server, while xyOps schedules jobs across many servers with visual workflows, server monitoring, alerts and tickets. GoCron suits one person running nightly backups and scripts who wants to see each run's log. xyOps suits a small team running many jobs on several servers."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid edition; you pay only for the server"
    vs: "Free with every feature; optional support plans from $200 a month"
  - label: Hosting
    app: "On your own server, as one small program with a SQLite file"
    vs: "On your own server, with a small agent on each extra server"
  - label: Source code
    app: "Open source, MIT"
    vs: "Open source, BSD-3-Clause"
  - label: How you add jobs
    app: "In a YAML settings file; the web page runs jobs and shows logs but does not edit them"
    vs: "In the web app's Events page or through its API"
  - label: Where jobs run
    app: "On the GoCron server only, one job at a time"
    vs: "On one server, a group or all your Linux, macOS and Windows servers, with queues and limits"
  - label: Workflows
    app: "A job is a list of commands run in order, with pre and post commands"
    vs: "Visual editor with branches, parallel steps, joins and human approval"
  - label: Alerts
    app: "Calls a web address when a job starts, finishes or fails; Apprise for notifications"
    vs: "Email, web hooks, built-in server alerts, snapshots and tickets"
  - label: Sign-in
    app: "No login of its own; optional single sign-on with OpenID Connect"
    vs: "Users, roles, per-category access and single sign-on"
chooseApp:
  - "You run a handful of backups and scripts on one server and want a page that shows whether each run worked, with its log."
  - "You like keeping jobs in one text file you can read, copy and keep in Git, with changes picked up on save."
  - "You back up with restic, Borg, rclone, rsync or Kopia: GoCron can install them for your jobs when it starts."
  - "You want the smallest setup: one Go program and a SQLite file, with nothing else to learn."
chooseVs:
  - "You run jobs on more than one server: xyOps sends them to Linux, macOS and Windows servers through its xySat agent."
  - "Jobs depend on each other: xyOps draws workflows with branches, parallel steps and approval, and runs several jobs at once."
  - "You want to edit jobs in the browser, with users and roles, instead of in a settings file."
  - "You also want server monitoring, alerts for a full disk or low memory, and tickets for failed jobs in the same app."
  - "You want the option of paid support: PixlCore sells support plans for xyOps; GoCron has community support only."
moving: "There is no import between xyOps and GoCron, so you copy each job by hand. For each xyOps event, add a job to GoCron's config.yaml with its name, its cron schedule and the commands from its script; GoCron picks up the file when you save it. Set a timeout and retries where the event had them, and a health-check web address if you want to hear about failures. A simple chain of jobs becomes one GoCron job whose commands run in order; branches, parallel steps, approvals, jobs on other servers, server monitoring and tickets have no equivalent in GoCron, so keep xyOps for those. Run both for a few days and compare the logs before turning the xyOps schedule off."
faq:
  - q: Is GoCron better than xyOps?
    a: "GoCron is better than xyOps for one person who runs nightly backups and scripts on one server and wants a simple page of results and logs. xyOps is better for teams that run many jobs across several servers and want workflows, parallel jobs, server monitoring, alerts and tickets."
  - q: Is GoCron free?
    a: "Yes. GoCron is free and open source under the MIT licence, with no paid edition, and xyOps is also free, with every feature included. To run GoCron you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does xyOps cost compared with GoCron?
    a: "As of December 2026, xyOps is free with every feature, and PixlCore sells optional support plans: Professional at $200 a month or $2,000 a year, and Enterprise at $1,000 a month or $10,000 a year. GoCron has no paid plans at all. With either, you pay for the server."
  - q: Can I move my xyOps or Cronicle jobs to GoCron?
    a: "Not automatically. GoCron has no importer, so you add each xyOps or Cronicle job to GoCron's config.yaml file with its schedule and commands. Going the other way, xyOps can import a Cronicle data export, because xyOps is Cronicle's successor."
  - q: Can GoCron run several jobs at the same time?
    a: "No. GoCron runs one job at a time, skips a scheduled run that would overlap a running job, and does not catch up runs missed while it was down. xyOps can run many jobs at once, with queues, per-server limits and a catch-up option."
  - q: Can I edit jobs in the GoCron web page?
    a: "No. In GoCron you add and change jobs in its config.yaml file; the web page lists jobs, runs them by hand and shows live logs. In xyOps you create and edit jobs, called events, in the web app or through its API."
sources:
  - title: xyOps pricing
    url: https://xyops.io/pricing
  - title: xyOps README and licence
    url: https://github.com/pixlcore/xyops
  - title: xyOps events
    url: https://github.com/pixlcore/xyops/blob/main/docs/events.md
  - title: xyOps Cronicle import and compatibility
    url: https://github.com/pixlcore/xyops/blob/main/docs/cronicle.md
  - title: GoCron README and licence
    url: https://github.com/flohoss/gocron
---

### GoCron and xyOps pricing

Neither tool has a licence fee. As of December 2026:

- **GoCron** is free and open source under the MIT licence. There is no paid edition and no paid support.
- **xyOps** is free and open source under the BSD-3-Clause licence, with every feature in the free version, single sign-on included. Its maker PixlCore sells support plans: **Professional** at $200 a month or $2,000 a year, and **Enterprise** at $1,000 a month or $10,000 a year. PixlCore says the paid plans buy support and do not unlock features.

With both, your cost is the server. GoCron is a single Go program that keeps its run history in a SQLite file, so it needs very little.

### How you set up jobs

GoCron keeps every job in one YAML file, `config.yaml`: a name, a cron schedule and the commands to run, with environment variables, timeouts, retries and shared defaults. It picks up changes when you save the file, without a restart. The web page lists your jobs, shows each run as a green or red mark, streams the log live and lets you start a job by hand, but it does not edit jobs.

xyOps is set up in the browser. Each job is an event on the Events page, triggered by a schedule, a cron expression, an interval, a single run or a plugin, and you can also create events through its API.

### Running jobs: one server or many

GoCron runs jobs on its own server, one at a time. If a scheduled run would overlap a job that is still running, it is skipped, and runs missed while GoCron was down are not caught up. Run history and logs are kept for 7 days by default.

xyOps runs jobs on one server, a group of servers or all of them. Extra Linux, macOS and Windows servers join through its small xySat agent. It has queues, priorities, limits on run time and output size, a limit on jobs per server, and a catch-up option for missed runs.

### Alerts and monitoring

GoCron can call a web address when a job starts, finishes or fails, which works with heartbeat monitors such as Gatus or [Healthchecks](../../templates/healthchecks/), and a job can send notifications itself with the Apprise tool.

xyOps sends email or calls a web hook when a job fails, and it also watches the servers: live graphs of CPU, memory, disk and network, built-in alerts for a full disk or low memory, a snapshot of the server when an alert fires, and tickets that link failed jobs to comments and files.

### Where GoCron is the simpler fit

GoCron is built around backups. It can install restic, Borg, rclone, rsync, rdiff-backup, Kopia and other tools for your jobs when it starts, and it has a web terminal limited to the commands you allow. If you run a few scheduled scripts on one server, that is often all you need, and there is less to learn and look after than in xyOps.
