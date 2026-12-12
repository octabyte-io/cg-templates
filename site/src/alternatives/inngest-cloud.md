---
apps:
  hatchet:
    fit: "Covers the same ground: background tasks, multi-step workflows and durable tasks that sleep, wait for events and carry on after a restart, triggered by events, webhooks or cron, with retries, concurrency and rate limits, and every run in a dashboard where you can replay or cancel it. It runs on your own server with one PostgreSQL database and no charge per run. Functions don't move across: each is rewritten for Hatchet's Python, TypeScript, Go or Ruby SDK, and your own workers run them on the same Cloudgate server."
    import: no
moving: |
  Nothing imports from Inngest, so the move is a code change. Sign in to Hatchet with your admin email and the generated password, create an API token in Settings, API Tokens, and add a Hatchet SDK to the code that holds your Inngest functions. Rewrite each function as a Hatchet task or durable task, with its retries, concurrency and rate limits, send your events to Hatchet instead of Inngest, and run the worker on the same Cloudgate server as Hatchet. Move one function at a time and let runs in progress finish on Inngest Cloud; run history stays there.
faq:
  - q: "Can Hatchet do what Inngest's step functions do?"
    a: "Mostly, yes. Hatchet's durable tasks save their progress, sleep, wait for events and carry on after a crash, and its DAG workflows chain steps that depend on each other. The code is written differently, so each Inngest function is rewritten for a Hatchet SDK."
  - q: "Where do my functions run with Hatchet?"
    a: "On your own workers. Hatchet queues the work and hands it to worker processes you run with a Hatchet SDK; in this Cloudgate setup they run on the same server as Hatchet."
  - q: "Which languages does Hatchet support?"
    a: "Python, TypeScript, Go and Ruby, through Hatchet's official SDKs."
developer: "Yes. Cloudgate installs Hatchet and gives its dashboard a secure web address, but Hatchet runs your own code: a developer rewrites your Inngest functions for a Hatchet SDK and runs the workers."
---

Inngest Cloud is a hosted service for durable, event-driven functions: background jobs and step-by-step workflows that retry and resume, triggered by events from your app. Its plans run from a free tier to Pro, Business and Enterprise and are priced by executions.

Developers look for an alternative when the bill grows with the number of executions, or when job inputs and results must stay on their own servers. Hatchet, open source under the MIT licence, does the same kind of work on your own server and one PostgreSQL database, with no charge per run, and shows every run in a dashboard. In return you rewrite each function for Hatchet's SDK and run the workers, upgrades and backups yourself.
