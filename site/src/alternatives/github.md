---
apps:
  gitea:
    fit: "Covers everyday GitHub work on your own server: repositories, pull requests with reviews, issues, labels, milestones, a wiki, releases, a package registry and Actions for automatic builds in the GitHub Actions format. It is light enough for a small server."
    import: yes
  forgejo:
    fit: "Does the same everyday GitHub work as Gitea, which it was forked from: repositories, pull requests with reviews, issues, project boards, a wiki, releases, a package registry and Forgejo Actions in the GitHub Actions style. It is run by a non-profit community under the GPL licence with no paid edition; it has fewer third-party integrations than GitHub, and in this setup developers connect over HTTPS rather than SSH."
    import: yes
  gogs:
    fit: "The lightest option: private repositories, issues with labels and milestones, pull requests, protected branches and a wiki, in one small program that runs happily on a small server. It has no built-in automatic builds, package registry or project boards, so builds run in a separate tool such as Jenkins, and its migration brings code and wikis across but not issues or pull requests."
    import: partly
  harness:
    fit: "Puts code hosting, pull-request reviews with approvals and code owners, protected branches, a check that blocks pushes containing passwords or keys, and private registries for Docker images, Helm charts and npm, Maven, Python, NuGet and RPM packages in one light app, from the makers of Drone CI. It has no issue tracker, wiki or project boards, and its build pipelines don't run in this Cloudgate setup, so builds stay in the CI service you already use, started by its webhooks. It imports a whole GitHub organisation's code and history, but not issues or pull requests."
    import: partly
  gerrit:
    fit: "Replaces GitHub's pull requests with a stricter review gate: each commit is a change that waits for line-by-line review, votes and the approvals your submit rules require, and the author uploads new versions of it until it is accepted. Used by Android, Chromium and Qt, it has per-branch permissions and shows whose turn it is on each change, but it has no issues, wiki, Actions or package registry, and the one-commit-per-change workflow takes some learning."
    import: partly
moving: |
  Gitea and Forgejo both have a built-in GitHub migration that takes a GitHub access token. It copies each repository's code and history, and can also bring its issues, pull requests, labels, milestones, releases and wiki. Gogs can migrate or mirror a GitHub repository with its code, history and wiki, but not its issues or pull requests. Then update each developer's remote address; with the Forgejo and Gogs templates they push and pull over HTTPS with a password or access token. Existing GitHub Actions workflows usually run in Gitea Actions or Forgejo Actions with few changes, once you connect a runner, a separate machine that does the builds. Gogs has no built-in builds, so connect a build server such as Jenkins through its webhooks. Harness Open Source imports one repository by its Git address or a whole GitHub organisation at once, with code and history but not issues or pull requests; its pipelines don't run in this setup, so keep your builds in your current CI service, and move issues to a separate tracker. Gerrit takes your repositories as they are: create each project in Gerrit and push the existing history to it with ordinary Git over HTTPS, then have developers push new work for review to `refs/for/<branch>` instead of opening a pull request. Pull requests and issues stay behind, so keep issues in a separate tracker and connect your build server to Gerrit through webhooks or its REST API.
faq:
  - q: "Do GitHub Actions workflows work in Gitea or Forgejo?"
    a: "Mostly. Gitea Actions and Forgejo Actions use the GitHub Actions workflow format and many of the same actions, though some workflows need small edits; each needs a runner, a machine that does the builds, connected to it."
  - q: "Should I choose Gitea, Forgejo, Gogs, Harness Open Source or Gerrit?"
    a: "Gitea or Forgejo for most teams, because both cover everyday GitHub work with built-in builds and a package registry. Choose Gitea for the longer-established project, with a company behind it that sells support, and Forgejo for a project run by a non-profit community, under the GPL licence, with no paid edition. Choose Gogs only if you want the simplest, lightest Git server with issues, pull requests and wikis and nothing more. Choose Harness Open Source if you want code reviews and a private registry for Docker images and npm, Maven or Python packages in one app, and you plan work in a separate tracker, since it has no issues or wiki. Choose Gerrit if every commit must be reviewed and approved before it merges, and you keep issues and builds in other tools."
  - q: "Can we keep using GitHub for open-source projects?"
    a: "Yes. Many teams keep public projects on GitHub for its community and host private code on Gitea; Gitea can also mirror repositories."
  - q: "Does GitHub have a self-hosted edition?"
    a: "Yes. GitHub Enterprise Server is GitHub's self-hosted version, a virtual appliance you run on your own hardware or cloud and upgrade and back up yourself. Gitea and Forgejo are free, lighter options that run well on a small server."
---

GitHub, owned by Microsoft, is the largest home for code: Git repositories, pull requests, issues, Actions for builds, packages and a huge open-source community.

Teams look for an alternative when they want private code on their own server, for client confidentiality, compliance or simple control. Paid GitHub plans are charged per user, and private repositories get a monthly allowance of Actions minutes and package storage. A self-hosted Gitea keeps your code on your own server, with no price per user and build machines you run yourself. Forgejo, a community fork of Gitea run by a non-profit, does the same with no paid edition, and Gogs covers the basics of code, issues and pull requests on the smallest server. Harness Open Source pairs code hosting and reviews with private package registries, but has no issues or wiki, and Gerrit is for teams that want every commit reviewed and approved before it merges.
