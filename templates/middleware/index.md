---
tagline: Open-source DORA metrics for your team, from GitHub or GitLab.
category: developer-tools
alternativeTo: [linearb, swarmia, sleuth]
ease: some-setup
easeNote: After setup you connect GitHub or GitLab with an access token, then create a team and pick its repositories.
license: Apache-2.0
goodFor: Engineering leads on GitHub or GitLab who want DORA metrics with no per-developer fee
features:
  - title: See all four DORA metrics
    text: Lead time for changes, deployment frequency, change failure rate and time to recovery on one dashboard, each rated Elite, High, Medium or Low.
  - title: Start from your Git history
    text: Middleware works out the metrics from pull requests alone, so you don't need an incident tool or extra setup to get your first numbers.
  - title: Connect GitHub or GitLab
    text: Link github.com or gitlab.com with an access token, or your company's own GitHub Enterprise or GitLab server by its address.
  - title: Measure each team
    text: Group repositories into teams, choose each team's production branches and compare any date range.
  - title: Find where pull requests wait
    text: Lead time splits into commit, first review, rework, merge and deploy time, with a trend chart and a list of every pull request.
  - title: Follow every deployment
    text: See each GitHub Actions run, or each merge to a production branch, and the pull requests it shipped.
  - title: Spot failed changes
    text: Pull requests that revert an earlier change count as incidents for the failure rate and recovery time.
  - title: Export to a spreadsheet
    text: Download the pull request list as a CSV file for your own reports.
switching:
  gain:
    - No per-developer subscription; you pay only for the server
    - Your code activity and access tokens stay on your own server
    - Open source under Apache-2.0, so you can read how every number is worked out
    - DORA numbers from pull requests alone, with little setup
  different:
    - It covers DORA metrics only, with no Jira, Slack or workflow automation
    - GitHub and GitLab only; no Bitbucket
    - Incidents come from reverted pull requests, not from an on-call tool such as PagerDuty
    - Nothing imports from your old tool; Middleware reads your Git history again
faq:
  - q: Is Middleware free?
    a: Yes, Middleware is free and open source under the Apache-2.0 licence. The self-hosted app has no paid features or per-developer fee; you pay only for the server it runs on.
  - q: Is Middleware a good alternative to LinearB?
    a: Yes, if what you need is DORA metrics for teams on GitHub or GitLab. Middleware covers deployment frequency, lead time, change failure rate and time to recovery on your own server, but it has no Jira or Bitbucket link and none of LinearB's workflow automation.
  - q: Does Middleware work with GitLab and GitHub Enterprise?
    a: Yes, Middleware connects to GitHub and GitLab, including a company's own GitHub Enterprise or self-managed GitLab server, with a personal access token. Bitbucket is not supported in the open-source app.
  - q: How does Middleware work out DORA metrics?
    a: Middleware reads your pull requests, deployments and incidents from Git. Deployments are GitHub Actions runs or merges to a production branch, and incidents are pull requests that revert an earlier change, so it gives numbers even without an incident tool.
  - q: How do I sign in to Middleware the first time?
    a: Your browser asks for a username and password before Middleware opens, because the app has no login of its own. Use the username admin and the password Cloudgate creates, shown on the app's variables page; then press Continue, connect GitHub or GitLab and create your first team.
  - q: How do I back up self-hosted Middleware?
    a: "Back up Middleware's database volume (middleware-db), which holds your teams, settings and synced pull requests, and its keys volume (middleware-keys), which holds the keys that unlock your saved Git access token; keep a copy of the ADMIN_PASSWORD and DB_PASSWORD variables too. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/dora-metrics-dashboard.webp
    alt: "The Middleware DORA metrics dashboard for a team called Main App, with a DORA score of 7 out of 10 against an industry standard of 6.3, and four cards: lead time for changes 12h 7m, deployment frequency 2 per day from 85 deployments, change failure rate 3.53% from 3 incidents, and mean time to recovery 23h 18m, each rated Elite or High"
    caption: "The dashboard: all four DORA metrics for one team, each rated against industry standards."
    credit: { text: "Middleware · Apache-2.0", url: https://github.com/middlewarehq/middleware }
  - src: screenshots/deployments-insights.webp
    alt: "Middleware's deployments panel for one repository, listing 134 passed workflow runs on the main branch, with the selected run's pull request, its author and a cycle time of 4 minutes 9 seconds"
    caption: "Deployment insights: every run, and the pull requests it shipped."
    credit: { text: "Middleware · Apache-2.0", url: https://github.com/middlewarehq/middleware }
  - src: screenshots/lead-time-trends.webp
    alt: "Middleware's pull request insights panel with a lead time trend line chart over five weeks and the average lead time broken into commit 41m, response 1h 43m, rework 1h and merge 36m, for a total of 4 hours"
    caption: "Lead time trends and where pull requests spend their time."
    credit: { text: "Middleware · Apache-2.0", url: https://github.com/middlewarehq/middleware }
---

Self-hosted Middleware is an open-source DORA metrics tool that shows how quickly and safely your software team ships, as a free alternative to paid engineering-metrics services such as LinearB, Swarmia and Jellyfish. It measures the four DORA metrics: how often you deploy, how long a change takes to reach production, how often a change fails, and how long recovery takes.

You connect GitHub or GitLab, group repositories into teams, and Middleware works out the numbers from your pull requests, deployments and reverted changes. A small agency with two product teams, for example, could see that pull requests wait almost two hours for a first review, and track whether that falls after changing how reviews are shared out.

Middleware works with github.com, gitlab.com and companies' own GitHub Enterprise and GitLab servers, reads deployments from GitHub Actions or merges to your production branches, and exports pull request lists as CSV. It is a web app with no phone app.

Cloudgate installs Middleware on a server Cloudgate provides or one you connect, puts a sign-in in front of it and gives it a secure web address. Your code activity and access token stay on your server.
