---
tagline: Self-hosted Hatchet runs background jobs that retry and finish.
category: developer-tools
alternativeTo: [temporal-cloud, inngest-cloud, trigger-dev-cloud, hatchet-cloud]
ease: some-setup
easeNote: You sign in with your admin email and the generated password, create an API token, then run your own worker code, written with a Hatchet SDK, on the same Cloudgate server.
license: MIT
goodFor: Developer teams whose background jobs and multi-step workflows must retry and finish, with every run on view
features:
  - title: Run background tasks from your code
    text: Turn an ordinary Python, TypeScript, Go or Ruby function into a task that runs in the background, either fire-and-forget or waiting for the result.
  - title: Retry failed steps on their own
    text: A step that calls a payment provider or another API is retried with the limits and backoff you set, so a short outage doesn't fail the whole job.
  - title: Build workflows that survive crashes
    text: Durable tasks save their progress, so a long workflow that sleeps or waits for an event carries on after a restart instead of starting again.
  - title: Chain steps into workflows
    text: Link tasks so each one starts when the steps it depends on finish, with independent steps running side by side.
  - title: Schedule and trigger runs
    text: Start work on a cron schedule, at a set time, from an event your app sends, or from a webhook.
  - title: Control how much runs at once
    text: Set priorities, rate limits and concurrency rules, for example one run per customer at a time, so busy periods don't overload a third-party API.
  - title: Watch every run in the dashboard
    text: See runs, failures and connected workers at a glance, open any run to see its steps, logs, input and output, and replay or cancel runs from the browser.
  - title: Share one server between teams
    text: Each tenant has its own workflows, runs and API tokens, and you invite users to it with a role.
switching:
  gain:
    - Open source under the MIT licence, with no charge per run, step or event
    - Runs, inputs and results stay on your own server
    - A task queue, step-by-step workflows and durable tasks in one tool, on one PostgreSQL database
    - The same engine as Hatchet Cloud, so your workers can move either way
  different:
    - Workflows from Temporal, Inngest or Trigger.dev don't import; each one is rewritten for a Hatchet SDK
    - Nothing runs until your own worker code connects, and it runs on your servers, not hosted machines
    - You run upgrades and backups yourself, with community support and no single sign-on
    - This is Hatchet's one-container setup, which it suggests for smaller workloads, not very high volumes
faq:
  - q: Is Hatchet free and open source?
    a: Yes, Hatchet is free and open source under the MIT licence, and the self-hosted engine and dashboard have no run limits or per-run fees. Hatchet's makers sell Hatchet Cloud, a hosted version, with extras such as autoscaling, several regions, single sign-on, role-based access control and audit logs; self-hosted support comes from Hatchet's Discord and GitHub.
  - q: Is self-hosted Hatchet a good alternative to Temporal Cloud?
    a: Yes, if your workflows are written in Python, TypeScript, Go or Ruby and you want a task queue and durable workflows in one tool on your own server. Hatchet's durable tasks do the job of Temporal workflows, and its documentation has a guide for moving Temporal code across, but each workflow is rewritten and past run history does not carry over.
  - q: Can Hatchet replace Celery?
    a: Yes, Hatchet can replace Celery for Python background tasks, and its documentation has a step-by-step guide for moving Celery tasks, retries and periodic jobs. Unlike Celery, Hatchet keeps the history of every run, so you can see, debug and replay failed tasks in its dashboard; in return it uses more server resources than a queue built on Redis or RabbitMQ.
  - q: What is the difference between Hatchet Cloud and self-hosted Hatchet?
    a: Hatchet Cloud is the same open-source engine, run for you by Hatchet's makers and paid for by usage, while self-hosted Hatchet costs only your server but leaves upgrades and backups to you. Your workflow code is the same on both; past runs do not move across, so you point your workers at the new server and start fresh.
  - q: How do I sign in to Hatchet the first time?
    a: "Open your Hatchet web address and sign in with the admin email you entered at setup and the generated password, which Cloudgate shows on the stack's [Variables tab](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file). Hatchet's well-known default login is not created. A tenant called Default is ready; create an API token in its settings for your workers."
  - q: How do my workers connect to self-hosted Hatchet?
    a: Run your Hatchet workers on the same Cloudgate server as Hatchet and give them an API token from the dashboard; the token tells the Hatchet SDK to connect to hatchet:7077. Only the dashboard gets a public web address, so workers running elsewhere need extra networking set up first, which this template doesn't include. Your apps can still start runs from anywhere through the dashboard's API.
  - q: How do I back up self-hosted Hatchet?
    a: "Back up Hatchet's two volumes: hatchet-db-data, the PostgreSQL database that holds your tenants, workflows, runs and schedules, and hatchet-config, which holds the encryption keys Hatchet generated on its first start. Keep a copy of the stack's DB_PASSWORD and ADMIN_PASSWORD variables too. In Cloudgate, a [whole-stack backup](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack) on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/overview.webp
    alt: "The Hatchet dashboard Overview page for the Default tenant, with stats for worker utilization, 33 succeeded and 2 failed runs in the last 24 hours and 1 connected worker, a chart of 35 runs, a Recent errors panel listing two order-fulfillment runs that failed with card declined by payment provider, and a Workers panel showing bakery-worker as active with 10 of 10 slots free"
    caption: "The Overview: today's runs, recent failures and the connected workers."
  - src: screenshots/runs.webp
    alt: "The Hatchet Runs list filtered to the order-fulfillment workflow for the last hour, with status filters showing 22 succeeded and 2 failed, a runs-over-time chart, Trigger Run, Replay and Cancel buttons, and a table of order-fulfillment runs with status, start and finish times and durations, one of them failed"
    caption: "Every run of a bakery's order workflow, filterable by status, workflow and time."
  - src: screenshots/run-detail.webp
    alt: "One completed Hatchet order-fulfillment run that took 11 seconds, with a step graph from reserve_stock to charge_card, then book_delivery and bake_schedule side by side, then send_confirmation, each with its duration, and an activity log of each step being queued, assigned to a worker, started and completed"
    caption: "One order's steps: two run side by side once the card is charged."
  - src: screenshots/failed-run.webp
    alt: "A failed Hatchet order-fulfillment run where the charge_card step is marked red and the later steps were cancelled, with an activity log of warnings saying retry number 2 and 3 with growing waits, error rows with View Error buttons, and Replay and Cancel buttons at the top"
    caption: "A failed order: the card charge was retried, then the run stopped and said why."
---

Hatchet is an open-source platform for background tasks and durable workflows, and self-hosted Hatchet is a free alternative to Temporal Cloud, Inngest and Trigger.dev. Developers write tasks as ordinary functions with Hatchet's SDKs; Hatchet queues them, hands them to your own workers, retries steps that fail, runs schedules, and records every run so you can see what happened.

Teams use it for order processing, emails, data pipelines and AI agents, anywhere a job must not be lost halfway or silently fail. An online bakery, for example, could run each order as a workflow that reserves stock, charges the card, plans the baking and the delivery van, then emails the customer: if the card provider is down for a minute, Hatchet retries the charge, and a declined card shows up on the dashboard with the reason.

Hatchet has SDKs for Python, TypeScript, Go and Ruby, and can also stand in for a task queue such as Celery. It is built for developers: Hatchet runs only the tasks your own worker code registers with it.

Cloudgate installs Hatchet on a server Cloudgate provides or one you connect, together with its PostgreSQL database, and gives the dashboard a secure web address. You sign in with your admin email and a generated password, and a first tenant is ready for your workers.
