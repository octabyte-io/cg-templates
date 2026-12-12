---
title: "Self-hosted Flipt: open-source feature flags"
tagline: Free self-hosted feature flags, rollouts and user targeting.
category: developer-tools
alternativeTo: [launchdarkly, split, configcat]
ease: some-setup
easeNote: You sign in as admin with the password Cloudgate shows, then a developer adds a Flipt SDK and the client token to your app so it can read its flags.
license: GPL-3.0-only
goodFor: Small software teams that want free feature flags and gradual rollouts on a small server
features:
  - title: Turn features on and off without a release
    text: Switch a flag on or off from Flipt's dashboard, and your app picks up the change with no new deploy.
  - title: Roll out to a share of users
    text: Give a new feature to 25% of users first, and each person keeps getting the same answer.
  - title: Target the right people
    text: Build segments from any detail your app sends, such as email, plan or device, and turn a feature on only for them.
  - title: Serve different versions
    text: Variant flags return one of several values, such as a grid or list layout, split by the percentages you set.
  - title: Test a flag before it goes live
    text: The Console shows which segment a given user matches and what the flag returns for them.
  - title: Keep environments apart
    text: Namespaces hold separate flags for development, staging and production, or for each team.
  - title: Connect any app
    text: SDKs for Node.js, Python, Go, Java, PHP, C#, Ruby, React, Swift, Android and Flutter, plus OpenFeature and a REST API.
switching:
  gain:
    - Every feature is free under the GPL-3.0 licence, with no fee per seat or per flag
    - Flag rules stay on your own server, and your users' details stay in your own apps
    - No limit on projects or environments, with namespaces for each one
    - Light enough for the smallest server
  different:
    - One shared admin password instead of an account for each person
    - No change approvals and no A/B test statistics
    - No importer for LaunchDarkly, Split or ConfigCat, so flags are recreated
    - Its makers now focus on Flipt v2, so v1 gets maintenance and security releases
faq:
  - q: Is Flipt free?
    a: "Yes, Flipt v1, the version Cloudgate installs, is free and open source under the GPL-3.0 licence, with no paid features, user limit or flag limit. You pay only for your server. Flipt v2 is a separate product under the Fair Core License, which is source-available, not open source; this template does not use it."
  - q: Is Flipt a good alternative to LaunchDarkly?
    a: "Yes, for teams that want LaunchDarkly's core flag work on their own server: on/off and variant flags, percentage rollouts, targeting by segment, a console to test flags and SDKs for most languages. It lacks LaunchDarkly's approvals, per-person accounts and experiment results. For A/B test results from your own data, see [GrowthBook](/templates/growthbook/)."
  - q: Can I move my flags from LaunchDarkly to Flipt?
    a: "Partly, by hand. Flipt has no LaunchDarkly importer, so flags are recreated in Flipt. Flipt's [migration guide](https://docs.flipt.io/v1/guides/migration/launchdarkly/overview) has a developer move your code to the OpenFeature standard first, then swap the LaunchDarkly provider for Flipt's, which keeps the code changes small."
  - q: How do I sign in to self-hosted Flipt the first time?
    a: "Open your Flipt address and sign in with the username admin and the password Cloudgate generated, the ADMIN_PASSWORD on the stack's Variables tab ([user guide](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file)). There is no account to create; choose Continue to Dashboard to reach your flags. Everyone on the team shares this password, and you sign out by closing the browser."
  - q: How do I connect my app to Flipt?
    a: "Use the client token Cloudgate generated for Flipt, FLIPT_CLIENT_TOKEN on the stack's Variables tab. A developer adds a Flipt SDK or OpenFeature provider to your app, pointed at your Flipt address, and sends that token with each request. You can make more tokens under Settings, API Tokens; don't delete the first one, because apps that use it would stop working."
  - q: Can Flipt run A/B tests?
    a: "Partly. A variant flag can split users between versions by percentage, and Flipt tells your app which version each user gets. Flipt does not calculate which version wins, so you compare them in your own analytics, or choose [GrowthBook](/templates/growthbook/), which reads A/B test results from your own data."
  - q: How do I back up self-hosted Flipt?
    a: "Back up the flipt-data volume, which holds Flipt's database of flags, segments, rules and API tokens, and keep a copy of the ADMIN_PASSWORD and FLIPT_CLIENT_TOKEN variables. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies the volume to S3-compatible storage on a schedule, and Restore puts it back."
screenshots:
  - src: screenshots/flags.webp
    alt: "The Flipt Flags page for a bakery's online shop, with a sidebar for Flags, Segments, Console and Settings, listing four flags with their keys and descriptions: New Checkout (True, Boolean), Holiday Banner (False, Boolean), Menu Layout (Enabled, Variant) and Loyalty Points (True, Boolean), and a New Flag button"
    caption: "Every feature flag in one list, with its current value."
  - src: screenshots/rollouts.webp
    alt: "The Rollouts tab of the New Checkout flag in Flipt: rollout 1 is a segment rollout, Staff see it first, returning True for the Beta Testers segment; rollout 2 is a threshold rollout, 25% of everyone else, with a slider set to 25% returning True; a New Rollout button sits at the top right"
    caption: "Staff get the new checkout first, then a quarter of everyone else."
  - src: screenshots/console.webp
    alt: "The Flipt Console with the Menu Layout variant flag selected, entity ID customer-1042 and a request context of device mobile and city Leeds, and the result on the right: match true, segment mobile-shoppers, variant grid, reason MATCH_EVALUATION_REASON"
    caption: "The Console shows what a flag returns for a given customer."
  - src: screenshots/segments.webp
    alt: "The Flipt Segments page listing Beta Testers (Matches Any), Mobile Shoppers (Matches All) and All Customers (Matches All), each with a key and a short description, and a New Segment button"
    caption: "Segments group users by the details your app sends."
---

Flipt is a self-hosted, open-source feature flag server and a free alternative to LaunchDarkly, Split and ConfigCat. It lets your team switch new features on and off without a new release, show a change to a share of users first, and target it at the people you choose.

A developer wraps new code in a named flag once, and from then on anyone on the team controls it from Flipt's dashboard. An online bakery, for example, could give a new checkout to its own staff first, then to 25% of customers, and switch it on for everyone, or straight back off, without waiting for a developer. The Console shows exactly what a flag returns for any customer before you change it.

Flipt has SDKs for Node.js, Python, Go, Java, PHP, C#, Ruby, React, Swift, Android and Flutter, and works with the OpenFeature standard. Your flag rules stay on your own server.

Cloudgate installs Flipt v1, the open-source GPL-3.0 version, on a server Cloudgate provides or one you connect, with a secure web address behind a password prompt, and creates the token your apps use.
