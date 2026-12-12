---
tagline: Self-hosted Open Terminal gives Open WebUI's AI a computer to use.
category: ai
alternativeTo: [chatgpt-agent, manus]
ease: some-setup
easeNote: Copy the API key Cloudgate shows you into Open WebUI's Open Terminal settings, together with the app's address; Open Terminal has no screens of its own.
license: MIT
goodFor: Open WebUI users who want the AI to run code, work on files and use a browser on a machine on their own server
features:
  - title: Let the AI run code and commands
    text: The AI model in your chat can run commands and programs on the machine and read their output, then carry on with the result.
  - title: Work on files beside the chat
    text: In Open WebUI, a panel next to the chat lets you browse, upload, download and edit the machine's files, with previews of spreadsheets and Markdown files.
  - title: A browser and a desktop
    text: Open a Chromium browser or a Linux desktop tab from the same panel, running on the machine rather than on your own computer.
  - title: Tools already installed
    text: Python, Node.js, common data tools, ffmpeg, LibreOffice and LaTeX come ready, so the AI can turn a spreadsheet into a chart or a report without setup.
  - title: Files that stay put
    text: The machine's home folder is kept, so files, history and tools you add are still there after a restart or an update.
  - title: An open API for other tools
    text: Any program can use the machine through its documented web API with the same key, not only Open WebUI.
switching:
  gain:
    - Code runs on your server, with your files kept there
    - Works with any model you use in Open WebUI, including ones you run yourself
    - The machine and its files persist instead of resetting after each session
    - Free and open source, with no fee per run
  different:
    - It needs Open WebUI or another program to use it; on its own it has no screens
    - It works best with AI models that are good at using tools; small models often struggle
    - Less polished than ChatGPT's or Manus's own agent computers
    - One shared machine, not a separate sandbox for each person
faq:
  - q: Is Open Terminal free?
    a: Yes, Open Terminal is free and open source under the MIT licence, with no paid features. Tools bundled inside it keep their own licences, and you pay for your server and for any AI model provider you use.
  - q: Do I need Open WebUI to use Open Terminal?
    a: "For most people, yes. Open Terminal has no chat or screens of its own, only an API reference page; it is made by the Open WebUI team to plug into [Open WebUI](/templates/open-webui/), which adds the file browser, terminal and browser panels. Other programs can also use its API directly."
  - q: How do I connect Open Terminal to Open WebUI?
    a: "In Open WebUI, open Admin Settings, then Integrations, then Open Terminal, and add Open Terminal's address with the API key Cloudgate shows with the app's sign-in details. You can also add it for yourself only under your own User Settings, in the same Integrations section."
  - q: Is Open Terminal a good alternative to ChatGPT's agent and code execution?
    a: Yes, if you already use Open WebUI and want the AI to run code on your own server. Like ChatGPT agent, it gives the AI a machine with a terminal, files and a browser, but here it is your server, your files stay on it and you choose the model. It is less polished and needs a model that is good at using tools.
  - q: Is it safe to give the AI a terminal?
    a: Yes, if you guard the API key. The key gives full command and file access inside Open Terminal's own container, which is kept apart from your other apps, so share it only with people and AI setups you trust, and keep secrets you don't want the AI to read off the machine.
  - q: What server size do I need for Open Terminal?
    a: A medium server with at least 2 GB of memory. Open Terminal itself uses little memory when idle, but the browser, desktop and code it runs need more, and it needs several gigabytes of disk for its preinstalled tools.
  - q: How do I back up self-hosted Open Terminal?
    a: "Back up Open Terminal's one volume, open-terminal-data: it is the machine's home folder, with your files, command history and tools you installed. Keep the OPEN_TERMINAL_API_KEY variable too, or reconnect Open WebUI with a new key after a restore. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies the volume to S3-compatible storage on a schedule, and Restore puts it back. [How backups work for apps you run with Cloudgate](/guides/backup-and-restore/) has the steps, and Cloudgate's user guide explains [backing up a whole stack](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)."
screenshots:
  - src: screenshots/file-editor.webp
    alt: "Open WebUI with Open Terminal connected as Team workspace under the chat box; the right-hand panel has tabs for a bakery-sales folder and analyze.py, and shows analyze.py open in a code editor with a short Python script that totals revenue per product from a CSV file"
    caption: "Open Terminal in Open WebUI: edit the machine's files next to the chat."
  - src: screenshots/file-browser-csv-preview.webp
    alt: "The Open Terminal file browser in Open WebUI at Home, bakery-sales, data, with a preview of sales-2026-11.csv shown as a table of dates, products such as sourdough loaf, cinnamon bun, rye bread and croissant, units and revenue"
    caption: "The file browser, with a quick preview of a sales spreadsheet."
  - src: screenshots/api-reference.webp
    alt: "Open Terminal's own API reference page, titled Open Terminal 0.19.1, A remote machine API, with an Authorize button and endpoints to list, read, write and search files and to execute commands"
    caption: "The only page Open Terminal serves itself: its API reference."
---

Open Terminal is a free, open-source, self-hosted "computer for your AI": it gives the AI in [Open WebUI](/templates/open-webui/) a Linux machine on your server where it can run commands and code, read and write files, and use a browser. It is a self-hosted take on the agent computers in [ChatGPT agent](/alternatives/chatgpt-agent/) and [Manus](/alternatives/manus/), with the model of your choice.

Open Terminal has no screens of its own. You add its address and API key in Open WebUI, and a panel appears next to the chat with a file browser, editor, terminal, browser and desktop. A bakery owner could, for example, upload last month's sales spreadsheet and ask the AI to total revenue per product and draw a chart; the AI writes and runs a small script on the machine, and the chart lands in the file browser.

It is made by the Open WebUI team and comes with Python, Node.js, LibreOffice and other common tools installed. It works best with AI models that are good at using tools; small models often struggle. Other programs can use the same machine through its documented API.

Cloudgate installs Open Terminal on a server Cloudgate provides or one you connect, with a secure web address and a generated API key, and keeps the machine's home folder between updates.
