---
app: code-server
vs: github-codespaces
vsUrl: https://github.com/features/codespaces
title: "code-server vs GitHub Codespaces: cost, hosting"
description: "code-server vs GitHub Codespaces: free, self-hosted VS Code in the browser on your own server, against GitHub's cloud dev environments billed by the hour."
lede: "code-server or GitHub Codespaces comes down to who runs the machine: code-server is free, open-source VS Code in the browser on your own server, while Codespaces rents you a fresh cloud environment for each repository and bills it by the hour. code-server suits one developer who wants a single, always-there setup for a fixed cost. Codespaces suits teams that want each repository's environment built from its own configuration, with nothing to run."
checked: 2026-12
glance:
  - label: Price
    app: "Free under the MIT licence; you pay only for the server"
    vs: "$0.18 to $2.88 an hour by machine size, plus $0.07 per GB of storage a month"
  - label: Free allowance
    app: "No limit on hours; it runs as long as your server does"
    vs: "Personal GitHub Free and Pro accounts get monthly included hours and storage; organisations get none"
  - label: Hosting
    app: "On your own server"
    vs: "GitHub's cloud only"
  - label: Source code
    app: "Open source, MIT"
    vs: "Proprietary"
  - label: Environment setup
    app: "One long-running environment; you install your tools once in the terminal"
    vs: "A container per codespace, built from the repository's dev container configuration, with optional prebuilds"
  - label: Editors
    app: "VS Code in the browser, installable as a web app"
    vs: "VS Code in the browser or on the desktop, JupyterLab, or the GitHub CLI"
  - label: Extensions
    app: "Open VSX registry or a .vsix file; no Live Share or Remote Development"
    vs: "Visual Studio Code Marketplace"
  - label: Users
    app: "One person per installation, with one password"
    vs: "Each GitHub user gets their own codespaces; organisations can pay for members' use"
chooseApp:
  - "You want a fixed monthly cost: code-server is free, and the server costs the same however many hours you code."
  - "You want your code and settings on a server you control instead of GitHub's cloud."
  - "You want one environment that stays as you left it, with no idle timeout, 12-hour limit or automatic deletion."
  - "You work from a Chromebook or an iPad and want builds and tests to run on a stronger machine."
  - "You need an open-source licence (MIT) you can read and audit."
chooseVs:
  - "Your projects have dev container configurations, and you want a fresh, matching environment per repository with prebuilds for fast starts."
  - "You need extensions from Microsoft's Visual Studio Code Marketplace, or you want to connect from VS Code on your desktop or JupyterLab."
  - "You work across a team: every GitHub user gets their own codespaces, and an organisation can pay for its members' use."
  - "You code only a few hours a month and the free allowance of a personal GitHub account covers it."
  - "You want nothing to run yourself: GitHub looks after the machines, updates and storage."
moving: "There is no importer, because a codespace is a container in GitHub's cloud. Commit and push your work from each codespace first: GitHub deletes stopped codespaces after 30 days of inactivity by default. Then sign in to code-server with the password Cloudgate created, shown on the app's variables page, open the terminal and clone your repository with Git, signing in to GitHub with a personal access token or an SSH key. code-server does not build anything from devcontainer.json, so read that file to see which languages and tools your project needs and install them in the terminal, preferring tools that install into your home folder, which is kept when the app updates. Add your extensions from the Extensions view, which searches Open VSX, or install a .vsix file. Prebuilds, port settings and organisation billing do not carry over."
faq:
  - q: Is code-server better than GitHub Codespaces?
    a: "code-server is better than GitHub Codespaces for one developer who wants a single VS Code environment on their own server for a fixed cost, with no hourly billing or time limits. GitHub Codespaces is better for teams that want a fresh environment per repository built from its dev container configuration, with prebuilds and Microsoft's extension marketplace."
  - q: Is code-server free?
    a: "Yes. code-server is free and open source under the MIT licence, with every feature in the free app, while GitHub Codespaces bills by the hour and by storage. To run code-server you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does GitHub Codespaces cost compared with code-server?
    a: "As of December 2026, GitHub Codespaces costs $0.18 an hour for a 2-core machine up to $2.88 an hour for 32 cores, plus $0.07 per GB of storage a month, after any free allowance on a personal account. code-server has no licence fee or hourly charge; you pay only for the server it runs on."
  - q: Can I self-host GitHub Codespaces?
    a: "No. GitHub Codespaces runs only in GitHub's cloud. code-server is the closest self-hosted option: the VS Code editor in your browser, with a terminal and Git, on a server you run."
  - q: Does code-server support devcontainer.json like GitHub Codespaces?
    a: "No. code-server does not build environments from a repository's devcontainer.json and has no prebuilds, while GitHub Codespaces does both. With code-server you install the languages and tools you need once, in its terminal, and they stay there for every project."
  - q: Can I use VS Code Marketplace extensions in code-server?
    a: "No. Microsoft's terms allow the Visual Studio Code Marketplace only in Microsoft's own products, so code-server installs extensions from Open VSX or a .vsix file, and Live Share and the Remote Development extensions are missing. GitHub Codespaces uses the Visual Studio Code Marketplace."
sources:
  - title: GitHub Codespaces billing
    url: https://docs.github.com/en/billing/concepts/product-billing/github-codespaces
  - title: What are GitHub Codespaces?
    url: https://docs.github.com/en/codespaces/about-codespaces/what-are-codespaces
  - title: Understanding the codespace lifecycle
    url: https://docs.github.com/en/codespaces/about-codespaces/understanding-the-codespace-lifecycle
  - title: Setting your timeout period for GitHub Codespaces
    url: https://docs.github.com/en/codespaces/setting-your-user-preferences/setting-your-timeout-period-for-github-codespaces
  - title: Configuring automatic deletion of your codespaces
    url: https://docs.github.com/en/codespaces/setting-your-user-preferences/configuring-automatic-deletion-of-your-codespaces
  - title: About GitHub Codespaces prebuilds
    url: https://docs.github.com/en/codespaces/prebuilding-your-codespaces/about-github-codespaces-prebuilds
  - title: Deep dive into GitHub Codespaces
    url: https://docs.github.com/en/codespaces/about-codespaces/deep-dive
  - title: Forwarding ports in your codespace
    url: https://docs.github.com/en/codespaces/developing-in-a-codespace/forwarding-ports-in-your-codespace
  - title: Opening an existing codespace
    url: https://docs.github.com/en/codespaces/developing-in-a-codespace/opening-an-existing-codespace
  - title: code-server FAQ
    url: https://github.com/coder/code-server/blob/v4.146.0/docs/FAQ.md
  - title: code-server requirements
    url: https://github.com/coder/code-server/blob/v4.146.0/docs/requirements.md
  - title: code-server licence (MIT)
    url: https://github.com/coder/code-server/blob/v4.146.0/LICENSE
---

### code-server and GitHub Codespaces pricing

As of December 2026, GitHub Codespaces bills compute by the hour, by machine size:

- **2 cores**: $0.18 an hour
- **4 cores**: $0.36 an hour
- **8 cores**: $0.72 an hour
- **16 cores**: $1.44 an hour
- **32 cores**: $2.88 an hour

Storage costs $0.07 per GB a month, for codespaces and for prebuilds. Personal accounts get a monthly allowance: GitHub Free includes 120 hours of compute and 15 GB-months of storage, and GitHub Pro 180 hours and 20 GB-months. Included hours are used at a rate that grows with the machine, two hours for each hour on a 2-core machine, so GitHub Free covers about 60 hours on the smallest size. GitHub plans for organisations include no free allowance.

As an example, a 4-core codespace used 160 hours in a month costs $57.60 in compute, before storage.

code-server has no licence fee and no hourly charge. Your cost is the server it runs on, the same whether you code two hours or two hundred. code-server needs at least 1 GB of memory and 2 processor cores; give it more for big builds and several language servers.

### Hosting: your own server or GitHub's cloud

Codespaces runs only in GitHub's cloud, on Linux. A codespace stops after 30 minutes without activity by default (you can choose 5 minutes to 4 hours), and it has a maximum lifetime of 12 hours even while you use it. Stopped codespaces are deleted after 30 days of inactivity by default.

code-server runs on your own server and keeps running until you stop it. Your files, settings, extensions and open tabs stay where you left them. The trade-off is that you look after the server, its updates and backups.

### Setup: devcontainer.json or one long-running machine

Codespaces builds a container for each codespace from the dev container configuration committed to the repository, or from a default image with many languages and tools when there is none. Prebuilds prepare that container ahead of time for large repositories; they run as GitHub Actions and use Actions minutes and storage.

code-server gives you one long-running environment. You install the languages and tools you need once, from the terminal, and every project uses them. It does not read devcontainer.json and has no prebuilds.

### Editors and extensions

Codespaces opens in VS Code in the browser, in VS Code on your desktop, in JupyterLab or from the GitHub CLI, and installs extensions from the Visual Studio Code Marketplace. Settings Sync can bring your desktop settings and extensions along.

code-server is VS Code in the browser, built by Coder on the open-source core of VS Code, and you can install it as a web app on a desktop or an iPad. Extensions come from the Open VSX registry or a .vsix file, because Microsoft's marketplace terms allow only Microsoft's own products. Microsoft's closed-source Live Share and Remote Development extensions are not available. code-server has a built-in proxy that opens web apps you run on the server behind the same sign-in.

### One person or a team

Every GitHub user can create their own codespaces, and an organisation can choose to pay for its members' use. Forwarded ports can be private, shared with the organisation or public.

code-server is built for one person: a single password, no user accounts, and whoever signs in gets a full terminal. For a team, give each developer their own installation.
