---
apps:
  hatchet:
    fit: "Queues background jobs and multi-step workflows, retries failed steps with backoff, runs cron schedules and durable tasks that wait for events, and shows every run's steps, logs and output in a dashboard, with replay and cancel. It runs on your own server with no charge per run. Unlike Trigger.dev Cloud, it doesn't host your code: your own workers, in Python, TypeScript, Go or Ruby, run the tasks, and each task is rewritten for a Hatchet SDK."
    import: no
moving: |
  Nothing imports from Trigger.dev, so each task is moved in code. Sign in to Hatchet with your admin email and the generated password, create an API token in Settings, API Tokens, and add Hatchet's TypeScript SDK, or another of its SDKs, to your project. Rewrite each Trigger.dev task as a Hatchet task, with its retries, schedule and concurrency, and start a Hatchet worker on the same Cloudgate server to run them, since Hatchet doesn't host your code. Trigger runs from your app through Hatchet's SDK instead of Trigger.dev's, and let runs in progress finish on Trigger.dev Cloud; their history stays there.
faq:
  - q: "Does Hatchet run my code for me like Trigger.dev Cloud?"
    a: "No. Hatchet queues and tracks the work, and your own worker processes run it. In this Cloudgate setup the workers run on the same server as Hatchet, so you size that server for your jobs."
  - q: "Can I use Hatchet from TypeScript?"
    a: "Yes. Hatchet has an official TypeScript SDK, as well as SDKs for Python, Go and Ruby."
developer: "Yes. Cloudgate installs Hatchet and gives its dashboard a secure web address, but Hatchet runs your own code: a developer rewrites your Trigger.dev tasks for a Hatchet SDK and runs the workers."
---

Trigger.dev Cloud is the hosted service from the makers of Trigger.dev: it runs background jobs and long-running tasks written in TypeScript on its own machines, with retries, schedules and a dashboard, billed by compute and runs. Trigger.dev itself is open source under the Apache 2.0 licence.

Developers look for an alternative when compute and run charges add up, when they want jobs in languages other than TypeScript, or when job data must stay on their own servers. Hatchet, open source under the MIT licence, queues and tracks background jobs and workflows on your own server, and your own workers run them in Python, TypeScript, Go or Ruby, with no charge per run. The trade-off is that you run the workers and the server yourself.
