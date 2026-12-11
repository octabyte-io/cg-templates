---
apps:
  middleware:
    fit: "Does Sleuth's core job, tracking the four DORA metrics for each team: deployment frequency, lead time for changes, change failure rate and time to recovery, with every deployment and the pull requests it shipped. It reads deployments from GitHub Actions runs or merges to a production branch and takes incidents from reverted pull requests, so it has no links to issue trackers, monitoring or incident tools, and it works with GitHub and GitLab only."
    import: no
moving: |
  Sleuth's history does not move across, but Middleware does not need it: it reads your Git history again. Sign in with the username admin and the password Cloudgate creates, connect GitHub or GitLab with a personal access token, and create a team for each project you tracked in Sleuth, with its repositories and production branches. Where Sleuth learned about deployments from your CI or a deploy hook, choose GitHub Actions runs or merges to a production branch in Middleware instead. Compare both dashboards for a few weeks before you switch Sleuth off.
faq:
  - q: "How does Middleware know when a change failed?"
    a: "From reverted pull requests. A pull request that reverts an earlier change counts as an incident, which feeds the change failure rate and time to recovery. Middleware has no connection to PagerDuty, Opsgenie or monitoring tools in its open-source app."
  - q: "Can Middleware track deployments that don't use GitHub Actions?"
    a: "Yes, if they follow merges. You can count each merge to a production branch as a deployment instead of reading GitHub Actions runs, which also works for GitLab."
---

Sleuth is a hosted DORA metrics and deployment tracking service: it follows deployments from your code, CI and deploy tools, links them to issue trackers, incident and monitoring tools, and reports deployment frequency, lead time, change failure rate and time to recovery. It is sold as a subscription.

Teams look for a Sleuth alternative when a subscription is more than they want to pay for four numbers, or when they want their code activity kept on their own server. Self-hosted Middleware, open source under the Apache-2.0 licence, tracks the same four DORA metrics from your GitHub or GitLab pull requests and deployments, with no subscription, though it has far fewer integrations.
