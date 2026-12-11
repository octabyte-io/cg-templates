---
tagline: An open-source game server for players, chat and multiplayer.
category: developer-tools
alternativeTo: [playfab, photon]
ease: some-setup
easeNote: Sign in to the console with the password Cloudgate created, then point your game at the game address using the server key from the variables page.
license: Apache-2.0
goodFor: Indie and small game studios that want their own game backend, not one billed per player
features:
  - title: Player accounts and sign-in
    text: Players sign in with a device, an email address or Apple, Google or Facebook, and each gets a profile.
  - title: Save player data
    text: Keep progress, settings and inventories on your server, with read and write permissions per record.
  - title: Friends, groups and chat
    text: Friend lists, groups and parties, with one-to-one, group and global chat that keeps its history.
  - title: Leaderboards and tournaments
    text: Seasonal or all-time leaderboards, and tournaments you can link together into leagues.
  - title: Matchmaking and multiplayer
    text: Find opponents and run realtime or turn-based matches, with the server deciding the result when you need it to.
  - title: Check in-app purchases
    text: Validate purchases and subscriptions from the Apple, Google, Huawei and Samsung stores before you hand out rewards.
  - title: Your own game logic
    text: Add server code in TypeScript, Lua or Go for rewards, anti-cheat checks or custom match rules.
  - title: A web console for your team
    text: Look up players, edit saved data, watch live matches and try every API call from the browser.
switching:
  gain:
    - No bill that grows with your players or titles, only the server you run
    - Player accounts, saved data and chat history stay on your own server
    - The server code is public under Apache-2.0, so no vendor can switch your game's backend off
    - Write server logic in TypeScript, Lua or Go and change anything you need
  different:
    - You look after updates, backups and uptime yourself
    - The free server runs as one server; spreading it across several is part of the paid Nakama Enterprise
    - No hosting of dedicated game servers, and no built-in LiveOps tools for events and experiments
    - Nothing imports from PlayFab or Photon, so your game's backend calls need rewriting
faq:
  - q: Is Nakama free?
    a: Yes, Nakama is free and open source under the Apache-2.0 licence, server and client libraries alike. You pay only for your server. Heroic Labs sells separate paid extras, such as Nakama Enterprise for running several servers as a cluster, its Heroic Cloud hosting and support plans.
  - q: Is Nakama a good alternative to PlayFab?
    a: Yes, for the core of a game backend. Nakama covers player accounts, saved data, friends, chat, leaderboards, tournaments, matchmaking, multiplayer and purchase checks, on your own server with no per-player billing. PlayFab adds managed services Nakama doesn't have, such as dedicated game server hosting and analytics, and you don't look after any servers.
  - q: Which game engines work with Nakama?
    a: Nakama has official client libraries for Unity, Unreal Engine, Godot, Defold, Cocos2d-x, JavaScript, .NET, C and C++, Java for Android and Swift for iOS. Your game connects to your Nakama's game address with its server key.
  - q: How do I sign in to the Nakama console the first time?
    a: Sign in to the Nakama console at its own web address with the console username you chose during setup (nakama unless you changed it) and the password Cloudgate created, shown on the app's variables page. Nakama's well-known default password and server key are replaced with new random ones, so nobody can guess them.
  - q: Can I move my game from PlayFab or Photon to Nakama?
    a: No, Nakama has no import tool for PlayFab or Photon. Moving means switching your game's backend calls to Nakama's client library and moving player data with your own scripts. Many features map across, such as accounts, saved data, leaderboards and matchmaking.
  - q: What server size do I need for Nakama?
    a: A small server is enough to build and test a game on Nakama or run a small one, because Nakama is one server plus a PostgreSQL database. Move to a bigger server as your number of players grows. The free edition doesn't spread across several servers; that is Nakama Enterprise.
  - q: How do I back up self-hosted Nakama?
    a: "Back up Nakama's database volume (nakama-db-data), which holds player accounts, saved data, friends, chat, leaderboards and purchases, and its data volume (nakama-data), which holds your server code. Keep a copy of the SERVER_KEY variable, which your game uses to connect, and the two session encryption keys, which keep players signed in. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/players.webp
    alt: "The Nakama console's Players page: a search box for user ID, email, social provider ID, device ID or username, and a table of players with their user IDs, usernames and last update dates"
    caption: "Players: find any player by ID, email, device or username and open their account."
    credit: { text: "Nakama · Apache-2.0", url: "https://github.com/heroiclabs/nakama/blob/v3.42.0/.github/players.png" }
  - src: screenshots/dashboard.webp
    alt: "The Nakama console dashboard in realtime, with totals for players online, presences, server-run matches and goroutines, and a table of the same counts for each server node"
    caption: "The dashboard: live counts of players online and matches running."
    credit: { text: "Nakama · Apache-2.0", url: "https://github.com/heroiclabs/nakama/blob/v3.42.0/.github/dashboard.png" }
  - src: screenshots/storage.webp
    alt: "Editing a stored object in the Nakama console: collection trophies, key emblems, a player's user ID, write permission NO_WRITE, read permission PUBLIC_READ, and the JSON value unlocked: advanced"
    caption: "Storage: read and edit the data your game saves for each player."
    credit: { text: "Nakama · Apache-2.0", url: "https://github.com/heroiclabs/nakama/blob/v3.42.0/.github/storage.png" }
  - src: screenshots/api-explorer.webp
    alt: "The Nakama console's API Explorer with the GetAccount endpoint selected, a user ID request context, session variables, a Send button and the JSON account response with status Ok"
    caption: "API Explorer: call any server function as a chosen player and see the reply."
    credit: { text: "Nakama · Apache-2.0", url: "https://github.com/heroiclabs/nakama/blob/v3.42.0/.github/api-explorer.png" }
---

Self-hosted Nakama is an open-source game server from Heroic Labs, a free alternative to hosted game backends such as Microsoft PlayFab and Photon. It gives your game player accounts and sign-in, saved data, friends, groups, chat, leaderboards, tournaments, matchmaking and realtime or turn-based multiplayer, all from your own server.

Your developers add the game's own rules as server code in TypeScript, Lua or Go, and your team looks after players and data in a web console. A two-person studio making a mobile puzzle game, for example, could run weekly tournaments, check in-app purchases before handing out rewards and look up a player's saved progress when they write in for help, without a bill that rises with every new player.

Nakama works with Unity, Unreal Engine, Godot, Defold and other engines through its official client libraries, so the same backend serves games on phones, computers and the web.

Cloudgate installs Nakama on a server Cloudgate provides or one you connect, with the PostgreSQL database it needs, and gives it two secure web addresses: one for the console and one your game connects to. Sign in to the console with the password Cloudgate created, then copy the server key into your game.
