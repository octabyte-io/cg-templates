---
apps:
  unleash:
    fit: "Covers Split's flag side: flags per environment, percentage rollouts that keep each user on the same version, targeting with constraints, kill switches, an event log and SDKs for most languages. Flags can have variants for A/B tests, but results are read in your own analytics, and single sign-on, approvals and detailed roles are paid."
    import: no
  flagsmith:
    fit: "Covers Split's flags with remote config added: flags per environment, segments, per-user overrides, gradual rollouts and A/B and multivariate tests, with an audit log and SDKs for more than 15 languages, and no limit on projects or environments. Its experimentation is in beta, with less statistical depth than Split's, and approvals, roles and single sign-on need a paid Enterprise licence."
    import: no
moving: |
  Unleash cannot import from Split, so recreate your flags. Sign in as admin with the password Cloudgate created, create a backend and a frontend API token under Admin settings, API access, and add each flag with its rollout and constraints, by hand or through Unleash's Admin API. A developer then swaps the Split SDK in each app for Unleash's, pointed at your Unleash address with those tokens. Move a few flags at a time, and keep Split until every app reads its flags from Unleash.

  Flagsmith cannot import from Split either. Open Flagsmith's address and choose Get Started to create the admin account and your first organisation, then create a project, whose environments each have their own SDK key. Add each flag with its value, segments and rollout, by hand or through Flagsmith's Admin API, and a developer swaps the Split SDK in each app for Flagsmith's, pointed at your Flagsmith address with the environment's key. Keep Split until every app reads its flags from Flagsmith.
faq:
  - q: "Can Unleash run A/B tests like Split?"
    a: "Partly. Unleash flags can have variants, so different users see different versions, but Unleash does not calculate the results; you read them in your own analytics tool."
  - q: "What are the limits of the free Unleash?"
    a: "One project, two environments (development and production) and up to 5,000 feature flags, with no limit on users. Single sign-on, SCIM, detailed roles and change-request approvals are in Unleash's paid editions."
  - q: "Can Flagsmith run experiments like Split?"
    a: "Partly. Flagsmith runs A/B and multivariate tests on segments, and its experimentation feature, in beta, works in the open-source build, but it has less statistical depth than Split's built-in analysis."
  - q: "Should I choose Unleash or Flagsmith?"
    a: "Choose Unleash for flags with kill switches, a playground and an event log, if one project and two environments are enough. Choose Flagsmith if you need several projects or environments, remote config values or A/B tests, with no limit on API requests."
  - q: "Is Unleash open source?"
    a: "Yes. Since version 8 it is under the AGPL-3.0 licence; the older 7.x releases were Apache-2.0."
cost: "Yes, the open-source edition of Unleash is free under the AGPL-3.0 licence, with no limit on users, and you pay only for your server. It allows one project, two environments and up to 5,000 feature flags; single sign-on, SCIM, detailed roles and change-request approvals need a paid Unleash edition. Flagsmith's open-source build is BSD-3-Clause, with no limit on API requests, projects or environments; approvals, scheduled flags, roles, single sign-on and real-time flag updates need its paid Enterprise edition."
developer: "Yes, once. Cloudgate installs Unleash or Flagsmith and gives it a secure web address, but a developer adds the app's SDK to each app, with an API token or environment key, before flags do anything. After that, your team turns flags on and off in the dashboard."
---

Split, now Harness Feature Management & Experimentation, is a cloud service for feature flags and experiments: developers release code behind flags, roll features out to chosen users and measure the effect with built-in statistics.

Teams look for an alternative when they mainly use the flags and don't want a paid cloud service for them, or want their flag rules on their own server. A self-hosted Unleash does the flag work with no limit on users, while experiment results come from your own analytics.

Flagsmith is another self-hosted option, with flags, remote config values and A/B tests, and no limit on projects, environments or API requests in its open-source build; its experimentation is still in beta.
