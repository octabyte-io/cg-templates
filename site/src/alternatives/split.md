---
apps:
  unleash:
    fit: "Covers Split's flag side: flags per environment, percentage rollouts that keep each user on the same version, targeting with constraints, kill switches, an event log and SDKs for most languages. Flags can have variants for A/B tests, but results are read in your own analytics, and single sign-on, approvals and detailed roles are paid."
    import: no
  featbit:
    fit: "Covers both of Split's halves: flags per project and environment with user targeting, rules and percentage rollouts, plus experiments that measure flags against metrics your apps send. It has an audit log and SDKs for most languages; approvals, scheduled flag changes, single sign-on and fine-grained access control need a paid licence key."
    import: no
  go-feature-flag:
    fit: "Covers Split's flag evaluation for developers: targeting rules, percentage, progressive and scheduled rollouts and A/B experiment windows, through OpenFeature SDKs. It exports every evaluation to your own storage or data warehouse but does not calculate experiment results, and it has no dashboard: flags are a YAML file you edit."
    import: no
moving: |
  Unleash cannot import from Split, so recreate your flags. Sign in as admin with the password Cloudgate created, create a backend and a frontend API token under Admin settings, API access, and add each flag with its rollout and constraints, by hand or through Unleash's Admin API. A developer then swaps the Split SDK in each app for Unleash's, pointed at your Unleash address with those tokens. Move a few flags at a time, and keep Split until every app reads its flags from Unleash.

  FeatBit cannot import from Split either. Sign in with the admin email you typed at setup and the password Cloudgate created, shown on the app's variables page, let the onboarding create your project and environments, and recreate each flag with its targeting and rollout. Swap the Split SDK for FeatBit's, pointed at your FeatBit evaluation server address, and add the metrics you want experiments to measure.

  GO Feature Flag has no importer and no dashboard. Write each flag into the flags file on the app in Cloudgate, or point it at a file in your own Git repository; it reloads the file within seconds. A developer swaps the Split SDK for an OpenFeature provider for GO Feature Flag, sending the API key shown on the app's variables page.
faq:
  - q: "Can Unleash run A/B tests like Split?"
    a: "Partly. Unleash flags can have variants, so different users see different versions, but Unleash does not calculate the results; you read them in your own analytics tool."
  - q: "What are the limits of the free Unleash?"
    a: "One project, two environments (development and production) and up to 5,000 feature flags, with no limit on users. Single sign-on, SCIM, detailed roles and change-request approvals are in Unleash's paid editions."
  - q: "Which of these can measure experiments like Split?"
    a: "FeatBit: it runs experiments on flags against metrics your apps send and shows the results. Unleash and GO Feature Flag only split users between variations; you read the results in your own analytics, and GO Feature Flag can export every evaluation to your data store for that."
  - q: "Should I choose FeatBit or GO Feature Flag instead of Unleash?"
    a: "Choose FeatBit for a dashboard with experiments and no limit on projects in its free edition. Choose GO Feature Flag if your developers want flags as a YAML file reviewed in Git, on a small server with no database and no dashboard."
  - q: "Is Unleash open source?"
    a: "Yes. Since version 8 it is under the AGPL-3.0 licence; the older 7.x releases were Apache-2.0."
cost: "Yes, all three are free to self-host, and you pay only for your server. The open-source edition of Unleash is AGPL-3.0, with no limit on users, one project, two environments and up to 5,000 feature flags; single sign-on, SCIM, detailed roles and change-request approvals need a paid Unleash edition. FeatBit is open core: its code is MIT and its free edition has no limit on users, monthly active users or projects, while approvals, scheduled flag changes, single sign-on and fine-grained access control need a paid licence key. GO Feature Flag is MIT, with every feature free."
developer: "Yes, once. Cloudgate installs the app and gives it a secure web address, but a developer creates keys or tokens and adds the app's SDK to each app before flags do anything. After that, your team turns flags on and off in the Unleash or FeatBit dashboard; GO Feature Flag has no dashboard, so its flags are changed by editing a file."
---

Split, now Harness Feature Management & Experimentation, is a cloud service for feature flags and experiments: developers release code behind flags, roll features out to chosen users and measure the effect with built-in statistics.

Teams look for an alternative when they mainly use the flags and don't want a paid cloud service for them, or want their flag rules on their own server. A self-hosted Unleash does the flag work with no limit on users, while experiment results come from your own analytics. FeatBit adds experiments with metrics in its own dashboard, and GO Feature Flag keeps flags as a file in Git for teams that want no dashboard.

