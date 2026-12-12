---
apps:
  gitea:
    fit: "A fast, light home for your Git repositories, with pull requests, reviews, issues, a wiki, releases and Actions for builds. It suits teams that want their code on their own server rather than in Atlassian's cloud."
    import: partly
  forgejo:
    fit: "Hosts your Git repositories with pull requests, reviews, issues, project boards, a wiki, releases and Forgejo Actions for builds, run by a non-profit community with no paid edition. It is the one to choose if you are leaving Bitbucket Data Center, because its migration brings your pull requests across too; like Gitea it has no Jira integration."
    import: partly
  gogs:
    fit: "A very light home for private Git repositories, with pull requests, protected branches, issues and a wiki, on a small server with no fee per user. It has nothing like Bitbucket Pipelines, no Jira integration and no project boards; builds run in a separate tool such as Jenkins, through webhooks."
    import: partly
  harness:
    fit: "Hosts your Git repositories with pull-request reviews, approvals, code owners and protected branches, plus private registries for Docker images, Helm charts and npm, Maven, Python, NuGet and RPM packages, in one light app. It has no issue tracker, wiki or project boards, and its build pipelines don't run in this Cloudgate setup, so builds stay in the CI service you already use, started by its webhooks. It has no Jira integration, and it imports whole Bitbucket Server projects with their code and history, but not pull requests."
    import: partly
  gerrit:
    fit: "A review-first Git server: each commit is a change that waits for line-by-line review, votes and the approvals your submit rules require before it merges, with per-branch permissions and a view of whose turn it is. It has no Pipelines, issues or boards and no built-in Jira integration, so builds run on a separate server such as Jenkins, and planning stays in Jira."
    import: partly
moving: |
  Gitea's and Forgejo's migration can copy any Git repository by its clone address, with its full history, branches and tags; use an app password from Bitbucket for private repositories. Gogs can migrate or mirror a repository the same way, with its code and history. From Bitbucket Cloud, pull requests and Jira links do not carry over. If you run Bitbucket Data Center, Forgejo's Bitbucket Data Center migration copies the code with its pull requests. Pipelines need rewriting as Gitea Actions or Forgejo Actions workflows, which use the GitHub Actions format; Gogs has no built-in builds, so connect a build server such as Jenkins through its webhooks. Harness Open Source imports a repository by its clone address, or a whole Bitbucket Server project at once, with code and history; its pipelines don't run in this setup, so keep builds in your current CI service. With the Forgejo, Gogs and Harness Open Source templates developers push and pull over HTTPS rather than SSH. Gerrit takes your repositories as they are: create each project in Gerrit and push the existing history to it with ordinary Git over HTTPS, then have developers push new work for review to `refs/for/<branch>` instead of opening a pull request. Pull requests and issues stay behind, so keep issues in a separate tracker and connect your build server to Gerrit through webhooks or its REST API.
faq:
  - q: "Do Gitea, Forgejo, Gogs, Harness Open Source and Gerrit work with Jira?"
    a: "Not as closely as Bitbucket. You can link to Jira issues from commits and pull requests, but none of them has a built-in Jira integration. Gitea and Forgejo have their own issues and project boards, Gogs has issues with labels and milestones, and Harness Open Source and Gerrit have no issues, so teams on Jira keep planning there."
  - q: "Can Gitea, Forgejo, Gogs or Harness Open Source run our Bitbucket Pipelines?"
    a: "Not directly. Bitbucket Pipelines are rewritten as Gitea Actions or Forgejo Actions workflows, which use the GitHub Actions format and run on a runner you connect. Gogs has no built-in builds; it sends webhooks to a separate build server such as Jenkins. Harness Open Source's pipelines don't run in this Cloudgate setup, so it also starts builds elsewhere through webhooks."
  - q: "Can I move my Bitbucket repositories to Gitea, Forgejo, Gogs or Harness Open Source?"
    a: "Yes, with their full history. Gitea's, Forgejo's and Gogs's migration copies any Git repository by its clone address, including branches and tags; for private Bitbucket repositories, use a Bitbucket app password. Bitbucket pull requests and Jira links do not carry over, except that Forgejo brings pull requests across from Bitbucket Data Center. Harness Open Source can also import a whole Bitbucket Server project at once."
---

Bitbucket is Atlassian's Git hosting service, popular with teams that use Jira, with pull requests, Pipelines for builds and deployments, and close links to Atlassian's tools.

Teams look for an alternative because the free plan covers only up to 5 users, paid plans are charged per user, and Atlassian ended Bitbucket Server in February 2024, leaving the costlier Data Center edition as the only self-hosted option. A self-hosted Gitea keeps your code on your own server with no price per user. Forgejo, a community-run fork of Gitea, does the same and can also bring pull requests across from Bitbucket Data Center. Gogs is the lightest of these, for teams that need only code, pull requests and issues. Harness Open Source adds private registries for Docker images and packages to code hosting and reviews, for teams that keep planning in Jira, and Gerrit is for teams that want every commit reviewed and approved before it merges.
