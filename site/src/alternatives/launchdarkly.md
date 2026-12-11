---
apps:
  growthbook:
    fit: "Covers LaunchDarkly's core: feature flags with targeting rules, percentage rollouts and environments, libraries for the web, servers, iPhone and Android, plus A/B tests with results from your own data. Approvals, custom roles, safe rollouts and scheduled flags need a paid licence, and the free edition has one project."
    import: yes
  unleash:
    fit: "Covers LaunchDarkly's core flag work: flags per environment, percentage rollouts, targeting with constraints, kill switches, a playground and an event log, with SDKs for most languages. It has no LaunchDarkly importer and no built-in experiment results, and the free edition allows one project and two environments, without approvals, single sign-on or detailed roles."
    import: no
  featbit:
    fit: "The closest to LaunchDarkly's dashboard: flags with on/off, string, number and JSON values per project and environment, targeting of chosen users and rules, percentage rollouts, segments, experiments with metrics, an audit log and per-flag history, with SDKs for most languages. It has no LaunchDarkly importer, and approvals, scheduled flag changes, single sign-on and fine-grained access control need a paid licence key."
    import: no
  go-feature-flag:
    fit: "Covers LaunchDarkly's flag evaluation for developers: targeting rules, percentage, progressive and scheduled rollouts and A/B experiment windows, read through OpenFeature SDKs for most languages. It has no dashboard: flags live in a YAML file you edit, ideally reviewed in Git, so there is no web screen for approvals, audit or non-developers, and no importer."
    import: no
moving: |
  Use GrowthBook's LaunchDarkly importer, which brings over projects, environments and feature flags with their targeting and rollout rules, and check complex rules afterwards. Then a developer swaps the LaunchDarkly library in each app for GrowthBook's, pointed at your GrowthBook API address. Keep LaunchDarkly running until every app reads its flags from GrowthBook.

  Unleash has no LaunchDarkly importer. Its migration guide describes reading your flags through LaunchDarkly's REST API and creating them again through Unleash's Admin API; for a short list of flags, adding them by hand is quicker. Sign in as admin with the password Cloudgate created, create a backend and a frontend API token under Admin settings, API access, then swap the LaunchDarkly SDK in each app for Unleash's, pointed at your Unleash address.

  FeatBit has no LaunchDarkly importer either. Sign in with the admin email you typed at setup and the password Cloudgate created, shown on the app's variables page; FeatBit's onboarding creates your organisation and a project with its environments, each with its own SDK key. Recreate each flag with its targeting and rollout, then swap the LaunchDarkly SDK in each app for FeatBit's, pointed at your FeatBit evaluation server address.

  GO Feature Flag has no importer and no dashboard. Write each flag, its variations, targeting rules and rollout into the flags file on the app in Cloudgate, or point it at a file in your own Git repository; it reloads the file within seconds. A developer then swaps the LaunchDarkly SDK for an OpenFeature provider for GO Feature Flag, sending the API key Cloudgate generated, shown on the app's variables page.
faq:
  - q: "Can I import my LaunchDarkly flags?"
    a: "Into GrowthBook, yes: its LaunchDarkly importer brings over projects, environments and feature flags with their rules; check complex rules after importing. Unleash, FeatBit and GO Feature Flag have no importer, so flags are recreated by hand, with a script against an API, or as entries in GO Feature Flag's flags file."
  - q: "Should I choose GrowthBook or Unleash?"
    a: "Choose GrowthBook if you want to import your LaunchDarkly flags or run A/B tests with results from your own data. Choose Unleash if you mainly want flags: it has kill switches, several flag types, a playground for testing targeting and an event log, with no limit on users, though its free edition allows one project and two environments."
  - q: "Should I choose FeatBit or GO Feature Flag instead?"
    a: "Choose FeatBit if you want a dashboard that looks and works most like LaunchDarkly's, with segments, experiments and an audit log, and no limit on users or projects in its free edition. Choose GO Feature Flag if your developers want flags as code: a YAML file reviewed in Git, a small server with no database, and no dashboard at all."
  - q: "Can GrowthBook or Unleash run A/B tests too?"
    a: "GrowthBook can: a flag can run an A/B test, and GrowthBook reads the results from your own database or analytics tool. Unleash flags can have variants, but Unleash does not calculate results; you read them in your own analytics."
  - q: "Do I need a data warehouse?"
    a: "Not for feature flags in either app. For GrowthBook's A/B test results, yes: it reads them from a database or analytics tool you already use, such as PostgreSQL, MySQL, BigQuery with Google Analytics 4, Snowflake or Mixpanel, and does not collect events itself."
cost: "Yes, all four are free to self-host, and you pay only for your server. GrowthBook is open core: most of its code is MIT, with unlimited users, flags, experiments and traffic and one project, while the visual editor, safe rollouts, scheduled flags, SSO and advanced statistics need a paid Enterprise licence key. Unleash's open-source edition is AGPL-3.0, with no limit on users, one project, two environments and up to 5,000 flags; single sign-on, SCIM, detailed roles and change-request approvals need a paid Unleash edition. FeatBit is also open core: its code is MIT and its free edition has no limit on users, monthly active users or projects, while approvals, scheduled flag changes, single sign-on and fine-grained access control need a paid licence key. GO Feature Flag is MIT, with every feature free."
developer: "Yes, once. Cloudgate installs the app and gives it a secure web address, but a developer adds the app's library to your website or app, pointed at its API address with a key or token, before flags and tests work. After that, your team changes flags in the dashboard of GrowthBook, Unleash or FeatBit; GO Feature Flag has no dashboard, so its flags are changed by editing a file."
---

LaunchDarkly is a feature management platform: developers wrap new code in feature flags, then switch features on for chosen users, roll them out step by step and run experiments, from LaunchDarkly's cloud.

Teams look for an alternative because LaunchDarkly is a paid service that cannot be fully self-hosted, so their flag rules and targeting data live on its servers. A self-hosted GrowthBook keeps flags on your own server, with unlimited users and A/B testing included. Unleash, also self-hosted, focuses on flags and safe releases, with kill switches and no limit on users. FeatBit has the dashboard closest to LaunchDarkly's, and GO Feature Flag keeps flags as a file in Git with no dashboard at all.

