---
apps:
  code-server:
    fit: "Gives you the same VS Code editor in your browser, with a terminal, Git, the debugger and a port proxy for web apps you run, on your own server for a fixed cost. It is one long-running environment for one person, not a fresh container built for each repository from devcontainer.json, and it has no prebuilds. Extensions come from Open VSX, so Microsoft's marketplace, Live Share and the Remote Development extensions are not available."
    import: no
moving: |
  A codespace's files live only in that codespace, so commit and push your work from each one first. Then sign in to code-server with the password Cloudgate created, shown on the app's variables page, open the terminal and clone your repository into the project folder with git, signing in to GitHub with a personal access token or an SSH key. Open the repository's devcontainer.json to see which languages and tools it sets up, and install them yourself in the terminal. The home and project folders are kept when the app updates, but software installed elsewhere in the system is not, so prefer tools that install into your home folder. Add your extensions from the Extensions view, which searches Open VSX, or install a .vsix file.
faq:
  - q: "Can I self-host GitHub Codespaces?"
    a: "No. GitHub Codespaces runs only in GitHub's cloud. code-server is the closest self-hosted option: the VS Code editor in your browser on a server you run, free under the MIT licence."
  - q: "How much does GitHub Codespaces cost compared with code-server?"
    a: "Codespaces bills by use: from $0.18 an hour for a 2-core machine to $2.88 an hour for 32 cores, plus $0.07 per GB of storage a month. Personal GitHub Free and Pro accounts get a monthly free allowance of compute time and 15 or 20 GB of storage; organisations get none. code-server is free, and you pay only for the server it runs on, however many hours you code."
  - q: "Does code-server use devcontainer.json like Codespaces?"
    a: "No. code-server does not build an environment from a repository's devcontainer.json and has no prebuilds. It is one long-running environment: you install the languages and tools your projects need once, from its terminal, and they are there for every project."
  - q: "Can code-server install extensions from the VS Code Marketplace?"
    a: "No. Microsoft's terms allow its marketplace only in Microsoft's own products, so code-server installs extensions from the Open VSX registry, or from a .vsix file you download. Open VSX has fewer extensions, and Microsoft's closed-source ones, such as Live Share and Remote Development, are not available."
  - q: "Can a whole team share one code-server?"
    a: "No. One code-server has a single password and no user accounts, and whoever signs in gets a shell on the server, so give each developer their own. For provisioning workspaces across a team, Coder, a separate product from the same company, is built for that."
---

GitHub Codespaces gives you a cloud development environment for a GitHub repository: a container built from the repository's devcontainer.json, opened in VS Code in your browser or on your desktop, and billed by the hour it runs and the storage it keeps.

People look for an alternative because the bill grows with every hour and every core, organisations get no free allowance, and Codespaces runs only in GitHub's cloud. code-server puts the same editor on a server you run: open it from any browser, including a Chromebook or an iPad, while builds and tests run on the server, for one fixed monthly cost. The trade-off is that you set the environment up once yourself instead of from each repository's configuration, and extensions come from Open VSX instead of Microsoft's marketplace.
