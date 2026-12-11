---
tagline: Self-hosted Kestra schedules and runs your workflows and pipelines.
category: automation
alternativeTo: [control-m, aws-step-functions]
ease: some-setup
easeNote: Create the admin login on Kestra's first screen, then write your first flow in YAML or the no-code editor; script tasks need one extra line to run.
license: Apache-2.0
goodFor: Data and platform teams that schedule and orchestrate pipelines, scripts and jobs as code, with a screen to watch every run
features:
  - title: Write workflows as YAML
    text: Describe each flow in a built-in code editor with autocomplete and checks, or build it in the no-code editor.
  - title: See the flow as a diagram
    text: A live topology view draws every task, branch and trigger as you edit.
  - title: Run on a schedule or an event
    text: Start flows on a timetable, from a webhook, when a file or message arrives, or when another flow finishes, and backfill missed runs.
  - title: Connect your tools
    text: Hundreds of plugins cover databases, cloud storage, APIs and messaging, and script tasks run Python, Node.js or shell code.
  - title: Recover from failures
    text: Retries, timeouts, error handling, parallel branches, subflows and loops keep long jobs on track.
  - title: Watch every run
    text: A dashboard, an executions list, a Gantt chart of each run and its logs show what happened, and you can replay a run.
  - title: Keep flows in Git
    text: Sync flows with a Git branch, and use the Terraform provider or the API from your CI.
switching:
  gain:
    - No licence fee per job, agent or state transition; you pay for your server
    - Runs on any server or cloud, not tied to one provider
    - Workflows are readable YAML files you can review and keep in Git
    - Open-source code under the Apache-2.0 licence
  different:
    - The free edition has one shared admin login, with no user roles, single sign-on or audit log
    - No mainframe or SAP agents like Control-M's
    - In this template script tasks run inside the Kestra app, not in separate Docker containers
    - Secrets are stored as settings rather than in a secrets manager
faq:
  - q: Is Kestra free and open source?
    a: Yes, Kestra's open-source edition is free under the Apache-2.0 licence, with unlimited flows and runs, and that is what this template installs. You pay only for your server. Kestra's paid Enterprise Edition adds user roles, single sign-on, a secrets manager, audit logs and remote task runners.
  - q: Is Kestra a good alternative to Control-M?
    a: Yes, for scheduling and chaining scripts, data jobs and API calls with retries and monitoring. Kestra defines workflows in YAML and runs on any server with no licence fee, but it has no mainframe or SAP agents, and the free edition has no user roles or audit log.
  - q: How do I sign in to Kestra the first time?
    a: Open your Kestra address and create the admin login on the setup screen, using an email address and a password of at least 8 characters with an uppercase letter and a number. Do this right after setup. The free edition has this one login; separate user accounts are an Enterprise feature.
  - q: Can Kestra run my Python or shell scripts?
    a: "Yes, but in this template add one line to each script task: `taskRunner: { type: io.kestra.plugin.core.runner.Process }`. Kestra normally runs scripts in separate Docker containers, which this template does not allow for safety, so scripts run inside the Kestra app instead. Python, Node.js and shell work; tasks that need their own container image do not."
  - q: Can I move my Airflow DAGs to Kestra?
    a: Not directly. Kestra does not run Airflow DAGs, so each DAG is rewritten as a Kestra flow in YAML. Your existing Python code can often run as a script task inside the new flow.
  - q: What server size do I need for Kestra?
    a: Kestra asks for at least 2 CPUs and 4 GB of memory, so Cloudgate gives it a large server with 4 GB. The first install also downloads a large image with all plugins, so it takes a while.
  - q: How do I back up self-hosted Kestra?
    a: "Back up the PostgreSQL volume (kestra-db-data), which holds your flows, run history and logs, and the storage volume (kestra-data), which holds files that flows create and namespace files, and keep a copy of the POSTGRES_PASSWORD variable. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/flow-editor-topology.webp
    alt: "The Kestra flow editor for a bakery's nightly_sales_report flow, with YAML on the left defining labels, a date input, a parallel task fetching till sales and online orders, a wait, two log tasks and a nightly schedule, and the live topology diagram of those tasks on the right"
    caption: "Writing a flow in YAML while the topology diagram updates beside it."
  - src: screenshots/dashboard.webp
    alt: "The Kestra dashboard with a 100% success ratio, no failed, running or pending runs, a bar chart of executions over time with a duration line, a donut of executions by status and a list of recent runs"
    caption: "The dashboard: success rate, runs over time and the latest executions."
  - src: screenshots/execution-gantt.webp
    alt: "One successful run of the nightly_sales_report flow in Kestra's Gantt view, taking 2.75 seconds for 6 of 6 tasks, with a timeline bar for fetching till sales and online orders in parallel, waiting for the stock sync, building the summary and notifying the owners, each marked Success"
    caption: "A Gantt chart of one run, showing how long each task took."
  - src: screenshots/executions-list.webp
    alt: "The Kestra Executions page with a bar chart of total executions and a table of ten runs across three bakery flows, with state, namespace, start and end time, duration and labels"
    caption: "Every run of every flow, with its state and duration."
---

Self-hosted Kestra is an open-source workflow orchestration platform that runs your data pipelines, scripts and automated jobs on a schedule or when something happens, an alternative to Control-M and AWS Step Functions that runs on your own server. You describe each workflow, called a flow, in YAML or in a no-code editor, and Kestra runs it with retries, parallel steps and a full log of every run.

Flows can start on a timetable, from a webhook, when a file arrives or when another flow finishes. A bakery chain, for example, could pull each shop's till sales and the online orders every night, build a sales summary and send it to the owners, and see in a Gantt chart which step slowed down when a run took longer than usual.

Kestra has hundreds of plugins for databases, cloud storage and APIs and syncs flows with Git. In this template script tasks run inside the Kestra app, so each one needs a single extra line, and Docker-based task runners are not available. User roles and single sign-on are only in the paid Enterprise Edition.

Cloudgate installs Kestra on a server Cloudgate provides or one you connect, together with its PostgreSQL database, gives it a secure web address and lets you create the admin login on your first visit.
