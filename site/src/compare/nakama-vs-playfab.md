---
app: nakama
vs: playfab
vsUrl: https://developer.microsoft.com/en-us/games/products/playfab
title: "Nakama vs PlayFab: price, features and hosting"
description: "Nakama vs PlayFab: Nakama is a free, open-source game server you host; PlayFab is Microsoft's metered cloud backend. Compare price, features and hosting."
lede: "Nakama or PlayFab comes down to who runs the backend and how you pay: Nakama is a free, open-source game server you run on your own server for a fixed cost, while PlayFab is Microsoft's hosted backend, billed by usage once a game launches. Nakama suits indie and small studios that want accounts, chat, leaderboards and multiplayer without a metered bill. PlayFab suits studios that want dedicated game servers, LiveOps and analytics managed for them."
checked: 2026-12
glance:
  - label: Price
    app: "Free and open source; you pay only for the server"
    vs: "Free in development; then pay-as-you-go, Standard $99 or Premium $1,999 a month plus usage"
  - label: Hosting
    app: "On your own server; Heroic Labs also sells Heroic Cloud hosting"
    vs: "Microsoft's cloud on Azure only"
  - label: Source code
    app: "Open source, Apache-2.0"
    vs: "Proprietary"
  - label: Player accounts and data
    app: "Device, email and social sign-in; player storage with read and write permissions"
    vs: "Sign-in across Xbox, PlayStation, Nintendo, Steam, phones and more; player data and statistics"
  - label: Multiplayer
    app: "Matchmaker and realtime or turn-based matches run inside the Nakama server"
    vs: "Matchmaking, lobbies and dedicated game servers on Azure"
  - label: LiveOps and analytics
    app: "Web console for players, data and matches; no built-in experiments or analytics"
    vs: "Player segments, A/B experiments, PlayStream events and reports"
  - label: Scaling
    app: "One server in the free edition; clustering needs paid Nakama Enterprise"
    vs: "Managed by Microsoft"
  - label: Engines
    app: "Unity, Unreal, Godot, Defold, Cocos2d-x, JavaScript, .NET, Java, Swift"
    vs: "Unity, Unreal, C, C++, C# and other languages and platforms"
chooseApp:
  - "You want a fixed server cost instead of a bill that grows with player events, reads, writes and matchmaking requests."
  - "You want player accounts, saved data and chat history on your own server, under an Apache-2.0 licence no vendor can withdraw."
  - "Your game needs the core of a backend, namely accounts, storage, friends, chat, leaderboards, tournaments and matchmaking, and you are happy to run a server."
  - "You want server logic in TypeScript, Lua or Go and the freedom to change anything you need."
  - "You build with Godot, Defold or Cocos2d-x, which have official Nakama client libraries."
chooseVs:
  - "You need dedicated game servers for low-latency play, which PlayFab hosts and scales on Azure and Nakama does not."
  - "You want LiveOps tools built in: player segments, A/B experiments, scheduled tasks and push notifications."
  - "You want an in-game economy with catalogs, stores, virtual currencies and user-generated content without building it yourself."
  - "You need voice and text chat with transcription and translation, or console sign-in for Xbox, PlayStation and Nintendo."
  - "You would rather have Microsoft run, scale and monitor the backend than look after a server yourself."
moving: "Nakama cannot import from PlayFab, so moving means rewriting your game's backend calls. Install Nakama, sign in to its console and copy the server key into your game. A developer then adds Nakama's client library for your engine and replaces PlayFab calls for sign-in, player data, leaderboards and matchmaking one at a time, moving CloudScript logic into Nakama modules in TypeScript, Lua or Go. Player accounts, saves and statistics do not carry over by themselves: export them from PlayFab and load them with your own scripts, or plan how existing players will link or recreate accounts. PlayFab's dedicated servers, experiments and economy have no direct Nakama equivalent."
faq:
  - q: Is Nakama better than PlayFab?
    a: "Nakama is better than PlayFab for studios that want a free, self-hosted game backend with accounts, chat, leaderboards and multiplayer and no usage-based bill. PlayFab is better for studios that need dedicated game servers, LiveOps experiments, analytics and an economy service run for them by Microsoft."
  - q: Is Nakama free?
    a: "Yes. Nakama is free and open source under the Apache-2.0 licence, server and client libraries alike, while PlayFab charges by usage once a game launches. To run Nakama you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does PlayFab cost compared with Nakama?
    a: "As of December 2026, PlayFab is free in development mode for up to 10 titles and 1,000 lifetime players per title. After launch it costs $0, $99 or $1,999 a month on the pay-as-you-go, Standard and Premium plans, plus usage beyond each plan's included amounts. Nakama has no licence fee; you pay only for the server."
  - q: Can I import my PlayFab data into Nakama?
    a: "No. Nakama has no importer for PlayFab. Moving from PlayFab to Nakama means switching your game to Nakama's client library and moving player data with your own scripts."
  - q: Can Nakama host dedicated game servers like PlayFab?
    a: "No. Nakama runs server-authoritative matches inside its own server, but it does not host fleets of dedicated game servers the way PlayFab Multiplayer Servers does on Azure. Studios that need that pair Nakama with a separate tool such as Agones."
  - q: Does Nakama work with Unity and Unreal like PlayFab?
    a: "Yes. Nakama has official client libraries for Unity and Unreal Engine, as PlayFab does, and also for Godot, Defold, Cocos2d-x, JavaScript, .NET, Java for Android and Swift for iOS."
sources:
  - title: PlayFab pricing
    url: https://developer.microsoft.com/en-us/games/products/playfab/pricing
  - title: PlayFab account plans
    url: https://learn.microsoft.com/en-us/gaming/playfab/features/pricing/account-upgrades
  - title: What is PlayFab?
    url: https://learn.microsoft.com/en-us/gaming/playfab/get-started/what-is-playfab
  - title: PlayFab documentation and SDKs
    url: https://learn.microsoft.com/en-us/gaming/playfab/
  - title: Nakama on GitHub
    url: https://github.com/heroiclabs/nakama
  - title: Nakama
    url: https://heroiclabs.com/nakama/
  - title: Nakama Enterprise
    url: https://heroiclabs.com/enterprise/
---

### Nakama and PlayFab pricing

As of December 2026, PlayFab has these plans:

- **Development mode**: free on every plan for up to 10 titles and 1,000 lifetime players per title. A title must launch on a paid plan to go past that.
- **Pay-as-you-go**: no monthly base rate; you pay for each meter a live title uses.
- **Standard**: $99 a month with included usage and support tickets, then pay-as-you-go rates.
- **Premium**: $1,999 a month with more included usage and emergency escalation.
- **Enterprise**: a monthly base rate agreed with PlayFab's team.

PlayFab bills monthly. Its meters include, at pay-as-you-go rates, $7.15 per million profile writes, $6.60 per million PlayStream events and $9.90 per million matchmaking or lobby requests. Dedicated servers are billed by virtual machine hours and data sent, with 750 free VM hours a month in two regions for evaluation.

Nakama has no licence fee and no per-player meter. Your cost is the server: Nakama runs on small cloud instances and needs a PostgreSQL or CockroachDB database. Heroic Labs sells Nakama Enterprise, Heroic Cloud hosting and support separately, and shows no public price for them.

### Hosting: your own server or Microsoft's cloud

PlayFab runs only in Microsoft's cloud, on Azure. Microsoft looks after uptime, scaling and DDoS protection, and you have nothing to install.

Nakama runs on a server you choose, so player accounts, saved data and chat history stay with you. You look after updates, backups and uptime. The open-source server runs as one node, so you grow it with a bigger server; running several nodes as a cluster with failover is part of the paid Nakama Enterprise.

### What both cover

Both give a game:

- Player accounts with device, email and social sign-in.
- Saved player data that follows a player across devices.
- Leaderboards, including time-limited competitions.
- Matchmaking, and chat between players.
- Server-side checks of in-app purchases.
- Custom server logic: CloudScript and Azure Functions in PlayFab, TypeScript, Lua or Go modules in Nakama.
- A web portal for the team: PlayFab's Game Manager and the Nakama console.

Nakama adds friends, groups, parties, tournaments and in-app notifications in the open-source server.

### What PlayFab has that Nakama lacks

- **Dedicated game servers.** PlayFab Multiplayer Servers hosts and scales game servers on Azure. Nakama runs matches inside its own server and does not manage server fleets.
- **LiveOps.** PlayFab has player segments, A/B experiments, scheduled tasks and push notifications. Heroic Labs sells LiveOps tools as a separate product, Satori.
- **Economy.** PlayFab has item catalogs, stores, virtual currencies, drop tables and user-generated content.
- **Analytics.** PlayStream records every game event, with reports and a rules engine that reacts to events.
- **Voice and translation.** PlayFab Party adds voice chat with transcription and translation.
- **Console sign-in.** PlayFab links accounts across Xbox, PlayStation, Nintendo and Steam.

### Game engines and client libraries

Nakama has official client libraries for Unity, Unreal Engine, Godot, Defold, Cocos2d-x, JavaScript, .NET, Java for Android and Swift for iOS, and talks over REST, gRPC, WebSockets and reliable UDP. PlayFab has SDKs for Unity and Unreal Engine, C, C++ and C#, and platforms including Android, iOS, macOS, Linux and the Microsoft GDK.
