---
tagline: A self-hosted pictionary game, like skribbl.io with no ads.
category: media
alternativeTo: [skribbl-io]
ease: easy
easeNote: Open the web address, choose the lobby settings, create a lobby and share its link; players only type a name.
license: BSD-3-Clause
goodFor: Friends, classrooms and remote teams who want an ad-free drawing and guessing game on their own server
features:
  - title: Draw, guess, score
    text: One player picks a word and draws it while everyone else guesses in the chat, with letters revealed as hints and faster guesses scoring more.
  - title: Private or public lobbies
    text: Share a private lobby's link with your group, or list a public lobby on the start page for anyone on your server to join.
  - title: No accounts
    text: Players open the link and type a name; there is nothing to sign up for and no ads.
  - title: Your own words
    text: Paste a custom word list, such as product names or this week's vocabulary, and choose how many of them come up.
  - title: 13 languages
    text: Built-in word lists in 13 languages, including English, German, French, Italian, Dutch, Polish and Arabic, with a translated interface.
  - title: Set the pace
    text: Choose 60 to 300 seconds per drawing, 1 to 20 rounds, up to 24 players and a relaxed or competitive scoring mode.
  - title: Real drawing tools
    text: Colours, pencil, fill bucket, eraser, four brush sizes and undo, with pen pressure for drawing tablets and touch on phones.
  - title: Keep the game fair
    text: Players can vote to kick someone, others can watch as spectators, and the host can change settings mid-game.
switching:
  gain:
    - No ads anywhere in the game
    - Private games and chat stay on your own server
    - Your own lobby defaults and word lists every time
    - No dependence on someone else's site being up
  different:
    - No crowd of strangers to play with; public lobbies only have people who use your server
    - "Nothing is saved: games end when the server restarts, and there are no accounts or history"
    - Only vote-kick and per-network limits for moderation, and anyone who can open the address can start a lobby
faq:
  - q: Is Scribble.rs free?
    a: Yes. Scribble.rs is free and open source under the BSD-3-Clause licence, with no ads, no accounts and no paid tier; you pay only for your server. The project's logo and background artwork are not covered by that licence and stay all rights reserved.
  - q: Is Scribble.rs a good alternative to skribbl.io?
    a: Yes, if you play with people you know. Scribble.rs is modelled on skribbl.io, with the same draw-and-guess rounds and custom words, but it has no ads and runs on your own server. skribbl.io has a much larger crowd of strangers to join, which your own server won't have.
  - q: Do players need an account to play Scribble.rs?
    a: No. Nobody signs in, not even the host. Open the web address, pick the settings, create a lobby and send its link; each player types a name and joins.
  - q: Can I use my own words in Scribble.rs?
    a: Yes. When you create a lobby you can paste a list of custom words and set how many of them are offered each turn, mixed with the built-in list for the language you chose.
  - q: Can a team or class play Scribble.rs on a video call?
    a: Yes. Everyone opens the lobby link in a browser on a computer, tablet or phone while you talk on your usual video call. Each lobby allows two players per network by default, so raise "players per IP" in the lobby settings when several people play from one office or school network.
  - q: What happens to games when the Scribble.rs server restarts?
    a: Running games end. Scribble.rs keeps lobbies only in memory and stores nothing on disk, so there are no saved games, scores or chat to back up, and after a restart you simply create a new lobby.
  - q: Which languages does Scribble.rs support?
    a: Scribble.rs has word lists in 13 languages, among them English (UK and US), German, French, Italian, Dutch, Polish, Russian, Ukrainian, Arabic, Persian, Hebrew and Indonesian, and you choose one for each lobby.
screenshots:
  - src: screenshots/game-drawing.webp
    alt: "The Scribble.rs drawer's view mid-round: a black line drawing of a lighthouse with light beams and waves, the word 'lighthouse' at the top with round 1 of 4 and a 112-second timer, the player list with scores on the left, the chat on the right with the guesses 'tower?', 'rocket' and 'castle' and a note that Lena guessed the word, and the colour palette, pencil, fill bucket, eraser, brush sizes, clear and undo below"
    caption: "The drawer's view: the word to draw, the timer, scores and everyone's guesses in the chat."
  - src: screenshots/game-guessing.webp
    alt: "The same Scribble.rs round from a guesser's view, with the word hidden as ten blanks above the lighthouse drawing, the player scores and the chat"
    caption: "What the guessers see: blanks for each letter, filled in as hints over time."
  - src: screenshots/create-lobby.webp
    alt: "The Scribble.rs start page with the Create Lobby form (language, scoring, drawing time, rounds, maximum players, players per IP, words per turn and custom words, with Create Public Lobby and Create Private Lobby buttons) and the Join Lobby list of public lobbies"
    caption: "Create a lobby with your own settings and words, or join a public one."
---

Scribble.rs is a free, open-source, self-hosted pictionary game: a multiplayer drawing and guessing game that runs in the browser, and an ad-free alternative to skribbl.io. One player draws a word, the others race to guess it in the chat, and the quickest guesses score the most.

There are no ads and no accounts. You create a lobby, choose the language, rounds, drawing time and scoring, and share the link; players type a name and join from a computer, tablet or phone. You can add your own word list, so a remote team could, for example, play a quick game at the end of a Friday call with the names of its own products and customers as the words to draw. A teacher could do the same with a week's vocabulary, in any of the 13 built-in languages. For a quiz instead of drawing, see [Razzia](/templates/razzia/).

Scribble.rs saves nothing: lobbies live only while the game runs, and a restart ends running games. Cloudgate installs Scribble.rs on a server Cloudgate provides or one you connect and gives it a secure web address, so you can start your first game right away.
