---
tagline: Self-hosted, open-source feature flags, kept in one file.
category: developer-tools
alternativeTo: [launchdarkly, configcat, split]
ease: some-setup
easeNote: There is no dashboard; you edit the flags file on the stack's page in Cloudgate, and a developer connects your app with an OpenFeature SDK and the generated API key.
license: MIT
goodFor: Developers who want free feature flags kept as a file, without a dashboard
features:
  - title: Turn features on and off without a release
    text: Change a flag in the flags file and your apps get the new value within about 10 seconds, with no restart.
  - title: Roll out to a share of users
    text: Give a new feature to 10% of users first, then raise the share step by step, or schedule a rollout for a set time.
  - title: Target chosen users
    text: Rules on your users' details, such as a beta tester list or a country, decide who gets which version of a feature.
  - title: Run A/B experiments
    text: Split users between versions of a feature for a set time window, and export which user got which version for analysis.
  - title: Connect apps in most languages
    text: OpenFeature SDKs for Go, Java, .NET, Python, Ruby, PHP, Rust, Node.js, JavaScript, React, Angular, Swift and Android, or the OFREP web API.
  - title: Keep your flags in Git or cloud storage
    text: Read the flags file from GitHub, GitLab, Bitbucket, S3, Google Cloud Storage, Azure, a web address or a database instead, so flag changes are reviewed like code.
  - title: Hear about changes and export results
    text: It can tell Slack, Microsoft Teams, Discord or a webhook when a flag changes, and send flag results to storage, BigQuery, Kafka and more.
switching:
  gain:
    - Every feature is free under the MIT licence; there is no paid edition
    - No fee per seat, monthly user or flag check
    - Flag rules and your users' details stay on your own servers
    - Built on OpenFeature, an open standard, so your code isn't tied to one vendor
  different:
    - There is no web dashboard; flags are changed by editing a file
    - No approval workflow, user roles or audit screen; Git history can do that job if you keep the flags in Git
    - There is no importer for LaunchDarkly, ConfigCat or Split, so flags are recreated by hand
    - Experiment results are analysed in your own tools, not in GO Feature Flag
faq:
  - q: Is GO Feature Flag free?
    a: Yes, GO Feature Flag is free and open source under the MIT licence, and there is no paid or enterprise edition, so every feature is included. You pay only for your server.
  - q: Does GO Feature Flag have a web dashboard?
    a: No, the self-hosted GO Feature Flag has no dashboard or sign-in page; it is a server that your apps ask for flag values. Opening its web address in a browser shows a short "Not Found" message, which is expected. You change flags by editing a file.
  - q: How do I add or change feature flags in GO Feature Flag?
    a: "Edit the flags.goff.yaml file that came with the template on the stack's page in Cloudgate ([editing a template's config files](https://cloudgate.octabyte.io/docs/guide/compose-stacks#edit-the-config-files-a-template-shipped)). GO Feature Flag reads it again every 10 seconds, so a saved change goes live without a restart. Two example flags show the format: one switched off, and one rolled out to 10% of users."
  - q: How does my app connect to GO Feature Flag?
    a: "A developer adds an OpenFeature SDK with the GO Feature Flag provider to your app, or calls its OFREP web API, using your GO Feature Flag address and the API_KEY Cloudgate generated, shown on the stack's [Variables tab](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file). Requests without that key are refused."
  - q: Is GO Feature Flag a good alternative to LaunchDarkly?
    a: Yes, for developers who want LaunchDarkly's core job, which is flags, user targeting, percentage rollouts and experiments, without a fee per seat or user. It has no dashboard, approvals or audit screen, so teams that want to manage flags in a browser are better served by [Unleash](/templates/unleash/) or [GrowthBook](/templates/growthbook/).
  - q: Can GO Feature Flag read flags from GitHub?
    a: Yes, GO Feature Flag can read its flags file from GitHub, GitLab, Bitbucket, S3, Google Cloud Storage, Azure Blob Storage, a web address, Kubernetes, Redis, MongoDB or PostgreSQL instead of the local file. A developer changes this in the goff-proxy.yaml file that came with the template, and flag changes can then go through pull requests.
  - q: How do I back up self-hosted GO Feature Flag?
    a: GO Feature Flag keeps no data of its own and has no volume to back up. Keep a copy of your flags.goff.yaml and goff-proxy.yaml files, or keep the flags in Git, and of the API_KEY and ADMIN_API_KEY variables.
screenshots: []
---

GO Feature Flag is a free, open-source, self-hosted feature flag server: it lets your team switch features on or off and roll them out to a share of users without a new release, as an alternative to LaunchDarkly, ConfigCat or Split. Your flags live in one plain file instead of a dashboard, and your apps read them through OpenFeature, an open standard for feature flags.

Each flag lists its versions, who gets which one, and what everyone else gets. A small online shop, for example, could show a new checkout to 10% of customers and to everyone on its beta tester list, watch for problems, raise the share a week later, and switch it off within seconds if orders drop.

It is a tool for developers: there is no web page to click through, and nothing changes in your app until its code asks GO Feature Flag for a flag. If you would rather manage flags in a browser, [Unleash](/templates/unleash/) or [GrowthBook](/templates/growthbook/) fit better.

### How Cloudgate installs GO Feature Flag

Cloudgate installs GO Feature Flag on a server Cloudgate provides or one you connect, with a secure web address, a flags file with two examples that you edit in Cloudgate, and generated API keys, so only your apps can read your flags.
