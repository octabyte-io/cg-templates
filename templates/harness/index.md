---
tagline: Self-hosted Git hosting, code review and package registry in one.
category: developer-tools
alternativeTo: [github, gitlab, bitbucket, jfrog-artifactory]
ease: easy
easeNote: Sign up first to become the admin, then turn off open sign-up on the Variables tab once your team has joined.
license: Apache-2.0
goodFor: Small software teams that want code, reviews and a package registry together
features:
  - title: Keep code in one place
    text: Private and public repositories with branches, tags, full history, blame and editing in the browser.
  - title: Review changes together
    text: Pull requests with side-by-side changes, line comments, approvals and squash, rebase or merge.
  - title: Protect important branches
    text: Rules that require reviews before a merge, code owners for each folder, and a check that blocks pushes containing passwords or keys.
  - title: Host your own packages
    text: Private registries for Docker images, Helm charts and npm, Maven, Python, NuGet and RPM packages, next to the code that makes them.
  - title: Cache public packages
    text: A registry can keep copies of packages pulled from Docker Hub, npm or PyPI, so builds don't depend on those sites being up.
  - title: Organise people by project
    text: Group repositories into projects and give each person an Owner, Contributor, Executor or Reader role.
  - title: Bring your repositories across
    text: Import a repository from any Git address, or a whole GitHub organisation, GitLab group or Bitbucket Server project.
  - title: Connect other tools
    text: Webhooks, personal access tokens and a REST API let other systems react to pushes and pull requests.
switching:
  gain:
    - No price per user and no paid tier inside the app
    - Code reviews and a private package registry on one server, with one sign-in
    - Your code and packages never leave your server
    - Light enough for a small server
  different:
    - No issue tracker, wiki or project boards; pair it with a separate tracker
    - Build pipelines and Gitspaces don't run in this setup, so you keep your current CI service
    - Imports bring code and history, not issues or pull requests
    - Developers push and pull over HTTPS; this setup does not offer Git over SSH
faq:
  - q: Is Harness Open Source free?
    a: Yes. Harness Open Source is free, open-source software under the Apache-2.0 licence, with no paid tier inside the app, and you pay only for your server. Harness Inc. sells a separate commercial platform; this page covers only the free open-source app.
  - q: What is the difference between Gitness and Harness Open Source?
    a: They are the same app. Gitness was renamed Harness Open Source with its 3.x releases, and its settings still carry the Gitness name. It comes from the same company as the Drone CI project.
  - q: Is Harness Open Source a good alternative to GitHub or GitLab?
    a: Yes, for code hosting, pull-request reviews and a private package registry on your own server with no per-user fee. It has no issue tracker, wiki or project boards, so teams that plan work in GitHub Issues or GitLab need a separate tracker; Gitea or Forgejo include those.
  - q: Can I run build pipelines or Gitspaces with this template?
    a: No. Pipelines and Gitspaces start their own containers through the server's Docker, which would give the app control of the whole server, so this template leaves that access out. Code hosting, reviews, webhooks and the package registry all work, and webhooks can start builds in the CI service you already use.
  - q: Can we move our repositories from GitHub, GitLab or Bitbucket to Harness Open Source?
    a: Yes, the code and its history. You can import one repository from any Git address, or a whole GitHub organisation, GitLab group or Bitbucket Server project at once. Issues and pull requests do not come across.
  - q: How do I sign in to Harness Open Source the first time?
    a: "There is no default login. Open your Harness address, choose Sign Up and create your account; the first account becomes the admin. Anyone who can reach the address can sign up until you set USER_SIGNUP_ENABLED to false on the stack's [Variables tab](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file) and redeploy, so do that once your team has joined."
  - q: How do I back up self-hosted Harness Open Source?
    a: "Back up its one data volume (harness-data), which holds the database, every repository and every registry package, and keep a copy of the stack's Variables, because the generated encryption key is needed to read saved secrets. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies the volume to S3-compatible storage on a schedule, and Restore puts it back."
screenshots:
  - src: screenshots/repository.webp
    alt: "A Harness Open Source repository named storefront in the maple-bakery project, with its file list, the rendered README for Maple Street Bakery, counts of commits, branches, tags and one open pull request, and a side menu with Files, Commits, Branches, Pull Requests, Webhooks and Artifact Registries"
    caption: "A repository: files, history and the README, with pull requests and the package registry in the side menu."
  - src: screenshots/pull-request-diff.webp
    alt: "Pull request number 1, Add autumn seasonal items to the menu, on its Changes tab: a side-by-side view of four added lines in src/menu.js, with the Approve button and the Conversation, Commits, Changes and Checks tabs"
    caption: "Code review: read each change side by side, comment on it and approve."
  - src: screenshots/artifact-registry.webp
    alt: "A Docker registry named bakery-images listing two container images, storefront at version 1.4.0 and order-api at version 2.1.0, with a Set Up Client button and Artifacts and Configuration tabs"
    caption: "A private Docker registry, with the steps to connect your tools one click away."
---

Harness Open Source, formerly called Gitness, is a free, open-source, self-hosted Git server that gives your team code hosting, pull-request reviews and a private package registry on your own server, in place of GitHub, GitLab or Bitbucket plus a paid registry such as JFrog Artifactory. It is published under the Apache-2.0 licence by Harness Inc., with no per-user fee.

It suits small software companies and agencies that want their code and the packages built from it in one place. A team building an online ordering system for a bakery, for example, can keep the code in a private repository, review every change in a pull request before it goes in, and store each release's Docker image in the registry next to it.

Harness Open Source works with the Git tools and editors developers already use, and its registry works with Docker, Helm, npm, Maven, pip and NuGet. It has no issue tracker or wiki. In this setup its build pipelines and Gitspaces don't run, so keep your current CI service and let a webhook start it.

Cloudgate installs Harness Open Source on a server Cloudgate provides or one you connect, and gives it a secure web address. Sign up first to become the admin, then close sign-up. A small server is enough for most small teams.
