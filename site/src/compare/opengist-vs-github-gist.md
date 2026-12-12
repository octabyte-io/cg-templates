---
app: opengist
vs: github-gist
vsUrl: https://gist.github.com
title: "Opengist vs GitHub Gist: privacy and hosting"
description: "Opengist vs GitHub Gist: both are free and keep snippets as Git repositories; Opengist runs on your server with truly private snippets. Compare features."
lede: "Opengist or GitHub Gist comes down to control: both are free and keep every snippet as a Git repository, but Opengist runs on your own server and its private snippets need a sign-in, while a GitHub secret gist is only unlisted and anyone with the link can read it. Opengist suits teams that want a private snippet library behind their own login. GitHub Gist suits developers who share code in public and want it on their GitHub profile."
checked: 2026-12
glance:
  - label: Price
    app: "Free and open source, with no paid edition; you pay only for the server"
    vs: "Free with a GitHub account on github.com"
  - label: Hosting
    app: "On your own server"
    vs: "GitHub's cloud; self-hosted only through GitHub Enterprise Server, at $21 per user a month"
  - label: Source code
    app: "Open source, AGPL-3.0"
    vs: "Proprietary"
  - label: Visibility
    app: "Public, unlisted or private; private snippets need a sign-in to open"
    vs: "Public or secret; a secret gist is unlisted, and anyone with the link can read it"
  - label: Git access
    app: "Clone, pull and push every snippet; create one by pushing to /init (HTTPS only in this template)"
    vs: "Fork, clone and push every gist over HTTPS or SSH"
  - label: Search and discovery
    app: "Search code and titles on your server, with topics on snippets"
    vs: "Discover and search across all public gists on GitHub"
  - label: Sign-in
    app: "Own accounts, GitHub, GitLab, Gitea, OpenID Connect or LDAP; authenticator app or passkey"
    vs: "Your GitHub account"
  - label: Import from the other
    app: "A script in Opengist's docs imports your public gists"
    vs: "Not needed"
chooseApp:
  - "You need snippets that are actually private: an Opengist private snippet opens only after its owner signs in."
  - "Your team's config files and scripts should stay on your own server, not on GitHub."
  - "You want sign-in through your own GitLab, Gitea, OpenID Connect or LDAP accounts, and an admin who can turn off sign-ups or require a login to view anything."
  - "You want topics, likes, comments, expiring snippets and rendered CSV tables and Jupyter notebooks in one self-hosted tool."
  - "You need an open-source licence (AGPL-3.0) you can read and audit."
chooseVs:
  - "You share code in public and want people to find it through GitHub's Discover page and search."
  - "You want your gists next to your GitHub profile, repositories and notifications, with nothing to run yourself."
  - "You want Git over SSH as well as HTTPS without opening another port on your own server."
  - "Your snippets are not sensitive, so a free hosted service with GitHub's uptime is the simpler choice."
moving: "Opengist's documentation has a short shell script that reads your public gists through GitHub's API, clones each one and pushes it to your Opengist address followed by /init, which creates a snippet with its full history. Register your Opengist account first (the first account becomes the admin), and if you use two-step sign-in, put an Opengist access token in the script instead of your password. As written, the script fetches up to 100 gists and leaves out secret gists, so clone each secret gist from GitHub yourself and push it to /init the same way. Stars, comments and your GitHub followers do not carry over, and embeds on other websites still point at GitHub until you swap in Opengist's embed code."
faq:
  - q: Is Opengist better than GitHub Gist?
    a: "Opengist is better than GitHub Gist when your snippets must stay private or on your own server, because Opengist private snippets need a sign-in and a GitHub secret gist is readable by anyone with its link. GitHub Gist is better for sharing code in public, since it is hosted for you and public gists can be found through GitHub's Discover page and search."
  - q: Is Opengist free?
    a: "Yes. Opengist is free, open-source software under the AGPL-3.0 licence, with no paid edition or locked features, and GitHub Gist is free with a GitHub account. To run Opengist you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: Are GitHub secret gists private?
    a: "No. GitHub's documentation says secret gists aren't private: they are left out of Discover and search, but anyone with the URL can see them. In Opengist, a private snippet can only be opened by its owner after signing in."
  - q: Can I import my GitHub gists into Opengist?
    a: "Partly. A script in Opengist's documentation clones your public GitHub gists and pushes each one into Opengist with its history. It does not include secret gists, so you clone those from GitHub Gist and push them to Opengist yourself."
  - q: Can I self-host GitHub Gist?
    a: "Only as part of GitHub Enterprise Server, GitHub's self-hosted edition, which comes with the Enterprise plan at $21 per user a month. Opengist is a free, self-hosted alternative to GitHub Gist that runs on one small server."
  - q: Does Opengist work with Git like GitHub Gist?
    a: "Yes. Like a GitHub gist, every Opengist snippet is a Git repository you can clone, pull and push, and pushing to your Opengist address followed by /init creates a new snippet. In the Cloudgate template Git works over HTTPS; Git over SSH is turned off."
sources:
  - title: GitHub Docs, Creating gists
    url: https://docs.github.com/en/get-started/writing-on-github/editing-and-sharing-content-with-gists/creating-gists
  - title: GitHub Docs, Forking and cloning gists
    url: https://docs.github.com/en/get-started/writing-on-github/editing-and-sharing-content-with-gists/forking-and-cloning-gists
  - title: GitHub pricing
    url: https://github.com/pricing
  - title: GitHub Enterprise Server Docs, Creating gists
    url: https://docs.github.com/en/enterprise-server@latest/get-started/writing-on-github/editing-and-sharing-content-with-gists/creating-gists
  - title: Opengist
    url: https://opengist.io
  - title: Opengist, Import from GitHub Gist
    url: https://opengist.io/docs/usage/import-from-github-gist.html
  - title: Opengist, Embed a gist
    url: https://opengist.io/docs/usage/embed.html
  - title: Opengist source code and licence
    url: https://github.com/thomiceli/opengist
---

### Opengist and GitHub Gist pricing

As of December 2026, GitHub Gist costs nothing: anyone with a GitHub account can create public and secret gists at gist.github.com. GitHub's pricing page does not list gists as a paid feature.

Opengist is free too. It is open source under the AGPL-3.0 licence, with no paid edition, no cloud plan and no features kept back. Your only cost is the server, and Opengist is light: one small program with its database and snippets in one data folder.

The cost changes only if you want GitHub Gist on your own server. That takes GitHub Enterprise Server, which GitHub's pricing page lists under the Enterprise plan at $21 per user a month.

### Opengist private snippets vs GitHub secret gists

This is the difference that decides most choices. GitHub Gist has two kinds of gist:

- **Public**: shown in Discover and in search.
- **Secret**: left out of Discover and search, but not private. GitHub's own docs say that anyone you send the link to can see it.

Opengist has three: public, unlisted (the same as a secret gist) and private. A private snippet can only be opened by its owner after signing in. An admin can also turn off open sign-ups or require a login to view any snippet, so the whole library sits behind your own login.

Opengist snippets are not end-to-end encrypted, so whoever runs the server can read them. For one-off secrets that delete themselves, an encrypted pastebin fits better.

### Hosting: your server or GitHub's

GitHub Gist runs on GitHub's cloud, so there is nothing to install, update or back up. Opengist runs on a server you choose, so your snippets, accounts and settings stay with you, and you look after the server and its backups.

### Features both have

Opengist was built to work like GitHub Gist, so most habits carry over:

- Several files in one snippet, with syntax highlighting.
- Every snippet is a Git repository you can clone and push, with a revision history and diffs.
- Forks, embeds on other websites with a script tag, and ZIP downloads.

Opengist also has topics, likes, comments and expiry dates on snippets, renders Markdown, CSV tables and Jupyter notebooks, has a REST API, and signs people in through GitHub, GitLab, Gitea, OpenID Connect or LDAP.

### What GitHub Gist has that Opengist lacks

- **An audience.** Public gists can be found through GitHub's Discover page and search, and sit next to your GitHub profile. Opengist only shows snippets to people who reach your server.
- **GitHub around it.** Notifications for mentions and subscriptions, and the rest of your work on GitHub in the same account.
- **Git over SSH with no setup.** GitHub offers HTTPS and SSH cloning. Opengist supports SSH, but it needs a second port, so the Cloudgate template uses HTTPS only.
- **Map previews.** GeoJSON files show as maps in embedded gists.
