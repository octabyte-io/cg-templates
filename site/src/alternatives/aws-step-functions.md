---
apps:
  temporal:
    fit: "Runs long, multi-step processes such as orders, payments, provisioning and AI agents, written as ordinary code with SDKs for Go, Java, Python, TypeScript, .NET, Ruby and PHP rather than as JSON state machines. Its server records every step, so a run carries on after a crash and failing steps are retried, and the Web UI shows each run's full history and lets you signal, reset or cancel it. It does not plug into AWS services the way Step Functions does, nothing runs until your own worker code connects, and you run the server and its PostgreSQL database yourself."
    import: no
  kestra:
    fit: "Covers Step Functions' main job: chaining tasks into workflows with retries, timeouts, error handling, parallel branches, conditions, loops and subflows, with a Gantt chart and logs for every run. Workflows are YAML files you can keep in Git, started on a schedule, by a webhook, when a file or message arrives or when another flow finishes, with hundreds of plugins for databases, cloud storage and APIs. Step Functions state machines don't carry over, and the free edition has no user roles, single sign-on or secrets manager."
    import: no
  dagu:
    fit: "Chains steps into workflows written in YAML, with dependencies, retries, preconditions and approval pauses, started on a schedule or by a webhook, where each step runs a shell command, a container, an HTTP call, SQL, S3 actions or SSH. It is one program with no database, with a web UI showing each workflow's graph and every run's logs. It does not read Step Functions state machines, has no ready-made integrations for most AWS services, and the free edition has one admin login."
    import: no
  utask:
    fit: "Runs step-by-step processes described as YAML task templates, closer to Step Functions' declared state machines than to code: steps run in order or side by side, call web APIs, send email, run commands over SSH or scripts, and failed steps are retried after a pause. A step can wait for an approved person to review the task and fill in a form before it carries on, and every task's states are stored encrypted for later checks. It has far fewer ready-made connections, no direct calls into AWS services, no visual designer and no built-in schedule."
    import: no
moving: |
  There is no converter from Step Functions, so each state machine is rewritten as Temporal code. Each Task state usually becomes an activity, a function that calls your API, Lambda or AWS service, and the flow between them, with its choices, waits, parallel branches and retries, becomes a workflow function in your chosen language. Write a worker with the Temporal SDK, run it in the same Cloudgate project and point it at temporal:7233, then start workflows from your app or from the Web UI and follow each run there. Move one workflow at a time, let runs already in progress finish in Step Functions, and send new ones to Temporal.

  There is no import from Step Functions: Kestra does not read Amazon States Language, so each state machine is rewritten as a Kestra flow in YAML. Create the admin login on Kestra's first screen, then rebuild one workflow at a time: a task for each state, parallel and conditional tasks for branches, retries and error handlers where your states had them, and a schedule or webhook trigger in place of whatever started the state machine. Call AWS services through Kestra's plugins or HTTP tasks. In this template, add taskRunner: { type: io.kestra.plugin.core.runner.Process } to each script task, so scripts run inside Kestra. Run both side by side until the results match, then switch over.

  Dagu cannot read Amazon States Language either, so rewrite each state machine as a Dagu workflow: a step for each state, the steps it depends on for order, retries where your states had them, and HTTP or S3 steps, or the AWS CLI in a command, for calls to AWS. Sign in as admin with the password Cloudgate shows you, write the workflow in the web editor, give it a schedule or webhook, and run both side by side until the results match.

  µTask has no import from Step Functions either, so each state machine is rewritten as a YAML task template: the inputs it asks for, then a step for each state, with its order, the steps that run side by side and retry settings where your states had them. Templates are files placed on the server, so someone technical adds them; people then start tasks from the form µTask builds in its dashboard, and your systems start them through its API. Calls to Lambda or other AWS services become web API steps, and since µTask has no schedule of its own, whatever started a state machine on a timer calls µTask's API instead.
faq:
  - q: "Should I choose Temporal, Kestra or µTask?"
    a: "Choose Temporal if your developers want workflows as code in their own language, with each run surviving crashes and long waits. Choose Kestra if you want workflows as readable YAML files with a visual editor, schedules and event triggers, and ready-made plugins for databases, cloud storage and APIs, so less of each workflow is code you write yourself. Choose µTask for processes that people request and sign off, described as YAML templates, with a form to start each one and an encrypted record of every step."
  - q: "Can Kestra call AWS services such as Lambda or S3?"
    a: "Yes. The template uses Kestra's full image, which includes all of its plugins, among them tasks for AWS services, and any service with an HTTP API can be called with an HTTP task."
  - q: "Does Kestra charge per state transition like Step Functions?"
    a: "No. Kestra's open-source edition has no fee per flow, run or task, with unlimited flows and executions. You pay for the server it runs on, which needs at least 4 GB of memory."
  - q: "Can Temporal import my Step Functions state machines?"
    a: "No. There is no converter from Amazon States Language, so each workflow is rewritten as Temporal workflow and activity code in your own language."
  - q: "Can Temporal call AWS Lambda and other AWS services?"
    a: "Yes, from activities. An activity is ordinary code, so it can call Lambda, S3 or any AWS API through the AWS SDK; Temporal just has no ready-made AWS integrations like Step Functions' service integrations."
  - q: "How long can a Temporal workflow run compared with Step Functions?"
    a: "As long as it needs, waiting days or months between steps. Standard Step Functions workflows run for up to a year and have a 25,000-event history limit; Temporal handles very long workflows by continuing them as a new run with fresh history."
  - q: "Do I need developers to use Temporal?"
    a: "Yes. Temporal is a developer platform: workflows are code, and nothing runs until your own worker program, written with a Temporal SDK, connects to the server."
  - q: "Can µTask wait for a person to approve a step?"
    a: "Yes, that is what it is built for. A µTask step can stop until an approved colleague reviews the task and fills in their own form, then the task carries on, and every step's inputs and results are kept, encrypted, for later checks."
  - q: "Where does Dagu fit?"
    a: "Choose Dagu for operations work: scripts, commands and data jobs chained into YAML workflows with a web UI, from one small program with no database. Choose Temporal for long-running processes written as code, or Kestra for event-driven pipelines with hundreds of plugins."
developer: "Yes. Cloudgate installs the Temporal server and its Web UI and gives the Web UI a secure web address, but your workflows are code: a developer writes them with a Temporal SDK and runs the worker program in the same Cloudgate project, as with Step Functions, where someone writes the state machine and the code each step calls."
---

AWS Step Functions is Amazon's workflow service: you define a process as a state machine in JSON (Amazon States Language), and it runs each step, often a Lambda function or another AWS service, with retries, branches and waits. It runs only on AWS, and standard workflows are billed per state transition.

Teams look for a Step Functions alternative when they want workflows as code they can test and review like the rest of their software, when their per-transition bill grows with every step, or when they don't want their processes tied to one cloud. Self-hosted Temporal, open source under the MIT licence, runs workflows written in Go, Java, Python, TypeScript, .NET, Ruby or PHP on any server, with every step recorded so runs survive crashes and outages. In exchange there is no converter, so workflows are rewritten, and you run the server and its database yourself. Self-hosted Kestra, open source under the Apache 2.0 licence, takes a different route: workflows are YAML files with a visual editor, started on schedules or events and run with hundreds of plugins, also with no fee per run. µTask, open source under the BSD-3-Clause licence, suits processes that need a person's sign-off: steps are declared in YAML, close to Step Functions' state machines, with no fee per step.
