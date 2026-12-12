---
tagline: "Self-hosted code review: approve every Git change before it merges."
category: developer-tools
alternativeTo: [github, gitlab, bitbucket]
ease: some-setup
easeNote: You sign in as admin with the password Cloudgate shows, then add each developer with a password on the user directory page.
license: Apache-2.0
goodFor: Software teams that want every change reviewed and approved before it is merged
features:
  - title: Review every change before it lands
    text: Each commit waits in Gerrit as a change and goes into the code only once it is approved and submitted.
  - title: Comment on any line
    text: Reviewers read the old and new code side by side and leave comments that stay open until they are resolved.
  - title: Vote and set the rules
    text: Reviewers vote on each change, and submit rules decide which approvals and checks a change needs before it can merge.
  - title: Improve a change in place
    text: The author uploads a new version of the same change, and reviewers compare it with the earlier one.
  - title: See whose turn it is
    text: Gerrit tracks who needs to act on each change next, so nobody waits on a review that was forgotten.
  - title: Control who does what
    text: Give groups their own rights per project and branch, such as who can read, push, vote or merge.
  - title: Connect your build server
    text: Test results show on each change, and webhooks and an API connect Jenkins or another build tool.
  - title: Group related changes
    text: Put changes across several repositories under one topic and merge them together.
switching:
  gain:
    - A strict review gate on every commit, not only on whole branches
    - No price per user and no paid edition
    - Your code and every review stay on your own server
    - Detailed permissions per project and branch
  different:
    - It is a review tool and Git server only, with no issues, wiki or built-in builds
    - Developers push each commit for review, a different habit from pull requests
    - Developers push and pull over HTTPS; this setup does not offer Git over SSH
    - Issues and pull requests do not move across, only your code and its history
faq:
  - q: Is Gerrit Code Review free?
    a: Yes. Gerrit is free, open-source software under the Apache 2.0 licence, with no paid edition and no fee per user. You pay only for your server.
  - q: What is the difference between Gerrit and GitHub pull requests?
    a: Gerrit reviews each commit on its own as a change, with votes and rules that must pass before it can merge, while GitHub reviews a whole branch as a pull request. Gerrit is only a code review tool and Git server, so it has no issue tracker, wiki or built-in builds like GitHub's.
  - q: How do I sign in to Gerrit the first time and add my team?
    a: Sign in at your Gerrit address with the username admin and the password Cloudgate shows; that account becomes Gerrit's administrator. Add each developer with a username and password on the user directory page, the template's second address, then they sign in to Gerrit with those details.
  - q: Can my developers use Git over SSH with this Gerrit?
    a: No. In this setup developers clone and push over HTTPS with their Gerrit username and password. Any Git tool works this way, including the git command line and code editors.
  - q: Can we move our repositories from GitHub, GitLab or Bitbucket to Gerrit?
    a: Partly. Create a project in Gerrit and push your existing repository to it with ordinary Git, which brings all your code and history. Issues and pull requests stay behind, because Gerrit has no importer for them.
  - q: What server size does Gerrit need?
    a: A server with 2 GB of memory suits a small team. Gerrit used about 475 MB right after its first start; larger teams and repositories need more.
  - q: How do I back up self-hosted Gerrit?
    a: "Back up Gerrit's repositories volume (gerrit-git), which holds your code and every review, its settings volume (gerrit-etc), and the user directory's volume (gerrit-ldap-data); the other Gerrit volumes hold indexes and caches. Keep a copy of the ADMIN_PASSWORD, LLDAP_JWT_SECRET and LLDAP_KEY_SEED variables. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back."
screenshots:
  - src: screenshots/change-screen.webp
    alt: "A Gerrit change page with the owner, reviewers and branch, submit requirements showing a Code-Review +1, a Code-Style +1 and a failed Verified vote, the commit message, related changes, the changed file with two unresolved comments and a log of uploads, added reviewers and votes"
    caption: "A change under review: who reviews it, which rules it still needs to meet, and its history."
    credit: { text: "Gerrit Code Review documentation · Apache-2.0", url: "https://github.com/GerritCodeReview/gerrit/blob/v3.15.0/Documentation/images/user-review-ui-change-screen.png" }
  - src: screenshots/side-by-side-diff.webp
    alt: "Gerrit's side-by-side diff of a stylesheet with the old code on the left and the new code on the right, changed lines highlighted, an unresolved reviewer comment from an earlier version, and a draft comment on one line with Suggest fix, Cancel and Save buttons"
    caption: "Old and new code side by side, with comments on single lines."
    credit: { text: "Gerrit Code Review documentation · Apache-2.0", url: "https://github.com/GerritCodeReview/gerrit/blob/v3.15.0/Documentation/images/user-review-ui-side-by-side-diff-screen.png" }
  - src: screenshots/checks.webp
    alt: "The Checks tab of a Gerrit change marked Merge Conflict, listing completed, running and runnable test runs with Rerun buttons, and their results grouped into errors, warnings, information and successes"
    caption: "Test and build results on the change itself, ready to rerun."
    credit: { text: "Gerrit Code Review documentation · Apache-2.0", url: "https://github.com/GerritCodeReview/gerrit/blob/v3.15.0/Documentation/images/user-checks-overview.png" }
---

Self-hosted Gerrit Code Review is a free, open-source code review tool and Git server that makes sure every change to your code is read, discussed and approved before it is merged, in place of pull-request reviews on GitHub, GitLab or Bitbucket. Large open-source projects such as Android, Chromium and Qt run their reviews on Gerrit.

Each commit a developer uploads becomes a change. Reviewers comment on single lines, vote on it, and the change merges only when your rules are met, such as one approval and a passing build. If something needs fixing, the author uploads a new version of the same change and the review continues. A small software agency, for example, could require a senior developer's approval and a green test run on every change to a client's app, so nothing reaches the live site unchecked.

Gerrit works with the Git tools and code editors your developers already use, and connects to build servers such as Jenkins. It is a review tool, not a full code-hosting platform: there are no issues, wiki or built-in builds.

Cloudgate installs Gerrit on a server Cloudgate provides or one you connect, with a small user directory for your team's passwords, and gives both a secure web address. Email notifications start once you add your email server's details.
