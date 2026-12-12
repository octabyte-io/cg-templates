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
moving: |
  Unleash cannot import from ConfigCat, so recreate your flags. Sign in as admin with the password Cloudgate created, create a backend and a frontend API token under Admin settings, API access, and add each flag with its rollout and targeting, by hand or through Unleash's Admin API. A developer then swaps the ConfigCat SDK in each app for Unleash's, pointed at your Unleash address with those tokens. Keep ConfigCat until every app reads its flags from Unleash.

  FeatBit cannot import from ConfigCat either. Sign in with the admin email you typed at setup and the password Cloudgate created, shown on the app's variables page, let the onboarding create your project and environments, and recreate each flag with its targeting and rollout. A developer swaps the ConfigCat SDK for FeatBit's, pointed at your FeatBit evaluation server address.

  GO Feature Flag has no importer and no dashboard. Write each flag into the flags file on the app in Cloudgate, or point it at a file in your own Git repository; it reloads the file within seconds. A developer swaps the ConfigCat SDK for an OpenFeature provider for GO Feature Flag, sending the API key shown on the app's variables page.
faq:
  - q: "Can I import my ConfigCat flags into Unleash?"
    a: "No. Unleash imports only its own JSON export format, so recreate your flags in the dashboard or through its Admin API. FeatBit and GO Feature Flag have no ConfigCat importer either."
  - q: "Should I choose FeatBit or GO Feature Flag instead of Unleash?"
    a: "Choose FeatBit for a dashboard with segments, experiments and no limit on projects in its free edition. Choose GO Feature Flag if your developers want flags as a YAML file reviewed in Git, on a small server with no database and no dashboard."
  - q: "Can I test who gets a flag before turning it on?"
    a: "Yes. Unleash's Playground shows which flags a given user would get in an environment before a change goes live."
  - q: "What are the limits of the free Unleash?"
    a: "One project, two environments (development and production) and up to 5,000 feature flags, with no limit on users. Single sign-on, SCIM, detailed roles and change-request approvals are in Unleash's paid editions."
cost: "Yes, all three are free to self-host, and you pay only for your server. The open-source edition of Unleash is AGPL-3.0, with no limit on users, one project, two environments and up to 5,000 feature flags; single sign-on, SCIM, detailed roles and change-request approvals need a paid Unleash edition. FeatBit is open core: its code is MIT and its free edition has no limit on users, monthly active users or projects, while approvals, scheduled flag changes, single sign-on and fine-grained access control need a paid licence key. GO Feature Flag is MIT, with every feature free."
developer: "Yes, once. Cloudgate installs the app and gives it a secure web address, but a developer creates keys or tokens and adds the app's SDK to each app before flags do anything. After that, your team turns flags on and off in the Unleash or FeatBit dashboard; GO Feature Flag has no dashboard, so its flags are changed by editing a file."
---

ConfigCat is a hosted feature flag service: developers wrap features in flags, then switch them on, roll them out by percentage or target chosen users from its dashboard. It has a free tier and paid plans by usage.

Teams look for an alternative when they want their flags on their own server, with no usage-based plan. Unleash does that, with no limit on users, though its free edition is built for one project. FeatBit's free edition has no project limit, and GO Feature Flag keeps flags as a file in Git for teams that want no dashboard.

