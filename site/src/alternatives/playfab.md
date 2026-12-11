---
apps:
  nakama:
    fit: "Covers most of what games use PlayFab for: accounts with device, email and social sign-in, player storage with permissions, friends, groups, chat, leaderboards and tournaments, matchmaking, and purchase checks for the Apple, Google, Huawei and Samsung stores, with server code in TypeScript, Lua or Go. It has no dedicated game-server hosting, analytics or economy services, and running several servers as a cluster needs the paid Nakama Enterprise."
    import: no
moving: |
  Nakama cannot import from PlayFab, so moving means rewriting your game's backend calls. Sign in to the console with the password Cloudgate created and copy the server key from the app's Variables page. A developer adds Nakama's client library for your engine, points it at the game address with that key, and replaces PlayFab calls for sign-in, player data, leaderboards and matchmaking one at a time, moving server logic into Nakama modules in TypeScript, Lua or Go. Players' accounts and saves do not carry over by themselves, so plan how existing players will link or recreate them before you switch.
faq:
  - q: "Can Nakama host dedicated game servers like PlayFab?"
    a: "No. Nakama runs server-authoritative matches inside its own server, but it does not host or manage fleets of dedicated game servers; that needs a separate tool such as Agones."
  - q: "Which game engines work with Nakama?"
    a: "Unity, Unreal Engine, Godot, Defold and Cocos2d-x have Nakama client libraries, and there are libraries for JavaScript, .NET, C and C++, Java and Swift too."
  - q: "Can one Nakama server run my whole game?"
    a: "The open-source server runs on a single machine, so you grow it by moving to a bigger server. Running several servers as a cluster, with failover, needs the paid Nakama Enterprise or Heroic Cloud."
developer: "Yes. Nakama is a backend for your game: Cloudgate installs it with its console and game address, but a developer builds the game against Nakama's client libraries and writes any server logic in TypeScript, Lua or Go."
---

PlayFab is Microsoft's hosted backend for games: player accounts, saved data, leaderboards, multiplayer, economy and analytics services, and dedicated game-server hosting, connected to Azure. It is free while you develop and then billed through pay-as-you-go or monthly plans.

Studios look for an alternative when they want costs that don't grow with every player, or a backend no vendor can switch off: Amazon's GameSparks stopped working in 2022, and every game on it had to move. Self-hosted Nakama runs your game's backend on your own server for one fixed cost.
