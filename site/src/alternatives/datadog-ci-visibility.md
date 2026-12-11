---
apps:
  pipedash:
    fit: "Shows pipelines from GitHub Actions, GitLab CI, Jenkins, Buildkite, CircleCI, Azure DevOps, Bitbucket Pipelines, Argo CD, Woodpecker CI and other services in one live table, with run history, searchable job logs, duration and success-rate metrics with P95 and P99, and alerts on failed or slow runs. From the same table you can also trigger, rerun and cancel runs. It has no test-level insights, flaky-test tracking, tracing or long-term analytics, and one shared password instead of user accounts."
    import: no
moving: |
  There is nothing to export from Datadog: Pipedash reads your pipelines live from each CI service. Sign in with the password Cloudgate created, choose Add provider, paste an access token for each service and pick the pipelines to watch; a GitHub token needs the repo scope, plus workflow if you want to trigger or cancel runs. Set up a team chat webhook for failure alerts, then remove Datadog's CI integration from each service when you no longer need it.
faq:
  - q: "Which CI/CD services does Pipedash support?"
    a: "GitHub Actions, GitLab CI, Gitea Actions, Bitbucket Pipelines, Azure DevOps, CircleCI, Buildkite, Jenkins, Woodpecker CI, Tekton CD, Argo CD, Flux CD, Prow, Komodo, Coolify and Argo Workflows."
  - q: "Can Pipedash rerun or cancel a pipeline?"
    a: "Yes. From the same table you can trigger a workflow with inputs, rerun a run, rerun one GitHub Actions job from its log and cancel active runs in batches, as far as the provider and your token's permissions allow."
  - q: "Does Pipedash track flaky tests like Datadog?"
    a: "No. Pipedash shows pipelines, runs, logs and run metrics, but not individual tests, flaky-test tracking or tracing. For those you still need a tool such as Datadog."
  - q: "Is there a phone app?"
    a: "Yes. Pipedash has an iOS app and an Android app in beta that pair with your server using a one-time code, and desktop apps for macOS, Windows and Linux. Your provider tokens stay on the server."
---

Datadog CI Pipeline Visibility is part of Datadog's monitoring platform: it collects runs from GitLab, GitHub Actions, Jenkins, CircleCI, Buildkite and other CI services into one view, with test optimisation, flaky-test tracking, tracing and long-term analytics. Datadog prices it per committer each month.

People look for a Datadog CI Visibility alternative when they mainly want to see which builds failed across several CI services, without a bill that grows with every committer. Pipedash, free under the GPL-3.0 licence, puts every pipeline in one table where you also read logs, see metrics, get alerts and rerun or cancel runs, with your access tokens stored encrypted on your own server. It polls each service on an interval, so results are close to live rather than instant, and it does not go down to individual tests.
