---
app: flagsmith
vs: launchdarkly
vsUrl: https://launchdarkly.com
title: "Flagsmith vs LaunchDarkly: price and hosting"
description: "Flagsmith vs LaunchDarkly: Flagsmith is free, open-source feature flags you host; LaunchDarkly is a cloud service billed by usage. Compare price and features."
lede: "Flagsmith or LaunchDarkly comes down to hosting and cost: Flagsmith's open-source edition is free under the BSD-3-Clause licence and runs feature flags and remote config on your own server with no request, project or environment limit, while LaunchDarkly is a cloud service billed by service connections and monthly users. Flagsmith suits teams that want flags and settings on their own server. LaunchDarkly suits teams that need approvals, single sign-on and a managed service."
checked: 2026-12
glance:
  - label: Price
    app: "Open-source edition is free; Flagsmith's cloud runs from free to $250 a month billed yearly"
    vs: "Free Developer plan; Foundation is pay as you go, from $10 per service connection a month yearly"
  - label: Hosting
    app: "Your own server; Flagsmith also sells a cloud service and a self-hosted Enterprise edition"
    vs: "LaunchDarkly's cloud; the Relay Proxy runs on your servers but still connects to it"
  - label: Source code
    app: "Open source, BSD-3-Clause; Enterprise features are closed source"
    vs: "Proprietary"
  - label: Projects and environments
    app: "No limit on projects, environments or API requests in the open-source edition"
    vs: "1 project and 3 environments on Developer; unlimited on Foundation"
  - label: Remote config
    app: "A flag can carry a text, number or JSON value your app reads while it runs"
    vs: "Multivariate flags serve string, number or JSON values"
  - label: Experiments
    app: "Multivariate flags for A/B tests; experimentation that records results is in beta"
    vs: "A/B/n experiments on every plan"
  - label: Approvals, roles and SSO
    app: "Change requests, scheduled flags, roles, SAML, LDAP and SCIM need a paid Enterprise licence"
    vs: "SAML SSO on every plan; approval requests on Foundation; custom roles, scheduling and SCIM on Enterprise"
  - label: Import from LaunchDarkly
    app: "Built-in importer for environments and flags, using a LaunchDarkly access token"
    vs: "Not needed"
chooseApp:
  - "You want feature flags with no fee per seat, per service connection or per monthly user."
  - "You want flag rules and your users' traits on your own server."
  - "You need many projects and environments without paying for a plan."
  - "You want remote config: values such as a colour, a limit or a block of JSON that you change from the dashboard."
  - "You are moving off LaunchDarkly and want a built-in importer for your environments and flags."
chooseVs:
  - "You want approvals, flag scheduling and custom roles in one managed product, without buying an Enterprise licence."
  - "You want SAML single sign-on even on a free plan."
  - "You want A/B tests with results that are out of beta, plus session replay, error tracking, logs and traces beside your flags."
  - "You want SDKs for many platforms, including Roku, Erlang and edge networks such as Cloudflare and Fastly."
  - "You would rather not run a server and its PostgreSQL database yourself."
moving: "Flagsmith has a LaunchDarkly importer. Create an access token in LaunchDarkly under Account settings, Authorization, Access tokens, then in Flagsmith open a project's settings, choose Import and paste the token; the import starts at once. It copies the project's environments and flags: on/off flags keep their state, multivariate flags keep their values, and archived flags arrive archived. It overwrites environments and flags already in that project, so import into a new one, and Flagsmith asks you to check the result by hand because the two tools store flags differently. Review targeting and segments before you rely on them. A developer then swaps the LaunchDarkly SDK in each app for Flagsmith's, pointed at your Flagsmith address with each environment's key. Keep LaunchDarkly running until every app reads its flags from Flagsmith. Experiment results, approval history and LaunchDarkly's observability data do not move."
faq:
  - q: Is Flagsmith better than LaunchDarkly?
    a: "Flagsmith is better than LaunchDarkly for teams that want free feature flags and remote config on their own server, with no limit on requests, projects or environments. LaunchDarkly is better for teams that need approvals, flag scheduling, single sign-on, mature A/B test results and a managed service."
  - q: Is Flagsmith free?
    a: "Yes. Flagsmith's open-source edition is free under the BSD-3-Clause licence, with no limit on API requests, projects or environments, while LaunchDarkly is free only within its Developer plan limits. To run Flagsmith you need Cloudgate and a server, which hosted Cloudgate can provide; approvals, roles and single sign-on need Flagsmith's paid Enterprise licence."
  - q: How much does LaunchDarkly cost compared with Flagsmith?
    a: "As of December 2026, LaunchDarkly's Developer plan is free for 5 service connections and 1,000 client-side monthly users, and Foundation charges $10 per extra service connection and $8.33 per 1,000 extra client-side users a month, billed yearly. Self-hosted Flagsmith's open-source edition has no licence fee; you pay only for the server."
  - q: Can I import my LaunchDarkly flags into Flagsmith?
    a: "Yes. Flagsmith's built-in LaunchDarkly importer uses a LaunchDarkly access token to copy a project's environments and flags, including multivariate values. Flagsmith recommends checking the result by hand, then a developer swaps the LaunchDarkly SDK in each app for Flagsmith's."
  - q: Can I self-host LaunchDarkly?
    a: "Not fully. LaunchDarkly's Relay Proxy runs on your own servers, but it still connects to LaunchDarkly's cloud, which keeps your flag rules. Flagsmith can be self-hosted in full, with its PostgreSQL database, on a server you choose."
  - q: Do Flagsmith and LaunchDarkly both run A/B tests?
    a: "Yes, in different depths. LaunchDarkly includes A/B/n experiments with results on every plan. Flagsmith's multivariate flags split users between versions, and its experimentation feature, which records results, is still in beta but works in the open-source edition."
sources:
  - title: LaunchDarkly pricing
    url: https://launchdarkly.com/pricing/
  - title: LaunchDarkly SDKs
    url: https://launchdarkly.com/docs/sdk
  - title: LaunchDarkly flag variations
    url: https://launchdarkly.com/docs/home/flags/variations
  - title: LaunchDarkly Relay Proxy
    url: https://launchdarkly.com/docs/sdk/relay-proxy
  - title: Flagsmith pricing
    url: https://www.flagsmith.com/pricing
  - title: Import from LaunchDarkly into Flagsmith
    url: https://docs.flagsmith.com/administration-and-security/data-management/import-from-launchdarkly
  - title: Flagsmith open source and self-hosting FAQ
    url: https://docs.flagsmith.com/support/faq/open-source-self-hosted
  - title: Flagsmith Enterprise Edition
    url: https://docs.flagsmith.com/deployment-self-hosting/enterprise-edition
  - title: Flagsmith repository
    url: https://github.com/Flagsmith/flagsmith
---

### Flagsmith and LaunchDarkly pricing

As of December 2026, LaunchDarkly has three plans, with no per-seat pricing:

- **Developer**: free, with unlimited seats, 5 service connections, 1,000 client-side monthly active users, 1 project and 3 environments.
- **Foundation**: pay as you go above the free amounts. Each extra service connection is $10 a month billed yearly ($12 monthly), and each extra 1,000 client-side monthly users is $8.33 billed yearly ($10 monthly). Projects and environments are unlimited.
- **Enterprise**: custom pricing, set in a contract.

Flagsmith's open-source edition is free to self-host, with no limit on API requests, projects or environments. Flagsmith also sells a cloud service: Free with 50,000 requests a month and one team member, Start-Up at $40 a month billed yearly ($45 monthly) for 1 million requests and 3 team members, Scale-Up at $250 a month billed yearly ($300 monthly) with single sign-on and governance features, and Enterprise by quote. Its self-hosted Enterprise edition is also priced by its sales team.

### Hosting and your data

LaunchDarkly runs in its own cloud. Its Relay Proxy is a small program you run on your own servers so your apps connect to it, but it still keeps a connection to LaunchDarkly, where your flags live.

Flagsmith runs on a server you choose, with its PostgreSQL database, so flag rules, segments and your users' traits stay with you. On Cloudgate it gets a medium server. The trade-off is that you look after the server, its updates and its backups.

### Feature flags and remote config

Both cover the core: flags per environment, targeting rules, percentage rollouts and flags that serve more than on or off. In Flagsmith, any flag can carry a value, such as a text, a number or a block of JSON, that your app reads while it runs, so you change a setting from the dashboard without a release. Segments target users by their traits, and you can override a flag for one user.

Flagsmith has SDKs for more than 15 languages, including JavaScript, React, Python, Java, .NET, Go, iOS, Android and Flutter, and supports OpenFeature. LaunchDarkly offers SDKs for client, mobile, server, edge and AI use, including Roku, Erlang, Cloudflare and Fastly.

### A/B tests and results

LaunchDarkly includes A/B/n experiments on every plan, with the results in LaunchDarkly. Flagsmith's multivariate flags split users between versions of a feature, and its experimentation feature, which records results in Flagsmith's database or your own warehouse, is still in beta. It works in the open-source edition.

### What the free Flagsmith edition leaves out

- **Approvals and scheduled flags.** Change requests and flag scheduling need Flagsmith's Enterprise licence. LaunchDarkly has approval requests on Foundation, and required approvals and scheduled changes on Enterprise.
- **Roles and single sign-on.** Role-based access, SAML, LDAP and SCIM are paid in Flagsmith. LaunchDarkly includes SAML single sign-on on every plan and keeps custom roles and SCIM for Enterprise.
- **Real-time updates.** Flagsmith's real-time flag updates need an Enterprise subscription.
- **Stale-flag detection and custom fields.** Both are paid in Flagsmith.
