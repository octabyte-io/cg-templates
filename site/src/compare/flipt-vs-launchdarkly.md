---
app: flipt
vs: launchdarkly
vsUrl: https://launchdarkly.com
title: "Flipt vs LaunchDarkly: price and hosting"
description: "Flipt vs LaunchDarkly: Flipt v1 is free, open-source feature flags you host; LaunchDarkly is a cloud service billed by usage. Compare price and features."
lede: "Flipt or LaunchDarkly comes down to cost and control: Flipt v1 is free under the GPL-3.0 licence, with no paid features and no project limit, and runs feature flags on your own small server, while LaunchDarkly is a cloud service billed by service connections and monthly users. Flipt suits small teams that want flags, segments and rollouts. LaunchDarkly suits teams that need approvals, A/B test results, per-person accounts and a managed service."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid tier, seat limit or flag limit; you pay only for the server"
    vs: "Free Developer plan; Foundation is pay as you go, from $10 per service connection a month yearly"
  - label: Hosting
    app: "Your own server, as one small program with a built-in database"
    vs: "LaunchDarkly's cloud; the Relay Proxy runs on your servers but still connects to it"
  - label: Source code
    app: "Open source, GPL-3.0 (Flipt v1)"
    vs: "Proprietary"
  - label: Projects and environments
    app: "No limit: namespaces keep flags apart per environment or team"
    vs: "1 project and 3 environments on Developer; unlimited on Foundation"
  - label: Rollouts and targeting
    app: "On/off and variant flags, percentage rollouts and segments on any detail your app sends"
    vs: "Percentage rollouts, targeting rules and kill switches on every plan"
  - label: Experiments
    app: "Variant flags split users by percentage; results are read in your own analytics"
    vs: "A/B tests with results on every plan"
  - label: Approvals, roles and SSO
    app: "None; on Cloudgate the team shares one admin password"
    vs: "SAML SSO on every plan; approval requests on Foundation; custom roles on Enterprise"
  - label: Import from LaunchDarkly
    app: "No importer; flags are recreated in Flipt"
    vs: "Not needed"
chooseApp:
  - "You want feature flags with no fee per seat, per service connection or per monthly user, and no paid edition to grow into."
  - "You want flag rules on your own server and your users' details kept in your own apps."
  - "You need several environments or teams without a plan limit: Flipt's namespaces are free."
  - "You want something light that runs on the smallest server."
  - "Your apps already use OpenFeature, so switching is mostly a change of provider."
chooseVs:
  - "You want A/B tests with results inside the flag tool, not in a separate analytics tool."
  - "You need an account for each person, single sign-on, approval requests or custom roles."
  - "You want session replay, error tracking, logs and traces alongside your flags."
  - "You want SDKs for many platforms, including Roku, Erlang and edge networks such as Cloudflare and Fastly."
  - "You would rather not run and back up a server, or you want a product its makers develop actively; Flipt's makers now focus on Flipt v2, and v1 gets maintenance and security releases."
moving: "Flipt has no LaunchDarkly importer. Flipt's migration guide has a developer first move each app from the LaunchDarkly SDK to the OpenFeature SDK, so flag checks in the code stay the same, then swap the LaunchDarkly provider for Flipt's OpenFeature provider. On Cloudgate, sign in as admin with the password Cloudgate shows, recreate your flags, segments and rollouts in Flipt one by one, and give your apps the client token Cloudgate created; more tokens are under Settings, API Tokens. Keep LaunchDarkly running until every app reads its flags from Flipt. Experiment results, approvals, audit history and observability data do not move."
faq:
  - q: Is Flipt better than LaunchDarkly?
    a: "Flipt is better than LaunchDarkly for small teams that want free feature flags, segments and percentage rollouts on their own server, with no project or seat limits. LaunchDarkly is better for teams that need A/B test results, approvals, per-person accounts with single sign-on, observability and a managed service."
  - q: Is Flipt free?
    a: "Yes. Flipt v1 is free and open source under the GPL-3.0 licence, with no paid features, while LaunchDarkly is free only within its Developer plan limits. Flipt's newer v2 is under a source-available licence and is not what Cloudgate installs. To run Flipt you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does LaunchDarkly cost compared with Flipt?
    a: "As of December 2026, LaunchDarkly's Developer plan is free for 5 service connections and 1,000 client-side monthly users, and Foundation charges $10 per extra service connection and $8.33 per 1,000 extra client-side users a month, billed yearly. Flipt v1 has no licence fee at any size; you pay only for the server."
  - q: Can I import my LaunchDarkly flags into Flipt?
    a: "No. Flipt has no LaunchDarkly importer, so flags are recreated in Flipt. Flipt's migration guide has a developer move the code to OpenFeature first, then swap the LaunchDarkly provider for Flipt's, which keeps the code changes small."
  - q: Can I self-host LaunchDarkly?
    a: "Not fully. LaunchDarkly's Relay Proxy runs on your own servers, but it still connects to LaunchDarkly's cloud, which keeps your flag rules. Flipt v1 can be self-hosted in full, with its built-in database, on a server you choose."
  - q: Do Flipt and LaunchDarkly both run A/B tests?
    a: "LaunchDarkly runs A/B tests and shows the results on every plan. Flipt variant flags can split users between versions by percentage, but Flipt does not calculate results; you compare them in your own analytics tool."
sources:
  - title: LaunchDarkly pricing
    url: https://launchdarkly.com/pricing/
  - title: LaunchDarkly SDKs
    url: https://launchdarkly.com/docs/sdk
  - title: LaunchDarkly Relay Proxy
    url: https://launchdarkly.com/docs/sdk/relay-proxy
  - title: Flipt v1 concepts
    url: https://docs.flipt.io/v1/concepts
  - title: Migrate from LaunchDarkly to Flipt
    url: https://docs.flipt.io/v1/guides/migration/launchdarkly/overview
  - title: Flipt client SDKs
    url: https://docs.flipt.io/v1/integration/client
  - title: Flipt v1.62.1 licence
    url: https://github.com/flipt-io/flipt/blob/v1.62.1/LICENSE
---

### Flipt and LaunchDarkly pricing

As of December 2026, LaunchDarkly has three plans, with no per-seat pricing:

- **Developer**: free, with unlimited seats, 5 service connections, 1,000 client-side monthly active users, 1 project and 3 environments.
- **Foundation**: pay as you go above the free amounts. Each extra service connection is $10 a month billed yearly ($12 monthly), and each extra 1,000 client-side monthly users is $8.33 billed yearly ($10 monthly). Projects and environments are unlimited.
- **Enterprise**: custom pricing, set in a contract.

Session replays, errors, logs and traces are billed by usage too.

Flipt v1 has no price at all. Every feature is in the free GPL-3.0 version, with no limit on users, flags, namespaces or requests. Your only cost is the server, and Flipt is light enough for the smallest one. Flipt's own pricing page describes Flipt v2, a different product under a source-available licence, so its plans do not apply here.

### Hosting and your data

LaunchDarkly runs in its own cloud. Its Relay Proxy is a small program you run on your own servers so your apps connect to it, but it still keeps a connection to LaunchDarkly, where your flags live.

Flipt v1 is a single program that stores flags in a built-in SQLite database on your server, so flag rules stay with you and your users' details stay in your own apps. The trade-off is that you look after the server, its updates and its backups.

### Feature flags and rollouts

Both cover the core: on/off flags, flags that return one of several values, percentage rollouts where each user keeps the same answer, and targeting chosen users. In Flipt you build segments from any detail your app sends, such as email, plan or device, and order rollouts so, for example, staff see a feature first and then 25% of everyone else. Flipt's Console shows which segment a given user matches and what a flag returns for them.

Flipt has server SDKs for Node.js, Python, Go, Rust, Java, PHP and C#, client-side SDKs for JavaScript, React, Ruby, Swift, Android and Flutter among others, a REST API and OpenFeature support. LaunchDarkly offers SDKs for client, mobile, server, edge and AI use, including Roku, Erlang, Cloudflare and Fastly.

### A/B tests and results

LaunchDarkly includes experimentation on every plan, with the results in LaunchDarkly. Flipt variant flags can split users between versions by percentage, but Flipt does not calculate which version wins, so you read the results in the analytics tool you already use.

### What Flipt v1 leaves out

- **Accounts, roles and single sign-on.** Flipt v1's own sign-in works only through OIDC or GitHub, so on Cloudgate the whole team shares one admin password. LaunchDarkly includes SAML single sign-on on every plan and custom roles on Enterprise.
- **Approvals and scheduling.** Flipt has none. LaunchDarkly has approval requests on Foundation, and required approvals and flag scheduling on Enterprise.
- **Observability.** LaunchDarkly adds session replay, errors, logs and traces. Flipt's audit events and flag analytics need extra setup that the Cloudgate template does not include.
- **Active development.** Flipt's makers now focus on Flipt v2; v1 still gets maintenance and security releases.
