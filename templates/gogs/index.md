---
tagline: Simple, private Git hosting that runs happily on a small server.
category: developer-tools
alternativeTo: [github, bitbucket, gitlab]
ease: easy
easeNote: Register the first account, which becomes the admin, then turn off open sign-up once your team has joined.
license: MIT
goodFor: Small teams that want light, private Git hosting with the basics
features:
  - title: Keep your code private
    text: Host as many repositories as you like for your people and organisations, with the full history of every change.
  - title: Track work in issues
    text: Report bugs and plan tasks in issues, with labels, milestones and assignees.
  - title: Review changes before they land
    text: Open pull requests, discuss them and merge from the browser, with protected branches for important code.
  - title: Write a wiki for each project
    text: Keep notes and how-tos next to the code, and edit files and wiki pages in the browser.
  - title: Bring repositories across
    text: Migrate or mirror repositories, with their wiki, from other Git hosts.
  - title: Connect your other tools
    text: Webhooks tell Slack, Discord or a build server such as Jenkins when code changes.
  - title: Sign in safely
    text: Use two-step sign-in, or sign in through LDAP or GitHub.
switching:
  gain:
    - No fee per user, however many repositories you keep
    - Your code stays on your own server
    - Very light; a small server runs it for a whole team
  different:
    - No built-in build pipelines or package registry, as GitHub and GitLab have
    - Issues and pull requests stay behind when you mirror a repository
    - In this setup you push and pull over HTTPS, not SSH
faq:
  - q: Is Gogs free?
    a: Yes, Gogs is free and open source under the MIT licence, with no paid edition and no fee per user or repository. You pay only for your server.
  - q: Is Gogs a good alternative to GitHub?
    a: Yes, for private code hosting with issues, pull requests and wikis. Gogs has no built-in build pipelines, package registry or apps marketplace, so it suits teams that want the basics on a small server rather than everything GitHub offers.
  - q: Should I choose Gogs or Gitea?
    a: Choose Gogs if you want the simplest, lightest Git server with the basics. Choose Gitea, or Forgejo, if you want built-in build pipelines and a package registry, which Gogs does not have. All three are free and look alike to your developers.
  - q: How do I sign in to self-hosted Gogs the first time?
    a: There is no default password. Open the app's address, choose Register and create an account; the first account registered becomes the admin. Then set the Turn off open sign-up variable to true and redeploy, so only the admin can add people.
  - q: Can I move my repositories from GitHub to Gogs?
    a: Yes, Gogs can migrate or mirror a repository, with its wiki, from GitHub or another Git host using the repository's address. Issues and pull requests do not come across.
  - q: What server size do I need for Gogs?
    a: A small one. Gogs says a Raspberry Pi is enough to get started and 2 CPU cores with 512 MB of memory is a baseline for a team. Its database runs alongside it on the same server.
  - q: How do I back up self-hosted Gogs?
    a: "Back up both of its volumes from the same moment: the data volume (gogs-data), which holds your repositories, uploads and avatars, and the PostgreSQL volume (gogs-db-data), which holds users, issues and pull requests. Keep a copy of the SECRET_KEY and DB_PASSWORD variables too. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/repository.webp
    alt: "A Gogs repository page for a bakery's online-orders project, with Files, Issues, Pull Requests and Wiki tabs, 3 commits and 2 branches, a list of folders and files with their last commit messages, the HTTPS clone address and the README below"
    caption: "A repository: files, recent changes and the README on one page."
  - src: screenshots/pull-request.webp
    alt: "A Gogs pull request titled Add a 16:30 collection slot on Saturdays, open and ready to merge automatically, with a comment, a Merge Pull Request button and labels, milestone and assignee on the side"
    caption: "Review and merge a change from the browser."
  - src: screenshots/issues.webp
    alt: "The Gogs issues list with four open issues for an order form, such as Delivery slots should hide when the van is full and Add gluten-free label to the order form, with label, milestone and assignee filters"
    caption: "Issues track bugs and tasks for each project."
---

Self-hosted Gogs is a free, open-source Git server, a light alternative to GitHub for keeping your team's code private on your own server. It gives each project a repository with its full history, plus issues, pull requests and a wiki, in a web interface your developers will find familiar.

Gogs is one small program, so it runs well on modest hardware. A web agency, for example, could keep every client website's code in Gogs, track bugs in issues, and review each change in a pull request before it goes live, with no fee per developer.

It works with any Git client and editor, and webhooks can tell Slack, Discord or a build server such as Jenkins when code changes. It can migrate or mirror repositories from GitHub and other Git hosts. Gogs keeps to the basics: if you need built-in build pipelines or a package registry, Gitea or Forgejo add them.

Cloudgate installs Gogs on a server Cloudgate provides or one you connect, with the PostgreSQL database it needs, and gives it a secure web address. Register the first account, which becomes the admin, then turn off open sign-up.
