---
tagline: Self-hosted VS Code in the browser, ready on any device.
category: developer-tools
alternativeTo: [github-codespaces, gitpod, aws-cloud9]
ease: easy
easeNote: Open the app's address and sign in with the password Cloudgate creates, shown on the app's variables page; your editor is ready.
license: MIT
goodFor: Developers who want one VS Code setup, on their own server, from any browser
features:
  - title: The VS Code editor in your browser
    text: Edit, search, use source control and debug in the familiar VS Code layout, from a laptop, a Chromebook or an iPad.
  - title: A terminal on your server
    text: Builds, tests and downloads run on the server's processor and network, not your own computer's, which also saves your battery.
  - title: Extensions from Open VSX
    text: Install themes, language support and tools from the open Open VSX extension registry, or from an extension file you upload.
  - title: Your settings follow you
    text: Settings, extensions and open projects stay on the server, so any browser you sign in from picks up where you left off.
  - title: Preview the web apps you build
    text: Open a site you are running in the terminal through code-server's own address, behind the same sign-in.
  - title: Install it like an app
    text: Add code-server to your desktop or iPad home screen as a web app, for more screen space and fewer shortcuts caught by the browser.
  - title: Git built in
    text: Clone, commit, branch and push from the Source Control view or the terminal, with Git already installed.
switching:
  gain:
    - Free and open source under the MIT licence, with no per-hour billing
    - Your code and settings stay on a server you control
    - One environment that is always there, with your files and history as you left them
    - Choose the server size yourself, and keep it running as long as you like
  different:
    - One person per installation, with a single password and no user accounts
    - Extensions come from Open VSX, not Microsoft's marketplace, so Live Share and Remote Development are missing
    - No per-project environments or prebuilds; you set up the tools you need once, in the terminal
    - Anyone with the password has a full terminal, so keep it private
faq:
  - q: Is code-server free?
    a: Yes, code-server is free and open source under the MIT licence, and every feature is in the free app. You pay only for your server. Coder, the company that makes it, sells a separate product for team workspaces, but code-server itself has no paid edition.
  - q: Is code-server a good alternative to GitHub Codespaces?
    a: Yes, if you want one long-running development environment on your own server instead of paying for hosted ones by the hour. Codespaces builds a fresh environment for each repository, offers prebuilds and has Microsoft's extension marketplace and Live Share; code-server gives you one VS Code setup in the browser with extensions from Open VSX.
  - q: Is code-server the same as VS Code?
    a: No, code-server is built on the open-source core of VS Code by Coder, not made by Microsoft, but the editor looks and works the same. Because Microsoft's extension marketplace is only for Microsoft's own builds, extensions come from Open VSX, and Microsoft's closed-source ones, such as Live Share and Remote Development, are not available.
  - q: How do I sign in to code-server the first time?
    a: Open the app's address and type the password Cloudgate created for it, shown on the app's variables page; there is no user name. To change the password, edit PASSWORD on the variables page and redeploy the app.
  - q: Can several people share one code-server?
    a: No, code-server is built for one person, with one password and no user accounts. Anyone who has the password gets a full terminal with administrator rights inside the app, so give each person their own installation.
  - q: What server size do I need for code-server?
    a: code-server needs at least 1 GB of memory and 2 processor cores, and Cloudgate starts it on a medium server. Choose a larger server if you run big builds, several language servers or heavy extensions.
  - q: How do I move from GitHub Codespaces to code-server?
    a: "There is no importer, because a codespace is a container in GitHub's cloud. Commit and push your work from each codespace, then clone the repository in code-server's terminal. code-server does not read devcontainer.json, so install the languages and tools it lists yourself, and add your extensions from Open VSX. Your VS Code settings can be copied into code-server's settings."
  - q: How do I back up self-hosted code-server?
    a: "Back up both of its volumes from the same moment: the home folder (code-server-home), with your settings, extensions and shell history, and the project folder (code-server-project), with your code. Keep a copy of the PASSWORD variable too. Programs you install with the terminal outside your home folder are not kept when the app is recreated, so note what you add. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/editor.webp
    alt: "code-server's dark VS Code editor in the browser: the Explorer lists a project's folders such as .github, assets, ci, docs, src and test, and files such as CHANGELOG.md, LICENSE and package.json; install.sh is open with syntax highlighting and a minimap; the activity bar shows Explorer, Search, Source Control with 4 changes, Run and Debug and Extensions; the status bar shows the main branch, Ln 1, Col 1, UTF-8 and Shell Script"
    caption: "The full VS Code editor, with files, source control and extensions, in a browser tab."
    credit: { text: "code-server · MIT", url: "https://github.com/coder/code-server/blob/v4.146.0/docs/assets/screenshot-2.png" }
  - src: screenshots/welcome.webp
    alt: "code-server's Welcome tab headed Get Started with VS Code for the Web, on the step Choose the look you want with a Browse Color Themes button, further steps such as One shortcut to access everything and Open up your code, and four theme previews: Dark Modern (selected), Light Modern, Dark High Contrast and Light High Contrast"
    caption: "The welcome walkthrough: pick a theme and learn the basics on first sign-in."
    credit: { text: "code-server · MIT", url: "https://github.com/coder/code-server/blob/v4.146.0/docs/assets/screenshot-1.png" }
---

code-server is VS Code in the browser that you self-host: a free, open-source alternative to GitHub Codespaces, Gitpod and AWS Cloud9 that runs the editor, terminal and your code on your own server. Made by Coder and built on the open-source core of VS Code, it gives you the same editor, extensions, source control and debugger from any browser.

Because the work happens on the server, a laptop, a Chromebook or an iPad can all open the same projects, and long builds and tests use the server's power instead of your battery. A freelance web developer could start a build at the office, close the laptop, and check the result from an iPad at home, with every file, setting and open tab where they left them.

Two honest notes. code-server is for one person: there is a single password and no user accounts, and whoever has that password has a full terminal on the app. Extensions come from Open VSX rather than Microsoft's marketplace, so a few Microsoft extensions, such as Live Share, are missing.

Cloudgate installs code-server on a server Cloudgate provides or one you connect, keeps your home and project folders on lasting storage and gives it a secure web address. Sign in with the password shown on the app's variables page.
