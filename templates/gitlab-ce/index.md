---
tagline: Code, reviews, issues and build pipelines in one app you host.
category: developer-tools
alternativeTo: [github, bitbucket]
ease: some-setup
easeNote: Sign in as root, create a group for your team and decide who can sign up; automatic builds also need a GitLab Runner, which you install separately.
license: MIT
goodFor: Software teams that want code, reviews, issues and builds in one app and have a server with at least 8 GB of memory
features:
  - title: Keep code in one place
    text: Host private and public Git projects in groups, and edit files in the browser when you need a quick change.
  - title: Review changes together
    text: Open a merge request, GitLab's name for a pull request, then comment on single lines and suggest changes before the code goes in.
  - title: Track work
    text: Plan bugs and features with issues, labels, milestones, time tracking and boards, and write things down in a wiki.
  - title: Run automatic builds
    text: Test, build and release your code on every change with GitLab CI/CD, once you connect a GitLab Runner to do the work.
  - title: Share packages
    text: Publish npm, Maven, NuGet, Python and Helm packages next to the code that makes them.
  - title: Protect important branches
    text: Decide which roles can push or merge to the branches you release from.
  - title: Sign in your way
    text: Turn on two-step sign-in, or connect LDAP, SAML or OpenID Connect so people use their company account.
  - title: Work with Jira
    text: Link commits and merge requests to Jira issues, and move an issue forward when the code is merged.
switching:
  gain:
    - No price per user, however big the team gets
    - Your code, issues and reviews stay on your server
    - Code, planning, packages and build pipelines in one app
    - Builds run on your own machines, with no monthly minutes to buy
  different:
    - It needs a large server, with at least 8 GB of memory
    - GitHub Actions and Bitbucket Pipelines files must be rewritten for GitLab CI/CD
    - Approvals are optional and cannot block a merge; required approvals are in GitLab's paid plans
    - Developers push and pull over HTTPS; this setup does not offer Git over SSH
faq:
  - q: Is self-hosted GitLab free?
    a: Yes. GitLab Community Edition is free, open-source software under the MIT licence, and you pay only for hosting. The user and build-minute limits of GitLab's Free plan apply to GitLab.com, not to a GitLab you run yourself.
  - q: What is the difference between GitLab CE and paid GitLab?
    a: GitLab CE has the features of GitLab's Free tier, including Git hosting, merge requests, issues and CI/CD. Required approvals, code owners, epics, roadmaps and security dashboards belong to the paid Premium and Ultimate plans. To buy one later, you first convert CE to GitLab's Enterprise Edition.
  - q: Is GitLab CE a good alternative to GitHub?
    a: Yes, if you want code, issues, packages and build pipelines in one app on your own server and can give it at least 8 GB of memory. It has none of GitHub's public community or Actions marketplace. For a small server, [Gitea](/templates/gitea/) or [Forgejo](/templates/forgejo/) is a lighter choice.
  - q: Can I import projects from GitHub or Bitbucket into GitLab CE?
    a: "Yes. From GitHub, GitLab imports code, branches, issues, pull requests with their comments, labels, milestones, releases and the wiki. From Bitbucket Cloud it brings code and pull requests, but not issues or the wiki, and an admin must connect Bitbucket first. Build files do not convert, so you rewrite them for GitLab CI/CD."
  - q: How do I sign in to GitLab CE the first time?
    a: "Sign in with the username root and the password Cloudgate generated, which is the GITLAB_ROOT_PASSWORD value on the stack's [Variables tab](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file). That value is used only for the first install, so change the password inside GitLab later. Anyone can ask for an account at first, but each one waits for your approval; you can turn sign-up off in GitLab's admin settings."
  - q: What server size do I need for GitLab CE?
    a: Plan for at least 4 processor cores and 8 GB of memory, which suits a small team. GitLab's own baseline for one server is 8 cores and 16 GB, plus 40 GB of disk for the app and more for your code. Builds use extra memory and processor time wherever you install GitLab Runner.
  - q: How do I back up self-hosted GitLab?
    a: "Back up GitLab's gitlab-data volume, which holds your code, issues and database, together with its gitlab-config volume, which holds the keys that decrypt that data; gitlab-logs holds only logs. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/new-merge-request.webp
    alt: "GitLab's New merge request form, from the branch ping-pong-table-removal into master, with a title, a description, menus for assignee, reviewer, milestone and labels, and options to delete the source branch and squash commits"
    caption: "Opening a merge request: describe the change and pick who reviews it."
    credit: { text: "GitLab docs · CC BY-SA 4.0", url: "https://gitlab.com/gitlab-org/gitlab-foss/-/blob/v19.7.0/doc/tutorials/edit_file_using_web_editor/img/merge_request_v18_9.png" }
  - src: screenshots/pipeline.webp
    alt: "A GitLab CI/CD pipeline with three connected stages, build, test and deploy, and a green check mark on each of its four jobs"
    caption: "A pipeline that builds, tests and deploys the code, step by step."
    credit: { text: "GitLab docs · CC BY-SA 4.0", url: "https://gitlab.com/gitlab-org/gitlab-foss/-/blob/v19.7.0/doc/ci/quick_start/img/pipeline_graph_v18_11.png" }
---

GitLab CE (Community Edition) is the free, open-source, self-hosted version of GitLab that gives your team Git code hosting, code reviews, issue tracking and build pipelines in one app, in place of GitHub or Bitbucket. It has the features of GitLab's Free tier, without the paid Premium and Ultimate extras.

It suits software teams that want planning, code and builds side by side on a server they control. A company that makes booking software, for example, can log a bug as an issue, fix it in a merge request, have a colleague review it, and let a pipeline test the result before it goes live.

GitLab works with the Git tools developers already use, has an extension for Visual Studio Code and links to Jira issues. Pipelines need a GitLab Runner, a separate program you install yourself. This setup does not include GitLab's container registry or GitLab Pages.

Cloudgate installs GitLab CE on a server Cloudgate provides or one you connect, and gives it a secure web address. Choose a server with at least 8 GB of memory, and allow several minutes for the first start. Then sign in as root with the generated password and create a group for your team. Add your email settings if you want GitLab to send invitations, notifications and password resets.
