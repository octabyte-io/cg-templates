---
tagline: A self-hosted IRC client that stays connected while you're away.
category: team-chat
alternativeTo: [irccloud]
ease: easy
easeNote: Sign in as admin with the password Cloudgate created, then connect to Libera.Chat or any other IRC network.
license: MIT
goodFor: IRC users and communities who want always-on chat on every device, with no subscription
features:
  - title: Stay connected around the clock
    text: The Lounge stays on your IRC networks while your browser is closed, so you never miss a message.
  - title: Pick up on any device
    text: Open it on your laptop, phone or tablet and carry on exactly where you left off.
  - title: Get push notifications
    text: Get notified of mentions and private messages, and add The Lounge to your phone's home screen like an app.
  - title: Keep and search your history
    text: Your scrollback is saved on your server, with a new-messages marker and search across your conversations.
  - title: Connect to any IRC network
    text: Join Libera.Chat, OFTC or your own IRC server, with secure connections, SASL sign-in and channels joined automatically.
  - title: Give each person an account
    text: Everyone gets their own sign-in, networks and history on one shared install.
  - title: Make it your own
    text: Switch themes and add plugins, and turn on link previews or file uploads if you want them.
switching:
  gain:
    - Always-on IRC with no subscription to pay
    - Your messages and logs stay on your own server
    - Several people can share one install, each with their own account
    - Works in any modern browser, on desktop and phone
  different:
    - No native iPhone or Android app; you use it in the browser or add it to your home screen
    - You add new users from the command line; there is no sign-up page
    - Your IRCCloud history does not move across; you reconnect to your networks
    - You look after the server and its updates yourself
faq:
  - q: Is The Lounge free?
    a: Yes, The Lounge is free and open source under the MIT licence, with no paid edition. You pay only for the server it runs on.
  - q: Is The Lounge a good alternative to IRCCloud?
    a: Yes, if you want always-on IRC without a subscription. Like IRCCloud, The Lounge stays connected for you, keeps your scrollback and sends push notifications on every device; unlike IRCCloud, it has no native phone apps and you run the server yourself.
  - q: How do I sign in to The Lounge the first time?
    a: Sign in to The Lounge with the username admin and the password Cloudgate generated, shown on the app's variables page. The Lounge then opens its Connect form with Libera.Chat filled in, so you can join your first network straight away. You can change the password later in The Lounge's settings.
  - q: How do I add more users to The Lounge?
    a: "An admin adds each user from the command line with docker compose exec thelounge thelounge add <name>, which asks for that person's password. The Lounge has no sign-up page and no web page for managing users."
  - q: Does The Lounge work on my phone?
    a: Yes, The Lounge works in your phone's browser and can be added to the home screen like an app, with push notifications. There is no app in the App Store or Google Play, and on an iPhone push notifications work only once it is added to the home screen.
  - q: Can The Lounge connect to Matrix, Slack or Discord?
    a: No, The Lounge is an IRC client only. It connects to IRC networks such as Libera.Chat, OFTC or your own IRC server, and has no bridges to other chat services.
  - q: How do I back up self-hosted The Lounge?
    a: "Back up its one data volume (thelounge-data), which holds the settings, user accounts, networks and message logs, and keep a copy of the THELOUNGE_ADMIN_PASSWORD variable. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/channel-chat.webp
    alt: "The Lounge's chat view: a sidebar with the network Northwind Chat and channels #general, #web-team, #support and #random with unread counts, the #web-team conversation about a website relaunch with timestamps, coloured nicknames, a New messages marker and a highlighted mention, and a list of six users on the right"
    caption: "A channel in The Lounge, with your networks and channels on the left and who's online on the right."
  - src: screenshots/connect-network.webp
    alt: "The Lounge's Connect form with Libera.Chat at irc.libera.chat port 6697, secure connection (TLS) ticked, proxy settings, nickname, username and real name fields, channels to join, and authentication set to none or SASL"
    caption: "Connecting to an IRC network: Libera.Chat is filled in for you, and any other network works too."
---

The Lounge is a free, open-source, self-hosted web IRC client that stays connected to your IRC networks around the clock, a self-hosted alternative to IRCCloud. You open it in any browser, on your computer or phone, and your channels, private messages and scrollback are waiting for you.

Because it keeps running on your server while your browser is closed, it works like an IRC bouncer with a modern chat window on top: it keeps the history, marks where new messages start and sends push notifications when someone mentions you. Several people can share one install, each with their own account, networks and history. An open-source project, for example, can give each maintainer an account so nobody misses a question in the project's Libera.Chat channel overnight, and everyone can reply from their phone the next morning.

The Lounge works with any IRC network, including Libera.Chat, OFTC and a company's or community's own IRC server, with secure connections and SASL sign-in. It is for IRC only; it does not connect to Matrix, Slack or Discord.

Cloudgate installs The Lounge on a server Cloudgate provides or one you connect, gives it a secure web address and creates an admin account with a generated password. Sign in, connect to your first network, and your conversations stay on your server.
