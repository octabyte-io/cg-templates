---
title: Best self-hosted password managers compared
h1: The best self-hosted password manager for your team
description: "Vaultwarden, Passbolt, Psono and TeamPass compared: apps and autofill, sharing, free and paid features, and which self-hosted password manager fits your team."
lede: "The best self-hosted password manager for most small teams is Vaultwarden: it works with the free Bitwarden apps on every phone, computer and browser, with no paid edition. Passbolt and Psono suit teams that share passwords by group and folder, and TeamPass suits IT teams that want an audit log and company sign-in at no cost. Each one runs on your own server, and Cloudgate can set it up for you."
checked: 2026-11
columns:
  api: Apps and autofill
  data: Not in the free edition
apps:
  - id: vaultwarden
    api: The free Bitwarden apps for phones, computers and browsers
    data: Nothing; there is no paid edition
    note: "Vaultwarden suits most small teams: everyone uses the free Bitwarden apps, and shared collections, file attachments, authenticator codes and single sign-on through OpenID Connect cost nothing extra. It is open source under AGPL-3.0 and a community project, not made or supported by Bitwarden, Inc."
  - id: passbolt
    api: Passbolt browser extension and phone apps
    data: Single sign-on, directory sync, account recovery, activity log
    note: "Passbolt is built for sharing: each person has their own encryption key, and you share a password or a folder with people or groups, with use, change or manage rights. The Community Edition is open source under AGPL-3.0 with no user limit; single sign-on, account recovery and the activity log are paid Pro features."
  - id: psono
    api: Psono browser extensions, phone and desktop apps
    data: Single sign-on, LDAP, audit log (Enterprise Edition, free up to 10 users)
    note: "Psono shares a password or a whole folder with read, write and admin rights and an optional end date, plus an admin portal. The Community Edition is open source under Apache-2.0; single sign-on, LDAP and the audit log are in the Enterprise Edition, free for up to 10 users."
  - id: teampass
    api: Web app; the autofill browser extension is paid
    data: The autofill browser extension
    note: "TeamPass keeps passwords in a folder tree where roles decide who sees each folder, logs who opened what, and signs people in through LDAP, Active Directory or single sign-on, all free under GPL-3.0. It is used in a web browser, with no phone apps, and its autofill extension needs a paid licence."
faq:
  - q: What is the best self-hosted password manager?
    a: "For most small teams, Vaultwarden: it works with the free Bitwarden apps on every phone, computer and browser, and has no paid edition. Choose Passbolt or Psono if your team shares passwords by group and folder with set rights, and TeamPass if an IT team wants an audit log and LDAP or Active Directory sign-in at no cost."
  - q: Which self-hosted password managers are open source?
    a: "All four in this guide. Vaultwarden and the Passbolt Community Edition are AGPL-3.0, the Psono Community Edition is Apache-2.0, and TeamPass is GPL-3.0. Passbolt and Psono sell paid editions with single sign-on and an audit log, and TeamPass sells its autofill browser extension; Vaultwarden has no paid edition."
  - q: Is Vaultwarden the same as Bitwarden?
    a: "No. Vaultwarden is an independent, community-made server that works with the official Bitwarden apps and browser extensions. It is not made or supported by Bitwarden, Inc., and it is built to run on a small server where Bitwarden's own server would be too heavy."
  - q: Why is Bitwarden's own self-hosted server not listed?
    a: "This catalogue lists Vaultwarden for the Bitwarden apps. Bitwarden's own self-hosted server needs an installation ID and key from Bitwarden, at least 2 GB of memory (4 GB recommended), and a licence file from a paid Bitwarden plan to unlock some features, including organisations for sharing. Part of its code is under the Bitwarden License, which is not open source."
  - q: Why is KeePassXC not listed?
    a: "KeePassXC is a desktop app, not a server: it keeps your passwords in one encrypted file on your computer, and nothing is stored on a remote server. It is free and open source under GPL-3.0 and suits one person well, but a team that wants to share passwords and fill them in on every device needs one of the server apps in this guide."
  - q: Can I move my passwords from 1Password or LastPass?
    a: "Yes. Vaultwarden, Passbolt, Psono and TeamPass all import exports from 1Password and LastPass, and from Bitwarden. Export your vault, import it, check that the shared items landed in the right folders, then delete the export file, because it holds your passwords unencrypted."
  - q: Is a self-hosted password manager safe?
    a: "It can be, if you look after the server. With Vaultwarden, Passbolt and Psono, passwords are encrypted on each person's device before they are sent, so the server stores only encrypted data. You are responsible for installing updates and keeping backups, including any encryption keys, because nobody else holds a copy."
sources:
  - title: "Vaultwarden repository"
    url: https://github.com/dani-garcia/vaultwarden
  - title: "Vaultwarden wiki: Enabling SSO support using OpenID Connect"
    url: https://github.com/dani-garcia/vaultwarden/wiki/Enabling-SSO-support-using-OpenId-Connect
  - title: "Passbolt: Pricing and edition comparison"
    url: https://www.passbolt.com/pricing
  - title: "Passbolt: Install Passbolt on Docker"
    url: https://www.passbolt.com/docs/hosting/install/ce/docker/
  - title: "Psono"
    url: https://psono.com/
  - title: "Psono documentation: Supported features"
    url: https://doc.psono.com/admin/overview/supported-features.html
  - title: "Psono server repository"
    url: https://gitlab.com/esaqa/psono/psono-server
  - title: "TeamPass repository"
    url: https://github.com/nilsteampassnet/TeamPass
  - title: "Bitwarden: Linux Standard Deployment"
    url: https://bitwarden.com/help/install-on-premise-linux/
  - title: "Bitwarden: License Organizations or Premium"
    url: https://bitwarden.com/help/licensing-on-premise/
  - title: "Bitwarden server licence"
    url: https://github.com/bitwarden/server/blob/main/LICENSE.txt
  - title: "KeePassXC"
    url: https://keepassxc.org/
---

## What is a self-hosted password manager?

A password manager keeps your logins, card details and notes in an encrypted vault, fills them in on websites and apps, and lets you share them with colleagues instead of sending them by email or keeping them in a spreadsheet.

Self-hosted means the vault runs on a server you control instead of as a hosted service. Your passwords stay on that server, and there is no subscription per person; you pay for the server. That is why many small businesses look for a self-hosted alternative to [1Password](/alternatives/1password/), [LastPass](/alternatives/lastpass/) or [Keeper](/alternatives/keeper/).

## How to choose a self-hosted password manager

- **The apps people use every day.** [Vaultwarden](/templates/vaultwarden/) works with the free Bitwarden apps for iPhone, Android, Windows, Mac, Linux and every major browser. [Passbolt](/templates/passbolt/) and [Psono](/templates/psono/) have their own browser extensions and phone apps. [TeamPass](/templates/teampass/) is used in a web browser, and its autofill extension needs a paid licence.
- **How you share.** All four share passwords with chosen people. Passbolt and Psono set rights per password and per folder, for people and groups, and Psono can end someone's access on a date you pick. TeamPass gives each role rights per folder.
- **Company sign-in and an audit log.** If you need people to sign in with your Microsoft or Google account, or a record of who opened which password, check the free edition. TeamPass includes LDAP, Active Directory, single sign-on and an access log for free, and Vaultwarden supports single sign-on through OpenID Connect. In Passbolt and Psono these are paid extras.
- **What happens when someone forgets their password.** In the free Passbolt Community Edition, a person who loses their passphrase and recovery kit loses their account; account recovery is a paid Pro feature. Share important passwords with more than one person, whichever app you choose.
- **Setup.** Vaultwarden and Psono are the quickest to start. Passbolt needs an email server, because it sends every invitation by email, and TeamPass needs folders, roles and accounts set up before your team starts.

## Which password manager fits which team

- **A small team that wants polished apps and no paid extras:** Vaultwarden. See [Vaultwarden vs 1Password](/compare/vaultwarden-vs-1password/).
- **A team that shares by group and folder, with a key for each person:** Passbolt. See [Passbolt vs 1Password](/compare/passbolt-vs-1password/).
- **Contractors and seasonal staff whose access should end by itself:** Psono, with end dates on shares and an admin portal. See [Psono vs 1Password](/compare/psono-vs-1password/).
- **An IT team or office that must show who opened what:** TeamPass, with an audit log and LDAP or Active Directory sign-in at no cost. See [TeamPass vs 1Password](/compare/teampass-vs-1password/).

Whichever you pick, [back it up](/guides/backup-and-restore/) from the first day: a password manager is the one app your team cannot work without.

## Sending one password to someone outside the team

Sometimes you only need to send a login to a supplier or a new hire once, without giving them an account. [Password Pusher](/templates/password-pusher/), [Yopass](/templates/yopass/), [Onetime Secret](/templates/onetimesecret/) and [PrivateBin](/templates/privatebin/) turn a password into a private link that deletes itself after it is opened or after a set time. They do not store or fill in passwords, so they work next to a password manager, not instead of one. They are [Privnote alternatives](/alternatives/privnote/) you run yourself.
