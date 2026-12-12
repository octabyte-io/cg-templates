---
apps:
  unleash:
    fit: "Does the same core job: flags per environment, percentage rollouts, targeting chosen users, kill switches, an event log, a playground that shows who gets which flag, and SDKs for servers, browsers and phones. ConfigCat is hosted, so there is no server to run; Unleash's free edition has one project and two environments, and no single sign-on."
    import: no
  featbit:
    fit: "Does the same job from a dashboard: flags with on/off, string, number and JSON values per project and environment, targeting of chosen users and rules, percentage rollouts, segments and an audit log, with SDKs for servers, browsers and phones. Its free edition has no limit on users or projects; approvals, scheduled flag changes and single sign-on need a paid licence key."
    import: no
  go-feature-flag:
    fit: "Does ConfigCat's flag evaluation for developers: targeting rules and percentage, progressive and scheduled rollouts, read through OpenFeature SDKs for servers, browsers and phones. It has no dashboard: flags are a YAML file you edit, ideally reviewed in Git, so it suits teams where only developers change flags."
    import: no
  flipt:
    fit: "Does ConfigCat's core job: on/off and variant flags, percentage rollouts, segments that target users by any attribute, namespaces for each environment and a console that shows who gets which value, with SDKs for servers, browsers and phones. Everything in Flipt v1 is free with no project or environment limits, and it runs on a very small server; there are no per-person accounts in this install, only one shared admin password, and no ConfigCat importer."
    import: no
  flagsmith:
    fit: "Does ConfigCat's two jobs, flags and remote config: flags per environment with values your app reads at runtime, segments, per-user overrides, gradual rollouts, an audit log and SDKs for more than 15 languages, with no limit on projects, environments or API requests. Approvals, scheduled flags, roles, single sign-on and real-time updates need a paid Enterprise licence."
    import: no
moving: |
  Unleash cannot import from ConfigCat, so recreate your flags. Sign in as admin with the password Cloudgate created, create a backend and a frontend API token under Admin settings, API access, and add each flag with its rollout and targeting, by hand or through Unleash's Admin API. A developer then swaps the ConfigCat SDK in each app for Unleash's, pointed at your Unleash address with those tokens. Keep ConfigCat until every app reads its flags from Unleash.

  FeatBit cannot import from ConfigCat either. Sign in with the admin email you typed at setup and the password Cloudgate created, shown on the app's variables page, let the onboarding create your project and environments, and recreate each flag with its targeting and rollout. A developer swaps the ConfigCat SDK for FeatBit's, pointed at your FeatBit evaluation server address.

  GO Feature Flag has no importer and no dashboard. Write each flag into the flags file on the app in Cloudgate, or point it at a file in your own Git repository; it reloads the file within seconds. A developer swaps the ConfigCat SDK for an OpenFeature provider for GO Feature Flag, sending the API key shown on the app's variables page.

  Flipt cannot import from ConfigCat either. Sign in as admin with the password Cloudgate shows, add each flag with its segments and rollouts, and give your apps the client token Cloudgate created. A developer swaps the ConfigCat SDK for Flipt's, or for the OpenFeature SDK with Flipt's provider, so a later change of flag service doesn't touch your flag checks.

  Flagsmith cannot import from ConfigCat either. Open Flagsmith's address and choose Get Started to create the admin account and your first organisation, then create a project, whose environments each have their own SDK key. Add each flag and setting with its value, segments and rollout, by hand or through Flagsmith's Admin API, and a developer swaps the ConfigCat SDK in each app for Flagsmith's, pointed at your Flagsmith address. Keep ConfigCat until every app reads from Flagsmith.
faq:
  - q: "Can I import my ConfigCat flags into Unleash?"
    a: "No. Unleash imports only its own JSON export format, so recreate your flags in the dashboard or through its Admin API. FeatBit, GO Feature Flag and Flipt have no ConfigCat importer either; Flipt imports only its own export format."
  - q: "Should I choose FeatBit, GO Feature Flag or Flipt instead of Unleash?"
    a: "Choose Unleash for per-person accounts, kill switches, a playground and an event log, within its free edition's one project and two environments. Choose FeatBit for a dashboard with segments, experiments and no limit on projects in its free edition. Choose GO Feature Flag if your developers want flags as a YAML file reviewed in Git, on a small server with no database and no dashboard. Choose Flipt for flags, segments and rollouts with no paid tier and no project or environment limits, on a very small server, if one shared admin password is enough."
  - q: "Can I test who gets a flag before turning it on?"
    a: "Yes. Unleash's Playground shows which flags a given user would get in an environment before a change goes live, and Flipt's Console shows which value a given user and context would get and which segment matched."
  - q: "What are the limits of the free Unleash?"
    a: "One project, two environments (development and production) and up to 5,000 feature flags, with no limit on users. Single sign-on, SCIM, detailed roles and change-request approvals are in Unleash's paid editions."
  - q: "Can Flagsmith store settings as well as on/off flags, like ConfigCat?"
    a: "Yes. A Flagsmith flag can carry a value, such as text, a number or JSON, that your app reads at runtime, and the value can differ by environment, segment or user."
  - q: "Should I choose Unleash or Flagsmith?"
    a: "Choose Unleash for flags with kill switches, a playground and an event log, if one project and two environments are enough. Choose Flagsmith if you need several projects or environments, or settings with values as well as on/off flags."
cost: "Yes, all five are free to self-host, and you pay only for your server. The open-source edition of Unleash is AGPL-3.0, with no limit on users, one project, two environments and up to 5,000 feature flags; single sign-on, SCIM, detailed roles and change-request approvals need a paid Unleash edition. FeatBit is open core: its code is MIT and its free edition has no limit on users, monthly active users or projects, while approvals, scheduled flag changes, single sign-on and fine-grained access control need a paid licence key. GO Feature Flag is MIT, with every feature free. Flipt v1 is GPL-3.0 with no paid features or project limits; Flipt's newer v2 is under a different, source-available licence and is not what Cloudgate installs. Flagsmith's open-source build is BSD-3-Clause, with no limit on API requests, projects or environments; approvals, scheduled flags, roles, single sign-on and real-time flag updates need its paid Enterprise edition."
developer: "Yes, once. Cloudgate installs the app and gives it a secure web address, but a developer creates keys or tokens and adds the app's SDK to each app before flags do anything. After that, your team turns flags on and off in the Unleash, FeatBit, Flipt or Flagsmith dashboard; GO Feature Flag has no dashboard, so its flags are changed by editing a file."
---

ConfigCat is a hosted feature flag service: developers wrap features in flags, then switch them on, roll them out by percentage or target chosen users from its dashboard. It has a free tier and paid plans by usage.

Teams look for an alternative when they want their flags on their own server, with no usage-based plan. Unleash does that, with no limit on users, though its free edition is built for one project. FeatBit's free edition has no project limit, and GO Feature Flag keeps flags as a file in Git for teams that want no dashboard. Flipt does it with no paid tier and no project limits, in a smaller app with fewer team features.

Flagsmith is the closest match to ConfigCat's mix of flags and settings: flags that carry values your app reads at runtime, with no limit on projects, environments or API requests in its open-source build.
