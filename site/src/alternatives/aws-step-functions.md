---
apps:
  kestra:
    fit: "Covers Step Functions' main job: chaining tasks into workflows with retries, timeouts, error handling, parallel branches, conditions, loops and subflows, with a Gantt chart and logs for every run. Workflows are YAML files you can keep in Git, started on a schedule, by a webhook, when a file or message arrives or when another flow finishes, with hundreds of plugins for databases, cloud storage and APIs. Step Functions state machines don't carry over, and the free edition has no user roles, single sign-on or secrets manager."
    import: no
moving: |
  There is no import from Step Functions: Kestra does not read Amazon States Language, so each state machine is rewritten as a Kestra flow in YAML. Create the admin login on Kestra's first screen, then rebuild one workflow at a time: a task for each state, parallel and conditional tasks for branches, retries and error handlers where your states had them, and a schedule or webhook trigger in place of whatever started the state machine. Call AWS services through Kestra's plugins or HTTP tasks. In this template, add taskRunner: { type: io.kestra.plugin.core.runner.Process } to each script task, so scripts run inside Kestra. Run both side by side until the results match, then switch over.
faq:
  - q: "Can Kestra call AWS services such as Lambda or S3?"
    a: "Yes. The template uses Kestra's full image, which includes all of its plugins, among them tasks for AWS services, and any service with an HTTP API can be called with an HTTP task."
  - q: "Can Kestra start workflows from events like Step Functions?"
    a: "Yes. Flows start on a schedule, from a webhook, when a file or message arrives, or when another flow finishes, and missed scheduled runs can be backfilled."
  - q: "Does Kestra charge per state transition like Step Functions?"
    a: "No. Kestra's open-source edition has no fee per flow, run or task, with unlimited flows and executions. You pay for the server it runs on, which needs at least 4 GB of memory."
  - q: "Can I build Kestra workflows without writing YAML?"
    a: "Partly. Kestra has a no-code editor and a live diagram of each flow, but the YAML stays the source of truth, and script tasks are code."
---

AWS Step Functions is Amazon's workflow service: you describe a state machine in Amazon States Language or its visual editor, and AWS runs each step, calling Lambda functions and other AWS services, with retries, branches and a history of every run, billed by use.

Teams look for a Step Functions alternative when their workflows reach beyond AWS, when the bill grows with busy workflows, or when they want workflows they can run anywhere and review in Git. Self-hosted Kestra describes workflows in readable YAML, starts them on schedules or events, and runs them on your own server with no fee per run, with a screen that shows every execution and its logs.
