---
apps:
  unleash:
    fit: "Does the same core job: flags per environment, percentage rollouts, targeting chosen users, kill switches, an event log, a playground that shows who gets which flag, and SDKs for servers, browsers and phones. ConfigCat is hosted, so there is no server to run; Unleash's free edition has one project and two environments, and no single sign-on."
    import: no
moving: |
  Unleash cannot import from ConfigCat, so recreate your flags. Sign in as admin with the password Cloudgate created, create a backend and a frontend API token under Admin settings, API access, and add each flag with its rollout and targeting, by hand or through Unleash's Admin API. A developer then swaps the ConfigCat SDK in each app for Unleash's, pointed at your Unleash address with those tokens. Keep ConfigCat until every app reads its flags from Unleash.
faq:
  - q: "Can I import my ConfigCat flags into Unleash?"
    a: "No. Unleash imports only its own JSON export format, so recreate your flags in the dashboard or through its Admin API."
  - q: "Can I test who gets a flag before turning it on?"
    a: "Yes. Unleash's Playground shows which flags a given user would get in an environment before a change goes live."
  - q: "What are the limits of the free Unleash?"
    a: "One project, two environments (development and production) and up to 5,000 feature flags, with no limit on users. Single sign-on, SCIM, detailed roles and change-request approvals are in Unleash's paid editions."
cost: "Yes, the open-source edition of Unleash is free under the AGPL-3.0 licence, with no limit on users, and you pay only for your server. It allows one project, two environments and up to 5,000 feature flags; single sign-on, SCIM, detailed roles and change-request approvals need a paid Unleash edition."
developer: "Yes, once. Cloudgate installs Unleash and gives it a secure web address, but a developer creates API tokens and adds an Unleash SDK to each app before flags do anything. After that, your team turns flags on and off in the Unleash dashboard."
---

ConfigCat is a hosted feature flag service: developers wrap features in flags, then switch them on, roll them out by percentage or target chosen users from its dashboard. It has a free tier and paid plans by usage.

Teams look for an alternative when they want their flags on their own server, with no usage-based plan. Unleash does that, with no limit on users, though its free edition is built for one project.
