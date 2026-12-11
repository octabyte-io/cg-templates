---
tagline: Open-source feature flags and gradual rollouts, on your own server.
category: developer-tools
alternativeTo: [launchdarkly, split, configcat]
ease: some-setup
easeNote: You sign in as admin, create an API token, then a developer adds an Unleash SDK to your app so it can read its flags.
license: AGPL-3.0-or-later
goodFor: Software teams that want to release features step by step and switch them off at once
features:
  - title: Turn features on and off without a release
    text: Switch each flag on or off separately for development and production, from one list.
  - title: Roll out to a share of users
    text: Show a new feature to 10% or 50% of users first, and each person keeps seeing the same version.
  - title: Target chosen users
    text: Limit a flag to the users you name, such as a list of user IDs, with constraints on a rollout.
  - title: Keep a kill switch ready
    text: Mark a flag as a kill switch and turn a feature off in seconds if something goes wrong.
  - title: Test before you switch
    text: The Playground shows which flags a given user would get in an environment, before any change goes live.
  - title: See who changed what
    text: An event log records every change to every flag, and stale flags are marked for cleanup.
  - title: Connect your apps and tools
    text: SDKs for Node.js, Python, Java, Go, PHP, .NET, React, iOS and Android, plus Slack, Microsoft Teams and webhooks.
switching:
  gain:
    - No fee per seat, with no user limit on your own server
    - Flag rules stay on your server, and your users' details stay in your own apps
    - Open-source code under the AGPL licence
    - SDKs for most languages, browsers and phone apps
  different:
    - The free edition has one project, two environments and up to 5,000 flags
    - Single sign-on, approval of changes and detailed user roles need a paid edition
    - There is no importer for LaunchDarkly, Split or ConfigCat, so flags are recreated
    - A/B test results are read in your own analytics tool, not in Unleash
faq:
  - q: Is Unleash free?
    a: "Yes, the self-hosted open-source edition of Unleash is free under the AGPL-3.0 licence, with no limit on users. It allows one project, two environments (development and production) and up to 5,000 feature flags. Single sign-on, SCIM, detailed user roles and change-request approvals are in Unleash's paid editions. You pay only for your server."
  - q: Is Unleash a good alternative to LaunchDarkly?
    a: "Yes, for teams that want LaunchDarkly's core on their own server: feature flags per environment, percentage rollouts, user targeting, kill switches and SDKs for most languages. The free edition lacks LaunchDarkly's approval workflow, single sign-on and detailed roles, and is limited to one project and two environments."
  - q: Can I move my flags from LaunchDarkly to Unleash?
    a: "Partly, by hand. Unleash has no LaunchDarkly importer, so a developer exports your flags with LaunchDarkly's API and recreates them through Unleash's API or its JSON import, then checks each targeting rule. Unleash's [migration guide](https://docs.getunleash.io/guides/feature-flag-migration-best-practices) describes a step-by-step plan."
  - q: How do I sign in to self-hosted Unleash the first time?
    a: "Sign in at your Unleash address with the username admin and the password Cloudgate generated, which is the ADMIN_PASSWORD on the stack's Variables tab ([user guide](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file)). Unleash's usual default password, unleash4all, is not used. Then change the password and invite your team with the Invite button."
  - q: How do I connect my app to Unleash?
    a: "Create an API token first, because a new Unleash has none: under Admin settings, API access, make a backend token for your server code and a frontend token for browser or phone apps. A developer then adds an Unleash SDK to your app with your Unleash address and that token."
  - q: Can Unleash run A/B tests?
    a: "Yes, with variants: a flag can give users different versions of a feature and pass the version to your app. Unleash does not calculate test results itself, so you compare the versions in the analytics tool you already use, or choose [GrowthBook](/templates/growthbook/), which reads A/B test results from your own data."
  - q: How do I back up self-hosted Unleash?
    a: "Back up Unleash's PostgreSQL volume (unleash-db-data), which holds your flags, rollout rules, users, API tokens and event log, and keep a copy of the DB_PASSWORD and ADMIN_PASSWORD variables. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies the volume to S3-compatible storage on a schedule, and Restore puts it back."
screenshots:
  - src: screenshots/feature-flags.webp
    alt: "The Unleash project overview with a sidebar for Dashboard, Projects, Flags overview, Playground and Admin settings, and a Feature flags (6) list for a bakery's online shop: gift-cards, recipe-blog, pause-online-orders, loyalty-points, holiday-banner and new-checkout, each with a short description and on/off switches for the development and production environments"
    caption: "Every feature flag in one list, with a switch for each environment."
  - src: screenshots/flag-rollout.webp
    alt: "The Unleash page for the gift-cards permission flag: off in development, on in production with a Gradual rollout strategy whose constraint says userId is one of wholesale-001 and wholesale-002, with 100% of matching users included, and a Flag details panel on the right"
    caption: "A rollout rule that turns a feature on only for chosen customers."
  - src: screenshots/playground.webp
    alt: "The Unleash playground with the production environment selected, all projects, a context of userId wholesale-001 and a Try configuration button, above a results table listing gift-cards and holiday-banner as enabled in production"
    caption: "The Playground shows which flags a given user would get."
---

Unleash is a self-hosted, open-source feature flag platform and a free alternative to LaunchDarkly, Split and ConfigCat. It lets your team switch new features on and off without a new release, show a change to a share of users first, and turn it off at once if something breaks.

A developer wraps new code in a named flag, and from then on anyone on the team can control it from Unleash's dashboard, separately for development and production. An online shop, for example, could give a new checkout to 25% of customers, watch its orders for a day, then switch it on for everyone, or straight back off, without waiting for a developer.

Flag rules stay on your own server, and Unleash is built so that your users' details stay in your own apps. Unleash has SDKs for Node.js, Python, Java, Go, PHP, Ruby, .NET, React, iOS, Android and Flutter, and sends changes to Slack, Microsoft Teams or any webhook.

The free open-source edition, under the AGPL-3.0 licence, has no user limit but allows one project and two environments; single sign-on and change approvals are paid. Cloudgate installs Unleash with its database on a server Cloudgate provides or one you connect, with a secure web address, and creates the admin account for you.
