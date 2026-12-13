---
title: "OliveTin: free Runbook Automation alternative"
tagline: Self-hosted web buttons that run your set server commands safely.
category: automation
alternativeTo: [pagerduty-runbook-automation]
ease: some-setup
easeNote: Sign in as admin with the generated password, then replace the four sample buttons with your own commands in the config file and restart the app.
license: AGPL-3.0-only
goodFor: Admins handing colleagues or family one-click buttons for set server tasks
features:
  - title: Turn commands into buttons
    text: Each command you set up becomes a large button that works with a mouse, a phone or a wall tablet, in light or dark mode.
  - title: Ask for input before running
    text: A button can ask for a host name, an address or a choice from a list, with defaults and checks, so people can't type something unsafe.
  - title: See the result straight away
    text: The output of every run shows on screen with whether it worked and how long it took.
  - title: Know who ran what
    text: A log lists every run with the time, the person who started it and whether it succeeded.
  - title: Run on a schedule or a signal
    text: Actions can also start on a timetable, when the app starts, from an incoming web hook or after another action finishes.
  - title: Decide who can press which button
    text: Local accounts, single sign-on with your existing login provider and access rules control who sees and runs each action.
  - title: Reach other machines and services
    text: Buttons can call web hooks and APIs, send notifications or run commands on your other servers over SSH.
switching:
  gain:
    - Every feature is free; there is no paid or pro edition
    - "Simple to give someone: a page of buttons instead of a job platform to learn"
    - Your commands, logs and passwords stay on your own server, with no telemetry
    - No fee per user, server or run
  different:
    - It runs single commands, not multi-step workflows with approvals across many servers
    - You define buttons by editing a text file; there is no point-and-click builder
    - As Cloudgate installs it, it cannot control the server it runs on or its Docker containers
    - Help comes from the community, with no vendor support contract
faq:
  - q: Is OliveTin free?
    a: Yes, OliveTin is free and open source under the AGPL-3.0 licence, and there is no pro, premium or enterprise edition; every feature is included. It has no usage tracking or telemetry. You pay only for your server.
  - q: How do I sign in to OliveTin the first time?
    a: "Open your OliveTin address, go to /login and sign in as admin with the ADMIN_PASSWORD Cloudgate generated, shown on the stack's [Variables tab](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file). Until someone signs in, the page shows no buttons and runs nothing."
  - q: How do I add or change OliveTin's buttons?
    a: "Edit the config.yaml file that came with the template ([editing a template's config files](https://cloudgate.octabyte.io/docs/guide/compose-stacks#edit-the-config-files-a-template-shipped)) and restart the app. Each action has a title, an icon and the command it runs, and can ask for input first. The four sample buttons only read: check a website, ping a host, show the date and check disk space."
  - q: Can OliveTin restart Docker containers or run commands on my Cloudgate server?
    a: No, not as Cloudgate installs it, because OliveTin has no access to the server or its Docker, so commands run inside the app itself. Buttons can still call web hooks and APIs, send notifications, or connect over SSH to run commands on your other machines, using keys you keep in the app's data volume.
  - q: Is OliveTin a good alternative to Rundeck or PagerDuty Runbook Automation?
    a: Yes, if what you need is a few safe buttons that run set commands for people who shouldn't have a terminal. OliveTin is much simpler than those tools; it has no multi-step workflows, approvals or job runners on many servers, so a larger operations team may still need a full runbook platform.
  - q: Can OliveTin run actions on a schedule?
    a: Yes, OliveTin can run an action on a cron schedule, at set calendar times, when it starts, when a file changes, from an incoming web hook such as GitHub's, or after another action. Every run, however it started, appears in the log.
  - q: How do I back up self-hosted OliveTin?
    a: "Back up its one volume, olivetin-home, which holds the running copy of your config, sign-in sessions and any SSH keys your buttons use, and keep a copy of your edited config.yaml and the ADMIN_PASSWORD variable. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies the volume to S3-compatible storage on a schedule, and Restore puts it back; [backing up apps you run with Cloudgate](/guides/backup-and-restore/) has the steps."
screenshots:
  - src: screenshots/action-buttons.webp
    alt: "The OliveTin Actions page: a grid of icon buttons labelled Restart media server, Check disk space, Ping host, Restart container, Run nightly backup, Backup selected folders, Toggle porch light, Run automation playbook, Enable SSH for 20 minutes, Search the logs, Delete old backups and Change theme"
    caption: "Each server task is one button anyone you allow can press."
    credit: { text: "OliveTin · AGPL-3.0", url: "https://github.com/OliveTin/OliveTin/blob/3000.24.1/var/marketing/screenshots/dashboard.png" }
  - src: screenshots/argument-form.webp
    alt: "The OliveTin Ping host action asking for a Host, filled in as nas.example.com, and a Count of 3, each with a help line, above Start and Cancel buttons"
    caption: "A button can ask for checked input before it runs."
    credit: { text: "OliveTin · AGPL-3.0", url: "https://github.com/OliveTin/OliveTin/blob/3000.24.1/var/marketing/screenshots/argument-form.png" }
  - src: screenshots/command-output.webp
    alt: "OliveTin's result for Check disk space: the run's duration, a Completed status badge and the disk usage output in a black terminal pane"
    caption: "The output, status and run time appear as soon as it finishes."
    credit: { text: "OliveTin · AGPL-3.0", url: "https://github.com/OliveTin/OliveTin/blob/3000.24.1/var/marketing/screenshots/execution.png" }
  - src: screenshots/execution-logs.webp
    alt: "The OliveTin Logs page: a table of runs with timestamp, action such as Check disk space, Ping host, Toggle porch light and Restart media server, execution ID, the user who ran it and a Completed status, with a filter box"
    caption: "The log shows who ran each action, when, and whether it worked."
    credit: { text: "OliveTin · AGPL-3.0", url: "https://github.com/OliveTin/OliveTin/blob/3000.24.1/var/marketing/screenshots/logs.png" }
---

OliveTin is a free, open-source, self-hosted web page of buttons that each run a command you set up in advance, so people can run routine server tasks from a browser or phone without a terminal. It is a lightweight alternative to runbook tools such as PagerDuty Runbook Automation and Rundeck, for the moments when all someone needs is the right button.

You decide what each button does, who can press it and what it may ask for first, such as a host name or an address; every run is logged with who started it and the result. A small office's IT person, for example, could give the office manager three buttons: check that the shop website answers, ping the mail server, and start the nightly backup on the web server early over SSH, without sharing a password to any of them.

Actions can also run on a schedule or from a web hook. It works in any browser, including a phone's or a wall tablet's; there is no phone app. To connect web apps to each other with drag-and-drop workflows, [n8n](/templates/n8n/) fits better, to schedule scripts across many servers, [xyOps](/templates/xyops/), and to run Ansible playbooks or Terraform from a web page, [Semaphore UI](/templates/semaphore-ui/).

### How Cloudgate installs OliveTin

Cloudgate installs OliveTin on a server Cloudgate provides or one you connect, with a secure web address and sign-in required from the start. It runs commands inside the app itself, not on that server.
