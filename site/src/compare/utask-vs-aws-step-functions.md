---
app: utask
vs: aws-step-functions
vsUrl: https://aws.amazon.com/step-functions/
title: "µTask vs AWS Step Functions: price, hosting"
description: "µTask vs AWS Step Functions: µTask is free, open source and runs YAML processes with sign-off steps on any server; Step Functions is AWS-only, billed per step."
lede: "µTask (uTask) or AWS Step Functions comes down to where your processes run and what they connect to: µTask is free, BSD-licensed and runs YAML task templates with built-in sign-off forms on your own server, while Step Functions is a managed AWS service billed per state transition, with direct calls into over 200 AWS services. µTask suits ops and back-office teams that want approved, audited processes off any one cloud. Step Functions suits teams built on AWS."
checked: 2026-12
glance:
  - label: Price
    app: "Free and open source; you pay only for the server and its PostgreSQL database"
    vs: "4,000 free state transitions a month, then $0.025 per 1,000 (Standard, US East)"
  - label: Hosting
    app: "Your own server; there is no hosted µTask to buy"
    vs: "Managed by AWS, only in AWS Regions"
  - label: Source code
    app: "Open source, BSD-3-Clause, made by OVHcloud"
    vs: "Proprietary"
  - label: How processes are written
    app: "YAML task templates: inputs, steps, dependencies, conditions, loops and retries"
    vs: "Amazon States Language (JSON), drawn in the Workflow Studio visual designer or written by hand"
  - label: People in the loop
    app: "A step can wait for an approved colleague to fill in a form in the dashboard"
    vs: "A task waits for a callback token; you build the approval page or email yourself"
  - label: Integrations
    app: "Web API, email, SSH, script, ping and sub-task steps, plus Slack, Opsgenie and webhook alerts"
    vs: "Direct calls into over 200 AWS services, plus HTTPS APIs"
  - label: Starting a run
    app: "A form in the dashboard, the REST API or another task; no built-in schedule"
    vs: "The AWS console, SDK or API, or AWS services such as Amazon EventBridge"
  - label: Run history
    app: "Every task and its in-between states kept, encrypted, in your database"
    vs: "Standard runs: up to 25,000 events, kept for 90 days after a run ends"
chooseApp:
  - "You want processes to run on your own server, not tied to AWS or any one cloud."
  - "You don't want a fee for every step and every retry: µTask costs the same however many tasks you run."
  - "Your processes need a person to review or approve a step, and you want the form for that built in rather than built by you."
  - "You want each task's inputs, steps and results kept encrypted in your own database, so you can check later who asked for what."
  - "You prefer a short YAML file per process, kept in Git, over JSON state machines."
chooseVs:
  - "Your stack is already on AWS and you want ready-made calls into Lambda, DynamoDB, ECS, SQS, Glue and hundreds of other AWS services."
  - "You want to draw workflows in a visual designer (Workflow Studio) rather than write them as files."
  - "You want nothing to run: AWS operates the service, with no server, database, upgrades or backups for you."
  - "You need very high-volume, short event processing, which Step Functions Express workflows are built for."
  - "Your volume is small: 4,000 state transitions a month are free, which can cost less than running a server."
moving: "There is no converter from Step Functions to µTask, so each state machine is rewritten as a YAML task template. The input your state machine took becomes the template's inputs, which µTask turns into a form; each Task state becomes a step, with its dependencies, conditions, foreach loops and retry settings where your states had them. Calls to Lambda or other AWS services become web API (http) steps, and a callback that waited for a person becomes a step that asks the resolver for input. Templates are files placed on the server, so someone technical adds them, and µTask has no schedule of its own, so whatever started a state machine on a timer calls µTask's API instead. Past run history stays in AWS. Move one process at a time and let runs in progress finish in Step Functions."
faq:
  - q: Is µTask better than AWS Step Functions?
    a: "µTask is better than AWS Step Functions for teams that want approved, audited processes on their own server, with no fee per step and sign-off forms built in. AWS Step Functions is better for teams on AWS that want a managed service, a visual designer and direct calls into over 200 AWS services."
  - q: Is µTask free?
    a: "Yes. µTask is free and open source under the BSD-3-Clause licence, made by OVHcloud, with no paid edition, while AWS Step Functions charges per state transition after its free tier. To run µTask you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: Can I import my AWS Step Functions workflows into µTask?
    a: "No. µTask does not read Amazon States Language, so each AWS Step Functions state machine is rewritten as a µTask YAML task template, and past run history stays in AWS."
  - q: Can µTask wait for a person to approve a step, like a Step Functions callback?
    a: "Yes, and with less to build than in AWS Step Functions. A µTask step can ask the task's resolver, an approved colleague, to fill in a form in the dashboard before the task carries on. AWS Step Functions pauses on a callback task token, but you build the email, page or service that sends the token back."
  - q: Can µTask start a process on a schedule like Step Functions?
    a: "Not on its own. µTask has no built-in schedule; tasks start from the dashboard, the REST API or another task, so a timer elsewhere, such as a cron job, calls µTask's API. AWS Step Functions runs can be started by AWS services such as Amazon EventBridge."
sources:
  - title: AWS Step Functions pricing
    url: https://aws.amazon.com/step-functions/pricing/
  - title: AWS Step Functions features
    url: https://aws.amazon.com/step-functions/features/
  - title: Step Functions service integration patterns
    url: https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html
  - title: Step Functions service quotas
    url: https://docs.aws.amazon.com/step-functions/latest/dg/limits-overview.html
  - title: Choosing a Step Functions workflow type
    url: https://docs.aws.amazon.com/step-functions/latest/dg/choosing-workflow-type.html
  - title: Step Functions Workflow Studio
    url: https://docs.aws.amazon.com/step-functions/latest/dg/workflow-studio.html
  - title: µTask README
    url: https://github.com/ovh/utask
  - title: µTask licence (BSD-3-Clause)
    url: https://github.com/ovh/utask/blob/master/LICENSE
---

### µTask and AWS Step Functions pricing

As of December 2026, AWS Step Functions bills Standard workflows by state transition, counted each time a step in a run completes.

- **Free tier**: 4,000 state transitions a month, with no end date.
- **Standard workflows**: $0.000025 per state transition in US East (N. Virginia), or $0.025 per 1,000. Each retry is charged as another transition.
- **Express workflows**: $1.00 per million requests in US East, plus a charge for duration and memory.

AWS's own example: a four-step workflow run 100,000 times in a month costs $9.90 in transitions. The Lambda functions and other services each step calls are billed separately.

µTask has no licence or usage fee, no paid edition and no hosted version. Your cost is the server and its PostgreSQL database, µTask's only dependency, the same whether you run ten tasks a month or ten thousand. µTask is a single small program, so a small server is enough to start.

### YAML task templates or JSON state machines

Both tools describe a process up front rather than as code. In Step Functions, a workflow is a state machine in Amazon States Language, a JSON format, which you can draw in the Workflow Studio designer. Each state is a task, a choice, a wait, a parallel branch or a map over items.

In µTask, a process is a task template in YAML: the inputs to ask for, with their checks and allowed values, then the steps to run. Steps depend on each other, run in order or side by side, can be skipped by a condition, loop over a list with foreach, and retry after a pause measured in seconds, minutes or hours. A task that hits its retry limit stops for someone to review. Templates are files on the server, with no editor or designer in the browser, so someone comfortable with YAML writes them.

### People in the loop

This is where µTask differs most. Each task has a requester, who fills in the form µTask builds from the template, and a resolver, the person or group allowed to run it. A step can ask the resolver for more inputs, which turns it into a review or sign-off form in the dashboard, and µTask can tell Slack, Opsgenie or a webhook when a task needs someone.

Step Functions can also wait for a person: a task pauses with a callback task token, for up to a year, until something calls back with that token. AWS gives you the pause, not the approval page, so you build the email, page or service that sends the answer back.

### Hosting and integrations

Step Functions runs only on AWS and fits tightly with it. It calls over 200 AWS services directly, such as Lambda, DynamoDB, ECS, SQS and Glue, as well as outside HTTPS APIs, with access controlled by AWS IAM roles.

µTask runs on a server you choose, and every task and each of its in-between states is stored encrypted in your database. Its built-in steps call web APIs, send email, run commands over SSH, run scripts, ping hosts and start sub-tasks; some are specific to OVHcloud's API. There are no ready-made AWS calls, so a Lambda or S3 call becomes a web API step. On Cloudgate, µTask gets a secure web address and an admin sign-in Cloudgate creates for you.

### What Step Functions has that µTask lacks

- **A managed service.** AWS runs Step Functions; with µTask you look after the server, its database, upgrades and backups.
- **A visual designer.** Workflow Studio lets you build a workflow by dragging states onto a canvas.
- **Ready-made AWS integrations** for hundreds of services, where µTask uses generic web API, SSH and script steps.
- **Event triggers** through AWS services such as Amazon EventBridge. µTask starts tasks from its dashboard, its API or another task, and has no built-in schedule.
- **Express workflows** for short, very high-volume event processing.

µTask's built-in sign-in is a list of usernames and passwords set in its configuration, and its makers recommend a sign-in proxy in front of it for production. Support comes from its GitHub repository.
