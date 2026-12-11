---
apps:
  unleash:
    fit: "Does the same core job: flags per environment, percentage rollouts, targeting chosen users, kill switches, an event log, a playground that shows who gets which flag, and SDKs for servers, browsers and phones. ConfigCat is hosted, so there is no server to run; Unleash's free edition has one project and two environments, and no single sign-on."
    import: no
  flipt:
    fit: "Does ConfigCat's core job: on/off and variant flags, percentage rollouts, segments that target users by any attribute, namespaces for each environment and a console that shows who gets which value, with SDKs for servers, browsers and phones. Everything in Flipt v1 is free with no project or environment limits, and it runs on a very small server; there are no per-person accounts in this install, only one shared admin password, and no ConfigCat importer."
    import: no
moving: |
  Unleash cannot import from ConfigCat, so recreate your flags. Sign in as admin with the password Cloudgate created, create a backend and a frontend API token under Admin settings, API access, and add each flag with its rollout and targeting, by hand or through Unleash's Admin API. A developer then swaps the ConfigCat SDK in each app for Unleash's, pointed at your Unleash address with those tokens. Keep ConfigCat until every app reads its flags from Unleash.

  Flipt cannot import from ConfigCat either. Sign in as admin with the password Cloudgate shows, add each flag with its segments and rollouts, and give your apps the client token Cloudgate created. A developer swaps the ConfigCat SDK for Flipt's, or for the OpenFeature SDK with Flipt's provider, so a later change of flag service doesn't touch your flag checks.
faq:
  - q: "Can I import my ConfigCat flags into Unleash or Flipt?"
    a: "No. Unleash and Flipt each import only their own export format, so recreate your flags in the dashboard or through the app's API."
  - q: "Should I choose Unleash or Flipt instead of ConfigCat?"
    a: "Choose Unleash for per-person accounts, kill switches, a playground and an event log, within its free edition's one project and two environments. Choose Flipt for flags, segments and rollouts with no paid tier and no project or environment limits, on a very small server, if one shared admin password is enough."
  - q: "Can I test who gets a flag before turning it on?"
    a: "Yes. Unleash's Playground shows which flags a given user would get in an environment before a change goes live, and Flipt's Console shows which value a given user and context would get and which segment matched."
  - q: "What are the limits of the free Unleash?"
    a: "One project, two environments (development and production) and up to 5,000 feature flags, with no limit on users. Single sign-on, SCIM, detailed roles and change-request approvals are in Unleash's paid editions."
cost: "Yes, both are free to self-host, and you pay only for your server. The open-source edition of Unleash is free under the AGPL-3.0 licence, with no limit on users. It allows one project, two environments and up to 5,000 feature flags; single sign-on, SCIM, detailed roles and change-request approvals need a paid Unleash edition. Flipt v1 is GPL-3.0 with no paid features or project limits; Flipt's newer v2 is under a different, source-available licence and is not what Cloudgate installs."
developer: "Yes, once. Cloudgate installs Unleash or Flipt and gives it a secure web address, but a developer adds the app's SDK to each of your apps, with an API token, before flags do anything. After that, your team turns flags on and off in the dashboard."
---

ConfigCat is a hosted feature flag service: developers wrap features in flags, then switch them on, roll them out by percentage or target chosen users from its dashboard. It has a free tier and paid plans by usage.

Teams look for an alternative when they want their flags on their own server, with no usage-based plan. Unleash does that, with no limit on users, though its free edition is built for one project. Flipt does it with no paid tier and no project limits, in a smaller app with fewer team features.
