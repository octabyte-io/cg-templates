---
app: temporal
vs: aws-step-functions
vsUrl: https://aws.amazon.com/step-functions/
title: "Temporal vs AWS Step Functions: price, hosting"
description: "Temporal vs AWS Step Functions: Temporal is free, open source and runs workflows as code on any server; Step Functions is AWS-only and billed per step."
lede: "Temporal or AWS Step Functions comes down to code and cloud: self-hosted Temporal is free, MIT-licensed and runs workflows written as ordinary code on any server, while Step Functions is a managed AWS service where workflows are JSON state machines billed per state transition. Temporal suits developer teams that want workflows they can test like the rest of their code. Step Functions suits teams on AWS that want ready-made service integrations and nothing to run."
checked: 2026-12
glance:
  - label: Price
    app: "Free and open source; you pay only for the server and its database"
    vs: "4,000 free state transitions a month, then $0.025 per 1,000 (Standard, US East)"
  - label: Hosting
    app: "Your own server; Temporal Technologies also sells the hosted Temporal Cloud"
    vs: "Managed by AWS, only in AWS Regions"
  - label: Source code
    app: "Open source, MIT"
    vs: "Proprietary"
  - label: How workflows are written
    app: "Ordinary code with SDKs for Go, Java, Python, TypeScript, .NET, Ruby and PHP"
    vs: "Amazon States Language (JSON), drawn in the Workflow Studio visual designer or written by hand"
  - label: AWS integrations
    app: "None built in; your activity code calls Lambda or any AWS API through the AWS SDK"
    vs: "Calls over 9,000 API actions in over 200 AWS services, plus HTTPS APIs"
  - label: Run length and history
    app: "No set time limit; history up to 51,200 events or 50 MB, then continue as a new run"
    vs: "Standard: up to 1 year and 25,000 events. Express: up to 5 minutes"
  - label: Monitoring runs
    app: "Web UI with each run's timeline and full event history; reset, signal, cancel or terminate"
    vs: "Step Functions console with a graph of each run; CloudWatch Logs and X-Ray tracing"
  - label: Support
    app: "Community Slack and forum when self-hosted"
    vs: "A managed AWS service, with no servers or upgrades to look after"
chooseApp:
  - "You want to write workflows as code in your own language, with tests and code review, rather than as JSON state machines."
  - "You don't want a fee for every step and every retry: self-hosted Temporal costs the same however many workflows you run."
  - "Your workflows must run outside AWS, on your own server or across clouds."
  - "You need long-running workflows that wait days or months, and a Web UI that shows every step's inputs, results and retries."
  - "You want an MIT-licensed engine whose code you can read, with the same SDKs on Temporal Cloud if you later want it hosted."
chooseVs:
  - "Your stack is already on AWS and you want ready-made integrations with Lambda, DynamoDB, ECS, SQS, Glue and hundreds of other AWS services."
  - "You prefer to draw a workflow in a visual designer (Workflow Studio) instead of writing it as code."
  - "You want nothing to run: AWS operates the service, so there is no database, upgrade or backup for you to handle."
  - "Your volume is small: 4,000 state transitions a month are free, which can cost less than running a server."
  - "You need short, very high-volume event processing, which Step Functions Express workflows are built for."
moving: "There is no converter from Step Functions to Temporal, so each state machine is rewritten as code. Each Task state usually becomes an activity, a function that calls your Lambda, API or AWS service through the AWS SDK, and the flow between states, with its choices, waits, parallel branches and retry rules, becomes a workflow function in your chosen language. Write a worker with a Temporal SDK, run it in the same Cloudgate project as Temporal and point it at temporal:7233, which is not open to the internet, then start workflows from your app or the Web UI. Past Step Functions run history does not carry over. Move one workflow at a time, let runs already in progress finish in Step Functions, and send new ones to Temporal."
faq:
  - q: Is Temporal better than AWS Step Functions?
    a: "Temporal is better than AWS Step Functions for developer teams that want workflows written as ordinary code, running on any server with no per-step fee. AWS Step Functions is better for teams already on AWS that want a managed service, a visual designer and built-in integrations with over 200 AWS services."
  - q: Is Temporal free?
    a: "Yes. Temporal is free and open source under the MIT licence, and the self-hosted server locks no features behind a paid plan, while AWS Step Functions charges per state transition after its free tier. To run Temporal you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does AWS Step Functions cost compared with Temporal?
    a: "As of December 2026, AWS Step Functions Standard workflows include 4,000 free state transitions a month, then cost $0.000025 per transition in US East, and each retry counts as another transition. Self-hosted Temporal has no usage fee; you pay only for the server and its PostgreSQL database."
  - q: Can I import my AWS Step Functions workflows into Temporal?
    a: "No. Temporal has no converter for Amazon States Language, so each AWS Step Functions state machine is rewritten as Temporal workflow and activity code, and past run history stays in AWS."
  - q: Can Temporal call AWS Lambda like Step Functions does?
    a: "Yes. A Temporal activity is ordinary code, so it can call AWS Lambda, S3 or any other AWS API through the AWS SDK. Temporal has no ready-made AWS service integrations like AWS Step Functions, so you write those calls yourself."
  - q: How long can a workflow run in Temporal and in Step Functions?
    a: "An AWS Step Functions Standard workflow runs for up to one year with at most 25,000 events in its history, and an Express workflow for up to five minutes. Temporal sets no time limit on a workflow; when its history nears 51,200 events or 50 MB, it continues as a new run with a fresh history."
sources:
  - title: AWS Step Functions pricing
    url: https://aws.amazon.com/step-functions/pricing/
  - title: AWS Step Functions features
    url: https://aws.amazon.com/step-functions/features/
  - title: Step Functions service quotas
    url: https://docs.aws.amazon.com/step-functions/latest/dg/limits-overview.html
  - title: Choosing a Step Functions workflow type
    url: https://docs.aws.amazon.com/step-functions/latest/dg/choosing-workflow-type.html
  - title: Integrating services with Step Functions
    url: https://docs.aws.amazon.com/step-functions/latest/dg/integrate-services.html
  - title: Step Functions Workflow Studio
    url: https://docs.aws.amazon.com/step-functions/latest/dg/workflow-studio.html
  - title: Temporal
    url: https://temporal.io/
  - title: Temporal pricing
    url: https://temporal.io/pricing
  - title: Temporal Workflow Execution limits
    url: https://docs.temporal.io/workflow-execution/limits
  - title: Temporal Web UI
    url: https://docs.temporal.io/web-ui
  - title: Temporal self-hosted deployment
    url: https://docs.temporal.io/self-hosted-guide/deployment
  - title: Temporal licence (MIT)
    url: https://github.com/temporalio/temporal/blob/main/LICENSE
---

### Temporal and AWS Step Functions pricing

As of December 2026, AWS Step Functions bills Standard workflows by state transition: a transition counts each time a step in a run completes.

- **Free tier**: 4,000 state transitions a month, with no end date, for new and existing AWS customers.
- **Standard workflows**: $0.000025 per state transition in US East (N. Virginia), or $0.025 per 1,000. Each retry is charged as another transition.
- **Express workflows**: $1.00 per million requests in US East, plus a charge for duration and memory.

AWS's own example: a four-step workflow run 100,000 times in a month costs $9.90 in transitions. The Lambda functions and other services each step calls are billed separately.

Self-hosted Temporal has no licence or usage fee. Your cost is the server and its PostgreSQL database, the same whether you run a hundred workflows a month or a million. Temporal Technologies also sells Temporal Cloud, a hosted version priced by usage, if you'd rather not run the server.

### Workflows as code or as state machines

This is the difference most teams decide on. In Step Functions, a workflow is a state machine written in Amazon States Language, a JSON format, which you can draw in the Workflow Studio designer in the AWS console or in VS Code. Each state is a task, a choice, a wait, a parallel branch or a map over items.

In Temporal, a workflow is a function in Go, Java, Python, TypeScript, .NET, Ruby or PHP. Steps that can fail, such as charging a card or calling an API, are activities with their own retry rules and timeouts. Because it is plain code, it lives in your repository and you test, review and debug it like the rest of your software. The catch is that nothing runs until your own worker program, built with a Temporal SDK, connects to the server.

### Hosting and integrations

Step Functions runs only on AWS and fits tightly with it. It can call over 9,000 API actions across more than 200 AWS services, such as Lambda, DynamoDB, ECS, SQS and Glue, without glue code, as well as outside HTTPS APIs. Access is controlled with AWS IAM roles.

Temporal runs on a server you choose, so workflow inputs and results stay with you. It has no built-in AWS integrations: an activity calls Lambda or any AWS API through the AWS SDK, which is a few lines of code, but code you write and maintain. On Cloudgate, your workers run in the same project as Temporal and reach it at temporal:7233, which is kept off the internet.

### Run length, history and limits

A Step Functions Standard workflow can run for up to one year, keeps at most 25,000 events in its history and holds each run's history for 90 days after it ends. Express workflows run for up to five minutes. Inputs and outputs are capped at 256 KiB.

Temporal sets no time limit on a workflow, so a run can wait days or months between steps. Its history is capped at 51,200 events or 50 MB; long-lived workflows continue as a new run with a fresh history before they reach it. The Web UI lists every run and shows its timeline, full event history, inputs, results and retries, and lets you reset, signal, cancel or terminate a run.

### What Step Functions has that self-hosted Temporal lacks

- **A managed service.** AWS runs Step Functions; with self-hosted Temporal you run the server, the database, upgrades and backups.
- **A visual designer.** Workflow Studio lets you build a workflow by dragging states onto a canvas. Temporal workflows are written as code.
- **Ready-made AWS integrations.** Step Functions calls AWS services directly; Temporal needs activity code for each call.
- **Express workflows** for short, very high-volume event processing, priced by request and duration.

Self-hosted Temporal's support comes from its community Slack and forum.
