---
tagline: Self-hosted Temporal runs long workflows that survive crashes.
category: developer-tools
alternativeTo: [aws-step-functions, temporal-cloud]
ease: some-setup
easeNote: You sign in to the Web UI as admin with the generated password, then run your own worker code, written with a Temporal SDK, in the same Cloudgate project so it can reach the server.
license: MIT
goodFor: Developer teams whose orders, payments or AI agents must finish even when a step fails, with no per-action fee
features:
  - title: Write workflows as ordinary code
    text: Describe a long, multi-step business process in Go, Java, Python, TypeScript, .NET, Ruby or PHP, and Temporal saves its progress after every step.
  - title: Carry on after a crash
    text: If a server restarts or a worker dies halfway through, the workflow picks up exactly where it stopped instead of starting again or losing its place.
  - title: Retry failed steps on their own
    text: A step that calls a payment provider or another API is retried with the timeouts and retry rules you set, so a short outage doesn't fail the whole job.
  - title: See every run in the Web UI
    text: List and filter runs by status, type, ID or time, and open any run to see its timeline, full event history, inputs and results.
  - title: Fix runs from the browser
    text: Reset, cancel or terminate a run, send it a signal, start a new one like it, or act on many runs at once with batch operations.
  - title: Run workflows on a schedule
    text: Start a workflow every hour, every night or on a calendar, and see its upcoming and recent runs on the Schedules page.
switching:
  gain:
    - Open source under the MIT licence, with no fee per state transition or action
    - Workflows are code in your own language, not JSON state machines tied to one cloud
    - Runs on your server, so workflow inputs and results stay with you
    - The same server and SDKs as Temporal Cloud, so your workflow code moves either way
  different:
    - You run the database, upgrades and backups yourself, with community support only
    - Step Functions workflows don't import; each one is rewritten as Temporal code
    - Nothing runs until your own worker code, written with an SDK, connects to the server
    - Temporal suggests its Helm charts rather than this kind of setup for large production clusters
faq:
  - q: Is Temporal free?
    a: Yes, Temporal is free and open source under the MIT licence, both the server and its Web UI, and no server features are locked behind a paid plan when you host it yourself. Temporal Technologies sells the hosted Temporal Cloud, with extras such as SAML single sign-on and paid support; self-hosted support comes from Temporal's community Slack and forum.
  - q: Is self-hosted Temporal a good alternative to AWS Step Functions?
    a: Yes, if your team would rather write workflows as code than as JSON state machines, and wants them to run on any server instead of only on AWS. There is no converter, so each Step Functions workflow is rewritten as Temporal workflow and activity code, and you run the server yourself instead of paying per state transition.
  - q: What is the difference between Temporal Cloud and self-hosted Temporal?
    a: Temporal Cloud is the same Temporal, hosted and run for you by Temporal Technologies for a monthly fee, while self-hosted Temporal costs only your server but leaves the database, upgrades and backups to you. Your workflow code and SDKs are the same on both; past workflow history does not carry over, so you point your workers at the new server and start fresh runs.
  - q: How do I sign in to the Temporal Web UI the first time?
    a: "Open your Temporal web address and sign in with the username admin and the generated password, which Cloudgate shows on the stack's [Variables tab](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file). The Web UI has no login of its own, so this template puts a password prompt in front of it. A namespace called default, which keeps finished runs for 7 days, is already created."
  - q: How do my workers and apps connect to self-hosted Temporal?
    a: Run them inside the same Cloudgate project and point their Temporal SDK or the temporal command-line tool at temporal:7233. That connection has no login by default, so this template doesn't open it to the internet; workers running elsewhere need extra security set up first, such as mutual TLS, which the template doesn't include.
  - q: Does self-hosted Temporal need Elasticsearch?
    a: No, this setup keeps both workflow data and the search behind the Web UI's run list in one PostgreSQL 16 database. Temporal supports Elasticsearch or OpenSearch for very large numbers of workflows, but a small or medium team doesn't need it.
  - q: How do I back up self-hosted Temporal?
    a: "Back up its one data volume (temporal-db-data), the PostgreSQL database that holds your namespaces, workflow histories and schedules, and keep a copy of the stack's DB_PASSWORD and ADMIN_PASSWORD variables. In Cloudgate, a [whole-stack backup](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack) on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/workflows.webp
    alt: "The Temporal Web UI Workflows list for a namespace called acme-orders, showing 15 workflows with 2 running, 12 completed and 1 failed, quick filters for failures, running and scheduled runs, and a table of OrderFulfillment runs with status, workflow ID, run ID and start and end times"
    caption: "The Workflows list: every run of a shop's order process, filterable by status and time."
  - src: screenshots/workflow-timeline.webp
    alt: "One completed Temporal run, order-ORD-10423, with its 3.6 second duration, task queue and input and result data, and a timeline chart of the reserve_stock, charge_card, ship_order and send_confirmation steps, where charge_card succeeded on its third attempt"
    caption: "One order's timeline: the card charge failed twice and was retried automatically."
  - src: screenshots/event-history.webp
    alt: "The Event History tab of a failed Temporal run, order-ORD-10426, listing each event from Workflow Task Scheduled to Activity Task Failed with the message card declined on attempt 3, and Workflow Execution Failed highlighted in red, with Reset and More Actions buttons"
    caption: "The event history of a failed order, with the step that failed and why."
  - src: screenshots/schedules.webp
    alt: "The Temporal Schedules page showing a running schedule called nightly-stock-sync for the NightlyStockSync workflow, set to every 1 day, with its next five upcoming runs and a Create Schedule button"
    caption: "A nightly schedule and its next runs."
---

Temporal is an open-source durable execution platform, and self-hosted Temporal is a free alternative to AWS Step Functions and Temporal Cloud for running long, multi-step back-end processes. Developers write each process as ordinary code with Temporal's SDKs; the server records every step, so a workflow survives crashes and restarts, and failing steps such as a payment or an API call are retried on their own.

Teams use it for order processing, payments, AI agents, data pipelines and account provisioning, anywhere a job must not lose its place halfway. An online shop, for example, could run each order as a workflow that reserves stock, charges the card, books the courier and sends the confirmation: if the card provider is down for a minute, Temporal retries the charge and the order carries on, with every step visible in the Web UI.

Temporal has SDKs for Go, Java, Python, TypeScript, .NET, Ruby and PHP, and a command-line tool. It is a tool for developers: nothing runs until your own worker code connects to it.

Cloudgate installs Temporal on a server Cloudgate provides or one you connect, together with its PostgreSQL database, and gives the Web UI a secure web address behind a generated password. A default namespace is ready, so your workers can start running workflows straight away.
