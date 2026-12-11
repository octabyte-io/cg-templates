---
apps:
  temporal:
    fit: "Runs long, multi-step processes such as orders, payments, provisioning and AI agents, written as ordinary code with SDKs for Go, Java, Python, TypeScript, .NET, Ruby and PHP rather than as JSON state machines. Its server records every step, so a run carries on after a crash and failing steps are retried, and the Web UI shows each run's full history and lets you signal, reset or cancel it. It does not plug into AWS services the way Step Functions does, nothing runs until your own worker code connects, and you run the server and its PostgreSQL database yourself."
    import: no
moving: |
  There is no converter from Step Functions, so each state machine is rewritten as Temporal code. Each Task state usually becomes an activity, a function that calls your API, Lambda or AWS service, and the flow between them, with its choices, waits, parallel branches and retries, becomes a workflow function in your chosen language. Write a worker with the Temporal SDK, run it in the same Cloudgate project and point it at temporal:7233, then start workflows from your app or from the Web UI and follow each run there. Move one workflow at a time, let runs already in progress finish in Step Functions, and send new ones to Temporal.
faq:
  - q: "Can Temporal import my Step Functions state machines?"
    a: "No. There is no converter from Amazon States Language, so each workflow is rewritten as Temporal workflow and activity code in your own language."
  - q: "Can Temporal call AWS Lambda and other AWS services?"
    a: "Yes, from activities. An activity is ordinary code, so it can call Lambda, S3 or any AWS API through the AWS SDK; Temporal just has no ready-made AWS integrations like Step Functions' service integrations."
  - q: "How long can a Temporal workflow run compared with Step Functions?"
    a: "As long as it needs, waiting days or months between steps. Standard Step Functions workflows run for up to a year and have a 25,000-event history limit; Temporal handles very long workflows by continuing them as a new run with fresh history."
  - q: "Do I need developers to use Temporal?"
    a: "Yes. Temporal is a developer platform: workflows are code, and nothing runs until your own worker program, written with a Temporal SDK, connects to the server."
developer: "Yes. Cloudgate installs the Temporal server and its Web UI and gives the Web UI a secure web address, but your workflows are code: a developer writes them with a Temporal SDK and runs the worker program in the same Cloudgate project, as with Step Functions, where someone writes the state machine and the code each step calls."
---

AWS Step Functions is Amazon's workflow service: you define a process as a state machine in JSON (Amazon States Language), and it runs each step, often a Lambda function or another AWS service, with retries, branches and waits. It runs only on AWS, and standard workflows are billed per state transition.

Teams look for a Step Functions alternative when they want workflows as code they can test and review like the rest of their software, when their per-transition bill grows with every step, or when they don't want their processes tied to one cloud. Self-hosted Temporal, open source under the MIT licence, runs workflows written in Go, Java, Python, TypeScript, .NET, Ruby or PHP on any server, with every step recorded so runs survive crashes and outages. In exchange there is no converter, so workflows are rewritten, and you run the server and its database yourself.
