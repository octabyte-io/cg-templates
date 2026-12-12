---
tagline: Self-hosted feature flags, gradual rollouts and A/B tests.
category: developer-tools
alternativeTo: [launchdarkly, configcat, split]
ease: some-setup
easeNote: You sign in with your admin email, name your first project, then a developer adds a FeatBit SDK to your app so it can read its flags.
license: MIT
goodFor: Teams that want a LaunchDarkly-style dashboard with no fee per seat or user
features:
  - title: Turn features on and off without a release
    text: Each flag has its own switch in every environment, such as Dev and Prod, and asks you to confirm before it changes.
  - title: Roll out to a share of users
    text: Serve a new feature to a percentage of users first, then raise it step by step.
  - title: Target chosen users
    text: Pick individual users by key, or write rules on their details, such as country or plan.
  - title: Group users into segments
    text: Save a group of users once and reuse it in the targeting of any flag.
  - title: Run A/B tests
    text: Set up experiments and metrics to compare two versions of a feature before you keep one.
  - title: See who changed what
    text: An audit log and each flag's history record every change, and insights show how a flag is served.
  - title: Connect your apps and tools
    text: SDKs for JavaScript, React, React Native, Node.js, .NET, Java, Python, Go, Ruby, Rust and Android, plus webhooks, triggers and an API.
switching:
  gain:
    - No fee per seat or per monthly user on your own server
    - Flag rules and your users' details stay on your server
    - Experiments, segments and an audit log in the free edition
    - MIT-licensed code you can read and change
  different:
    - Change approvals, scheduled changes, single sign-on and fine-grained access need a paid FeatBit licence
    - There is no importer for LaunchDarkly, ConfigCat or Split, so flags are recreated by hand
    - The console shows Enterprise features, such as Change requests, that stay locked without a licence
faq:
  - q: Is FeatBit free?
    a: "Yes, self-hosted FeatBit is free in its Foundation edition, with no limit on seats, monthly users, projects or connected apps. It is open core: the code is MIT-licensed, but change approvals, scheduled changes, single sign-on, multiple organizations, global users, shareable segments, fine-grained access control and flag comparison need a paid licence key. You pay only for your server."
  - q: Is FeatBit a good alternative to LaunchDarkly?
    a: "Yes, for teams that want LaunchDarkly's core on their own server: feature flags per environment, percentage rollouts, user targeting, segments, experiments and an audit log, with SDKs for most languages. LaunchDarkly's approvals, scheduling and single sign-on are in FeatBit's paid licence, not the free edition."
  - q: How do I sign in to self-hosted FeatBit the first time?
    a: "Sign in at your FeatBit address with the admin email you typed during setup, exactly as you typed it, and the password Cloudgate generated, which is the ADMIN_PASSWORD on the stack's Variables tab ([user guide](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file)). FeatBit's usual test account is not created, and there is no public sign-up page. FeatBit then walks you through your organization and first project."
  - q: How do I connect my app to FeatBit?
    a: "A developer adds a FeatBit SDK to your app with the environment's secret key and the address of FeatBit's evaluation server, both shown in the FeatBit console. Cloudgate gives FeatBit three addresses: the console you sign in to, its API, and the evaluation server your apps connect to."
  - q: Can I import my flags from LaunchDarkly into FeatBit?
    a: "No, FeatBit has no importer for LaunchDarkly, ConfigCat or Split. Recreate your flags and their targeting rules in FeatBit, then switch each part of your app to the FeatBit SDK."
  - q: Which SDKs does FeatBit have?
    a: "FeatBit has official SDKs for Node.js, .NET, Java, Python, Ruby, Go and Rust on the server, and JavaScript, React, React Native, Android and .NET on the client, plus a community iOS SDK and OpenFeature providers."
  - q: How do I back up self-hosted FeatBit?
    a: "Back up FeatBit's PostgreSQL volume (featbit-db-data), which holds your projects, flags, targeting rules, segments, users and audit log, and the Redis volume (featbit-redis-data), and keep a copy of the DB_PASSWORD, JWT_KEY and ADMIN_PASSWORD variables. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back."
screenshots:
  - src: screenshots/feature-flags.webp
    alt: "The FeatBit feature flags list for a bakery's online shop in the Dev environment, with a sidebar for Feature flags, Segments, End users, Audit logs, Experiments, Metrics, Webhooks and Access tokens, and six flags (Pre-order cakes, Loyalty points, Seasonal menu banner, Next-day delivery, Gift cards and Checkout redesign), each with an on/off switch, the value it serves and the date it last changed"
    caption: "Every feature flag in one list, with its switch and what it serves."
  - src: screenshots/flag-targeting.webp
    alt: "The Targeting tab of FeatBit's Checkout redesign flag, switched on, with a default rule serving True when on and False when off, boxes to target individual users for True and False, an empty targeting rules section with an Add rule button, and a Review & save button"
    caption: "A flag's targeting: who gets which version, by user or by rule."
---

FeatBit is a self-hosted, open-core feature flag platform and an alternative to LaunchDarkly, ConfigCat and Split. It lets your team switch new features on and off without a new release, show a change to a share of users first, run A/B tests, and turn a feature off at once if something breaks.

A developer wraps new code in a named flag; from then on anyone on the team can control it from FeatBit's dashboard, separately for each environment. A bakery's online shop, for example, could give a new checkout to 10% of customers, check orders for a day, then switch it on for everyone, or straight back off.

FeatBit has SDKs for most languages, browsers and phones, and sends changes to webhooks. Its free edition has no limit on seats or monthly users; its code is MIT-licensed, but change approvals, scheduled changes, single sign-on and fine-grained access control need a paid licence key.

Cloudgate installs FeatBit with its database on a server Cloudgate provides or one you connect, gives it secure web addresses for the console, its API and the server your apps connect to, and creates the admin account for you.
