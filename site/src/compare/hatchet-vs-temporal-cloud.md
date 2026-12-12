---
app: hatchet
vs: temporal-cloud
vsUrl: https://temporal.io/cloud
title: "Hatchet vs Temporal Cloud: price and features"
description: "Hatchet vs Temporal Cloud: Hatchet is free, MIT-licensed and self-hosted; Temporal Cloud is hosted and billed per action. Compare price, SDKs and migration."
lede: "Hatchet or Temporal Cloud comes down to who runs the engine: Hatchet is free, MIT-licensed software you host yourself with no fee per run, while Temporal Cloud is a hosted service billed by the actions your workflows take. Hatchet suits teams writing in Python, TypeScript, Go or Ruby who want a task queue and durable workflows in one tool. Temporal Cloud suits teams that want a managed service, more SDK languages and paid support."
checked: 2026-12
glance:
  - label: Price
    app: "Free; you pay only for the server and its PostgreSQL database"
    vs: "Pay-as-you-go from $0 a month plus $50 per million actions; Business from $500 a month"
  - label: Hosting
    app: "Your own server; Hatchet's makers also sell the hosted Hatchet Cloud"
    vs: "Hosted by Temporal Technologies; the open-source Temporal server can be self-hosted instead"
  - label: Source code
    app: "Open source, MIT"
    vs: "A hosted service; the Temporal server and SDKs it runs are open source, MIT"
  - label: SDK languages
    app: "Python, TypeScript, Go and Ruby"
    vs: "Go, Java, .NET, PHP, Python, Ruby, Rust and TypeScript"
  - label: Durable workflows
    app: "Durable tasks that checkpoint, sleep and wait for events, plus step-by-step (DAG) workflows"
    vs: "Temporal workflows and activities, with signals, queries, updates and child workflows"
  - label: Queue and flow control
    app: "Built-in task queue with priorities, rate limits, concurrency rules and worker slots"
    vs: "Task queues that route work to the workers polling them"
  - label: Sign-in and support
    app: "Email and password, optional Google or GitHub; community support on Discord and GitHub"
    vs: "SAML single sign-on; support from one business day on pay-as-you-go to 24/7 on Enterprise"
  - label: Import from Temporal
    app: "No data import; a guide maps Temporal workflows to Hatchet durable tasks for a rewrite"
    vs: "Not needed"
chooseApp:
  - "You want no fee per action: self-hosted Hatchet costs the same whether it runs a thousand tasks or millions."
  - "Your task inputs, results and run history must stay on your own server."
  - "You want a task queue, step-by-step workflows and durable workflows in one tool, on one PostgreSQL database."
  - "You want rate limits, concurrency rules and priorities built in, and a dashboard where you replay or cancel runs."
  - "Your code is in Python, TypeScript, Go or Ruby, and you are ready to rewrite workflows for Hatchet's SDK."
chooseVs:
  - "You already run Temporal workflows and don't want to rewrite them: Temporal Cloud runs your current code as it is."
  - "You write in Java, .NET, PHP or Rust, which Temporal supports and Hatchet does not."
  - "You want a managed service with a 99.9% uptime SLA, multi-region options and nobody on your team looking after a server."
  - "You need SAML single sign-on or paid support with fast response times, which self-hosted Hatchet does not include."
  - "You rely on Temporal signals, queries, updates or workflow versioning, which Hatchet handles differently and its guide calls a conceptual redesign."
moving: "Nothing imports from Temporal Cloud into Hatchet: workflow history stays on Temporal Cloud and each workflow is rewritten. Hatchet's guide for moving from Temporal maps activities to Hatchet tasks and workflows to durable tasks, retry policies and timeouts to Hatchet's settings, and schedules to cron or scheduled runs; signals, queries and versioning need a redesign around events and run history. Install the Hatchet SDK, create an API token in Hatchet's dashboard, and run the new worker on the same Cloudgate server as Hatchet. The two systems can run side by side, so move one workflow at a time, update the code that starts it, and let runs in progress finish on Temporal Cloud."
faq:
  - q: Is Hatchet better than Temporal Cloud?
    a: "Hatchet is better for teams that want a free, self-hosted engine for background tasks and durable workflows with no fee per action, and code in Python, TypeScript, Go or Ruby. Temporal Cloud is better for teams that already use Temporal, write in other languages such as Java or .NET, or want a managed service with an SLA and paid support."
  - q: Is Hatchet free?
    a: "Yes. Hatchet is free and open source under the MIT licence, and self-hosted Hatchet has no run limits or fees per run, while Temporal Cloud charges by the actions your workflows take. To run Hatchet you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does Temporal Cloud cost compared with Hatchet?
    a: "As of December 2026, Temporal Cloud's pay-as-you-go plan has no monthly minimum and charges $50 per million actions for the first 5 million, with lower rates at higher volumes, plus storage; the Business plan starts at $500 a month. Self-hosted Hatchet has no licence or usage fee; you pay only for the server."
  - q: Can I move my Temporal Cloud workflows to Hatchet?
    a: "Your workflow logic, yes, but as a rewrite: Hatchet's guide maps Temporal workflows to durable tasks and activities to tasks. Temporal Cloud history does not import into Hatchet, so let runs in progress finish on Temporal Cloud and start new runs on Hatchet."
  - q: Is Hatchet a Temporal alternative?
    a: "Yes. Hatchet's durable tasks save their progress like Temporal workflows, so a run that sleeps or waits for an event carries on after a crash, and Hatchet adds a task queue, rate limits and a dashboard with replay. Hatchet is a different engine from Temporal Cloud, so Temporal workflow code is rewritten for a Hatchet SDK rather than run unchanged."
  - q: What is a Temporal Cloud action?
    a: "An action is the unit Temporal Cloud bills by, such as starting a workflow, starting or retrying an activity, starting a timer, or sending a signal; each scheduled run counts as three. Self-hosted Hatchet has no such billing unit and no fee per run."
sources:
  - title: Temporal Cloud pricing
    url: https://temporal.io/pricing
  - title: What is a Temporal Cloud action
    url: https://docs.temporal.io/cloud/actions
  - title: Temporal SDKs
    url: https://docs.temporal.io/develop
  - title: Temporal server repository
    url: https://github.com/temporalio/temporal
  - title: Hatchet pricing
    url: https://hatchet.run/pricing
  - title: Hatchet repository and README
    url: https://github.com/hatchet-dev/hatchet
  - title: Migrating from Temporal to Hatchet
    url: https://docs.hatchet.run/v1/from-temporal-to-hatchet
  - title: Hatchet durable tasks
    url: https://docs.hatchet.run/v1/durable-tasks
---

### Hatchet and Temporal Cloud pricing

As of December 2026, Temporal Cloud has four plans:

- **Pay-as-you-go**: no monthly minimum. Actions cost $50 per million for the first 5 million a month, then less per million at higher volumes ($45, $40 and down to $25), plus storage. Support is billed at 10% of usage.
- **Business**: from $500 a month, or 10% of usage if that is more, with 2.5 million actions a month included and SAML single sign-on.
- **Enterprise** and **Mission Critical**: priced by Temporal's sales team, on annual commitments, with 24/7 support.

New Temporal Cloud accounts get $150 in credits that expire after 90 days. An action is the unit Temporal bills by: starting a workflow, starting or retrying an activity, a timer, a signal and so on.

Self-hosted Hatchet has no licence fee and no charge per run, so your cost is the server and its PostgreSQL database. Hatchet's makers also sell Hatchet Cloud, from $0 with 1 million runs and 1 million events free each month, then $30 per million runs.

### Hosting: your server or Temporal's

Temporal Cloud runs the Temporal server for you, with scaling, upgrades and a 99.9% uptime SLA, and multi-region options. Self-hosted Hatchet runs on a server you choose, so task inputs, results and run history stay with you. In exchange you look after upgrades and backups yourself, with community support on Discord and GitHub.

This template is Hatchet Lite, one container plus PostgreSQL. Hatchet suggests it for development and smaller workloads, and a split setup for very high volumes.

### Durable workflows and task queues

Both tools run durable workflows: code whose progress is saved, so a run that crashes halfway carries on where it stopped. In Temporal, everything is a workflow or an activity. Hatchet's equivalents are durable tasks, which checkpoint when they sleep, wait for an event or start a child, and plain tasks, which are ordinary code that retries on failure.

Hatchet is also a general task queue. It adds step-by-step (DAG) workflows, cron and scheduled runs, triggers from events and webhooks, and flow control: priorities, rate limits including per-user limits, concurrency rules and worker slots.

### SDKs and developer experience

Temporal has SDKs for Go, Java, .NET, PHP, Python, Ruby, Rust and TypeScript. Hatchet has four: Python, TypeScript, Go and Ruby. Temporal clients connect with an address, a namespace and, on Temporal Cloud, certificates or an API key; Hatchet uses a single API token.

Temporal also has signals, queries and updates for talking to a running workflow, and versioning for changing workflow code safely. Hatchet covers these with events, run history and its dashboard, and its own guide calls that part of a move a conceptual redesign.

### Seeing and fixing runs

Hatchet's dashboard shows runs, failures and connected workers, with each run's steps, logs, input and output, and Replay and Cancel buttons. It also sends OpenTelemetry traces and Prometheus metrics. Temporal Cloud has the Temporal Web UI, where you see each workflow's history.
