---
tagline: Self-hosted feature flags and remote config, with no request limits.
category: developer-tools
alternativeTo: [launchdarkly, split, configcat]
ease: some-setup
easeNote: You create the admin account and first organisation on the welcome screen, then a developer adds a Flagsmith SDK to your app.
license: BSD-3-Clause
goodFor: Development teams that want flags, remote config and gradual rollouts with no limit on requests
features:
  - title: Turn features on and off without a release
    text: Switch each flag on or off separately for each environment, such as development and production, from the dashboard.
  - title: Change settings from the dashboard
    text: A flag can carry a value, such as a text, a number or a block of JSON, that your app reads while it runs.
  - title: Release to chosen groups first
    text: Segments use rules on user traits to show a feature to beta testers, one customer or a share of your users.
  - title: Give one user their own setting
    text: Override a flag for a single user, and see the traits your app has stored for them.
  - title: Run A/B tests
    text: Multivariate flags give users different versions of a feature, and experimentation (in beta) records the results.
  - title: See who changed what
    text: The audit log records every change made in the dashboard, and can send each one to a webhook.
  - title: Connect your apps and tools
    text: SDKs for more than 15 languages, including JavaScript, React, Python, Java, .NET, Go, iOS, Android and Flutter, plus integrations such as Slack, Datadog, Amplitude and Jira.
switching:
  gain:
    - No limit on flag requests, projects or environments on your own server
    - No fee per seat or per request, and your flag data stays on your server
    - A built-in importer brings flags and segments across from LaunchDarkly
    - Open-source code under the BSD-3-Clause licence
  different:
    - Approvals of changes, scheduled flags, detailed user roles and single sign-on need a paid Enterprise licence
    - Real-time flag updates, stale-flag detection and custom fields are paid too
    - Experimentation is still in beta, with less statistical depth than Split
    - Invites and password resets by email need an email server set up first
faq:
  - q: Is Flagsmith free?
    a: "Yes, Flagsmith's open-source edition is free under the BSD-3-Clause licence, with no limit on API requests, projects or environments, and that is the edition this template installs. Approvals of changes, scheduled flags, detailed user roles, SAML or LDAP single sign-on, SCIM and real-time updates are in Flagsmith's paid Enterprise Edition. You pay only for your server."
  - q: Is Flagsmith a good alternative to LaunchDarkly?
    a: "Yes, for teams that want LaunchDarkly's core on their own server: flags per environment, remote config values, segments, per-user overrides, percentage rollouts and SDKs for most languages, with no limit on requests. The free edition lacks LaunchDarkly's approval workflow, scheduled changes, detailed roles and single sign-on."
  - q: Can I import my flags from LaunchDarkly into Flagsmith?
    a: "Yes, Flagsmith has a built-in LaunchDarkly importer that brings across your flags and segments. Check the imported flags and targeting rules by hand before you rely on them. There is no importer for Split or ConfigCat, so flags from those are recreated."
  - q: How do I sign in to self-hosted Flagsmith the first time?
    a: "Open your Flagsmith address and select Get Started on the Welcome to Flagsmith screen, then enter your name, email and a password to create the admin account and your first organisation. There is no default login, and the first person to open the address becomes the admin, so do this straight after deploying. Flagsmith sends no email until an email server is set up."
  - q: How do I connect my app to Flagsmith?
    a: "A developer adds a Flagsmith SDK to your app and points it at your Flagsmith address followed by /api/v1/, with the environment key shown in the dashboard. Each environment, such as development and production, has its own key."
  - q: Can Flagsmith run A/B tests?
    a: "Yes, multivariate flags split users between versions of a feature, and Flagsmith's experimentation feature, still in beta, records the results in the open-source edition too. For deeper test statistics from your own data, [GrowthBook](/templates/growthbook/) is built around experiment analysis."
  - q: How do I back up self-hosted Flagsmith?
    a: "Back up Flagsmith's PostgreSQL volume (flagsmith-db-data), which holds your flags, segments, users, organisations and audit log, and keep a copy of the DB_PASSWORD, DJANGO_SECRET_KEY and WAREHOUSE_CREDENTIALS_SECRET variables. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts it back."
screenshots:
  - src: screenshots/features.webp
    alt: "The Flagsmith Features page for the Dev environment of a demo project, with a dark purple sidebar listing Project Settings, Segments, Compare, Audit Log, Integrations and, under Dev, Features, Scheduling, Change Requests, Identities and Settings, and a list of flags filtered by tags such as demo and beta, each row showing its name, its value (such as ab-test BLUE or font_size 14), an on/off switch and a delete button, beside a Create Feature button and a search box"
    caption: "Every flag in an environment in one list, with its value and an on/off switch."
    credit: { text: "Flagsmith · BSD-3-Clause", url: "https://github.com/Flagsmith/flagsmith/blob/v2.299.0/static-files/screenshot.png" }
---

Self-hosted Flagsmith is open-source feature flag and remote config software, and a free alternative to LaunchDarkly, Split and ConfigCat. It lets your team switch new features on and off without a new release, change settings in your app from a dashboard, and show a change to chosen users before everyone.

A developer wraps new code in a named flag, and from then on anyone on the team can control it, separately for development and production. A flag can also carry a value, such as a colour or a font size, that your app reads while it runs. An online shop, for example, could show a new checkout only to its beta testers segment, then raise it to everyone once orders look right, or switch it back off.

Flagsmith has SDKs for more than 15 languages, including JavaScript, React, Python, Java, .NET, Go, iOS, Android and Flutter, connects to tools such as Slack, Datadog and Jira, and can import flags from LaunchDarkly.

The open-source edition, under the BSD-3-Clause licence, has no limit on requests, projects or environments; approvals, scheduled flags, user roles and single sign-on are in the paid Enterprise Edition. Cloudgate installs Flagsmith with its database on a server Cloudgate provides or one you connect, with a secure web address, and you create the admin account on the first visit.
