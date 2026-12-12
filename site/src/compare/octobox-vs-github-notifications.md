---
app: octobox
vs: github-notifications
vsName: GitHub notifications
vsUrl: https://docs.github.com/en/subscriptions-and-notifications/concepts/about-notifications
title: "Octobox vs GitHub notifications: triage, price"
description: "Octobox vs GitHub notifications: Octobox adds stars, mute, status and label filters and title search to GitHub's free inbox. Compare triage, price and setup."
lede: "Octobox or GitHub notifications comes down to how many notifications you get: GitHub's own inbox is free, built in and on your phone, while Octobox is a free, open-source inbox you run yourself that adds stars, muting, search and filters by issue state, CI status and label. GitHub's inbox suits most people. Octobox suits maintainers and teams who get hundreds of notifications and want to sort them like email."
checked: 2026-12
glance:
  - label: Price
    app: "Free and open source; you pay only for the server. Octobox.io's hosted plans start at $10 per user a month"
    vs: "Free with every GitHub account, including the Free plan"
  - label: Hosting
    app: "On your own server, with GitHub sign-in; or the Octobox team's hosted octobox.io"
    vs: "Built into github.com and GitHub Enterprise Server"
  - label: Source code
    app: "Open source, AGPL-3.0"
    vs: "Proprietary, part of GitHub"
  - label: Triage
    app: "Archive, star, mute, and mark read here and on GitHub; archived threads come back on new activity"
    vs: "Done, Saved, mark read or unread, and unsubscribe"
  - label: Filters and search
    app: "Repository, organisation, type, reason, state, CI status, label, author, assignee, bots; pinned searches"
    vs: "Repository, organisation, type, reason and author; up to 15 custom filters; no full-text search"
  - label: Issue, pull request and CI status
    app: "State, CI status and labels shown next to each notification (private repositories need extra setup)"
    vs: "Not shown as a filter; reason:state-change and reason:ci-activity find those updates"
  - label: Keyboard shortcuts
    app: "Gmail-style: j and k to move, s to star, e or y to archive, m to mute, d to mark read"
    vs: "E for done, Shift+U unread, Shift+I read, Shift+M unsubscribe"
  - label: Mobile apps
    app: "None; works in a phone's browser"
    vs: "GitHub Mobile for iPhone and Android, with push notifications"
chooseApp:
  - "You get more notifications than GitHub's inbox lets you sort, and want to filter by issue or pull request state, CI status or label."
  - "You want to search your notifications by title, with saved searches you can pin."
  - "You want to mute a noisy thread without unsubscribing from the repository."
  - "You work from the keyboard and like Gmail-style shortcuts for every action."
  - "You want an open-source tool on your own server, limited to your GitHub organisation or team."
chooseVs:
  - "GitHub's inbox is already there: nothing to install, no OAuth app to create and no server to run."
  - "You triage on your phone: GitHub Mobile for iPhone and Android has the inbox and push notifications, and Octobox has no app."
  - "Your notification load is modest, and Done, Saved and up to 15 custom filters are enough."
  - "You want notifications by email as well as on the web, which GitHub sends itself."
moving: "There is nothing to import. Octobox reads your notifications straight from GitHub, so after you create a GitHub OAuth app and sign in with GitHub, your current notifications appear in Octobox. Web notifications must stay on in your GitHub notification settings, because that is what Octobox reads. Your GitHub inbox keeps working, and marking a notification read in Octobox can mark it read on GitHub too, so you can use both: Octobox at your desk and GitHub Mobile on your phone. GitHub's Done and Saved lists and your custom filters do not carry over; star and pin searches in Octobox instead. For issue state, CI status and labels from private repositories, turn on Octobox's subject fetching with the repo scope, or run it as a GitHub App."
faq:
  - q: Is Octobox better than GitHub notifications?
    a: "Octobox is better than GitHub's notifications inbox for people who get a lot of notifications, because it adds stars, muting, title search and filters by issue state, CI status and label. GitHub's own inbox is better for most people: it is free, built in, needs no setup and works in the GitHub Mobile app."
  - q: Is Octobox free?
    a: "Yes. Octobox is free and open source under the AGPL-3.0 licence, and the self-hosted version has every feature. The Octobox team's hosted octobox.io charges from $10 per user a month for private repositories. GitHub notifications are free with every GitHub account. To run Octobox yourself you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: Does Octobox replace GitHub notifications?
    a: "No. Octobox reads your GitHub notifications and gives you a better inbox for them; GitHub still creates them. Web notifications must be on in your GitHub notification settings for Octobox to work, and GitHub's own inbox and GitHub Mobile keep working beside it."
  - q: Does Octobox work with private repositories?
    a: "Yes. Octobox shows notifications from private repositories straight away. To see issue and pull request state, CI status and labels for them, self-hosted Octobox needs subject fetching with the repo scope, or to run as a GitHub App. GitHub notifications, by comparison, have no filter for labels or CI status in any repository."
  - q: Does Octobox work with GitLab or GitHub Enterprise?
    a: "Octobox works with GitHub and GitHub Enterprise Server, not GitLab or Bitbucket. GitHub notifications are part of GitHub itself, on github.com and GitHub Enterprise Server."
  - q: How long does GitHub keep notifications?
    a: "GitHub keeps notifications for 3 months, including those marked Done; only Saved notifications are kept indefinitely. Self-hosted Octobox stores the notifications it syncs in its own database on your server."
sources:
  - title: About GitHub notifications
    url: https://docs.github.com/en/subscriptions-and-notifications/concepts/about-notifications
  - title: Managing notifications from your GitHub inbox
    url: https://docs.github.com/en/subscriptions-and-notifications/how-tos/viewing-and-triaging-notifications/managing-notifications-from-your-inbox
  - title: GitHub inbox filters
    url: https://docs.github.com/en/subscriptions-and-notifications/reference/inbox-filters
  - title: GitHub keyboard shortcuts
    url: https://docs.github.com/en/get-started/accessibility/keyboard-shortcuts
  - title: GitHub Mobile
    url: https://docs.github.com/en/get-started/using-github/github-mobile
  - title: GitHub pricing
    url: https://github.com/pricing
  - title: Octobox README
    url: https://github.com/octobox/octobox/blob/december-2026/README.md
  - title: Octobox installation guide
    url: https://github.com/octobox/octobox/blob/december-2026/docs/INSTALLATION.md
  - title: Octobox.io pricing
    url: https://octobox.io/pricing
---

### Triage: archive and star, or Done and Saved

Both tools give you a way to clear a notification and keep the important ones. GitHub's inbox has **Done**, which removes a notification from the inbox, and **Saved**, which keeps it indefinitely. You can also mark a notification read or unread, or unsubscribe from the thread.

Octobox has an **archived** state for done work and **stars** for what matters. When someone comments again or a pull request changes, an archived notification moves back into your inbox on the next sync. You can also **mute** a thread so it stays out of your inbox, and mark a notification read in Octobox and on GitHub at once.

### Filters and search in each inbox

GitHub's inbox filters by repository, organisation, notification type, reason (such as review requested or mention) and thread author. It has default filters for assigned, participating, review requested and mentions, and you can add up to 15 custom filters. GitHub's docs say it has no full-text search, no exclusion with `NOT`, and no qualifier for labels or for an issue's current state.

Octobox filters by repository, organisation, type, reason, issue or pull request state (open, closed, merged, draft), CI status, label, author, assignee and bots. You can search notification titles, type searches with prefixes such as `inbox:true` and pin the ones you use often.

### Status at a glance

Octobox shows each notification's issue or pull request state, CI status and labels next to its title, repository and author, so you can see a failed build or a merged pull request without opening it. For private repositories this needs extra setup: subject fetching with the repo scope, or running Octobox as a GitHub App.

GitHub's inbox lists notifications by thread and reason. Its `reason:state-change` and `reason:ci-activity` filters find notifications about those changes, but not the current state of every item.

### Octobox and GitHub notifications pricing

As of December 2026, GitHub's notifications inbox comes with every GitHub account, including the Free plan at $0. GitHub's paid plans, Team at $4 and Enterprise at $21 per user a month, are for GitHub as a whole, not the inbox.

Self-hosted Octobox is free and open source under AGPL-3.0, with no paid features; your cost is the server. The Octobox team also runs octobox.io, which is free for open-source projects and charges from $10 per user a month, paid through Open Collective or the GitHub Marketplace, for private repositories.

### Setup, hosting and phones

GitHub's inbox needs no setup, works on github.com and GitHub Enterprise Server, can also send email, and is in the GitHub Mobile app for iPhone and Android with push notifications.

Octobox runs on your own server with a database. Before setup you create a GitHub OAuth app; then everyone signs in with GitHub, and you can limit sign-in to one GitHub organisation or team. It works with GitHub Enterprise, not GitLab or Bitbucket. There is no phone app: it works in a phone's browser, and a browser extension for Chrome and Firefox points GitHub's notifications icon at your Octobox.
