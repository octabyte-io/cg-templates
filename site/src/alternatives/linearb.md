---
apps:
  middleware:
    fit: "Covers LinearB's DORA dashboards: lead time for changes, deployment frequency, change failure rate and time to recovery for each team, with lead time split into commit, review, rework, merge and deploy time, worked out from GitHub or GitLab pull requests alone. It has no pull request workflow automation, no Jira or Bitbucket connection and no Slack alerts, and it counts incidents only from pull requests that revert an earlier change."
    import: no
moving: |
  Nothing moves across from LinearB, and nothing needs to: Middleware works its numbers out again from your Git history. Sign in with the username admin and the password Cloudgate creates, press Continue, and link GitHub or GitLab with a personal access token, including a company GitHub Enterprise or self-managed GitLab server by its address. Then create a team for each of your LinearB teams, pick its repositories and production branches, and choose whether a deployment is a GitHub Actions run or a merge to a production branch. Run both tools side by side for a few weeks and compare the numbers before you cancel LinearB.
faq:
  - q: "Can Middleware show DORA metrics without Jira or an incident tool?"
    a: "Yes. Middleware works out all four DORA metrics from Git alone: deployments are GitHub Actions runs or merges to a production branch, and incidents are pull requests that revert an earlier change."
  - q: "Does Middleware work with Bitbucket like LinearB?"
    a: "No. The open-source Middleware connects to GitHub and GitLab only, including GitHub Enterprise and self-managed GitLab. Teams on Bitbucket should stay with a tool that supports it."
  - q: "Does Middleware automate pull request workflows like LinearB?"
    a: "No. Middleware measures delivery and shows where pull requests wait, but it has no rules or bots that act on pull requests. It is a metrics dashboard only."
---

LinearB is a hosted engineering-metrics service: it connects to your Git provider and issue tracker, reports DORA metrics and pull request cycle time for each team, and automates parts of the pull request workflow. It is priced per user, billed yearly, with a free trial.

Teams look for a LinearB alternative when the per-contributor price grows with the team, when they only want the DORA numbers rather than a whole engineering-management suite, or when they would rather not give a hosted service access to all their repositories. Self-hosted Middleware, open source under the Apache-2.0 licence, does the DORA part: it reads your pull requests and deployments from GitHub or GitLab and shows the four metrics for each team, with no per-developer fee and your code activity kept on your own server.
