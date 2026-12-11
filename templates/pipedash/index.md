---
tagline: A self-hosted CI/CD dashboard for every pipeline you run.
category: developer-tools
alternativeTo: [datadog-ci-visibility]
ease: some-setup
easeNote: You sign in with the password Cloudgate created, then add each CI/CD service with an access token and pick the pipelines to watch.
license: GPL-3.0-only
title: "Pipedash: self-hosted CI/CD pipeline dashboard"
goodFor: Development teams watching builds across several CI/CD services in one place
features:
  - title: See every pipeline in one table
    text: Pipelines from GitHub Actions, GitLab CI, Jenkins, Buildkite, CircleCI, Azure DevOps and more, grouped by repository and workflow.
  - title: Start, rerun and cancel runs
    text: Trigger a workflow with its inputs, rerun a run or cancel active runs in batches, without opening each service.
  - title: Find out why a build failed
    text: Open a run's details and search its job logs, and rerun a single GitHub Actions job straight from its log.
  - title: Track build speed and success
    text: Charts of run duration, success rate and how often pipelines run, with P95 and P99 times.
  - title: Get alerts that matter
    text: Alerts for failed and slow runs, provider outages and recoveries, in the browser, on the desktop and on phones.
  - title: Organize with saved views
    text: Group pipelines into views with rules and pins, so each team sees the builds it owns.
  - title: Use it on your phone
    text: Pair the iPhone, iPad or Android app or the desktop app with your server using a one-time code.
switching:
  gain:
    - No fee per committer; you pay only for your server
    - Your CI/CD access tokens are stored encrypted on your own server
    - Start, rerun and cancel runs from the same table you watch
    - Phone and desktop apps that connect to your server
  different:
    - No test-level insights, flaky-test tracking or tracing like Datadog
    - It reads live from each service, with no long-term analytics warehouse
    - One shared password instead of separate user accounts
    - Each CI/CD service needs its own access token
faq:
  - q: Is Pipedash free?
    a: Yes, Pipedash is free and open source under the GPL-3.0 licence, with no paid edition and no paid features. You pay only for the server it runs on.
  - q: Is Pipedash a good alternative to Datadog CI Visibility?
    a: Yes, if you want one live view of your pipelines across several CI/CD services without a fee per committer. Pipedash shows runs, logs, metrics and alerts and can start, rerun and cancel runs, but it has no test-level insights, flaky-test tracking or tracing like Datadog's.
  - q: Which CI/CD services does Pipedash work with?
    a: "Pipedash works with GitHub Actions, GitLab CI, Gitea Actions, Bitbucket Pipelines, Azure DevOps, CircleCI, Buildkite, Jenkins, Woodpecker CI, Tekton, Argo CD, Flux, Argo Workflows, Prow, Komodo and Coolify. You connect each one with its own access token, and what you can do (for example cancel a run) depends on that token's permissions."
  - q: How do I sign in to Pipedash the first time?
    a: Sign in with the password Cloudgate created, shown on the app's variables page; Pipedash has one shared password and no user accounts. Keep that password safe, because it also locks the stored access tokens, and changing it later makes them unreadable. Then choose Add provider, paste a token and pick the pipelines to watch.
  - q: Does Pipedash have phone apps?
    a: Yes, Pipedash has an app for iPhone and iPad on the App Store and an Android app in beta. You pair a phone with your server from Settings, Devices, using a code that works once and expires after five minutes, and the access tokens stay on the server.
  - q: Can each person on my team have their own Pipedash login?
    a: No, the web app has a single shared password rather than personal accounts or roles. Share the address and password only with the people who should see your builds; phones and desktop apps each get their own device link when you pair them.
  - q: How do I back up self-hosted Pipedash?
    a: "Back up Pipedash's one volume (pipedash-data), which holds its settings, the database with your providers, views and run history, and the encrypted access tokens, and keep a copy of the password Cloudgate created, since the tokens can't be read without it. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies the volume to S3-compatible storage on a schedule, and Restore puts it back."
screenshots:
  - src: screenshots/run-history.webp
    alt: "The Pipedash run history for a pipeline called build, a dark table of runs numbered 1 to 13, each marked Success, with trigger, branch, start time and duration columns, Customize columns, Notifications and Trigger buttons, and a sidebar with pinned pipelines, providers, Create view and Add provider"
    caption: "Run history for one pipeline, with filters, sorting and a Trigger button."
    credit: { text: "Pipedash · GPL-3.0", url: "https://github.com/hcavarsan/pipedash/blob/v0.16.0/.github/screenshots/history-sorted.png" }
  - src: screenshots/metrics.webp
    alt: "The Pipedash Metrics tab for a GitLab pipeline called app, set to the last 7 days grouped by hour, with cards for average run duration, average success rate of 100 percent and total runs per hour"
    caption: "Metrics: run duration, success rate and how often a pipeline runs."
    credit: { text: "Pipedash · GPL-3.0", url: "https://github.com/hcavarsan/pipedash/blob/v0.16.0/.github/screenshots/metrics-refresh.png" }
  - src: screenshots/cancel-runs.webp
    alt: "The Pipedash pipelines table with a Jenkins pipeline called build and a dialog titled Cancel 1 run in build, listing run 1 as running for 21 minutes, with Keep running and Cancel 1 run buttons"
    caption: "Cancelling a running Jenkins build from the pipelines table."
    credit: { text: "Pipedash · GPL-3.0", url: "https://github.com/hcavarsan/pipedash/blob/v0.16.0/.github/screenshots/cancel-older-runs.png" }
---

Pipedash is a free, open-source, self-hosted CI/CD dashboard that shows your pipelines from GitHub Actions, GitLab CI, Jenkins, Buildkite, CircleCI, Azure DevOps, Argo CD, Gitea Actions on a self-hosted [Gitea](/templates/gitea/) and other services in one table, as an alternative to paid tools such as Datadog CI Visibility. From that table you can start, rerun and cancel runs, read job logs and see how fast and how reliably each pipeline runs.

Teams that build with more than one service use it so that finding a failed build no longer means opening five dashboards. A small web agency, for example, could keep client sites on GitHub Actions and an older shop on Jenkins, see both in one view each morning, get an alert the moment a deploy fails, and rerun it without signing in anywhere else.

Pipedash connects to each service with an access token you give it and sends no telemetry; the tokens are stored encrypted on your server. There are apps for iPhone and iPad, an Android app in beta and desktop apps for macOS, Windows and Linux, which can all pair with your server.

Cloudgate installs Pipedash on a server Cloudgate provides or one you connect and gives it a secure web address. Sign in with the password Cloudgate created, then add your first CI/CD service.
