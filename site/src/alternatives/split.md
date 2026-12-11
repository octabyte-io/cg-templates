---
apps:
  unleash:
    fit: "Covers Split's flag side: flags per environment, percentage rollouts that keep each user on the same version, targeting with constraints, kill switches, an event log and SDKs for most languages. Flags can have variants for A/B tests, but results are read in your own analytics, and single sign-on, approvals and detailed roles are paid."
    import: no
  flipt:
    fit: "Covers Split's flag side: on/off and variant flags, percentage rollouts that keep each user on the same result, segments that target users by any attribute, namespaces for each environment and an evaluation console, with SDKs for servers, browsers and phones. It has no experiment statistics, no approvals and no Split importer, and this install signs in with one shared admin password; everything in Flipt v1 is free, with no project limits."
    import: no
moving: |
  Unleash cannot import from Split, so recreate your flags. Sign in as admin with the password Cloudgate created, create a backend and a frontend API token under Admin settings, API access, and add each flag with its rollout and constraints, by hand or through Unleash's Admin API. A developer then swaps the Split SDK in each app for Unleash's, pointed at your Unleash address with those tokens. Move a few flags at a time, and keep Split until every app reads its flags from Unleash.

  Flipt cannot import from Split either. Sign in as admin with the password Cloudgate shows, add each flag with its segments and rollouts, and give your apps the client token Cloudgate created. A developer swaps the Split SDK for Flipt's, or for the OpenFeature SDK with Flipt's provider, so a later change of flag service doesn't touch your flag checks.
faq:
  - q: "Can Unleash or Flipt run A/B tests like Split?"
    a: "Partly. Unleash and Flipt flags can have variants, so different users see different versions, but neither calculates the results; you read them in your own analytics tool."
  - q: "Should I choose Unleash or Flipt instead of Split?"
    a: "Choose Unleash for per-person accounts, kill switches, a playground and an event log, within its free edition's one project and two environments. Choose Flipt if you want flags, segments and rollouts with no paid tier or project limits on a very small server, and can live with one shared admin password."
  - q: "What are the limits of the free Unleash?"
    a: "One project, two environments (development and production) and up to 5,000 feature flags, with no limit on users. Single sign-on, SCIM, detailed roles and change-request approvals are in Unleash's paid editions."
  - q: "Is Unleash open source?"
    a: "Yes. Since version 8 it is under the AGPL-3.0 licence; the older 7.x releases were Apache-2.0."
cost: "Yes, both are free to self-host, and you pay only for your server. The open-source edition of Unleash is free under the AGPL-3.0 licence, with no limit on users. It allows one project, two environments and up to 5,000 feature flags; single sign-on, SCIM, detailed roles and change-request approvals need a paid Unleash edition. Flipt v1 is GPL-3.0 with no paid features or project limits; Flipt's newer v2 is under a different, source-available licence and is not what Cloudgate installs."
developer: "Yes, once. Cloudgate installs Unleash or Flipt and gives it a secure web address, but a developer adds the app's SDK to each of your apps, with an API token, before flags do anything. After that, your team turns flags on and off in the dashboard."
---

Split, now Harness Feature Management & Experimentation, is a cloud service for feature flags and experiments: developers release code behind flags, roll features out to chosen users and measure the effect with built-in statistics.

Teams look for an alternative when they mainly use the flags and don't want a paid cloud service for them, or want their flag rules on their own server. A self-hosted Unleash does the flag work with no limit on users, and Flipt does it with no paid tier at all; with either, experiment results come from your own analytics.
