---
apps:
  nakama:
    fit: "Runs realtime and turn-based multiplayer with a matchmaker and match listing, relayed or with the server deciding results, and adds what a networking service alone doesn't: accounts, storage, friends, chat, leaderboards and purchase checks. It has no engine netcode like Fusion or Quantum and no relay regions around the world, and the free server runs in one place on one machine."
    import: no
moving: |
  Photon networking code does not carry over: Nakama has its own client libraries and match API. Sign in to the console with the password Cloudgate created and copy the server key from the app's Variables page. A developer adds Nakama's library for your engine, points it at the game address with that key, and rebuilds matchmaking and match messages on Nakama's realtime API, with server-authoritative logic in TypeScript, Lua or Go where you need it. Put the server in the region closest to most of your players, since Nakama runs in one place.
faq:
  - q: "Does Nakama work like Photon Fusion or Quantum?"
    a: "No. Nakama gives you realtime messaging, matchmaking and server-authoritative matches, but not ready-made engine netcode like Fusion or Quantum, so you build your game's networking on Nakama's messages and match handlers."
  - q: "Can Nakama serve players around the world?"
    a: "It runs wherever your server is, so players far from it see more delay. Photon Cloud has relay regions around the world; with Nakama you choose the region closest to most of your players."
  - q: "Which game engines work with Nakama?"
    a: "Unity, Unreal Engine, Godot, Defold and Cocos2d-x have Nakama client libraries, and there are libraries for JavaScript, .NET, C and C++, Java and Swift too."
developer: "Yes. Nakama is a backend for your game: Cloudgate installs it with its console and game address, but a developer builds the game against Nakama's client libraries and writes any server logic in TypeScript, Lua or Go."
---

Photon, from Exit Games, is a hosted multiplayer networking service for games, with engine netcode such as Fusion and Quantum and relay regions around the world. Photon Cloud is priced by peak concurrent players, with 20 free for development.

Studios look for an alternative when their player numbers would push them into higher tiers, or when they also need accounts, saved data and leaderboards that a networking service alone doesn't provide. Self-hosted Nakama covers multiplayer and those player features on your own server, with no charge per player.
