---
app: open-terminal
vs: chatgpt-agent
vsUrl: https://chatgpt.com
title: "Open Terminal vs ChatGPT agent: cost, hosting"
description: "Open Terminal vs ChatGPT agent: Open Terminal is a free, open-source AI computer on your server; ChatGPT's agent runs in OpenAI's cloud on paid plans."
lede: "Open Terminal or ChatGPT agent comes down to whose computer the AI works on: Open Terminal is a free, open-source add-on that gives the AI in your self-hosted Open WebUI a Linux machine on your server, while ChatGPT's agent, now called ChatGPT Work, uses OpenAI's cloud on paid ChatGPT plans. Open Terminal suits Open WebUI users who want their files and model choice kept in-house. ChatGPT suits people who want a finished service with no setup."
checked: 2026-12
glance:
  - label: Price
    app: "Free and open source; you pay for the server and the AI model you connect"
    vs: "Plus $20 a month; Pro from $100 a month; Business $20 per user a month billed yearly"
  - label: Hosting
    app: "On your own server, in a Docker container"
    vs: "OpenAI's cloud; the desktop app can also work in folders on your computer"
  - label: Source code
    app: "Open source, MIT"
    vs: "Proprietary"
  - label: What it is
    app: "An add-on that needs Open WebUI or another program; it has no chat of its own"
    vs: "Part of ChatGPT: switch a chat to Work and describe the task"
  - label: AI model
    app: "Any model you use in Open WebUI, including one you run yourself"
    vs: "OpenAI's own models"
  - label: The computer
    app: "One long-lived Linux machine with a terminal, files, a Chromium browser and a desktop"
    vs: "OpenAI's cloud, with a cloud browser on paid plans in supported regions"
  - label: Files
    app: "Kept in the machine's home folder on your server between sessions and updates"
    vs: "Documents, spreadsheets, slides and Sites in your ChatGPT account"
  - label: Apps
    app: "None of its own; used through Open WebUI in a browser"
    vs: "Web, iPhone and Android, and desktop apps for macOS and Windows"
chooseApp:
  - "You already run Open WebUI and want its AI to run code, work on files and use a browser."
  - "You want the machine and its files on your own server, not in OpenAI's cloud."
  - "You want to choose the model, including one you run yourself, rather than use OpenAI's."
  - "You want no subscription: Open Terminal is free under the MIT licence."
  - "You want other programs to use the same machine through its documented API."
chooseVs:
  - "You want something that works today, with no server, Docker or API keys to look after."
  - "You want the agent to sign in to websites for you, with a secure sign-in form, 1Password logins and a link to take over its browser."
  - "You want ready-made connections to your apps, scheduled tasks and finished documents, slides and Sites."
  - "You work from your phone and want ChatGPT's iPhone and Android apps."
  - "You don't want to pick a model that is good at using tools; small models often struggle with Open Terminal."
moving: "Nothing moves across from ChatGPT to Open Terminal: it has no importer and no chat of its own. Download the files you want to keep from your ChatGPT tasks first. Set up [Open WebUI](../../templates/open-webui/) and connect an AI model that handles tools well, then deploy Open Terminal and copy the API key Cloudgate shows you, with Open Terminal's address, into Open WebUI's Admin Settings, Integrations, Open Terminal. Upload your files to the machine in the file browser next to the chat and ask the model to work on them. ChatGPT's scheduled tasks, connected apps and saved website sign-ins do not carry over."
faq:
  - q: Is Open Terminal better than ChatGPT agent?
    a: "Open Terminal is better than ChatGPT agent for Open WebUI users who want the AI to work on a machine on their own server, with the model of their choice and no subscription. ChatGPT agent, now ChatGPT Work, is better for people who want a polished hosted service with a cloud browser, connected apps and phone apps."
  - q: Is Open Terminal free?
    a: "Yes. Open Terminal is free and open source under the MIT licence, with no paid features, while ChatGPT Work comes with ChatGPT plans that are fully available only on paid tiers. To run Open Terminal you need Cloudgate and a server, which hosted Cloudgate can provide, and you pay the AI provider you connect unless you run your own model."
  - q: Is ChatGPT agent still available?
    a: "No. OpenAI says ChatGPT agent mode is no longer available, and points to ChatGPT Work for multi-step tasks and its cloud browser for web tasks. Open Terminal is a self-hosted alternative that gives the AI in Open WebUI its own computer."
  - q: How much does ChatGPT cost compared with Open Terminal?
    a: "As of December 2026, OpenAI lists ChatGPT Go at $8 a month, Plus at $20 a month, Pro from $100 a month and Business at $20 per user a month billed yearly; Work and Codex share each plan's usage allowance. Open Terminal has no licence fee; you pay for the server and the AI model's usage."
  - q: Do I need Open WebUI to use Open Terminal?
    a: "For most people, yes. Open Terminal has no chat or screens of its own, so it plugs into Open WebUI, which shows its files, terminal, browser and desktop next to the chat. Other programs can use Open Terminal's API directly, while ChatGPT Work is built into ChatGPT."
  - q: Is it safe to give the AI a terminal with Open Terminal?
    a: "Yes, if you guard the API key. Open Terminal's key gives full command and file access inside its own container, so share it only with setups you trust. ChatGPT Work runs in OpenAI's cloud and asks you to confirm important actions such as payments."
sources:
  - title: ChatGPT pricing
    url: https://chatgpt.com/pricing
  - title: ChatGPT and Codex plan pricing
    url: https://learn.chatgpt.com/docs/pricing
  - title: ChatGPT Work and Codex (OpenAI Help Center)
    url: https://help.openai.com/en/articles/11752874-chatgpt-agent
  - title: Cloud browser in ChatGPT Work (OpenAI Help Center)
    url: https://help.openai.com/articles/20001280
  - title: ChatGPT Plus plan
    url: https://chatgpt.com/plans/plus/
  - title: Open Terminal on GitHub
    url: https://github.com/open-webui/open-terminal
  - title: Open Terminal in the Open WebUI docs
    url: https://docs.openwebui.com/features/open-terminal/
---

### ChatGPT agent is now ChatGPT Work

OpenAI's help centre says ChatGPT agent mode is no longer available. Multi-step tasks now go to ChatGPT Work, which uses connected apps, creates documents, spreadsheets, presentations and Sites, and can use a cloud browser on supported websites. Work on the web and phone runs in OpenAI's cloud; in the desktop app it can open local folders you allow. It can also run on a schedule through Scheduled Tasks.

Open Terminal does a narrower job. It is a self-hosted machine for the AI in [Open WebUI](../../templates/open-webui/): the model runs commands and code, installs packages, reads and writes files, and uses a Chromium browser and a Linux desktop. Open Terminal itself does not plan the task; the model you connect in Open WebUI does.

### Open Terminal and ChatGPT pricing

As of December 2026, OpenAI lists these ChatGPT plans, all in US dollars:

- **Free**: $0, with limited Work access on desktop.
- **Go**: $8 a month.
- **Plus**: $20 a month, with more Work and Codex use.
- **Pro**: plans at $100, $200 or $500 a month.
- **Business**: $20 per user a month billed yearly, or $25 monthly, for 2 or more users.
- **Enterprise and Edu**: priced by OpenAI's sales team.

Work and Codex share one usage allowance, and larger tasks use more of it; Plus, Pro and Business can buy credits for more. The cloud browser is for paid plans other than Go, in supported regions.

Open Terminal is free under the MIT licence, with no paid features. You pay for the server and for the AI model you connect, unless you run your own. It needs Open WebUI, which is free to use under its own source-available licence. Only the separate Terminals tool, which gives each user their own container, needs an Open WebUI Enterprise licence for production.

### Where Open Terminal and ChatGPT do the work

ChatGPT Work runs on OpenAI's computers, so a task can keep going after you close the app, and its cloud browser keeps its own sign-ins apart from your browser.

Open Terminal is one long-lived machine on your server. Its home folder, command history and the tools you install stay there after restarts and updates, and the file browser, editor, terminal, browser and desktop sit next to the chat in Open WebUI. The full image comes with Python, Node.js, LibreOffice, LaTeX and ffmpeg. An `agents` image adds the Codex and Claude Code command-line tools, which you can run from Open WebUI's model picker with your own account.

### AI models and setup

ChatGPT Work uses OpenAI's models and needs nothing installed. Open Terminal works with any model in Open WebUI, but the Open WebUI docs warn that small models often fail at the loop of calling tools, so a capable model gives better results. You also look after the server, Open WebUI and the API key, which gives full command and file access to the machine.

### What ChatGPT has that Open Terminal lacks

- **A finished service.** No server, Docker image or key to manage.
- **Website sign-in help.** The cloud browser has a secure sign-in form, 1Password logins and a link to take over, and asks before payments or bookings.
- **Connected apps and deliverables.** Work uses your connected apps and turns results into documents, slides and Sites.
- **Phone and desktop apps.** ChatGPT has iPhone, Android, macOS and Windows apps.
- **Separate users.** Open Terminal's built-in multi-user mode shares one container and is meant for small, trusted teams.
