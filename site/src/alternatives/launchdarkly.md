---
apps:
  growthbook:
    fit: "Covers LaunchDarkly's core: feature flags with targeting rules, percentage rollouts and environments, libraries for the web, servers, iPhone and Android, plus A/B tests with results from your own data. Approvals, custom roles, safe rollouts and scheduled flags need a paid licence, and the free edition has one project."
    import: yes
  unleash:
    fit: "Covers LaunchDarkly's core flag work: flags per environment, percentage rollouts, targeting with constraints, kill switches, a playground and an event log, with SDKs for most languages. It has no LaunchDarkly importer and no built-in experiment results, and the free edition allows one project and two environments, without approvals, single sign-on or detailed roles."
    import: no
moving: |
  Use GrowthBook's LaunchDarkly importer, which brings over projects, environments and feature flags with their targeting and rollout rules, and check complex rules afterwards. Then a developer swaps the LaunchDarkly library in each app for GrowthBook's, pointed at your GrowthBook API address. Keep LaunchDarkly running until every app reads its flags from GrowthBook.

  Unleash has no LaunchDarkly importer. Its migration guide describes reading your flags through LaunchDarkly's REST API and creating them again through Unleash's Admin API; for a short list of flags, adding them by hand is quicker. Sign in as admin with the password Cloudgate created, create a backend and a frontend API token under Admin settings, API access, then swap the LaunchDarkly SDK in each app for Unleash's, pointed at your Unleash address.
faq:
  - q: "Can I import my LaunchDarkly flags?"
    a: "Into GrowthBook, yes: its LaunchDarkly importer brings over projects, environments and feature flags with their rules; check complex rules after importing. Unleash has no importer, so flags are recreated by hand or with a script against its Admin API."
  - q: "Should I choose GrowthBook or Unleash?"
    a: "Choose GrowthBook if you want to import your LaunchDarkly flags or run A/B tests with results from your own data. Choose Unleash if you mainly want flags: it has kill switches, several flag types, a playground for testing targeting and an event log, with no limit on users, though its free edition allows one project and two environments."
  - q: "Can GrowthBook or Unleash run A/B tests too?"
    a: "GrowthBook can: a flag can run an A/B test, and GrowthBook reads the results from your own database or analytics tool. Unleash flags can have variants, but Unleash does not calculate results; you read them in your own analytics."
  - q: "Do I need a data warehouse?"
    a: "Not for feature flags in either app. For GrowthBook's A/B test results, yes: it reads them from a database or analytics tool you already use, such as PostgreSQL, MySQL, BigQuery with Google Analytics 4, Snowflake or Mixpanel, and does not collect events itself."
cost: "Yes, both are free to self-host, and you pay only for your server. GrowthBook is open core: most of its code is MIT, with unlimited users, flags, experiments and traffic and one project, while the visual editor, safe rollouts, scheduled flags, SSO and advanced statistics need a paid Enterprise licence key. Unleash's open-source edition is AGPL-3.0, with no limit on users, one project, two environments and up to 5,000 flags; single sign-on, SCIM, detailed roles and change-request approvals need a paid Unleash edition."
developer: "Yes, once. Cloudgate installs GrowthBook or Unleash and gives it a secure web address, but a developer adds the app's library to your website or app, pointed at its API address with a key or token, before flags and tests work. After that, your team changes flags in the app's dashboard."
---

LaunchDarkly is a feature management platform: developers wrap new code in feature flags, then switch features on for chosen users, roll them out step by step and run experiments, from LaunchDarkly's cloud.

Teams look for an alternative because LaunchDarkly is a paid service that cannot be fully self-hosted, so their flag rules and targeting data live on its servers. A self-hosted GrowthBook keeps flags on your own server, with unlimited users and A/B testing included. Unleash, also self-hosted, focuses on flags and safe releases, with kill switches and no limit on users.
