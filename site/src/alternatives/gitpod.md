---
apps:
  code-server:
    fit: "Covers Gitpod's everyday editing work: the VS Code editor, a terminal and Git in your browser, with web apps you run opened through its port proxy, on your own server with no hourly fee. It does not start fresh environments from a .gitpod.yml or devcontainer.json, has no prebuilds or AI agents, and one instance serves one person."
    import: no
moving: |
  Your code is on your Git host, so start there. Sign in to code-server with the password Cloudgate created, shown on the app's variables page, open the terminal and clone your repository into the project folder. Then run the setup steps from your .gitpod.yml, its init and command tasks, by hand in the terminal. The home and project folders are kept when the app updates, but software installed elsewhere in the system is not, so prefer tools that install into your home folder. Set the environment variables and secrets your project needs yourself, and add your extensions from the Extensions view, which searches Open VSX, or from a .vsix file.
faq:
  - q: "Can I still use Gitpod?"
    a: "No. Gitpod Classic's pay-as-you-go plan closed on 15 October 2025, after which its users could no longer sign in or start environments. Its successor, Ona Cloud, closed on 31 October 2026 after Ona joined OpenAI, and Ona pointed its users to OpenAI's Codex. code-server is a way to keep a VS Code editor in the browser on a server you run."
  - q: "Does code-server read .gitpod.yml?"
    a: "No. code-server does not build environments from a configuration file in your repository. Run the install and start commands from your .gitpod.yml in its terminal yourself; tools you install into your home folder stay there for next time."
  - q: "Which extensions work in code-server?"
    a: "Extensions from the Open VSX registry, which you search in the Extensions view, and any .vsix file you install. Microsoft's own marketplace is not available, so Microsoft's closed-source extensions, such as Live Share and Remote Development, are missing."
  - q: "Does code-server work for a team, as Gitpod did?"
    a: "One installation is for one developer: code-server has a single password, no user accounts and no shared workspaces, and the password opens a full terminal. Deploy a separate code-server for each person. Coder, a separate product from the company behind code-server, is the one built for team workspaces."
---

Gitpod gave developers ready-to-code environments in the cloud: each started from a repository's .gitpod.yml, opened in VS Code in the browser and was billed by use. In 2025 Gitpod became Ona, a platform for AI software engineering agents, and closed its pay-as-you-go Gitpod Classic plan on 15 October 2025. Ona then joined OpenAI, and Ona Cloud closed on 31 October 2026, with its users pointed to OpenAI's Codex.

People who still want a plain editor in the browser, without an agent platform or hourly billing, look for an alternative. code-server is the VS Code editor in your browser on your own server, with a terminal, Git and extensions from Open VSX, for one fixed server cost. It does not start fresh environments from a repository's configuration file, and one instance serves one person.
