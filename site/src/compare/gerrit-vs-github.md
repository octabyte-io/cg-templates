---
app: gerrit
vs: github
vsUrl: https://github.com
title: "Gerrit vs GitHub: code review, price, hosting"
description: "Gerrit vs GitHub: Gerrit is free, open-source code review on your own server that approves each commit; GitHub reviews pull requests in the cloud per user."
lede: "Gerrit or GitHub comes down to how strictly you review code: Gerrit is a free, open-source review tool and Git server you run yourself, where each commit is reviewed, voted on and approved before it merges, while GitHub is a cloud forge that reviews whole branches as pull requests, with issues, Actions and a huge community. Gerrit suits teams that want a firm review gate on their own server. GitHub suits teams that want everything in one managed service."
checked: 2026-12
glance:
  - label: Price
    app: "Free and open source, with no user limit and no paid edition; you pay for the server"
    vs: "Free; Team $4 and Enterprise $21 per user a month"
  - label: Hosting
    app: "On your own server"
    vs: "GitHub's cloud; Enterprise Server is the self-hosted option on the Enterprise plan"
  - label: Source code
    app: "Open source, Apache-2.0"
    vs: "Proprietary"
  - label: How review works
    app: "Each commit is a change; the author uploads new patch sets until it is approved"
    vs: "A whole branch is reviewed as one pull request"
  - label: Merge rules
    app: "Votes and submit requirements per project, and access rights per branch, on every project"
    vs: "Required reviewers and code owners on private repos from Team"
  - label: Issues and wiki
    app: "None; Gerrit is a review tool and Git server only"
    vs: "Issues, project boards and wikis"
  - label: Automatic builds
    app: "None built in; Jenkins or another build tool reports results on each change"
    vs: "GitHub Actions: 2,000 minutes a month on Free, 3,000 on Team, free for public repos"
  - label: Mobile apps
    app: "None official; works in a phone's browser"
    vs: "GitHub Mobile for iPhone and Android"
chooseApp:
  - "You want every commit reviewed and approved before it reaches a branch, not only whole branches."
  - "You want votes and submit rules, such as a code review approval plus a passing build, enforced on every project."
  - "You want no price per user: Gerrit has no user limit and no paid edition."
  - "You want your code and every review on your own server, with access rights per project and branch."
chooseVs:
  - "You want issues, project boards, wikis and builds in the same place as your code."
  - "You want the familiar pull request flow, with no new habits for your developers."
  - "Your project is open source and you want GitHub's community, stars, forks and outside contributors."
  - "You want a managed service with nothing to run, plus Copilot, Codespaces and the Marketplace."
  - "You want GitHub Mobile to review pull requests and handle notifications on your phone."
moving: "Gerrit uses plain Git, so your code moves easily: create a project in Gerrit and push your existing GitHub repository to it, which brings every branch, commit and tag. Issues, pull requests, wikis and releases stay on GitHub, because Gerrit has no importer for them and no issue tracker, so finish open pull requests first and keep a separate tracker. Developers then push each commit for review to refs/for/<branch> instead of opening a pull request; a commit-msg hook adds the Change-Id that ties new versions of a commit together. In this Cloudgate setup they push and pull over HTTPS with their directory username and password, not SSH. GitHub Actions do not run in Gerrit; connect Jenkins or another build tool with a webhook."
faq:
  - q: Is Gerrit better than GitHub?
    a: "Gerrit is better than GitHub for teams that want each commit reviewed, voted on and approved before it merges, on their own server with no per-user fee. GitHub is better for teams that want issues, wikis, built-in Actions, the pull request flow and a managed service with a large community."
  - q: Is Gerrit free?
    a: "Yes. Gerrit Code Review is free, open-source software under the Apache 2.0 licence, with no user limit and no paid edition, while GitHub's Team plan costs $4 per user a month. To run Gerrit you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: What is the difference between Gerrit and GitHub pull requests?
    a: "Gerrit reviews each commit on its own as a change: the author uploads improved versions as patch sets, and the change merges only once its votes and submit rules are met. GitHub reviews a whole branch of commits together as one pull request."
  - q: Can I move my GitHub repositories to Gerrit?
    a: "Partly. Push your GitHub repository to a new Gerrit project with ordinary Git and all the code and history comes across. GitHub issues, pull requests and wikis do not move to Gerrit, because Gerrit has no importer for them."
  - q: Does Gerrit have CI like GitHub Actions?
    a: "No. Gerrit has no built-in build runner like GitHub Actions. Build tools such as Jenkins connect through Gerrit's webhooks and API, vote on each change and show their results on the change page."
  - q: How much does GitHub cost compared with Gerrit?
    a: "As of December 2026, GitHub's pricing page lists Free at $0, Team at $4 per user a month and Enterprise at $21 per user a month. Gerrit Code Review has no licence fee at any team size; you pay only for the server."
sources:
  - title: GitHub pricing
    url: https://github.com/pricing
  - title: GitHub's plans
    url: https://docs.github.com/en/get-started/learning-about-github/githubs-plans
  - title: GitHub Mobile
    url: https://docs.github.com/en/get-started/using-github/github-mobile
  - title: Gerrit Code Review
    url: https://www.gerritcodereview.com/
  - title: Gerrit user guide
    url: https://gerrit-review.googlesource.com/Documentation/intro-user.html
  - title: Gerrit review screens
    url: https://gerrit-review.googlesource.com/Documentation/user-review-ui.html
  - title: Gerrit access controls
    url: https://gerrit-review.googlesource.com/Documentation/access-control.html
  - title: Gerrit attention set
    url: https://gerrit-review.googlesource.com/Documentation/user-attention-set.html
  - title: Gerrit licence (v3.15.0)
    url: https://github.com/GerritCodeReview/gerrit/blob/v3.15.0/COPYING
---

### Gerrit and GitHub pricing

As of December 2026, GitHub's pricing page lists three plans, in US dollars:

- **Free**: $0, with 2,000 Actions minutes a month and 500 MB of package storage.
- **Team**: $4 per user a month, with 3,000 Actions minutes and 2 GB of storage.
- **Enterprise**: $21 per user a month, with 50,000 Actions minutes and 50 GB of storage.

Actions minutes and package storage are free for public repositories on every plan. Codespaces is extra, from $0.18 an hour of compute.

Gerrit Code Review has no licence fee, no user limit and no paid edition. Your cost is the server it runs on. Companies sell paid support for Gerrit, but the software itself is the same for everyone.

### Gerrit changes vs GitHub pull requests

This is the real difference. On GitHub, you push a branch and open a pull request, and reviewers look at all its commits together.

In Gerrit, each commit is a change of its own. You push it to a review address, `refs/for/<branch>`, and it waits there. Reviewers read the old and new code side by side and comment on any line. To fix something, the author amends the commit and uploads it again as a new patch set, and reviewers compare it with the last one. Gerrit's attention set shows whose turn it is on each change. The habit takes some learning for people used to pull requests.

### Approvals and merge rules

Gerrit decides when a change may merge with votes and submit requirements. Reviewers vote on labels such as Code-Review, and a build tool can vote on Verified; by default a change needs the top vote on each label and no veto. Projects can add their own rules, such as no unresolved comments. Access rights per project and branch say who can read, push, vote and submit. All of this works on every project, with no plan to buy.

GitHub has reviews and approvals on every plan. On Free, code owners, required reviewers and repository rules work only on public repositories; the Team plan adds them for private ones.

### What Gerrit leaves out

Gerrit is a review tool and Git server, not a full forge:

- **No issues, wiki or project boards.** Plan work in a separate tracker.
- **No built-in builds.** [Jenkins](../../templates/jenkins/) or another build tool connects through webhooks and the API and shows its results on each change.
- **No Git over SSH in this setup.** Developers use HTTPS with their username and password, and people are added on the template's user directory page.

### What GitHub has that Gerrit lacks

- **Community.** Most open-source projects live on GitHub, with stars, forks and outside contributors.
- **Copilot and Codespaces.** AI coding help and cloud development machines.
- **Marketplace.** Ready-made apps and actions.
- **Phone apps.** GitHub Mobile for iPhone and Android. Gerrit has no official app and works in a phone's browser.
- **Managed service.** GitHub runs the servers, the build machines and the updates for you.
