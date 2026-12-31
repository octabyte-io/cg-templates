---
app: gogs
vs: github
vsUrl: https://github.com
title: "Gogs vs GitHub: price, features, hosting"
description: "Gogs vs GitHub: Gogs is a free, open-source Git server light enough for a small machine; GitHub is a cloud service priced per user. Compare features and moving."
lede: "Gogs or GitHub comes down to a small private server against a large cloud service: Gogs is a free, open-source Git server you run yourself, light enough for a Raspberry Pi, while GitHub is a cloud service with paid plans per user, built-in Actions and a huge community. Gogs suits small teams that want private code, issues and pull requests on a modest server. GitHub suits open-source projects and teams that want builds, packages and a managed service."
checked: 2026-12
glance:
  - label: Price
    app: "Free and open source, with no paid edition and no user limit; you pay for the server"
    vs: "Free; Team $4 and Enterprise $21 per user a month"
  - label: Hosting
    app: "On your own server; no hosted service from the Gogs project"
    vs: "GitHub's cloud; Enterprise Server is the self-hosted option on the Enterprise plan"
  - label: Source code
    app: "Open source, MIT"
    vs: "Proprietary"
  - label: Code review
    app: "Issues, pull requests, protected branches and wikis"
    vs: "Pull requests; required reviewers and code owners on private repos from Team"
  - label: Automatic builds
    app: "None built in; webhooks start an outside tool such as Jenkins"
    vs: "GitHub Actions: 2,000 minutes a month on Free, 3,000 on Team, free for public repos"
  - label: Packages
    app: "No package registry; Git LFS for large files"
    vs: "GitHub Packages: 500 MB on Free, 2 GB on Team"
  - label: Import from GitHub
    app: "Migrates or mirrors a repository with its history and wiki; not issues or pull requests"
    vs: "Not needed"
  - label: Server size
    app: "2 CPU cores and 512 MB of memory as a baseline for a team"
    vs: "Nothing to run on GitHub's cloud"
chooseApp:
  - "You want no price per user: Gogs has no paid edition and no user limit."
  - "You want your code on your own server, for client confidentiality or control."
  - "You want the basics, repositories, issues, pull requests and wikis, on a very small server."
  - "You run your builds elsewhere, such as Jenkins, and only need Git hosting with webhooks."
chooseVs:
  - "You want built-in builds and a package registry: GitHub Actions and GitHub Packages have no Gogs equivalent."
  - "Your project is open source and you want GitHub's community, forks and outside contributors."
  - "You want a managed service with nothing to run: no server, no updates, no backups."
  - "You rely on Copilot, Codespaces, the GitHub Marketplace or GitHub Mobile."
  - "You want more than Gogs offers but still self-hosted: Gitea, which began as a fork of Gogs, adds Actions and packages."
moving: "Gogs migrates a repository from another code host by its address, with its full history and its wiki, and can keep it as a mirror that updates from GitHub. For a private GitHub repository, use a GitHub access token as the password. Gogs's migration lists the repository and wiki, so plan to carry issues and pull requests over by hand, or close them on GitHub before you move. Migrate each project, then have each developer change their Git remote to the new address; in this Cloudgate setup they push and pull over HTTPS, not SSH. GitHub Actions workflows do not run in Gogs: connect a build tool such as Jenkins through a webhook. Stars, Marketplace apps, Codespaces and Copilot do not carry over."
faq:
  - q: Is Gogs better than GitHub?
    a: "Gogs is better than GitHub for small teams that want private repositories, issues and pull requests on a small server of their own with no per-user fee. GitHub is better for teams that want built-in builds and packages, an open-source community and a managed service."
  - q: Is Gogs free?
    a: "Yes. Gogs is free and open source under the MIT licence, with no paid edition and no user limit, while GitHub's Team plan costs $4 per user a month. To run Gogs you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does GitHub cost compared with Gogs?
    a: "As of December 2026, GitHub's pricing page lists Free at $0, Team at $4 per user a month and Enterprise at $21 per user a month. Gogs has no licence fee at any team size; you pay only for the server, and its README puts the baseline for a team at 2 CPU cores and 512 MB of memory."
  - q: Can I import my GitHub repositories into Gogs?
    a: "Yes. Gogs migrates or mirrors a GitHub repository with its full history and wiki; for a private repository, use a GitHub access token. Issues and pull requests do not come across, so plan to move those by hand."
  - q: Does Gogs have something like GitHub Actions?
    a: "No. Gogs has no built-in build system, unlike GitHub with GitHub Actions. Gogs sends webhooks, so an outside tool such as Jenkins can build and test your code on each push."
  - q: What is the difference between Gogs and Gitea?
    a: "Gitea started as a fork of Gogs and has since changed almost all of its code. Gitea adds Actions in the GitHub format and a package registry, while Gogs stays smaller and simpler. Both are free and open source under the MIT licence and self-hosted, unlike GitHub, which is a cloud service."
sources:
  - title: GitHub pricing
    url: https://github.com/pricing
  - title: GitHub's plans
    url: https://docs.github.com/en/get-started/learning-about-github/githubs-plans
  - title: Gogs README (v0.14.4)
    url: https://github.com/gogs/gogs/blob/v0.14.4/README.md
  - title: Gogs licence (v0.14.4)
    url: https://github.com/gogs/gogs/blob/v0.14.4/LICENSE
  - title: Gogs website
    url: https://gogs.io/
  - title: Gitea documentation
    url: https://docs.gitea.com/
  - title: Forgejo FAQ
    url: https://forgejo.org/faq/
---

### Gogs and GitHub pricing

As of December 2026, GitHub's pricing page lists three plans, in US dollars:

- **Free**: $0, with 2,000 Actions minutes a month and 500 MB of package storage.
- **Team**: $4 per user a month, with 3,000 Actions minutes and 2 GB of storage.
- **Enterprise**: $21 per user a month, with 50,000 Actions minutes, 50 GB of storage and GitHub Enterprise Server for self-hosting.

Actions minutes and package storage are free for public repositories on every plan. Codespaces is extra, from $0.18 an hour of compute.

Gogs has no licence fee, no paid edition and no user limit. Your only cost is the server. Its README says a Raspberry Pi or a $5 cloud server is enough to get started, with 2 CPU cores and 512 MB of memory as the baseline for a team.

### Hosting and privacy

GitHub runs on GitHub's cloud; its self-hosted product, GitHub Enterprise Server, comes only with the Enterprise plan.

Gogs runs on a server you choose, so your code never leaves it. You look after the server, its updates and its backups. On Cloudgate, Gogs runs with its database on a small server.

### Code, issues and pull requests

Both cover the core of everyday work: repositories with full history, issues, pull requests, protected branches, wikis, organisations and webhooks. Gogs adds Git LFS for large files, deploy keys, a web editor for files and wiki pages, and rendering of Jupyter notebooks and PDFs. People can sign in with LDAP, SMTP, GitHub.com or GitHub Enterprise, with two-factor sign-in.

On GitHub Free, repository rules, code owners, required reviewers and wikis work only on public repositories; the Team plan adds them for private ones.

### What GitHub has that Gogs lacks

- **Builds.** GitHub Actions runs your tests and deployments. Gogs has none built in; it triggers outside tools such as [Jenkins](../../templates/jenkins/) through webhooks.
- **Packages.** GitHub Packages hosts npm, container and other packages. Gogs has no package registry.
- **Community.** Most open-source projects live on GitHub, with forks and outside contributors.
- **Copilot, Codespaces and the Marketplace.** AI coding help, cloud development machines and ready-made apps.
- **Phone apps.** GitHub Mobile for iPhone and Android. Gogs has no app; it works in a phone's browser.

### Gogs, Gitea and Forgejo

[Gitea](../../templates/gitea/) began as a fork of Gogs, and [Forgejo](../../templates/forgejo/) is a fork of Gitea. Both add builds in the GitHub Actions format and a package registry, so they sit closer to GitHub. Gogs stays smaller and simpler, which suits a team that only needs Git hosting on a light server.
