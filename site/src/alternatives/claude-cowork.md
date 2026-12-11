---
apps:
  agenta:
    fit: "Does the same kind of work as Claude Cowork: you describe a job in plain words, and an agent with its own browser and files carries it out, asks before actions you mark for approval, and runs on a schedule or when something happens in a connected app. Agenta is built for a team sharing agents, used from its web app, Slack, Telegram or WhatsApp Business, with any AI provider or a local model through Ollama. It needs a large server and setup, it does not work on the files on your own computer, and it is less polished than Claude Cowork."
    import: no
moving: |
  Nothing moves across from Claude Cowork, so rebuild the tasks you rely on. Sign up on Agenta with the owner email you gave at setup, then add an API key for your AI provider; use an Anthropic key if you want to keep working with Claude models. For each recurring Cowork task, describe the job to Agenta's builder, connect the apps it needs through MCP servers or Composio, and set which tools it may use and which actions need your approval. Upload the files it works from to the shared drive, turn scheduled tasks into automations, then connect Slack, Telegram or WhatsApp Business so your team can use the agents where they already talk.
faq:
  - q: "Can Agenta use Claude models?"
    a: "Yes. Add an Anthropic API key and choose a Claude model, and Anthropic bills you for what the agents use. Agenta also works with OpenAI, Gemini, Mistral, OpenRouter and other providers, or with models you run yourself through Ollama."
  - q: "Does Agenta work with the files on my computer like Claude Cowork?"
    a: "No. Agenta runs on a server, so each agent works in its own sandboxed computer with a browser and files you upload or that it creates, not in folders on your laptop."
  - q: "Can several people share Agenta agents?"
    a: "Yes. Agenta is a shared workspace with no limit on members, agents or runs, and people can use the agents from the web app, Slack, Telegram or WhatsApp Business. Single sign-on, extra roles and an audit log need a paid Enterprise key."
---

Claude Cowork is Anthropic's agent for everyday knowledge work: you give Claude a goal, and it works through it across the files and tools you choose, in the Claude desktop app, on the web or on a phone, with scheduled tasks and plugins. It comes with paid Claude plans, such as Pro, Max, Team and Enterprise, and works only with Anthropic's models.

People look for a Claude Cowork alternative when they want agents the whole team shares, want to choose the AI model, or want the agents, their files and their run history on their own server. Self-hosted Agenta is an open-source workspace for that: you build each agent by describing its job, see its instructions, tools and permissions, and pay your AI provider directly for what it uses.
