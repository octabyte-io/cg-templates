---
apps:
  forgejo:
    fit: "Covers the everyday GitLab work of a software team: repositories, pull requests with line-by-line reviews and approvals, issues, labels, milestones, project boards, a wiki, releases, a package registry and Forgejo Actions for automatic builds. It runs on a small server, but it has fewer built-in DevOps tools than GitLab, with no security scanning, epics or roadmaps, and its own makers list advanced CI and advanced project management as not there yet."
    import: yes
  gogs:
    fit: "Covers only the core of GitLab: private repositories, issues with labels and milestones, pull requests (GitLab's merge requests), protected branches and a wiki, in one small program for a small server. It has no CI/CD, package or container registry, boards or security scanning, so builds run in a separate tool such as Jenkins, and its migration brings a project's code and wiki but not its issues or merge requests."
    import: partly
  harness:
    fit: "Brings GitLab's code hosting and package registry together in one light app: repositories, pull requests (GitLab's merge requests) with approvals and code owners, protected branches, a check that blocks pushes containing passwords or keys, and registries for Docker images, Helm charts and npm, Maven, Python, NuGet and RPM packages. It has no issue tracker, wiki or project boards, and its build pipelines don't run in this Cloudgate setup, so builds stay in the CI service you already use, started by its webhooks. It imports whole GitLab groups with their code and history, but not issues or merge requests."
    import: partly
moving: |
  Use Forgejo's built-in migration with a GitLab access token. It copies each project's code and history, and can also bring its issues, merge requests (as pull requests), labels, milestones, releases and wiki. Move one project first and check it, then the rest, and update each developer's remote address. In these Cloudgate setups developers push and pull over HTTPS with a password or access token, not over SSH. Gogs can migrate or mirror a GitLab project's code, history and wiki by its clone address, but not its issues or merge requests. GitLab CI pipelines do not run as they are: rewrite each `.gitlab-ci.yml` as a Forgejo Actions workflow, which uses the GitHub Actions style, and connect a Forgejo Runner, a separate machine that does the builds. Gogs has no built-in builds, so connect a build server such as Jenkins through its webhooks. Harness Open Source imports a single project by its Git address or a whole GitLab group at once, with code and history but not issues or merge requests; its pipelines don't run in this setup, so keep your builds in your current CI service, push your container images and packages to its registries, and move issues to a separate tracker.
faq:
  - q: "Can Forgejo import projects from GitLab?"
    a: "Yes. Forgejo's migration copies a GitLab project's code and history with its issues, merge requests, labels, milestones, releases and wiki, using a GitLab access token. Gogs brings across only the code, history and wiki."
  - q: "Can Forgejo run my GitLab CI pipelines?"
    a: "Not directly. GitLab CI files are rewritten as Forgejo Actions workflows, which use the GitHub Actions style, and the builds run on a Forgejo Runner you connect."
  - q: "How much server does Forgejo need compared with GitLab?"
    a: "Much less. GitLab's own documentation, when we checked in November 2026, gave 16 GB of memory as the baseline for a single server and at least 8 GB where memory is tight. Forgejo publishes no minimum and runs on small servers, even a Raspberry Pi. Gogs's own guide gives 2 CPU cores and 512 MB of memory as the baseline for a team."
  - q: "Should I choose Forgejo, Gogs or Harness Open Source?"
    a: "Forgejo for most teams leaving GitLab, because it imports issues and merge requests and has automatic builds, a package registry and project boards. Choose Gogs only if you want the simplest, lightest Git server with issues, pull requests and wikis, and you run builds elsewhere or not at all. Choose Harness Open Source if you mainly used GitLab for code, reviews and its container and package registry, and plan work in a separate tracker, since it has no issues or wiki."
  - q: "Does GitLab have a free self-hosted edition?"
    a: "Yes. GitLab's Community Edition is free and open source, but it needs the same large server, and many planning and security features are only in the paid tiers. Forgejo is a lighter free option with every feature in one release and no paid edition."
---

GitLab is a DevOps platform built around Git: repositories with merge requests, issues and planning, CI/CD pipelines, a package and container registry, and security scanning, offered on GitLab.com or as a self-managed server.

Teams look for an alternative because of cost and weight. When we checked GitLab's pricing page in November 2026, the Free plan on GitLab.com allowed 5 users in a private group and 400 compute minutes a month, Premium cost $29 per user each month, and Ultimate was priced by quote. Running GitLab yourself avoids the seat price but needs a large server and regular upkeep. A self-hosted Forgejo covers code hosting, reviews and issues on a small server with no price per user, runs automatic builds on a separate build machine you connect, and it is run by a non-profit community with no paid edition. Gogs is lighter still, for teams that need only code, reviews, issues and wikis. Harness Open Source keeps code, reviews and a container and package registry together, like GitLab, but has no issues or planning tools.
