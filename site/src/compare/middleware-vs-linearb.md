---
app: middleware
vs: linearb
vsUrl: https://linearb.io
title: "Middleware vs LinearB: DORA metrics compared"
description: "Middleware vs LinearB: Middleware is free, open-source DORA metrics on your server; LinearB is a paid cloud platform from $29 a user. Compare cost and features."
lede: "Middleware or LinearB comes down to scope and cost: Middleware is a free, open-source tool that shows the four DORA metrics from GitHub or GitLab on your own server, while LinearB is a paid cloud platform, from $29 per user a month with a 50-user minimum, that adds AI code review, pull request automation and Jira. Middleware suits small and mid-size teams that want DORA numbers with no per-developer fee. LinearB suits larger teams that want a full engineering suite."
checked: 2026-12
glance:
  - label: Price
    app: "Free with no user limit; you pay only for the server"
    vs: "Essentials $29 and Enterprise $59 per user a month, billed yearly; 50 and 100 user minimums; 45-day free trial"
  - label: Hosting
    app: "On your own server"
    vs: "LinearB's cloud; an on-prem agent for self-managed Git and Jira is Enterprise only"
  - label: Source code
    app: "Open source, Apache-2.0"
    vs: "Proprietary"
  - label: DORA metrics
    app: "All four, per team, rated Elite, High, Medium or Low, with lead time split into five stages"
    vs: "All four, with industry benchmarks, team goals and leading indicators such as pull request size"
  - label: Git providers
    app: "GitHub and GitLab, including GitHub Enterprise and self-managed GitLab"
    vs: "GitHub Cloud on Essentials; GitLab, Bitbucket and Azure DevOps on Enterprise"
  - label: Deployments and incidents
    app: "Deployments from GitHub Actions runs or merges; incidents from pull requests that revert a change"
    vs: "Deployments from tags, merges or a deployment API; incidents from Jira or an incident API"
  - label: Workflow automation and AI
    app: "None; a metrics dashboard with a CSV export of pull requests"
    vs: "AI code review, automatic pull request descriptions and programmable pull request workflows"
  - label: Jira, Slack and Teams
    app: "Not connected"
    vs: "Jira, Azure Boards, Slack and Microsoft Teams on Enterprise"
chooseApp:
  - "You want DORA metrics with no per-developer fee: Middleware is free for any team size."
  - "Your team is smaller than LinearB's 50-user minimum."
  - "You want your code activity and Git access token kept on your own server."
  - "You work on GitHub or GitLab, including GitHub Enterprise or self-managed GitLab, and want numbers from pull requests alone."
  - "You want an Apache-2.0 tool whose code shows how every number is worked out."
chooseVs:
  - "You want more than DORA: AI code review, pull request automation, developer surveys, sprint tracking or capacity planning."
  - "You work on Bitbucket or Azure DevOps, which Middleware does not support."
  - "You track incidents in Jira, PagerDuty or Opsgenie and want them in change failure rate and recovery time, not only reverted pull requests."
  - "You want Slack or Microsoft Teams alerts and industry benchmarks next to your numbers."
  - "You want a managed service with single sign-on, SCIM and role-based access instead of running a server yourself."
moving: "Nothing imports from LinearB into Middleware, and nothing needs to: Middleware works out its numbers again from your Git history, looking back 31 days by default on the first sync. Connect GitHub or GitLab with a personal access token, create a Middleware team for each LinearB team, pick its repositories and production branches, and choose whether a deployment is a GitHub Actions run or a merge to a production branch. LinearB's goals, benchmarks, automation rules, survey results and Jira incident history do not carry over. Run both side by side for a few weeks and compare the numbers before you end your LinearB subscription."
faq:
  - q: Is Middleware better than LinearB?
    a: "Middleware is better than LinearB for teams on GitHub or GitLab that want the four DORA metrics for free on their own server. LinearB is better for larger teams that need AI code review, pull request automation, Jira, Bitbucket or Slack, and are ready to pay per user."
  - q: Is Middleware free?
    a: "Yes. Middleware is free and open source under the Apache-2.0 licence, with no paid features in the self-hosted app and no per-developer fee. To run Middleware you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does LinearB cost compared with Middleware?
    a: "As of December 2026, LinearB Essentials costs $29 and Enterprise $59 per user a month, billed yearly, with minimums of 50 and 100 users and a 45-day free trial. Middleware has no licence fee at any team size; you pay only for the server it runs on."
  - q: Can I import my LinearB data into Middleware?
    a: "No. Middleware has no LinearB importer, but it does not need one for DORA metrics: it reads your pull requests and deployments straight from GitHub or GitLab. LinearB goals, automation rules and incident history stay behind."
  - q: How does Middleware count incidents compared with LinearB?
    a: "Middleware counts a pull request that reverts an earlier change as an incident, so change failure rate and recovery time come from Git alone. LinearB takes incidents from a project management tool such as Jira or from its incident API, which tools like PagerDuty can feed."
  - q: Does Middleware work with Bitbucket like LinearB?
    a: "No. The open-source Middleware connects to GitHub and GitLab only. LinearB supports Bitbucket Cloud and Azure DevOps on its Enterprise plan."
sources:
  - title: LinearB pricing
    url: https://linearb.io/pricing
  - title: LinearB DORA metrics
    url: https://linearb.io/platform/dora-metrics
  - title: LinearB help, configure DORA metrics
    url: https://linearb.helpdocs.io/article/nissm46ea2-phase-4-configure-dora-metrics-optional
  - title: LinearB help, incidents API
    url: https://linearb.helpdocs.io/article/cxyd7vo7rn-api-incidents
  - title: Middleware on GitHub
    url: https://github.com/middlewarehq/middleware
  - title: Middleware licence (Apache-2.0)
    url: https://github.com/middlewarehq/middleware/blob/main/LICENSE
---

### Middleware and LinearB pricing

As of December 2026, LinearB has two plans, both priced per user a month and billed yearly:

- **Essentials**: $29 per user a month, for at least 50 billable users. It connects to GitHub Cloud and includes DORA metrics, AI code review, programmable pull request workflows, developer surveys and 1,000 AI credits per user a month.
- **Enterprise**: $59 per user a month, for at least 100 billable users. It adds GitLab, Bitbucket, Azure DevOps, Jira, Slack and Microsoft Teams, sprint and project tracking, capacity planning and the on-prem agent.

LinearB's pricing page shows no free plan, only a 45-day free trial with no card needed. At the minimums, Essentials comes to $1,450 a month and Enterprise to $5,900 a month.

Middleware has no licence fee and no user limit. Your cost is the server it runs on. It ships as one container with its own database, and the project publishes no minimum server size.

### Hosting and where your data lives

LinearB is a cloud service: it connects to your Git provider and keeps your metrics on its side. Teams with self-managed GitHub, GitLab or Jira servers need the on-prem agent, which is an Enterprise feature. EU data hosting costs 20% more.

Middleware runs on a server you choose, so your pull request data and the access token it uses stay with you. It reaches GitHub Enterprise and self-managed [GitLab](../../templates/gitlab-ce/) directly by their address. The trade-off is that you look after the server, updates and backups. Middleware has no user accounts of its own, so Cloudgate puts a sign-in in front of it.

### How each works out DORA metrics

Both tools show the four DORA metrics: deployment frequency, lead time for changes, change failure rate and time to recovery.

Middleware works from Git alone. A deployment is a GitHub Actions run or a merge to a production branch, and an incident is a pull request that reverts an earlier change. Lead time splits into commit, first review, rework, merge and deploy time, and each metric is rated Elite, High, Medium or Low.

LinearB detects deployments from Git tags, merges to a deployment branch or its deployment API. For change failure rate and recovery time it counts production incidents logged in a project management tool such as Jira, or sent to its incident API from tools such as PagerDuty or Opsgenie. It adds industry benchmarks, team goals and leading indicators such as pull request size.

### What LinearB has that Middleware lacks

- **Pull request automation and AI.** LinearB has AI code review, automatic pull request descriptions, pull request policies and programmable workflows. Middleware only measures.
- **More Git providers.** LinearB supports Bitbucket Cloud and Azure DevOps on Enterprise. Middleware supports GitHub and GitLab.
- **Project tools and chat.** Jira, Azure Boards, Slack and Microsoft Teams connect on LinearB Enterprise. Middleware has none of these.
- **Engineering management.** Developer surveys, sprint tracking, capacity planning, resource allocation and cost capitalization reports are LinearB features with no match in Middleware.
- **Access control.** LinearB includes single sign-on, SCIM and role-based access.
