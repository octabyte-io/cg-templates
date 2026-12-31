---
app: jenkins
vs: circleci
vsUrl: https://circleci.com
title: "Jenkins vs CircleCI: price, hosting, upkeep"
description: "Jenkins vs CircleCI: Jenkins is free, open source and runs on your own server; CircleCI is hosted and charges in credits. Compare price, setup and upkeep."
lede: "Jenkins or CircleCI comes down to who runs the build machines: Jenkins is free, open source and runs on your own server with no build credits or user fees, while CircleCI is a hosted service that charges in credits for builds and extra users. Jenkins suits teams that want control and have someone to maintain it. CircleCI suits teams that want ready-made build machines and no server to look after."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no build credits or user fees; you pay for the server and any extra build machines"
    vs: "Free plan with 30,000 credits and 5 active users a month; Performance from $15 a month; Scale by quote"
  - label: Hosting
    app: "On your own server"
    vs: "CircleCI's cloud; CircleCI Server is an on-premises edition for enterprise customers"
  - label: Source code
    app: "Open source, MIT"
    vs: "Proprietary"
  - label: Build machines
    app: "You provide them; agents run on Linux, Windows and macOS"
    vs: "Ready-made Linux, Arm, Windows and macOS machines, or runners on your own"
  - label: Pipeline file
    app: "Jenkinsfile in your repository"
    vs: ".circleci/config.yml in your repository"
  - label: Extensions
    app: "More than 2,300 community plugins"
    vs: "Orbs, which are shareable packages of configuration"
  - label: Code hosts
    app: "GitHub, GitLab, Bitbucket and others through plugins"
    vs: "GitHub, GitLab and Bitbucket Cloud; Forgejo in beta"
  - label: Docker image builds
    app: "Need a separate agent that has Docker"
    vs: "Work on CircleCI's machines, with optional paid layer caching"
chooseApp:
  - "You want no build credits and no charge per user, however many people push code."
  - "You want builds, logs and deploy keys to stay on machines you control."
  - "You need an open-source tool (MIT) that you can read, change and extend with plugins."
  - "You already have build machines, or someone who can look after a server and its agents."
chooseVs:
  - "You don't want to maintain a server, build agents or plugin updates."
  - "You need Windows, Arm or macOS builds and don't own those machines."
  - "You build Docker images often and want that to work without setting up an agent."
  - "You want a support team: Performance includes ticket-based support, while the Jenkins project offers community support only."
  - "Your project is open source: CircleCI gives up to 400,000 free credits a month for open-source Linux builds."
moving: "We found no official importer from CircleCI into Jenkins, so you rewrite each .circleci/config.yml as a Jenkinsfile. Your build commands mostly stay the same: turn each CircleCI job into a stage and each run step into a shell step. Orbs do not carry over, so replace them with Jenkins plugins or a few lines of script. Copy environment variables and contexts into Jenkins credentials by hand. Start with one small project, run both tools side by side until the results match, then stop the project in CircleCI. Past build history stays in CircleCI."
faq:
  - q: Is Jenkins better than CircleCI?
    a: "Jenkins is better than CircleCI for teams that want free, open-source CI/CD on their own machines and have someone to maintain it. CircleCI is better for teams that want hosted build machines, vendor support and no server upkeep."
  - q: Is Jenkins free?
    a: "Yes. Jenkins is free and open source under the MIT licence, with no paid edition from the project, while CircleCI charges in credits beyond its free plan. To run Jenkins you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does CircleCI cost compared with Jenkins?
    a: "As of December 2026, CircleCI has a free plan with 30,000 credits and 5 active users a month, and its Performance plan starts at $15 a month. Extra credits cost $15 per 25,000, and each extra active user uses 25,000 credits a month. Jenkins has no licence fee; you pay for the server and build machines."
  - q: Can I import my CircleCI config into Jenkins?
    a: "Not directly. Jenkins reads a Jenkinsfile, not CircleCI's config.yml, and we found no official importer. The build commands can usually be reused, but you rewrite the jobs as stages and replace CircleCI orbs with Jenkins plugins or scripts."
  - q: Can CircleCI run on my own servers like Jenkins?
    a: "Partly. CircleCI's self-hosted runners run jobs on your own machines while its cloud still manages the pipelines, and CircleCI Server is an on-premises edition for enterprise customers that runs on Kubernetes. Jenkins runs entirely on your own server and is free."
sources:
  - title: CircleCI pricing
    url: https://circleci.com/pricing/
  - title: CircleCI plans overview (docs source)
    url: https://github.com/circleci/circleci-docs/blob/main/docs/guides/modules/plans-pricing/pages/plan-overview.adoc
  - title: CircleCI user types and active-user billing (docs source)
    url: https://github.com/circleci/circleci-docs/blob/main/docs/guides/modules/plans-pricing/pages/user-types-and-registration.adoc
  - title: CircleCI supported code hosts (docs source)
    url: https://github.com/circleci/circleci-docs/blob/main/docs/guides/modules/integration/pages/version-control-system-integration-overview.adoc
  - title: CircleCI Server overview (docs source)
    url: https://github.com/circleci/circleci-docs/blob/main/docs/server-admin-4.10/modules/overview/pages/circleci-server-overview.adoc
  - title: Jenkins Pipeline
    url: https://www.jenkins.io/doc/book/pipeline/
  - title: Jenkins build agents
    url: https://www.jenkins.io/doc/book/using/using-agents/
  - title: Jenkins controller isolation
    url: https://www.jenkins.io/doc/book/security/controller-isolation/
  - title: Jenkins with Docker, including server requirements
    url: https://www.jenkins.io/doc/book/installing/docker/
  - title: Jenkins plugins
    url: https://plugins.jenkins.io/
  - title: Jenkins support
    url: https://www.jenkins.io/support/
---

### Jenkins and CircleCI pricing

CircleCI charges in credits. Builds use them up by the second, and larger machines use them faster. As of December 2026, its cloud plans are:

- **Free**: 30,000 credits and 5 active users a month, up to 30 jobs at once, and community support.
- **Performance**: from $15 a month, with 30,000 credits and 5 active users included, up to 80 jobs at once, larger machines, single sign-on and ticket-based support.
- **Scale**: priced by CircleCI's sales team and billed annually, with custom users and credits, and GPU machines.

On Performance, extra credits cost $15 per 25,000. Each active user beyond the first five uses 25,000 credits a month, which is $15 at that rate, before any builds run. People who trigger builds count as active users even if they never signed up for CircleCI.

Jenkins has no credits, user fees or paid edition. Your cost is the machines and the time spent on them. The Jenkins project recommends at least 4 GB of memory and 50 GB of disk for a small team, and build agents need their own memory on top.

### Hosting and upkeep

CircleCI looks after its cloud for you. Jenkins is yours to run: you update it and its plugins, make the backups and watch the disk space. That work is the real price of a free tool, so decide who will do it before you switch.

CircleCI has two options for your own hardware. Self-hosted runners take jobs from its cloud and use no compute credits, with a limit of 5 jobs at once on Free and 20 on Performance. CircleCI Server is an on-premises edition for enterprise customers that runs on Kubernetes.

### Build machines and Docker

CircleCI starts a job on a Linux, Arm, Windows or macOS machine that it provides. Larger sizes need a paid plan.

Jenkins runs builds on its own server at first. The project advises against that in the long run, because those builds can reach Jenkins' own files. Connect separate agents instead: they can be Linux, Windows or macOS computers, and you choose which jobs run on which. On Cloudgate, building Docker images also needs a separate agent with Docker.

### Pipelines, plugins and orbs

Both tools keep the build steps in a file next to your code, run steps in parallel and can wait for a person's approval before a deploy.

They differ in how you add to them. Jenkins relies on plugins, even for pipelines and Git support, and has more than 2,300 of them. That makes it flexible, but each plugin is one more thing to update. CircleCI builds the core features in and shares reusable configuration as orbs. It also detects flaky tests, up to 5 on the Free plan.

If you keep some projects on each, [Pipedash](../../templates/pipedash/) shows Jenkins and CircleCI builds together in one list.
