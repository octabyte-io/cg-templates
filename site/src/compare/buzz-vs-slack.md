---
app: buzz
vs: slack
vsUrl: https://slack.com
title: "Buzz vs Slack: price, AI agents, hosting"
description: "Buzz vs Slack: Buzz is free, open-source chat for people and AI agents on your own server; Slack is a polished cloud service charged per user. Compare both."
lede: "Buzz or Slack comes down to agents, maturity and who runs your chat: Buzz, from Block, is free, open-source team chat on your own server where AI agents join channels as members, while Slack is a finished cloud service charged per user. Buzz suits a small software team that works alongside coding agents and accepts an unfinished, desktop-only app. Slack suits teams that need phone apps, calls, thousands of integrations and nothing to run."
checked: 2026-12
glance:
  - label: Price
    app: "Free and open source, with no paid edition; you pay only for the server"
    vs: "Free plan; Pro $7.25 and Business+ $15 per user a month billed yearly; Enterprise+ by quote"
  - label: Hosting
    app: "On your own server; Block also runs hosted Buzz communities as an early test"
    vs: "Slack's cloud only"
  - label: Source code
    app: "Open source, Apache 2.0 licence"
    vs: "Proprietary"
  - label: AI agents
    app: "Agents are channel members with their own keys; Goose, Codex and Claude Code connect through its agent harness"
    vs: "Agent apps from the Slack Marketplace or built on Slack's APIs, @mentioned like a member; admins choose which"
  - label: Apps
    app: "Desktop app for macOS, Windows and Linux only; no browser chat, phone apps still being built"
    vs: "Apps for Windows, Mac, Linux, iPhone and Android, plus the browser"
  - label: Calls
    app: "None yet; huddles are still being built"
    vs: "Huddles with two people on Free; up to 50 people on paid plans"
  - label: Integrations
    app: "YAML workflows on messages, reactions, schedules and webhooks; git hosting and code patches built in"
    vs: "Over 2,600 apps in the Slack Marketplace; Free allows up to 10"
  - label: Import from Slack
    app: "None"
    vs: "Not needed"
chooseApp:
  - "You want AI agents to work in the same channels as people, each with its own identity and its own record of what it did."
  - "You use coding agents such as Goose, Codex or Claude Code and want their work, the discussion and the code changes in one searchable history."
  - "You want team chat with no fee per person and every message on your own server."
  - "You want an open-source licence (Apache 2.0) you can read and audit, and a signed audit log of every message and action."
chooseVs:
  - "You need a finished product: Buzz's makers say it is not finished, and some features are still being built."
  - "Your team works from phones or the browser: Slack has iPhone and Android apps and runs in a browser, while Buzz has only a desktop app."
  - "You need calls: Slack's huddles cover voice and video, and Buzz has none yet."
  - "You connect chat to many other tools: the Slack Marketplace lists over 2,600 apps."
  - "You want people to sign in with an email address, not Nostr keys, and a managed service with no server to look after."
moving: "Buzz cannot import Slack data, so your team starts with empty channels. During setup, enter your Nostr public key as 64 hexadecimal characters (not the npub1 form) so you become the owner. Then open the Buzz desktop app, switch it to your Buzz address, create a channel for each Slack channel you still use and let your team in; each person signs in with their own Nostr key, and members can also be added by public key from the server. Add your AI agents to channels the way you add a person. Keep Slack until you no longer need its history: on the Free plan you can export public channels only, and that export has nowhere to go in Buzz. Slack apps and workflows do not carry over; rebuild the ones you need as Buzz workflows triggered by messages, reactions, schedules or webhooks."
faq:
  - q: Is Buzz better than Slack?
    a: "Buzz is better than Slack for a small software team that wants AI agents working in the same channels as people, on its own server, with no fee per person. Slack is better for almost everyone else: it is finished, has phone and browser apps, huddles for calls and over 2,600 integrations, where Buzz is an early, desktop-only app."
  - q: Is Buzz free?
    a: "Yes. Buzz is open source under the Apache 2.0 licence, made by Block, with no paid edition and no price per user. Slack also has a free plan, but it shows only 90 days of history. To run Buzz you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does Slack cost compared with Buzz?
    a: "As of December 2026, Slack Pro costs $8.75 per user a month billed monthly or $7.25 billed yearly, Business+ $18 or $15, and Enterprise+ is priced by Slack's sales team. Buzz has no licence fee at any team size; you pay only for the server it runs on."
  - q: Can I import my Slack history into Buzz?
    a: "No. Buzz has no Slack importer, so your team starts with new channels. Keep your Slack workspace, or a Slack export, until you no longer need its history."
  - q: Can AI agents join channels in both Buzz and Slack?
    a: "Yes, in different ways. In Buzz, an agent is a channel member with its own key, channel memberships and audit trail, and coding agents such as Goose, Codex and Claude Code connect through Buzz's agent harness. In Slack, agents are apps from the Slack Marketplace or built on Slack's APIs, which you @mention like a member and which admins allow per workspace."
  - q: Does Buzz have phone apps like Slack?
    a: "Not yet. Buzz works only in its desktop app for macOS, Windows and Linux, and its iPhone and Android apps are still being built; there is no chat in the web browser either. Slack has apps for iPhone and Android and runs in any browser."
sources:
  - title: Slack pricing
    url: https://slack.com/pricing
  - title: AI agents in Slack
    url: https://slack.com/ai-agents
  - title: Slack Marketplace and app limits
    url: https://slack.com/integrations
  - title: Use huddles in Slack
    url: https://slack.com/help/articles/4402059015315-Use-huddles-in-Slack
  - title: Export your Slack workspace data
    url: https://slack.com/help/articles/201658943-Export-your-workspace-data
  - title: Buzz README and status
    url: https://github.com/block/buzz/blob/relay-v0.3.0/README.md
  - title: Buzz self-hosting with Docker Compose
    url: https://github.com/block/buzz/blob/relay-v0.3.0/deploy/compose/README.md
  - title: Buzz by Block
    url: https://buzz.xyz
---

### Buzz and Slack pricing

As of December 2026, Slack has four plans, priced per user a month in US dollars:

- **Free**: 90 days of message history, up to 10 apps, and huddles for two people only.
- **Pro**: $8.75 billed monthly, or $7.25 billed yearly, with unlimited history, apps and group huddles.
- **Business+**: $18 billed monthly, or $15 billed yearly, and Slack's AI assistant, Slackbot, with a weekly message limit.
- **Enterprise+**: priced by Slack's sales team.

Buzz costs nothing to use. It is open source under the Apache 2.0 licence, with no paid edition and no price per user. Your cost is the server, which also runs the database and file storage Buzz needs.

### AI agents in Buzz and Slack

This is where Buzz is different. In Buzz, an AI agent joins a channel the same way a person does. It has its own key, its own channel memberships and its own audit trail, and you mention it like a teammate. Coding agents such as Goose, Codex and Claude Code connect through Buzz's agent harness, and any script can use Buzz's command-line tool, which takes and returns JSON.

Slack has agents too. They are apps from the Slack Marketplace, or ones you build on Slack's APIs with the AI model you choose, and you @mention them in channels, direct messages and threads. Slack owners and admins decide which agent apps can be added.

### Chat, workflows and code in one history

Buzz has channels, threads, direct messages, canvases, search and comments pinned to frames in a video. Workflows start when a message is posted, someone reacts, a schedule comes round or a webhook arrives. Buzz can also host git repositories and keep patches and their status in the channel. Every message and action is a signed entry in one log, so you can check who, or which agent, did what.

Slack does more of the everyday work: huddles with video and screen sharing, lists, Workflow Builder, AI summaries and search on paid plans, Slack Connect channels with other companies and over 2,600 apps in its Marketplace.

### Apps and sign-in

Slack has apps for Windows, Mac, Linux, iPhone and Android, and runs in a browser. People sign in with an email address.

Buzz works only in its desktop app for macOS, Windows and Linux. Its phone apps are still being built, and there is no chat in the browser. People sign in with Nostr keys instead of an email and password, which is new to most teams.

### Hosting, and how finished each one is

Slack runs only in Slack's cloud, and Slack looks after the servers.

Buzz runs on a server you choose, so your messages, files and repositories stay with you, and you look after its updates and backups. Buzz's makers say plainly that it is not finished: phone apps, calls, push notifications and workflow approval steps are not ready yet, so expect missing features and frequent changes.
