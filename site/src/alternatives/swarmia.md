---
apps:
  middleware:
    fit: "Covers Swarmia's DORA metrics: lead time for changes, deployment frequency, change failure rate and time to recovery for each team, plus where pull requests wait for review or rework and a list of every deployment and what it shipped, from GitHub or GitLab. It has no SPACE metrics, Jira data, Slack notifications or developer surveys, and it counts incidents only from reverted pull requests."
    import: no
moving: |
  There is nothing to export from Swarmia: Middleware reads your Git history again and works out the metrics itself. Sign in with the username admin and the password Cloudgate creates, connect GitHub or GitLab with a personal access token, then create a team for each Swarmia team, pick its repositories and set its production branches. Choose whether a deployment counts as a GitHub Actions run or a merge to a production branch, so the numbers match how you ship. Keep Swarmia running for a few weeks while you compare, then switch.
faq:
  - q: "Does Middleware cover SPACE metrics like Swarmia?"
    a: "No. Middleware covers the four DORA metrics and pull request lead time only. If your team relies on Swarmia's SPACE metrics, surveys or Jira-based reports, Middleware replaces just the DORA part."
  - q: "Does Middleware send Slack notifications?"
    a: "No. The open-source Middleware has no Slack integration; you open its dashboard in the browser, and you can download the pull request list as a CSV file."
  - q: "Which Git providers does Middleware work with?"
    a: "GitHub and GitLab, including a company's own GitHub Enterprise or self-managed GitLab server, connected with a personal access token. Bitbucket is not supported."
---

Swarmia is a hosted engineering-effectiveness service: it combines Git and issue tracker data to report DORA and SPACE metrics for each team, with Slack notifications that nudge developers about pull requests. It is priced per developer.

Teams look for a Swarmia alternative when the per-developer price grows with the team, when they need DORA numbers rather than a full engineering-effectiveness program, or when they want their code activity kept off a hosted service. Self-hosted Middleware, open source under the Apache-2.0 licence, works out the four DORA metrics from your GitHub or GitLab history and shows them for each team, with no per-developer fee, though it does not cover SPACE metrics, Jira or Slack.
