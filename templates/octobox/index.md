---
title: "Octobox: self-hosted GitHub notifications inbox"
tagline: An inbox for your GitHub notifications, on your own server.
category: developer-tools
ease: some-setup
easeNote: Before setup you create a GitHub OAuth app and paste its client ID and secret; then everyone signs in with GitHub.
license: AGPL-3.0-only
goodFor: Developers and maintainers buried in GitHub notifications
features:
  - title: Mark notifications done
    text: Archive a notification when you've dealt with it, and Octobox puts it back in your inbox if anything new happens on that issue or pull request.
  - title: Star what matters
    text: Star important notifications so you can find them again in one click.
  - title: See status at a glance
    text: Issue and pull request state, CI status and labels appear next to each notification's title, repository and author.
  - title: Filter and search everything
    text: Narrow the list by repository, organisation, type, reason, state, CI status, label, author or bot, or type a search with filters and pin it.
  - title: Work from the keyboard
    text: Gmail-style shortcuts move through the list, star, archive, mute and mark notifications read on GitHub without the mouse.
  - title: Mute noisy threads
    text: Mute a thread you no longer care about, and it stays out of your inbox.
  - title: Keep it to your team
    text: Let anyone with a GitHub account sign in, or limit Octobox to one GitHub organisation or team.
faq:
  - q: Is Octobox free?
    a: Yes, Octobox is free and open source under the AGPL-3.0 licence, and the self-hosted version has every feature. You pay only for your server. The paid plans on octobox.io apply to the Octobox team's hosted service, not to your own copy.
  - q: How do I sign in to self-hosted Octobox the first time?
    a: "You sign in with GitHub; Octobox has no passwords of its own. Before setup, create a GitHub OAuth app at github.com/settings/applications/new with your Octobox address as the homepage and that address followed by /auth/github/callback as the callback URL, then paste its client ID and secret into the setup form. Open the address and choose Sign in with GitHub."
  - q: Who can sign in to my Octobox?
    a: Anyone with a GitHub account who can reach the address, until you limit it. On the app's Variables page you can turn on restricted access for one GitHub organisation or team, and add the GitHub user ids that may open Octobox's admin pages.
  - q: How is Octobox different from GitHub's own notifications page?
    a: "Octobox shows the same notifications with more ways to sort them. GitHub's inbox has Done, Saved and up to 15 custom filters; Octobox adds muting, filters by issue or pull request state, CI status and label, search by title with saved searches you can pin, and Gmail-style keyboard shortcuts. Archived threads come back to your Octobox inbox when there is new activity. Web notifications must be on in your GitHub notification settings for Octobox to receive them."
  - q: Does Octobox show details for private repositories?
    a: Yes, but it takes extra setup. Basic notifications from private repositories work straight away; issue and pull request state, CI status and labels for them need Octobox to download those details or run as a GitHub App, which you turn on later.
  - q: Is there an Octobox phone or desktop app?
    a: No, Octobox is a web app that also works in a phone's browser. A browser extension for Chrome and Firefox makes GitHub's notifications icon open your Octobox instead.
  - q: How do I back up self-hosted Octobox?
    a: "Back up its two volumes from the same moment: the database (octobox-db-data), with your notifications, stars, archive and settings, and octobox-redis-data, which holds its background jobs. Keep a copy of the OCTOBOX_ATTRIBUTE_ENCRYPTION_KEY variable too; without it, a restored copy can't read the GitHub tokens it stored, and everyone has to sign in again. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back."
screenshots:
  - src: screenshots/inbox.webp
    alt: "The Octobox inbox: a search box set to inbox:true, a sidebar of filters for archive, starred, read state, open, merged and closed, bots, issue or pull request, reason, public or private and each organisation, and a list of pull request and issue notifications with coloured labels, repository, author, reason badge, comment count and date"
    caption: "The inbox, with filters on the left and each notification's labels, reason and status in the list."
    credit: { text: "Octobox · AGPL-3.0", url: "https://github.com/octobox/octobox/blob/december-2026/app/assets/images/screenshot.png" }
---

Self-hosted Octobox is a free, open-source inbox for your GitHub notifications: it signs you in with GitHub, pulls in your notifications and lets you archive, star, mute, filter and search them, so you can see at a glance what still needs your attention.

GitHub's own inbox lets you mark a notification Done or Saved and filter by repository, reason or author. Octobox adds muting, stars, title search and filters by issue or pull request state, CI status and label, and its archive works like Done: archive a notification, and if someone comments again or the pull request changes, it comes back to your inbox. A small agency that keeps its clients' websites on GitHub, for example, can archive a pull request once it's reviewed and trust that it reappears the moment the client pushes a fix.

Each notification shows its issue or pull request state, CI status and labels, and Gmail-style keyboard shortcuts let you get through a long list quickly. It works with GitHub and GitHub Enterprise, in any browser, including on a phone.

Cloudgate installs Octobox on a server Cloudgate provides or one you connect, together with the database it needs, gives it a secure web address and keeps your notifications in sync on a schedule. You first create a GitHub OAuth app and paste in its keys; after that, everyone signs in with GitHub.
