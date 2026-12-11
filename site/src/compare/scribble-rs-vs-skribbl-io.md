---
app: scribble-rs
vs: skribbl-io
vsUrl: https://skribbl.io/
title: "Scribble.rs vs skribbl.io: ads, hosting, rules"
description: "Scribble.rs vs skribbl.io: the same draw-and-guess game, but Scribble.rs is open source with no ads on your server. Compare settings, players and words."
lede: "Scribble.rs or skribbl.io comes down to ads and who runs the game: both are free browser pictionary games, but Scribble.rs is open source, has no ads and runs on your own server, while skribbl.io is ad-supported and runs every game on its own site. Scribble.rs suits classrooms, teams and families playing with people they know. skribbl.io suits anyone who wants public games with strangers, more languages and room owner tools like kick and ban."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid tier; you pay only for the server"
    vs: "Free to play, paid for by ads; the site shows no paid plan"
  - label: Ads
    app: "None"
    vs: "Shows ads on its pages"
  - label: Hosting
    app: "On your own server; games and chat stay there"
    vs: "Only on skribbl.io's own site; its terms do not allow mirroring it"
  - label: Source code
    app: "Open source, BSD-3-Clause (logo and background artwork excluded)"
    vs: "Proprietary"
  - label: Players per game
    app: "2 to 24 per lobby, with a players-per-network limit (2 by default)"
    vs: "2 to 20 in a private room"
  - label: Game settings
    app: "60 to 300 seconds per drawing, 1 to 20 rounds, 1 to 6 words to pick from, chill or competitive scoring"
    vs: "15 to 240 seconds, 2 to 10 rounds, 1 to 5 words to pick from, 0 to 5 hints, normal, hidden or combination words"
  - label: Word lists
    app: "Built-in lists in 13 languages, plus your own custom words"
    vs: "Built-in lists in 28 languages, plus custom words (at least 10), or custom words only"
  - label: Moderation
    app: "Vote to kick and spectators"
    vs: "Room owner kick and ban, vote to kick, mute and report"
chooseApp:
  - "You want no ads, for example in a classroom or a work meeting."
  - "You want private games, drawings and chat on your own server, not on someone else's site."
  - "You want bigger lobbies: up to 24 players, against 20 in a skribbl.io private room."
  - "You want lobby defaults and word lists you control every time, from your own web address."
  - "You need an open-source licence (BSD-3-Clause) you can read and change."
chooseVs:
  - "You want to play with strangers: skribbl.io has public games to join at any time, while Scribble.rs public lobbies only have people who use your server."
  - "You play in a language Scribble.rs lacks: skribbl.io has word lists in 28 languages, among them Spanish, Portuguese, Japanese, Korean and Turkish."
  - "You want room owner tools: skribbl.io lets the owner kick and ban players, and players can mute and report others."
  - "You want more game modes: hidden and combination words, and a set number of hints."
  - "You don't want to run a server at all."
moving: "There is nothing to move: skribbl.io has no accounts or game history to export, and Scribble.rs keeps none either. If you play skribbl.io with custom words, copy your comma-separated list and paste it into the custom words box when you create a Scribble.rs lobby. Pick the language, rounds and drawing time, create a private lobby and send its link; players type a name and join. If several players share one office or school network, raise the players per IP setting, which allows 2 by default. skribbl.io avatars, hotkeys and its hidden and combination word modes do not carry over."
faq:
  - q: Is Scribble.rs better than skribbl.io?
    a: "Scribble.rs is better than skribbl.io for private games with people you know: it has no ads, takes up to 24 players and runs on your own server. skribbl.io is better for public games with strangers, more word-list languages (28 against 13) and room owner tools like kick and ban."
  - q: Is Scribble.rs free?
    a: "Yes. Scribble.rs is free and open source under the BSD-3-Clause licence, with no ads, no accounts and no paid tier. skribbl.io is also free to play but is paid for by ads. To run Scribble.rs you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: Can I host my own skribbl.io server?
    a: "No. skribbl.io publishes no server software, and its terms do not allow copying or mirroring the site on another server. Scribble.rs is the open-source way to run the same draw-and-guess game on your own server."
  - q: Can I use my skribbl.io custom words in Scribble.rs?
    a: "Yes. skribbl.io and Scribble.rs both take a custom word list when you set up a game, so you can paste the same words into Scribble.rs when you create a lobby and choose how many of them come up each turn."
  - q: How many players can join Scribble.rs and skribbl.io?
    a: "A Scribble.rs lobby takes 2 to 24 players, with a limit of 2 players per network by default that you can raise. A skribbl.io private room takes 2 to 20 players."
  - q: Do players need an account for Scribble.rs or skribbl.io?
    a: "No. In both Scribble.rs and skribbl.io, players open a link, type a name and play; neither game has sign-up or accounts."
sources:
  - title: skribbl.io
    url: https://skribbl.io/
  - title: skribbl.io terms of service
    url: https://skribbl.io/terms
  - title: Scribble.rs README
    url: https://github.com/scribble-rs/scribble.rs/blob/v0.9.14/README.md
  - title: Scribble.rs lobby settings (config.go)
    url: https://github.com/scribble-rs/scribble.rs/blob/v0.9.14/internal/config/config.go
  - title: Scribble.rs licence
    url: https://github.com/scribble-rs/scribble.rs/blob/v0.9.14/LICENSE
---

### Scribble.rs and skribbl.io price and ads

As of December 2026, both games are free to play. skribbl.io is paid for by advertising: its start page loads ad scripts and shows ad slots, and its site lists no paid plan or ad-free option.

Scribble.rs has no ads, no paid tier and no paid edition. Your only cost is the server it runs on, and it needs little: a single small program with no database.

### Hosting: your own server or skribbl.io's site

skribbl.io runs only on its own site. It publishes no server software, and its terms of service do not allow copying the site or mirroring it on another server. Every game, drawing and chat message passes through skribbl.io's servers.

Scribble.rs runs on a server you choose, at your own web address. Private games and chat stay there. It keeps lobbies only in memory and stores nothing on disk, so there is no game history; a restart ends running games. The trade-off is that you look after the server.

### Game settings

The game is the same: one player picks a word and draws it, the others guess in the chat, and faster guesses score more.

- **Scribble.rs**: 60 to 300 seconds per drawing, 1 to 20 rounds, 1 to 6 words to choose from each turn, and two scoring modes, chill and competitive. Letters are revealed as hints over time.
- **skribbl.io**: 15 to 240 seconds per drawing, 2 to 10 rounds, 1 to 5 words to choose from, 0 to 5 hints, and three word modes: normal, hidden and combination.

Both have a colour palette, brush sizes, fill, undo, touch on phones and pen pressure for drawing tablets.

### Players and moderation

A Scribble.rs lobby takes up to 24 players. It also limits players per network, 2 by default, so a class or office on one network raises that setting first. Players can vote to kick someone, and others can watch as spectators.

A skribbl.io private room takes up to 20 players. The room owner can kick and ban any player, and players can vote to kick, mute and report others. skribbl.io also has public games full of strangers to join at any time; Scribble.rs public lobbies only have people who use your server.

### Languages and custom words in both games

skribbl.io has word lists in 28 languages. Scribble.rs has 13: English (UK and US), German, French, Italian, Dutch, Polish, Russian, Ukrainian, Arabic, Persian, Hebrew and Indonesian.

Both take custom words. skribbl.io asks for at least 10 comma-separated words and can play with custom words only. Scribble.rs mixes your words with the built-in list and lets you choose how many of them come up each turn.
