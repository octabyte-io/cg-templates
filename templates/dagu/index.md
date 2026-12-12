---
tagline: Self-hosted Dagu runs scripts on a schedule, with logs and retries.
category: automation
alternativeTo: [control-m, pagerduty-runbook-automation, aws-step-functions]
ease: some-setup
easeNote: Sign in as admin with the password Cloudgate shows you, then write or paste your first workflow in the web editor and give it a schedule.
license: GPL-3.0-or-later
goodFor: Ops, data and IT teams who want their scripts and cron jobs scheduled, retried and logged in one web page, without running Airflow
features:
  - title: Turn scripts into workflows
    text: Describe the steps of a job in one short YAML file, with which step waits for which, and Dagu runs them in order.
  - title: Schedule and retry
    text: Run workflows on cron schedules with time zones, retry failed steps, catch up on missed runs and stop runs from overlapping.
  - title: See every run in a web page
    text: A graph of each workflow, a log for every step, run history and a visual editor, so you no longer dig through server logs.
  - title: Many kinds of steps
    text: Steps can run shell commands, call web addresses, run commands on other servers over SSH, query PostgreSQL or SQLite, move files with S3 or SFTP, and send email.
  - title: Let others start a job safely
    text: Workflow settings appear as a form with fields, choices and checkboxes, so a colleague can start a run without editing any file.
  - title: Pause for a person
    text: A step can stop and wait for someone to approve it or type in a value before the workflow carries on.
  - title: Keep runbooks next to the jobs
    text: A built-in wiki holds the notes on what each job does and what to do when it fails.
switching:
  gain:
    - Free and open source, with no licence or fee per job or server
    - One small program with no separate database to look after
    - Your scripts stay as they are; Dagu schedules, retries and logs them
    - Workflows are plain text files you can read and keep in version control
  different:
    - The free Community edition has one admin login; extra users, roles, SSO and audit logs need a paid licence
    - No connectors for mainframes or SAP like Control-M has
    - Workflows are written in YAML, which suits technical staff more than everyone
    - In this template workflows can't start Docker containers
faq:
  - q: Is Dagu free?
    a: "Yes, Dagu is free and open source under the GPL-3.0-or-later licence, and the Community edition has no limit on workflows, runs or servers. It allows one user account and two API keys; more users, roles (RBAC), single sign-on, audit logs and alert routing to Slack, Teams or PagerDuty need a paid Team or Pro licence."
  - q: Is Dagu a good alternative to Control-M?
    a: Yes, for small and mid-sized teams whose jobs are scripts, SQL, SSH commands and web calls. Dagu schedules them with dependencies, retries, approvals and a full run history, and runs as one small program with no database. It has no mainframe or SAP connectors and the free edition has a single login, so large enterprise schedules may still need Control-M.
  - q: How do I sign in to Dagu the first time?
    a: With the user name admin and the password Cloudgate shows with the app's sign-in details. There is no setup page to go through, and nobody else can claim the admin account first.
  - q: Can I move my cron jobs to Dagu?
    a: "Yes, by hand: each cron line becomes a short workflow whose schedule uses the same cron expression and whose step runs the same command. Dagu has no importer for crontab files. Note that this template runs on UTC time unless a workflow sets its own time zone."
  - q: Can Dagu workflows run Docker containers here?
    a: No, not in this template. Container steps need full control of the server's Docker, so they are turned off; shell commands, SSH, web calls, SQL, file transfers and email steps all work.
  - q: What server size do I need for Dagu?
    a: A small server is enough. Dagu uses about 100 MB of memory when idle and roughly 80 MB more for each workflow running at the same time, plus whatever your own scripts need.
  - q: How do I back up self-hosted Dagu?
    a: "Back up Dagu's one volume, dagu-data: it holds your workflow files, run history, step logs and settings, because Dagu keeps everything in files rather than a database. Keep the ADMIN_PASSWORD variable too. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies the volume to S3-compatible storage on a schedule, and Restore puts it back. [How backups work for apps you run with Cloudgate](/guides/backup-and-restore/) has the steps, and Cloudgate's user guide explains [backing up a whole stack](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)."
screenshots:
  - src: screenshots/workflow-run.webp
    alt: "Dagu's run details for a nightly-etl workflow in dark mode: a step graph from manual, cron and webhook triggers through extract_orders, extract_customers, validate, transform, load_warehouse and publish_report, the workflow's YAML beside it, and an activity chart and timeline of step durations below"
    caption: "A workflow run: the step graph, its YAML and how long each step took."
    credit: { text: "Dagu · GPL-3.0-or-later", url: "https://github.com/dagucloud/dagu/tree/v2.28.1/assets/images" }
  - src: screenshots/failed-step-logs.webp
    alt: "A failed partner-import run in Dagu, with the failed import step highlighted in the graph, an activity chart and the step's error log showing schema mismatch errors"
    caption: "A failed run: the step that broke and its log, one click away."
    credit: { text: "Dagu · GPL-3.0-or-later", url: "https://github.com/dagucloud/dagu/tree/v2.28.1/assets/images" }
  - src: screenshots/start-with-parameters.webp
    alt: "Dagu's Start workflow dialog in light mode with a form for the run's settings: a customer_id text field, change_scope options, a dry_run checkbox and an Enqueue button"
    caption: "Starting a run from a form, with no file to edit."
    credit: { text: "Dagu · GPL-3.0-or-later", url: "https://github.com/dagucloud/dagu/tree/v2.28.1/assets/images" }
  - src: screenshots/wiki-runbook.webp
    alt: "Dagu's built-in wiki showing a Nightly ETL runbook page with a flow diagram, a table of owners and a list of steps to take if a run fails"
    caption: "The wiki: runbooks kept next to the workflows they describe."
    credit: { text: "Dagu · GPL-3.0-or-later", url: "https://github.com/dagucloud/dagu/tree/v2.28.1/assets/images" }
---

Dagu is a free, open-source, self-hosted workflow scheduler that runs your existing scripts and commands on a schedule, in the right order, with retries, a log for every step and a web page to follow it all. It is a light alternative to job schedulers such as [Control-M](/alternatives/control-m/) and to plain cron with no overview.

Each workflow is a short text file listing its steps and which step waits for which, and you can write and edit it in Dagu's web editor. An IT person at an accounting firm could, for example, turn the nightly database export, the file copy to the backup server and the morning report email into one workflow, see at a glance which step failed and re-run just that step.

Steps can run shell commands, reach other servers over SSH, call web addresses, query databases, move files and send email; a step can also wait for someone to approve it. Dagu runs as one small program with no separate database. The free Community edition has one admin login. For a visual, team-oriented alternative, see [Kestra](/templates/kestra/) or [xyOps](/templates/xyops/).

Cloudgate installs Dagu on a server Cloudgate provides or one you connect, with a secure web address and an admin sign-in. In this template, workflows can't start Docker containers.
