---
tagline: Self-hosted µTask runs your step-by-step processes, with sign-offs.
category: automation
alternativeTo: [aws-step-functions, pagerduty-runbook-automation]
ease: some-setup
easeNote: You sign in with the admin account Cloudgate creates, then someone technical adds your processes as short YAML task templates.
license: BSD-3-Clause
goodFor: Ops and back-office teams turning repeatable, approved processes into forms with an audit trail
features:
  - title: Describe a process once
    text: Write each process as a task template that lists the details to ask for and the steps to run, in order or side by side.
  - title: Start a task from a form
    text: Pick a template, fill in the form µTask builds from it, add watchers and submit.
  - title: Ask a person to sign off
    text: A step can wait for an approved colleague to review the task and fill in their own form before it carries on.
  - title: Call your other systems
    text: Built-in steps call web APIs, send emails, run commands on a server over SSH, run scripts and start other tasks.
  - title: Recover from errors on its own
    text: Failed steps are retried after a pause, and a task that hits its retry limit stops for someone to review.
  - title: Follow every run
    text: Each task shows its steps as a list and a graph, with the state, inputs and result of every step.
  - title: Keep a private, complete record
    text: Every task and each of its in-between states is stored encrypted, so you can check later who asked for what and what happened.
  - title: Get told when something changes
    text: Send task and step updates to Slack, Opsgenie or any webhook, for every change or only for failures.
switching:
  gain:
    - Runs on your own server, not tied to one cloud provider
    - No charge for each step a process takes
    - Task data and its history stay encrypted on your server
    - Sign-off forms for people are built in
  different:
    - Far fewer ready-made connections; other services are reached through web API, SSH or script steps
    - Processes are YAML files placed on the server, with no editor or visual designer in the browser
    - No built-in schedule; tasks start from the dashboard, the API or another task
    - Step Functions and Runbook Automation workflows cannot be imported
faq:
  - q: Is µTask free?
    a: Yes, µTask is free and open source under the BSD-3-Clause licence, made by OVHcloud. There is no paid edition and no hosted version to buy; you pay only for your server.
  - q: Is µTask a good alternative to AWS Step Functions?
    a: Yes, if you want to describe multi-step processes in a file and run them on your own server. Like Step Functions, µTask runs steps with retries, can wait for a person and keeps a history of every run, but it has far fewer built-in connections and no visual designer.
  - q: Do I need to write code to use µTask?
    a: You need no programming, but someone has to write each process as a YAML task template, which is a structured text file. After that, anyone allowed can start a task by filling in a form in the dashboard.
  - q: How do I sign in to µTask the first time?
    a: Open the app's address and your browser asks for a username and password. Use the admin username you chose when installing, and the password Cloudgate created, which is on the app's Variables page.
  - q: Can a µTask process wait for someone's approval?
    a: Yes, a task template can ask its resolver, the colleague allowed to run it, for extra inputs before it carries on. That turns a step into a review or sign-off form, and µTask can notify people when a task needs them.
  - q: What server size do I need for µTask?
    a: A small server is enough to start, because µTask is a single light app plus a PostgreSQL database, its only requirement. Cloudgate sets up both.
  - q: How do I back up self-hosted µTask?
    a: "Back up µTask's three volumes: utask-db-data holds the database with every task and its encrypted history, and utask-templates and utask-functions hold your task templates. Keep a copy of the ENCRYPTION_KEY variable too, because without it a restored database cannot be read. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back."
screenshots:
  - src: screenshots/task-run.webp
    alt: "The µTask page for a running task called Say hello in spanish, with Result, Request and Execution panels, the run count 1 of 100, a step list showing getTime running and sayHello waiting, and a graph with Get Time pointing to Say Hello"
    caption: "A task as it runs: its details, each step's state and the step graph."
    credit: { text: "µTask · BSD-3-Clause", url: "https://github.com/ovh/utask/blob/master/assets/img/utask_running.png" }
  - src: screenshots/new-task.webp
    alt: "The µTask New task form with the hello-world-now template selected, its description and documentation link, a language drop-down set to spanish, an Add watchers link and a Submit button"
    caption: "Starting a task: µTask builds the form from the template's inputs."
    credit: { text: "µTask · BSD-3-Clause", url: "https://github.com/ovh/utask/blob/master/assets/img/utask_new_task.png" }
  - src: screenshots/task-list.webp
    alt: "The µTask Tasks list filtered to your own tasks in any state, showing one running task with its progress bar, requester, resolver, last activity and an Actions menu"
    caption: "The task list, filtered by owner and state."
    credit: { text: "µTask · BSD-3-Clause", url: "https://github.com/ovh/utask/blob/master/assets/img/utask_dashboard.png" }
  - src: screenshots/templates.webp
    alt: "The µTask Templates page with the hello-world-now template opened, showing Auto runnable and Allow all resolver usernames badges, the template's YAML with its inputs, and its step graph"
    caption: "Each task template, with its YAML and step graph side by side."
    credit: { text: "µTask · BSD-3-Clause", url: "https://github.com/ovh/utask/blob/master/assets/img/utask_templates.png" }
---

Self-hosted µTask (uTask) is OVHcloud's free, open-source automation engine, an alternative to AWS Step Functions and PagerDuty Runbook Automation for running step-by-step business processes on your own server. You describe a process once as a task template: the details to ask for, the steps to run and which steps depend on which. µTask then works through each step, retries when a step fails, and keeps an encrypted record of everything that happened.

A task can stop and wait for a person: an approved colleague opens it, fills in a short form and lets it carry on. An IT lead, for example, could turn onboarding into one task: the manager enters the new hire's name, µTask creates their accounts through each service's web API and emails a welcome, and nothing runs until IT signs it off.

People start and follow tasks in the web dashboard, and your other software can start them through µTask's API. Updates go to Slack, Opsgenie or any webhook. Processes are written as YAML files, so you need someone comfortable with that to set them up; there is no drag-and-drop builder and no phone app.

Cloudgate installs µTask with its database on a server Cloudgate provides or one you connect, gives it a secure web address and creates the admin sign-in for you.
